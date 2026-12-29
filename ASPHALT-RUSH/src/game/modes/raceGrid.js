// Race Grid: 8-car, 3-lap circuit race on the selected map's real 3D loop.
// Progress is unwrapped (trackDist, metres from the grid) so lap counting,
// checkpoints, rubber-banding and finish order stay exact across the wrap.
// Everything positional is track space: arc length s (wraps at the loop
// length L) + lateral offset u from the centreline (+u = left of travel).
import * as THREE from 'three';
import { RACE_LAPS, clamp } from '../constants.js';
import { Vehicle, stepVehicle, applyShockwave } from '../physics.js';
import { resolveVehiclePair } from '../collision.js';
import { getCarDims } from '../../render/carFactory.js';
import { AIRacer, updateAI, cruiseAI, recoverSteer, LANE_SPACE } from '../aiRacers.js';
import { getCar, rivalName } from '../../data/cars.js';
import { createChevronTexture } from '../../render/materialsPBR.js';

const RIVAL_CARS = ['muscle', 'drift', 'gt', 'hyper', 'suv', 'compact', 'gt'];
const START_S = 2; // player's grid slot is 2 m past the start line (s = 0)
const RIVAL_DIST0 = 11; // front row starts 11 m ahead of the player

export class RaceGridMode {
  constructor(engine) {
    this.engine = engine;
    this.name = 'race';
    this.laps = RACE_LAPS;
    this.track = engine.track;
    this.trackLength = engine.track?.L || 2000;
    this.pads = [];
    this.ai = [];
    this.countdown = 3.2;
    this._lastBeep = 3;
    this.started = false;
    this.raceTime = 0;
    this.playerProgress = 0;
    this.playerFinished = false;
    this.playerFinishTime = null;
    this.finishOrder = [];
    this.finishBannerTimer = 0;
    this.resultSent = false;
    this.lapTimes = [];
    this.lastLap = null;
    this.bestLap = null;
    this.lapStart = 0;
    this._lapDone = 0;
    this.padCooldowns = new Float32Array(this.laps);
    this.bumpCd = 0;
    this.takedowns = 0;
    this._standingsCache = null;
    this._padGroup = null;
    this._padGeo = null;
    this._padMat = null;
    this._time = 0;
    this._world = null;
  }

