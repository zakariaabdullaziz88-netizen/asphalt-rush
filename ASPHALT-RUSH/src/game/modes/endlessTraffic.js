// Endless Traffic on the selected map's looping 3D circuit: dodge escalating
// civilian traffic, chain near misses for nitro + combo, smash through slower
// cars while boosting for takedowns. Traffic lives in track space (arc length
// s + lateral offset u) and is projected to world poses every step for the
// instanced traffic fleet and OBB collision solver.
// Crash → slow-motion beat → engine.finishRun(result).
import { ROAD, MAX_TRAFFIC, clamp, damp, pick, randInt } from '../constants.js';
import { applyShockwave } from '../physics.js';
import { resolveTrafficContact } from '../collision.js';
import { TRAFFIC_COLORS, TRAFFIC_TYPES, TAXI_COLOR } from '../../render/trafficFleet.js';

const TYPE_LIST = ['sedan', 'compact', 'van', 'taxi', 'sedan', 'sedan', 'compact', 'van'];
const _pose = {};

export class EndlessTrafficMode {
  constructor(engine) {
    this.engine = engine;
    this.name = 'endless';
    this.traffic = [];
    this.spawnTimer = 0.8;
    this.spawnInterval = 1.1;
    this.distance = 0;
    this.duration = 0;
    this.baseScore = 0;
    this.bonus = 0;
    this.combo = 1;
    this.maxCombo = 1;
    this.comboTimer = 0;
    this.takedowns = 0;
    this.nearMisses = 0;
    this.alive = true;
    this.crashTime = -1;
    this.resultSent = false;
    this._nextId = 1;
  }

  start() {
    const engine = this.engine;
    const track = engine.track;
    this.track = track;
    const p = engine.playerVehicle;
    p.reset(0, 0, 0);
    p.nitro = p.nitroCap * 0.65;
    track.placeVehicle(p, 8, ROAD.LANES[1], 0);

    this.traffic.length = 0;
    this.spawnTimer = 0.9;
    this.spawnInterval = 1.1;
    this.distance = 0;
    this.duration = 0;
    this.baseScore = 0;
    this.bonus = 0;
    this.combo = 1;
    this.maxCombo = 1;
    this.comboTimer = 0;
    this.takedowns = 0;
    this.nearMisses = 0;
    this.alive = true;
    this.crashTime = -1;
    this.resultSent = false;
    this._nextId = 1;

    // Pre-seed a friendly opening wave ahead of the player.
    const seeds = [78, 112, 152, 196, 244];
    for (const ds of seeds) this._spawnAt(p.trackS + ds, true);

    engine.audio?.sfx('click');
  }

  get maxTraffic() {
    return Math.min(MAX_TRAFFIC, this.engine.quality?.preset?.trafficMax ?? 19);
  }

  isInputLocked() {
    return !this.alive;
  }

  getTraffic() {
    return this.traffic;
  }

  /** Is a traffic lane occupied within `minGap` metres of arc position s? */
  _laneBlocked(lane, s, minGap) {
    const track = this.track;
    for (const t of this.traffic) {
      if (t.lane === lane && Math.abs(track.deltaS(s, t.s)) < minGap) return true;
    }
    return false;
  }

  _spawnAt(sPos, initial = false) {
    if (this.traffic.length >= this.maxTraffic) return null;
    const engine = this.engine;
    const track = this.track || engine.track;
    const p = engine.playerVehicle;
    if (!track) return null;
    if (!initial) sPos = p.trackS + 132 + Math.random() * 72;
    sPos = track.wrapS(sPos);

    // Prefer a lane that is clear around the spawn point.
    let lane = -1;
    for (let attempt = 0; attempt < 6; attempt++) {
      const cand = randInt(Math.random, 0, 3);
      if (!this._laneBlocked(cand, sPos, 17)) {
        lane = cand;
        break;
      }
    }
    if (lane < 0) return null;

    const typeName = pick(Math.random, TYPE_LIST);
    const type = TRAFFIC_TYPES[typeName];
    const isTaxi = typeName === 'taxi';
    // Traffic never crawls; slowest vans still roll around 11 m/s.
    const baseSpeed = (isTaxi ? 15 : 11.5) + Math.random() * (typeName === 'van' ? 9 : 12);
    const color = isTaxi ? TAXI_COLOR : pick(Math.random, TRAFFIC_COLORS);
    const u = ROAD.LANES[lane] + (Math.random() - 0.5) * 0.5;
    const fr = track.poseAt(sPos, u, 0, _pose);
    const t = {
      id: this._nextId++,
      type: typeName,
      lane,
      s: sPos,
      u,
      x: fr.x,
      y: fr.y,
      z: fr.z,
      nx: fr.nx,
      ny: fr.ny,
      nz: fr.nz,
      heading: fr.yaw,
      prevDs: track.deltaS(p.trackS, sPos),
      speed: baseSpeed,
      baseSpeed,
      sx: type.sx,
      sy: type.sy,
      sz: type.sz,
      halfW: type.halfW,
      halfL: type.halfL,
      color,
      braking: false,
      nearMissed: false,
      hit: false,
      changeTimer: 2.5 + Math.random() * 6,
    };
    this.traffic.push(t);
    return t;
  }