  start() {
    const engine = this.engine;
    const track = engine.track;
    this.track = track;
    const L = track.L;
    this.trackLength = L;
    this.finishZ = this.laps * L;

    // Boost pads from the map definition: { at: fraction of the lap, lat: metres }.
    const map = track.map || {};
    this.pads = (map.boosts || []).map((b) => ({
      s: track.wrapS((Number(b.at) || 0) * L),
      u: clamp(Number(b.lat) || 0, -8.5, 8.5),
    }));
    this.padCooldowns = new Float32Array(this.laps * Math.max(1, this.pads.length));

    // World hooks for rivals (surface + grip + guardrail), shared by the field.
    this._world = engine.makeWorld();

    const player = engine.playerVehicle;

    // Reset player at the back of the grid for a comeback run.
    player.reset(0, 0, 0);
    player.nitro = player.nitroCap * 0.7;
    track.placeVehicle(player, START_S, 2, 0);

    this.ai = [];
    this.countdown = 3.2;
    this._lastBeep = 3;
    engine.showBanner('3', 'count');
    this.started = false;
    this.raceTime = 0;
    this.playerProgress = 0;
    this.playerFinished = false;
    this.playerFinishTime = null;
    this.finishOrder = [];
    this.finishBannerTimer = 0;
    this.resultSent = false;
    this.lapTimes = [];
    this.lastLap = null;
    this.bestLap = null;
    this.lapStart = 0;
    this._lapDone = 0;
    this.padCooldowns.fill(0);
    this.bumpCd = 0;
    this.takedowns = 0;
    this._standingsCache = null;

    // Spawn 7 AI rivals in 4 staggered rows ahead of the player.
    // Their pace is anchored to the player's current car (88%–97% of its top
    // speed, scaled by grid row) so the stock Compact can fight for the podium
    // on pure driving and upgrades still feel rewarding.
    const pStats = engine.garage.getEffectiveStats(engine.playerCar.id) || { topSpeed: 0.55, accel: 0.6 };
    for (let i = 0; i < 7; i++) {
      const car = getCar(RIVAL_CARS[i % RIVAL_CARS.length]);
      const row = Math.floor(i / 2);
      const side = i % 2 === 0 ? -1 : 1;
      const rank = 1 - i / 6; // front row = fastest rival, back row = privateer
      const stats = {
        ...pStats,
        topSpeed: clamp(pStats.topSpeed * (0.88 + rank * 0.09), 0.45, 0.985),
        accel: clamp(pStats.accel * (0.9 + rank * 0.1), 0.45, 0.98),
        handling: car.handling,
        nitro: car.nitro,
      };
      const ai = new AIRacer(car, i, stats);
      ai.track = track;
      ai.pace = 0.864 + rank * 0.066; // 0.864 (back row) .. 0.93 (pole)
      ai.name = rivalName(car, i);
      ai.vehicle = new Vehicle(stats, getCarDims(car));
      // Back-reference so rivals can see each other's target lane when
      // deciding whether a gap is really free.
      ai.vehicle._ai = ai;
      // Two clean columns, wider rows (7.6 m) so the grid launches without
      // immediate contact under physical acceleration, and each rival holds
      // its own side until it has cleared the pack.
      const gridU = side * (3.2 + (row % 2) * 0.45);
      const dist = RIVAL_DIST0 + row * 7.6;
      ai.vehicle.reset(0, 0, 0);
      track.placeVehicle(ai.vehicle, START_S + dist, gridU, dist);
      ai.startU = gridU;
      // Preferred race lane: left-column cars use -2.6/-5.2, right +2.6/+5.2.
      const lane = side < 0
        ? (row % 2 === 0 ? -LANE_SPACE : -2 * LANE_SPACE)
        : (row % 2 === 0 ? LANE_SPACE : 2 * LANE_SPACE);
      ai.baseLane = lane;
      ai.laneTarget = lane;
      ai.laneOffset = lane;
      ai.hitStun = 0;
      ai.takedownCd = 0;
      engine.addRival(ai);
      this.ai.push(ai);
    }
    this._buildPadVisuals();
    engine.audio?.sfx('click');
  }

  _buildPadVisuals() {
    const engine = this.engine;
    const track = this.track;
    if (this._padGroup) engine.removeFromScene(this._padGroup);
    const tex = createChevronTexture('#ffb703');
    this._padGeo = new THREE.PlaneGeometry(3.0, 7.4);
    this._padMat = new THREE.MeshBasicMaterial({
      map: tex,
      color: new THREE.Color(1.9, 1.9, 1.9),
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
    });
    const group = new THREE.Group();
    group.name = 'boost-pads';
    const basis = new THREE.Matrix4();
    const m = new THREE.Matrix4();
    const S = new THREE.Vector3();
    const T = new THREE.Vector3();
    const N = new THREE.Vector3();
    for (let lap = 0; lap < this.laps; lap++) {
      for (const pad of this.pads) {
        // Pose the pad flat on the banked/sloped road surface: local X -> road
        // left, local Y -> travel direction, local Z -> road normal.
        const fr = track.poseAt(pad.s, pad.u, 0.045, {});
        S.set(fr.sx, fr.sy, fr.sz).normalize();
        T.set(fr.tx, fr.ty, fr.tz).normalize();
        N.set(fr.nx, fr.ny, fr.nz).normalize();
        basis.makeBasis(S, T, N);
        const mesh = new THREE.Mesh(this._padGeo, this._padMat);
        mesh.matrixAutoUpdate = false;
        m.copy(basis).setPosition(fr.x, fr.y, fr.z);
        mesh.matrix.copy(m);
        mesh.renderOrder = 2;
        group.add(mesh);
      }
    }
    group.matrixAutoUpdate = false;
    engine.scene.add(group);
    this._padGroup = group;
  }

  isInputLocked() {
    return !this.started || this.playerFinished;
  }

  getTraffic() {
    return [];
  }

  /** Add slipstream acceleration when tucked right behind a rival. */
  modifyPlayerInput(input) {
    if (!this.started || this.playerFinished) return input;
    const track = this.track;
    const p = this.engine.playerVehicle;
    let slip = false;
    for (const ai of this.ai) {
      const v = ai.vehicle;
      const ds = track.deltaS(p.trackS, v.trackS);
      const du = Math.abs(v.trackU - p.trackU);
      if (ds > 2.2 && ds < 13 && du < 2.6) {
        slip = true;
        break;
      }
    }
    input.slipstream = slip;
    return input;
  }

  _triggerPad(padIndex, vehicle, isPlayer) {
    // Finite boost-pad impulse + timed overboost envelope (no telegraphed speed teleport).
    applyShockwave(vehicle, isPlayer ? 1.0 : 0.72, isPlayer ? 1.3 : 0.95);
    vehicle.nitro = Math.min(vehicle.nitroCap, (vehicle.nitro || 0) + (isPlayer ? 0.14 : 0.06));
    if (isPlayer) {
      this.engine.audio?.sfx('boostpad');
      this.engine.triggerShake(0.16, 0, -0.5);
      this.engine.onCombo?.(0, 'BOOST PAD');
    }
    return padIndex;
  }

  _checkPads(dt) {
    const track = this.track;
    const p = this.engine.playerVehicle;
    const nPads = this.pads.length;
    // cooldown ticks
    for (let i = 0; i < this.padCooldowns.length; i++) {
      if (this.padCooldowns[i] > 0) this.padCooldowns[i] -= dt;
    }
    if (nPads === 0) return;
    if (this.started && !this.playerFinished && Number.isFinite(p.trackS)) {
      const lapNow = clamp(Math.floor(Math.max(0, p.trackDist || 0) / track.L), 0, this.laps - 1);
      for (let k = 0; k < nPads; k++) {
        const idx = lapNow * nPads + k;
        if (this.padCooldowns[idx] > 0) continue;
        const pad = this.pads[k];
        if (Math.abs(track.deltaS(p.trackS, pad.s)) < 3.4 && Math.abs(p.trackU - pad.u) < 2.7) {
          this.padCooldowns[idx] = 2.5;
          this._triggerPad(idx, p, true);
        }
      }
    }
    // AI pads
    for (const ai of this.ai) {
      if (ai.padCooldown > 0) ai.padCooldown -= dt;
      const v = ai.vehicle;
      if (ai.padCooldown > 0 || !Number.isFinite(v.trackS)) continue;
      for (let k = 0; k < nPads; k++) {
        const pad = this.pads[k];
        if (Math.abs(track.deltaS(v.trackS, pad.s)) < 3.2 && Math.abs(v.trackU - pad.u) < 2.6) {
          ai.padCooldown = 2.6;
          this._triggerPad(-1, v, false);
          break;
        }
      }
    }
  }

  _finishPlayer() {
    if (this.playerFinished) return;
    const engine = this.engine;
    this.playerFinished = true;
    this.playerFinishTime = this.raceTime;
    this.finishOrder.push({ type: 'player', time: this.raceTime });
    this.finishBannerTimer = 1.45;
    engine.showBanner('FINISH!', 'gold');
    engine.audio?.sfx('finish');
    engine.triggerShake(0.25, 0, -0.4);
  }