  _laneFreeForChange(t, lane) {
    const track = this.track;
    for (const o of this.traffic) {
      if (o === t) continue;
      if (o.lane === lane && Math.abs(track.deltaS(t.s, o.s)) < 14) return false;
    }
    return true;
  }

  _carAhead(t) {
    const track = this.track;
    let best = null;
    let bestDs = 13;
    for (const o of this.traffic) {
      if (o === t) continue;
      if (o.lane !== t.lane) continue;
      const ds = track.deltaS(t.s, o.s);
      if (ds > 0.5 && ds < bestDs) {
        bestDs = ds;
        best = o;
      }
    }
    return best;
  }

  update(dt) {
    const engine = this.engine;
    const track = this.track || engine.track;
    if (!track) return;
    this.track = track;
    const p = engine.playerVehicle;
    const curDist = Number.isFinite(p.trackDist) ? p.trackDist : 0;
    const prevDist = this._prevDist ?? curDist;

    // ---- distance & score (unwrapped arc distance along the loop) ----
    if (curDist > this.distance) this.distance = curDist;
    if (this.alive) {
      this.duration += dt;
      const gainSpeed = Math.max(0, (curDist - prevDist) / Math.max(dt, 1e-4));
      this.baseScore += Math.max(0, gainSpeed) * dt * this.combo * 0.9;
      // combo decay
      if (this.comboTimer > 0) {
        this.comboTimer -= dt;
        if (this.comboTimer <= 0) {
          this.comboTimer = 0;
          if (this.combo > 1) {
            this.combo = 1;
            engine.onCombo?.(1, null);
          }
        }
      }
    }
    this._prevDist = curDist;

    // ---- spawning (escalates with distance) ----
    if (this.alive) {
      this.spawnTimer -= dt;
      if (this.spawnTimer <= 0) {
        this._spawnAt();
        const difficulty = clamp(this.distance / 5200, 0, 1);
        this.spawnInterval = 1.18 - difficulty * 0.74; // 1.18s → 0.44s
        this.spawnTimer = this.spawnInterval * (0.82 + Math.random() * 0.36);
      }
    } else if (this.crashTime >= 0) {
      this.crashTime += dt;
      if (this.crashTime >= 0.5 && !this.resultSent) {
        this.resultSent = true;
        engine.finishRun(this.getResult());
        return;
      }
    }

    const traffic = this.traffic;
    const pS = Number.isFinite(p.trackS) ? p.trackS : 0;
    const pU = Number.isFinite(p.trackU) ? p.trackU : 0;
    // Previous-step player transform for swept capsule/OBB contact resolution.
    const prevP = { x: p._px ?? p.pos.x, z: p._pz ?? p.pos.z, h: p._ph ?? p.heading };
    for (let i = traffic.length - 1; i >= 0; i--) {
      const t = traffic[i];
      const prevTx = t.x;
      const prevTz = t.z;
      const prevTh = t.heading || 0;

      // lane-change decision
      t.changeTimer -= dt;
      if (t.changeTimer <= 0 && !t.hit) {
        t.changeTimer = 3.2 + Math.random() * 6.5;
        if (Math.random() < 0.42) {
          const dir = Math.random() < 0.5 ? -1 : 1;
          const nl = t.lane + dir;
          if (nl >= 0 && nl < 4 && this._laneFreeForChange(t, nl)) t.lane = nl;
        }
      }

      // follow slower traffic ahead in the same lane
      const ahead = this._carAhead(t);
      t.braking = !!ahead;
      const targetSpeed = ahead ? Math.max(6, ahead.speed - 2.5) : t.baseSpeed;
      t.speed = damp(t.speed, targetSpeed, ahead ? 3.2 : 1.4, dt);

      // lateral slide toward the committed lane
      const targetU = ROAD.LANES[t.lane];
      const prevU = t.u;
      t.u = damp(t.u, targetU, 2.5, dt);
      const vu = (t.u - prevU) / Math.max(dt, 1e-4);

      // advance along the loop and project back to world space
      t.s = track.wrapS(t.s + t.speed * dt);
      const fr = track.poseAt(t.s, t.u, 0, _pose);
      t.x = fr.x;
      t.y = fr.y;
      t.z = fr.z;
      t.nx = fr.nx;
      t.ny = fr.ny;
      t.nz = fr.nz;
      t.heading = fr.yaw + clamp(Math.atan2(vu, Math.max(6, t.speed)), -0.32, 0.32);

      // cull far behind / far ahead (shortest signed arc from player)
      const ds = track.deltaS(pS, t.s);
      if (ds < -46 || ds > 350) {
        traffic.splice(i, 1);
        continue;
      }

      // ---- collision with player: OBB SAT + swept sub-steps + impulse response ----
      const dx = t.x - p.pos.x;
      const dz = t.z - p.pos.z;
      const adx = Math.abs(dx);
      const adz = Math.abs(dz);
      const adU = Math.abs(t.u - pU);
      // Broad-phase reject (world boxes + track-space corridor), then exact
      // oriented-box contact in world space.
      if (
        this.alive &&
        adx < t.halfW + p.halfWidth + 2.6 &&
        adz < t.halfL + p.halfLength + 3.2 &&
        adU < t.halfW + p.halfWidth + 2.6 &&
        Math.abs(ds) < 40
      ) {
        const speedBefore = p.speed;
        const res = resolveTrafficContact(p, t, {
          prevA: prevP,
          prevT: { x: prevTx, z: prevTz, h: prevTh },
          restitution: 0.08,
        });
        if (res) {
          const speedDelta = speedBefore - t.speed;
          const closing = Math.max(res.closingSpeed, Math.abs(speedDelta));
          // Takedown threshold from real closing speed + impulse, not a teleport splice.
          const takedown = p.onGround && closing > 4.2 && speedDelta > 2.5 && (p.boostActive || closing > 13);
          if (takedown) {
            this.takedowns++;
            this.combo = Math.min(8, this.combo + 1);
            this.maxCombo = Math.max(this.maxCombo, this.combo);
            this.comboTimer = 3.6;
            this.bonus += 500;
            p.nitro = Math.min(p.nitroCap, p.nitro + 0.24);
            // Smash-through: finite forward impulse + short overboost instead of losing all speed.
            applyShockwave(p, 0.5, 0.7);
            engine.triggerHitStop(0.085);
            engine.triggerShake(0.48, Math.sign(res.nx || dx || 1) * 0.8, -0.4);
            engine.audio?.sfx('takedown');
            engine.onCombo?.(this.combo, 'TAKEDOWN');
            traffic.splice(i, 1);
            continue;
          } else {
            // ---- crash: impulse already bounced the car; add crash scrub + yaw spin ----
            this.alive = false;
            this.crashTime = 0;
            this.combo = 1;
            this.comboTimer = 0;
            const scrub = Math.max(0, p.speed) * 0.55;
            p.applyImpulse(-scrub, 0, (res.nx >= 0 ? -1 : 1) * 1.15);
            p.boostActive = false;
            p.boostTimer = 0;
            p.shockwave = 0;
            p.drifting = false;
            t.hit = true;
            t.baseSpeed = Math.min(t.baseSpeed, 7);
            t.speed *= 0.55;
            engine.triggerHitStop(0.24);
            engine.triggerSlowMo?.(0.5);
            engine.triggerShake(1.0, Math.sign(res.nx || dx || 1) * 1.0, -0.7);
            engine.audio?.sfx('crash');
            engine.onCombo?.(1, 'WRECKED');
            continue;
          }
        }
      }

      // ---- near miss: traffic just crossed behind the player, one lane over ----
      if (this.alive && !t.nearMissed && t.prevDs > 0 && ds <= 0 && p.speed > 12) {
        if (adU >= t.halfW + 0.6 && adU < 6.3) {
          t.nearMissed = true;
          this.nearMisses++;
          this.combo = Math.min(8, this.combo + 1);
          this.maxCombo = Math.max(this.maxCombo, this.combo);
          this.comboTimer = 3.4;
          this.bonus += 35 * this.combo;
          p.nitro = Math.min(p.nitroCap, p.nitro + 0.1);
          engine.audio?.sfx('nearmiss');
          engine.triggerShake(0.06, 0, 0);
          engine.onCombo?.(this.combo, 'NEAR MISS');
        }
      }
      t.prevDs = ds;
    }
  }

  getScore() {
    return Math.floor(this.baseScore + this.bonus);
  }

  getResult() {
    return {
      mode: 'endless',
      score: this.getScore(),
      distance: Math.floor(this.distance),
      takedowns: this.takedowns,
      nearMisses: this.nearMisses,
      maxCombo: this.maxCombo,
      duration: this.duration,
    };
  }

  getHud() {
    return {
      kind: 'endless',
      score: this.getScore(),
      distance: Math.floor(this.distance),
      combo: this.combo,
      comboTimer: this.comboTimer,
      takedowns: this.takedowns,
      nearMisses: this.nearMisses,
      alive: this.alive,
    };
  }

  getRadar() {
    const track = this.track || this.engine.track;
    const p = this.engine.playerVehicle;
    if (!track) return [];
    const pS = Number.isFinite(p.trackS) ? p.trackS : 0;
    const pU = Number.isFinite(p.trackU) ? p.trackU : 0;
    return this.traffic.map((t) => ({
      kind: 'traffic',
      u: t.u - pU,
      ds: track.deltaS(pS, t.s),
      color: t.color,
    }));
  }

  dispose() {
    this.traffic.length = 0;
  }
}