  update(dt) {
    const engine = this.engine;
    const track = this.track;
    const p = engine.playerVehicle;
    this._time += dt;
    if (this._padMat) this._padMat.opacity = 0.78 + 0.2 * Math.sin(this._time * 8.5);

    // ---- countdown ----
    if (!this.started) {
      this.countdown -= dt;
      const n = Math.ceil(this.countdown);
      if (n < this._lastBeep && n >= 1) {
        this._lastBeep = n;
        engine.showBanner(String(n), 'count');
        engine.audio?.sfx('countdown');
      }
      if (this.countdown <= 0) {
        this.started = true;
        this.countdown = 0;
        this.raceTime = 0;
        this.lapStart = 0;
        engine.showBanner('GO!', 'go');
        engine.audio?.sfx('go');
      }
      return;
    }

    if (this.resultSent) return;
    this.raceTime += dt;
    if (this.bumpCd > 0) this.bumpCd -= dt;

    this._checkPads(dt);

    // ---- AI rivals ----
    const racers = [p];
    for (const ai of this.ai) if (!ai.finished) racers.push(ai.vehicle);
    const ctx = {
      track,
      playerProgress: this.playerProgress,
      raceTime: this.raceTime,
      trackLength: this.trackLength,
      laps: this.laps,
      finishZ: this.laps * this.trackLength,
      racers,
    };
    const world = this._world || (this._world = engine.makeWorld());
    for (const ai of this.ai) {
      const v = ai.vehicle;
      if (ai.takedownCd > 0) ai.takedownCd -= dt;
      ai.needsReset = false;
      let input;
      if (ai.finished) {
        // cool-down lap: cruise at reduced speed and hold the racing line
        input = cruiseAI(ai, dt);
      } else if (ai.hitStun > 0) {
        // Spun by a takedown: lift and let the impulse + yaw play out.
        ai.hitStun = Math.max(0, ai.hitStun - dt);
        input = { throttle: 0.1, brake: 0.45, steer: 0, drift: false, nitro: false, slipstream: false };
      } else if (ai.bumpT > 0) {
        // Knocked sideways: straighten up with a counter-steer toward the road.
        ai.bumpT = Math.max(0, ai.bumpT - dt);
        input = recoverSteer(ai, v);
      } else {
        input = updateAI(ai, ctx, dt);
      }
      stepVehicle(v, input, dt, world);
      track.updateVehicle(v);
      engine.onAIStep?.(ai, input);
      if (ai.needsReset) this._recoverRival(ai);
      ai.progress = Math.max(ai.progress, v.trackDist);
      if (!ai.finished && ai.progress >= this.laps * this.trackLength) {
        ai.finished = true;
        ai.state = 'finished';
        ai.finishTime = this.raceTime;
        this.finishOrder.push({ type: 'ai', ai, time: this.raceTime });
      }
      engine.syncRival(ai);
    }

    // ---- player lap / checkpoint / finish tracking (unwrapped trackDist) ----
    const prog = Math.max(0, Number.isFinite(p.trackDist) ? p.trackDist : 0);
    if (prog > this.playerProgress) this.playerProgress = prog;
    engine.playerProgress = this.playerProgress;

    if (!this.playerFinished) {
      const lapNow = Math.min(this.laps, Math.floor(this.playerProgress / this.trackLength));
      if (lapNow > this._lapDone) {
        while (this._lapDone < lapNow) {
          const lapTime = this.raceTime - this.lapStart;
          this.lapTimes.push(lapTime);
          this.lastLap = lapTime;
          if (lapTime > 1.5 && (this.bestLap == null || lapTime < this.bestLap)) this.bestLap = lapTime;
          this.lapStart = this.raceTime;
          this._lapDone++;
        }
        if (lapNow >= this.laps) {
          this._finishPlayer();
        } else {
          const finalLap = lapNow === this.laps - 1;
          engine.showBanner(finalLap ? 'FINAL LAP' : `LAP ${lapNow + 1}/${this.laps}`, finalLap ? 'gold' : 'info');
          engine.audio?.sfx('lap');
        }
      }
    } else {
      this.finishBannerTimer -= dt;
      if (this.finishBannerTimer <= 0 && !this.resultSent) {
        this.resultSent = true;
        engine.finishRun(this.getResult());
        return;
      }
    }

    // ---- collisions ----
    this._resolveCollisions(dt);

    this._standingsCache = null;
  }

  /**
   * Track-side recovery for a rival that has been pinned against a rail or
   * spun facing the wrong way for several seconds. Places it back in the
   * nearest clear lane at the same arc position, pointing along the road with
   * rolling speed, so the field never dies against a barrier.
   */
  _recoverRival(ai) {
    const track = this.track;
    const v = ai.vehicle;
    const lanes = [-5.2, 0, 5.2, -2.6, 2.6];
    let bestU = 0;
    let bestClear = -Infinity;
    for (const lu of lanes) {
      let clear = 99;
      for (const other of this.ai) {
        if (other === ai) continue;
        const o = other.vehicle;
        const ds = Math.abs(track.deltaS(v.trackS, o.trackS));
        if (ds < 12) clear = Math.min(clear, Math.abs(o.trackU - lu));
      }
      if (clear > bestClear) {
        bestClear = clear;
        bestU = lu;
      }
    }
    // placeVehicle seeds velocity from v.speed along the local road heading.
    v.speed = Math.max(14, Math.min(24, Math.abs(v.speed) || 16));
    v.lateral = 0;
    track.placeVehicle(v, v.trackS, bestU, Number.isFinite(v.trackDist) ? v.trackDist : ai.progress || 0);
    v.gear = Math.max(2, v.gear || 2);
    v.shiftTimer = 0;
    v.rpm = 4200;
    ai.stuckTime = 0;
    ai.needsReset = false;
    ai.avoid = 0;
    ai.laneCd = 0.8;
    ai.hitStun = 0;
    ai.bumpT = 0;
    ai.bumpPush = 0;
    ai.nitroBurst = 0;
    ai.laneTarget = ai.baseLane;
    ai.laneOffset = ai.baseLane;
    ai.apexBias = 0;
    ai._steerCmd = 0;
  }

  _resolveCollisions(dt) {
    const engine = this.engine;
    const track = this.track;
    const p = engine.playerVehicle;
    const prevOf = (v) => ({ x: v._px ?? v.pos.x, z: v._pz ?? v.pos.z, h: v._ph ?? v.heading });
    const prevP = prevOf(p);

    // ---- player vs AI: OBB SAT + swept sub-step fallback, impulse + yaw torque ----
    for (const ai of this.ai) {
      const v = ai.vehicle;
      // cheap reject: lateral corridor (u-space) + world distance (local chord)
      if (Math.abs(p.trackU - v.trackU) > 3.6) continue;
      const prevV = prevOf(v);
      const wd = Math.hypot(p.pos.x - v.pos.x, p.pos.z - v.pos.z);
      const wdPrev = Math.hypot(prevP.x - prevV.x, prevP.z - prevV.z);
      if (wd > 9.5 && wdPrev > 9.5) continue;
      const res = resolveVehiclePair(p, v, {
        prevA: prevP,
        prevB: prevV,
        restitution: 0.22,
        friction: 0.34,
      });
      if (!res) continue;
      engine.onRaceContact?.({ kind: 'player', ai, impulse: res.impulse, closing: res.closingSpeed, nx: res.nx, nz: res.nz });

      // Convert the world contact normal (player -> rival) into the road's
      // lateral axis at the player's heading: + = toward track-left (+u).
      const yaw = Number.isFinite(p.trackYaw) ? p.trackYaw : 0;
      const latComp = res.nx * Math.cos(yaw) - res.nz * Math.sin(yaw);
      const closing = Math.abs(res.closingSpeed);
      // Recovery time scales with the hit: a light rub needs a dab, a heavy
      // side impact at 230 km/h needs a full second to settle.
      if (res.impulse > 600) {
        ai.bumpT = Math.max(ai.bumpT || 0, clamp(0.3 + res.impulse / 5500, 0.35, 1.2));
      }
      if (res.impulse > 250 && Math.abs(latComp) > 0.3) ai.bumpPush = Math.sign(latComp);
      const heavy = res.impulse > 550 || closing > 1.4;
      if (heavy && this.bumpCd <= 0) {
        this.bumpCd = 0.32;
        const s = clamp(closing / 22 + res.impulse / 14000, 0.16, 1);
        engine.triggerShake(0.14 + s * 0.3, res.nx * 0.85, res.nz * 0.35);
        engine.audio?.sfx('bump', { strength: s });
        if (s > 0.45) engine.triggerHitStop(0.02 + s * 0.03);
      }

      // Takedown: nitro-assisted ram from behind with real closing speed +
      // impulse. The rival must be ahead of the player along the road.
      const aheadDs = track.deltaS(p.trackS, v.trackS);
      if (
        p.boostActive && p.onGround && !ai.finished && ai.takedownCd <= 0 &&
        closing > 7.5 && res.impulse > 3800 && p.speed > v.speed - 1 &&
        aheadDs > 0.2 && aheadDs < 9
      ) {
        ai.takedownCd = 3.2;
        ai.hitStun = 1.15;
        // Stability assist is blocked briefly so the takedown spin really plays out.
        v._assistBlock = 1.1;
        // Extra angular kick so the spun rival slews sideways (finite impulse, no teleport).
        const sideSign = Math.abs(latComp) > 0.2 ? Math.sign(latComp) : (res.nx >= 0 ? 1 : -1);
        v.applyImpulse(-3.2, sideSign * 2.2, -sideSign * 1.7);
        p.nitro = Math.min(p.nitroCap, (p.nitro || 0) + 0.08);
        this.takedowns++;
        engine.triggerHitStop(0.07);
        engine.triggerShake(0.5, res.nx * 0.9, -0.4);
        engine.audio?.sfx('takedown');
        engine.showBanner('TAKEDOWN', 'combo', ai.name);
      }
    }

    // ---- AI vs AI: impulse transfer keeps the pack physical without bump spam ----
    for (let i = 0; i < this.ai.length; i++) {
      const a = this.ai[i].vehicle;
      for (let j = i + 1; j < this.ai.length; j++) {
        const b = this.ai[j].vehicle;
        if (Math.abs(a.trackU - b.trackU) > 3.4) continue;
        const prevA = prevOf(a);
        const prevB = prevOf(b);
        const wd = Math.hypot(a.pos.x - b.pos.x, a.pos.z - b.pos.z);
        if (wd > 9 && Math.hypot(prevA.x - prevB.x, prevA.z - prevB.z) > 9) continue;
        const hitAB = resolveVehiclePair(a, b, {
          prevA,
          prevB,
          restitution: 0.16,
          friction: 0.3,
        });
        if (!hitAB) continue;
        const yaw = Number.isFinite(a.trackYaw) ? a.trackYaw : 0;
        const latComp = hitAB.nx * Math.cos(yaw) - hitAB.nz * Math.sin(yaw);
        if (hitAB.impulse > 260) {
          const aiA = this.ai[i];
          const aiB = this.ai[j];
          const settle = clamp(0.26 + hitAB.impulse / 6500, 0.3, 1.0);
          if (!aiA.hitStun && !aiA.finished) {
            aiA.bumpT = Math.max(aiA.bumpT || 0, settle);
            // (nx, nz) points A -> B: A steps along -n, B along +n.
            if (Math.abs(latComp) > 0.3) aiA.bumpPush = -Math.sign(latComp);
          }
          if (!aiB.hitStun && !aiB.finished) {
            aiB.bumpT = Math.max(aiB.bumpT || 0, settle);
            if (Math.abs(latComp) > 0.3) aiB.bumpPush = Math.sign(latComp);
          }
        }
        if (hitAB.impulse > 400) {
          engine.onRaceContact?.({
            kind: 'ai',
            a: this.ai[i],
            b: this.ai[j],
            impulse: hitAB.impulse,
            closing: hitAB.closingSpeed,
            nx: hitAB.nx,
            nz: hitAB.nz,
          });
        }
      }
    }
    void dt;
  }

  getStandings() {
    if (this._standingsCache) return this._standingsCache;
    const entries = [];
    for (const ai of this.ai) {
      entries.push({
        name: ai.name,
        isPlayer: false,
        color: ai.car.color,
        carId: ai.car.id,
        progress: ai.progress,
        lap: Math.min(this.laps, Math.floor(ai.progress / this.trackLength)),
        finished: ai.finished,
        time: ai.finishTime,
      });
    }
    entries.push({
      name: 'YOU',
      isPlayer: true,
      color: this.engine.playerCar?.color || '#22d3ee',
      carId: this.engine.playerCar?.id || 'compact',
      progress: this.playerProgress,
      lap: Math.min(this.laps, Math.floor(this.playerProgress / this.trackLength)),
      finished: this.playerFinished,
      time: this.playerFinishTime,
    });
    const finished = entries.filter((e) => e.finished).sort((a, b) => (a.time ?? 1e9) - (b.time ?? 1e9));
    const racing = entries.filter((e) => !e.finished).sort((a, b) => b.progress - a.progress);
    const ordered = [...finished, ...racing].map((e, i) => ({
      ...e,
      position: i + 1,
      gap: e.progress - this.playerProgress,
    }));
    this._standingsCache = ordered;
    return ordered;
  }

  getPlayerPosition() {
    const list = this.getStandings();
    const idx = list.findIndex((e) => e.isPlayer);
    return { position: idx + 1, total: list.length };
  }

  _fmtTime(t) {
    if (t == null || !Number.isFinite(t)) return '--:--.--';
    const m = Math.floor(t / 60);
    const s = t - m * 60;
    return `${m}:${s < 10 ? '0' : ''}${s.toFixed(2)}`;
  }

  getResult() {
    const standings = this.getStandings();
    const me = standings.find((e) => e.isPlayer);
    return {
      mode: 'race',
      position: me?.position || standings.length,
      totalRacers: standings.length,
      time: this.playerFinishTime,
      bestLap: this.bestLap,
      lastLap: this.lastLap,
      lapTimes: this.lapTimes.slice(),
      laps: this.laps,
      takedowns: this.takedowns,
      duration: this.raceTime,
      standings: standings.map((e) => ({
        position: e.position,
        name: e.name,
        isPlayer: e.isPlayer,
        color: e.color,
        carId: e.carId,
        time: e.time,
        timeLabel: this._fmtTime(e.time),
        finished: e.finished,
        lap: e.lap,
      })),
    };
  }

  getHud() {
    const pos = this.getPlayerPosition();
    const pb = this._padGroup;
    return {
      kind: 'race',
      countdown: this.started ? 0 : Math.max(0, this.countdown),
      started: this.started,
      lap: Math.min(this.laps, Math.floor(this.playerProgress / this.trackLength) + 1),
      totalLaps: this.laps,
      position: pos.position,
      total: pos.total,
      raceTime: this.raceTime,
      lastLap: this.lastLap,
      bestLap: this.bestLap,
      playerFinished: this.playerFinished,
      progress: this.playerProgress / (this.laps * this.trackLength),
      lapProgress: (this.playerProgress % this.trackLength) / this.trackLength,
      standings: this.getStandings(),
      hasPads: !!pb,
    };
  }

  getRadar() {
    const track = this.track;
    const p = this.engine.playerVehicle;
    const pS = Number.isFinite(p.trackS) ? p.trackS : 0;
    const pU = Number.isFinite(p.trackU) ? p.trackU : 0;
    return this.ai.map((ai) => ({
      kind: 'rival',
      u: ai.vehicle.trackU - pU,
      ds: track.deltaS(pS, ai.vehicle.trackS),
      progress: ai.progress,
      color: ai.car.color,
    }));
  }

  dispose() {
    if (this._padGroup) {
      this.engine.removeFromScene(this._padGroup);
      this._padGroup = null;
    }
    this._padGeo?.dispose?.();
    this._padMat?.dispose?.();
    this._padGeo = null;
    this._padMat = null;
    this.ai = [];
  }
}
