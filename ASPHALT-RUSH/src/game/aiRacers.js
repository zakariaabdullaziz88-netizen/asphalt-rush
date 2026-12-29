// AI rival driver logic on real 3D circuits (track space: arc length s + lateral
// offset u from the centreline, +u = left):
//  - lane-based racing line (offset lanes on top of a gentle arc-length wave)
//  - curvature probes over the full braking horizon from the track's own
//    geometry -> real braking zones for hairpins, S-bends and sweepers
//  - pure-pursuit steering toward a world-space lookahead point computed from
//    track.poseAt, normalised to the car's grip-limited lock
//  - apex bias toward the inside of the upcoming bend (signed by road curvature)
//  - progress-gap rubber banding that decays to zero near the finish line
//  - lane-change overtaking with free-gap checks, following-distance braking
//  - occasional nitro bursts on straights when clear
import { ROAD, clamp } from './constants.js';
import { TRACK_LENGTH } from './constants.js';
import { getTopSpeed, SURFACES } from './physics.js';

// Lane geometry: parallel lanes at 2.6 m steps from the racing line (cars are
// 1.9 m wide, so adjacent lanes leave a 0.7 m gap).
export const LANE_SPACE = 2.6;
export const LANE_LIMIT = 5.2;
const GRAVITY = 9.81;
const DRIVE_LIMIT = ROAD.DRIVE_HALF_WIDTH - 1.1;

const _pt = {}; // scratch pose for lookahead / probes

function wrapAngle(a) {
  return Math.atan2(Math.sin(a), Math.cos(a));
}

export class AIRacer {
  constructor(car, index, stats) {
    this.car = car;
    this.index = index;
    this.stats = stats || car;
    this.vehicle = null;
    this.mesh = null;
    this.track = null; // Circuit track reference (set by the race mode)
    this.name = '';
    this.color = car.color;
    this.pace = 0.86 + (index % 7) * 0.011; // 0.86 .. 0.926 base pace
    this.finished = false;
    this.finishTime = null;
    this.progress = 0;
    this.state = 'racing';
    this.nitroBurst = 0;
    this.nitroCooldown = 2 + index * 0.9;
    this.stuckTime = 0;
    this.padCooldown = 0;
    this.wobblePhase = index * 1.73;
    this.hitStun = 0;
    this.takedownCd = 0;
    this.bumpT = 0;
    this.bumpPush = 0; // lateral (u-space) direction to step away from a contact
    // Lane state: baseLane is the preferred lane offset (m, + = left),
    // laneTarget where it is heading.
    this.startU = 0;
    this.baseLane = 0;
    this.laneTarget = 0;
    this.laneOffset = 0;
    this.laneThink = 0;
    this.laneCd = 0;
    this.avoid = 0;
    this.apexBias = 0;
    this._steerCmd = 0;
    this.needsReset = false;
  }
}

// Gentle arc-length racing-line wave (lateral metres). Two long sweepers plus a
// drivable slalom, sampled by arc length s so it works on any map layout.
const SLALOM_AMP = 0.85;
const SLALOM_FREQ = 0.03;
const SWEEP_A_AMP = 1.1;
const SWEEP_A_FREQ = 0.0019;
const SWEEP_B_AMP = 0.4;
const SWEEP_B_FREQ = 0.0047;

/** Racing line offset (m, + = left) for arc length s. */
export function racingLineX(s) {
  return (
    Math.sin(s * SWEEP_A_FREQ) * SWEEP_A_AMP +
    Math.sin(s * SWEEP_B_FREQ + 0.8) * SWEEP_B_AMP +
    Math.sin(s * SLALOM_FREQ) * SLALOM_AMP
  );
}

/** First derivative du/ds of the racing line. */
export function racingLineSlope(s) {
  return (
    Math.cos(s * SWEEP_A_FREQ) * SWEEP_A_AMP * SWEEP_A_FREQ +
    Math.cos(s * SWEEP_B_FREQ + 0.8) * SWEEP_B_AMP * SWEEP_B_FREQ +
    Math.cos(s * SLALOM_FREQ) * SLALOM_AMP * SLALOM_FREQ
  );
}

/** Signed curvature of the racing line at s (1/m). */
export function racingLineCurvature(s) {
  const d1 = racingLineSlope(s);
  const d2 =
    -Math.sin(s * SWEEP_A_FREQ) * SWEEP_A_AMP * SWEEP_A_FREQ * SWEEP_A_FREQ -
    Math.sin(s * SWEEP_B_FREQ + 0.8) * SWEEP_B_AMP * SWEEP_B_FREQ * SWEEP_B_FREQ -
    Math.sin(s * SLALOM_FREQ) * SLALOM_AMP * SLALOM_FREQ * SLALOM_FREQ;
  return d2 / Math.pow(1 + d1 * d1, 1.5);
}

/**
 * Grip-limited lateral acceleration available to a car at its current surface
 * grip and handling stat. Mirrors the vehicle dynamics' tyre model.
 */
function gripLatAccel(v, handling) {
  const surf = clamp(v.surfaceGrip ?? 1, 0.3, 1.2);
  return (1.28 + handling * 0.34) * GRAVITY * (0.55 + surf * 0.45);
}

function steerLimitFor(v, handling) {
  const L = v.wheelbase || 2.6;
  const sp = Math.abs(v.speed);
  const steerGrip = (gripLatAccel(v, handling) * L) / Math.max(9, sp * sp);
  const steerMax = Math.min(0.56, steerGrip * 1.45);
  return Math.max(0.004, steerMax * (0.86 + handling * 0.22) * (v.onGround === false ? 0.5 : 1));
}

/**
 * Pure-pursuit steering toward the road point at arc length `v.trackS + lookDist`
 * and lateral offset `desiredU` (+ = left of centreline).
 *
 * The lookahead target is projected from the actual 3D track frame, so the same
 * controller naturally steers through 90° corners, hairpins and S-bends. Path
 * curvature request kappa = 2 sin(alpha) / chord converts to a front steer angle
 * atan(L * kappa), normalised by the grip-limited lock. Sideslip compensation
 * (heading aimed at path heading - beta) and a cap at the tyres' lateral limit
 * keep a 230 km/h rival out of the guardrail.
 */
export function purePursuitSteer(v, track, desiredU, lookDist, handling) {
  const look = Math.max(6, lookDist);
  const s0 = Number.isFinite(v.trackS) ? v.trackS : 0;
  const p = track.poseAt(s0 + look, desiredU, 0, _pt);
  const dx = p.x - v.pos.x;
  const dz = p.z - v.pos.z;
  // Chord length (always > 0 on a closed loop; 2R sin(look/2R) on tight bends).
  const dist = Math.max(4, Math.hypot(dx, dz) || look);
  const tLook = look / Math.max(10, Math.abs(v.speed));
  const beta = Math.atan2(v.lateral || 0, Math.max(5, Math.abs(v.speed)));
  const targetHeading = Math.atan2(dx, dz);
  // Predict heading over the lookahead time for yaw damping.
  const headingPred = (v.heading || 0) + (v.yawRate || 0) * tLook * 0.6;
  let alpha = wrapAngle(targetHeading - beta - headingPred);
  alpha = clamp(alpha, -1.1, 1.1);
  let kappa = (2 * Math.sin(alpha)) / dist;
  // Cap at ~1.12x the tyres' steady-state lateral limit: enough overshoot to
  // pull a lateral error back in, far short of pinning the wheel at full lock.
  const sp = Math.abs(v.speed);
  const kMax = (gripLatAccel(v, handling) * 1.12) / Math.max(90, sp * sp);
  kappa = clamp(kappa, -kMax, kMax);
  const L = v.wheelbase || 2.6;
  const wantAngle = Math.atan(L * kappa);
  return clamp(wantAngle / steerLimitFor(v, handling), -1, 1);
}

/**
 * Compute AI input for one fixed step.
 * @param {AIRacer} ai
 * @param {object} ctx { track, playerProgress, racers: Vehicle[], finishZ?, laps?, trackLength?, raceTime }
 * @param {number} dt
 */
export function updateAI(ai, ctx, dt) {
  const v = ai.vehicle;
  const track = ctx.track || ai.track;
  if (!track) {
    return { throttle: 0.4, brake: 0, steer: 0, drift: false, nitro: false, slipstream: false };
  }
  ai.track = track;
  const limit = DRIVE_LIMIT;
  const handling = clamp(v.stats?.handling ?? 0.6, 0.05, 1.2);
  const s = Number.isFinite(v.trackS) ? v.trackS : 0;
  const u = Number.isFinite(v.trackU) ? v.trackU : 0;
  const yawRoad = Number.isFinite(v.trackYaw) ? v.trackYaw : track.frameAt(s).yaw;

  // ---- rubber banding by progress gap, faded out approaching the finish line ----
  const gap = (ctx.playerProgress ?? 0) - ai.progress; // + = AI behind player
  const finishZ =
    ctx.finishZ ?? (ctx.laps && ctx.trackLength ? ctx.laps * ctx.trackLength : Infinity);
  const remain = Math.max(0, finishZ - ai.progress);
  // Full rubber band with > 360 m to go, linearly decayed to 0 at the line so
  // the closing laps are decided purely by pace and track position.
  const bandDecay = Number.isFinite(finishZ) ? clamp(remain / 360, 0, 1) : 1;
  const band = clamp(gap / 260, -1, 1);
  const bandMul = 1 + (band * 0.085 - (gap < -420 ? -0.02 : 0)) * bandDecay;
  const pace = ai.pace * bandMul;

  const others = ctx.racers || [];
  let nearestAhead = Infinity;
  for (let i = 0; i < others.length; i++) {
    const o = others[i];
    if (o === v) continue;
    const ds = track.deltaS(s, o.trackS);
    const du = o.trackU - u;
    if (ds > 1 && ds < nearestAhead && Math.abs(du) < 2.5) nearestAhead = ds;
  }

  const topNoBoost = getTopSpeed(v.stats) * pace;

  // ---- forward sensor sweep along the actual circuit geometry ----
  // Curvature samples along the loop over the whole braking horizon give the
  // grip-limited corner speed; each sample is paired with the road surface at
  // that (s, lane) point (wet puddles = 0.8x grip, banked corners add grip).
  // A corner with limit v_c at distance d caps the current speed at
  // sqrt(v_c^2 + 2 a_b d): the classic braking-distance curve.
  const speedAbs = Math.max(8, Math.abs(v.speed));
  let kappaNear = 0; // peak curvature over the next ~20 m (lane-change window)
  let cornerLimit = Infinity;
  const tireG = 1.28 + handling * 0.34;
  const aBrake = 8.4; // m/s^2, comfortably inside tyre grip for every car class
  const horizon = Math.min(170, 14 + (speedAbs * speedAbs) / (2 * aBrake));
  for (let d = 4; d <= horizon; d += 4) {
    const sd = s + d;
    const k = Math.abs(track.kappaAt(sd));
    if (d <= 22 && k > kappaNear) kappaNear = k;
    if (k < 1e-4) continue;
    const probeU = clamp(racingLineX(sd) + ai.laneOffset, -limit, limit);
    const pt = track.poseAt(sd, probeU, 0, _pt);
    const surf = SURFACES[track.surfaceKindAt(pt.x, pt.z)] || SURFACES.dry;
    const bankBonus = 1 + Math.min(0.22, Math.abs(track.bankAt(sd)) * 0.9);
    // 0.85 of the surface's peak lateral grip leaves margin for transients.
    const aLat = tireG * GRAVITY * surf.grip * bankBonus * 0.85;
    const cs = Math.sqrt(aLat / k);
    const allow = Math.sqrt(cs * cs + 2 * aBrake * Math.max(0, d - 6));
    if (allow < cornerLimit) cornerLimit = allow;
  }
  // A car sitting in an outer lane has less room before the rail, so cap its
  // corner speed lower: it must brake earlier and be back toward the centre
  // before the bend. At |laneOffset| = LANE_LIMIT the cap is ~55% of nominal.
  const lanePenalty = clamp(Math.abs(ai.laneOffset) / LANE_LIMIT, 0, 1);
  cornerLimit = cornerLimit === Infinity ? Infinity : cornerLimit * (1 - 0.45 * lanePenalty);

  // ---- nitro bursts on clear straights when behind / mid-race ----
  const nitroRoadClear = cornerLimit > topNoBoost * 0.94;
  ai.nitroCooldown -= dt;
  if (ai.nitroBurst > 0) {
    ai.nitroBurst -= dt;
    if (cornerLimit < topNoBoost * 0.86) ai.nitroBurst = 0;
  } else if (ai.nitroCooldown <= 0 && v.nitro > 0.45 && gap > -80 && remain > 240 && nearestAhead > 26 && nitroRoadClear) {
    // Probability is per second (scaled by dt), not per frame.
    if (Math.random() < (0.06 + (band > 0.2 ? 0.06 * bandDecay : 0)) * dt) {
      ai.nitroBurst = 1.4 + Math.random() * 1.1;
      ai.nitroCooldown = 5 + Math.random() * 6;
    }
  }
  const useNitro = ai.nitroBurst > 0 && v.nitro > 0.08 && nearestAhead > 20 && cornerLimit > topNoBoost * 0.86;

  const top = getTopSpeed(v.stats) * pace * (useNitro ? 1.22 : 1);
  // Do not let rubber-band catch-up push a rival past the hard vehicle clamp.
  let targetTop = Math.min(top, 112);
  const targetTopNoBoost = Math.min(topNoBoost, 108);
  if (cornerLimit < targetTop) targetTop = Math.max(cornerLimit, 18);

  // ---- launch phase: hold the grid lane until clear of the start pack ----
  // trackDist starts at the grid slot distance (rivals ahead of the player).
  const raceTime = ctx.raceTime ?? 0;
  const gridDist = Number.isFinite(v.trackDist) ? v.trackDist : 0;
  const launch = clamp(1 - (gridDist - 46) / 38, 0, 1) * clamp((5.4 - raceTime) / 2.4, 0, 1);

  // ---- lane management / overtaking (only once the pack has spread) ----
  const laneClear = (off, back, ahead) => {
    for (const o of others) {
      if (o === v) continue;
      const ods = track.deltaS(s, o.trackS);
      if (ods < -back || ods > ahead) continue;
      const curOff = o.trackU - racingLineX(o.trackS);
      const oai = o._ai || null;
      const tgt = oai ? oai.laneTarget : curOff;
      const av = oai ? oai.avoid : 0;
      if (Math.abs(curOff - off) < 2.35) return false;
      if (Math.abs(tgt + av - off) < 2.35) return false;
    }
    return true;
  };
  ai.laneCd = Math.max(0, (ai.laneCd || 0) - dt);
  const aLatAvail = gripLatAccel(v, handling);
  const straightAhead = speedAbs * speedAbs * kappaNear < 0.68 * aLatAvail;
  const steerLoad = clamp((Math.abs(ai._steerCmd || 0) - 0.3) / 0.4, 0, 1);
  const calm = steerLoad < 0.6;
  ai.laneThink -= dt;
  if (launch < 0.6 && ai.laneThink <= 0) {
    ai.laneThink = 0.2;
    // Nearest car ahead in our corridor.
    let block = null;
    for (let i = 0; i < others.length; i++) {
      const o = others[i];
      if (o === v) continue;
      const ds = track.deltaS(s, o.trackS);
      const du = o.trackU - u;
      if (ds > 1.5 && ds < Math.min(52, 12 + speedAbs * 0.55) && Math.abs(du) < 2.1) {
        if (!block || ds < block.ds) block = { o, ds, du };
      }
    }
    if (block) {
      const closing = v.speed - (block.o.speed ?? 0);
      const urgent = block.ds < 12 && closing > 2.5 && block.ds / closing < 2.6;
      if ((closing > 0.8 || block.ds < 10) && calm && ((straightAhead && ai.laneCd <= 0) || (urgent && ai.laneCd <= 0))) {
        const pref = block.du >= 0 ? -1 : 1;
        const candidates = [
          ai.laneTarget + pref * LANE_SPACE,
          ai.laneTarget - pref * LANE_SPACE,
          ai.laneTarget + pref * 2 * LANE_SPACE,
          ai.laneTarget - pref * 2 * LANE_SPACE,
        ];
        for (const off of candidates) {
          if (Math.abs(off) > LANE_LIMIT + 0.01) continue;
          // In a bend (not urgent) stay on the inner lanes where there is room.
          if (!straightAhead && Math.abs(off) > LANE_SPACE + 0.01) continue;
          if (Math.abs(off - ai.laneTarget) < 0.01) continue;
          if (laneClear(off, 14, 32)) {
            ai.laneTarget = off;
            ai.laneCd = 2.0;
            break;
          }
        }
      }
    } else if (straightAhead && calm && ai.laneCd <= 0 && Math.abs(ai.laneTarget - ai.baseLane) > 0.01) {
      // Drift back to the base lane only when it is completely clear.
      if (laneClear(ai.baseLane, 14, 26)) {
        ai.laneTarget = ai.baseLane;
        ai.laneCd = 1.4;
      }
    }
  }
  // In a bend, never sit in an outer lane: pull the target back toward the
  // centre quickly so there is room on both sides of the car before the rail.
  const approachingCorner = Number.isFinite(cornerLimit) && cornerLimit < speedAbs * 0.95;
  const fastPull = 6.0;
  if ((!straightAhead || approachingCorner) && Math.abs(ai.laneTarget) > LANE_SPACE + 0.05) {
    const dir = -Math.sign(ai.laneTarget);
    ai.laneTarget += dir * Math.min(fastPull * dt, Math.abs(ai.laneTarget) - LANE_SPACE);
    if (Math.abs(ai.laneTarget) < LANE_SPACE + 0.05) ai.laneTarget = dir * LANE_SPACE;
  }
  if ((!straightAhead || approachingCorner) && Math.abs(ai.laneOffset) > LANE_SPACE + 0.15) {
    const oDir = -Math.sign(ai.laneOffset);
    ai.laneOffset += oDir * Math.min(fastPull * dt, Math.abs(ai.laneOffset) - LANE_SPACE);
  }
  // Lateral lane shifts: 1.25 m/s on straights, 0.8 m/s in a bend, throttled
  // down while the wheel is loaded (still finishing a shift already started).
  const laneRate = (straightAhead ? 1.25 : 0.8) * (1 - 0.8 * steerLoad);
  ai.laneOffset += clamp(ai.laneTarget - ai.laneOffset, -laneRate * dt, laneRate * dt);

  // ---- lookahead point: racing line + lane offset + apex bias ----
  const lookDist = clamp(9 + speedAbs * 0.36, 13, 42);
  const lineAhead = racingLineX(s + lookDist);
  // Apex bias: cut toward the inside of the upcoming bend. Road curvature is
  // positive for left-handers (+u is left), so the apex offset carries the
  // same sign as kappa. Sampled slightly further ahead and slew-rate limited so
  // a left-right transition never snaps the steering target.
  const apexTarget = clamp(track.kappaAt(s + lookDist + 6) * 190, -2.2, 2.2);
  const apexNow = ai.apexBias || 0;
  ai.apexBias = apexNow + clamp(apexTarget - apexNow, -0.9 * dt, 0.9 * dt);
  const apexBias = ai.apexBias;
  const laneU = lineAhead + ai.laneOffset + apexBias;
  // During launch, blend from the grid slot toward the lane target.
  let desiredU = laneU + (ai.startU * 0.92 - laneU) * launch;

  // ---- following distance + side-by-side nudge ----
  let brake = 0;
  let avoidShift = 0;
  if (launch < 0.98) {
    for (let i = 0; i < others.length; i++) {
      const o = others[i];
      if (o === v) continue;
      const ds = track.deltaS(s, o.trackS);
      const du = o.trackU - u;
      // Close alongside: lean away gently to open a gap (at most 0.8 m).
      if (Math.abs(ds) < 5.5 && Math.abs(du) < 2.45) {
        const dir = du === 0 ? (ai.index % 2 === 0 ? -1 : 1) : -Math.sign(du);
        avoidShift += dir * (2.45 - Math.abs(du)) * 0.6 * (1 - Math.abs(ds) / 5.5);
      }
      // Brake if closing on a slower car in our lane corridor.
      if (ds > 1.2 && ds < 34 && Math.abs(du) < 2.05) {
        const closing = v.speed - (o.speed ?? 0);
        if (closing > 0.4 && ds < 6 + closing * 0.85) {
          brake = Math.max(brake, clamp(closing / 7, 0.1, 0.8));
        } else if (ds < 10) {
          brake = Math.max(brake, 0.14);
        }
      }
    }
  }
  avoidShift = clamp(avoidShift, -0.8, 0.8);
  ai.avoid += clamp(avoidShift - ai.avoid, -1.0 * dt, 1.0 * dt);
  desiredU += ai.avoid;

  // Never aim a high-speed rival within ~2 m of the rail: at 200+ km/h the
  // grip-limited lock is under a degree and the car cannot steer back in time.
  const railMargin = clamp(1.5 + 0.035 * (Math.max(8, Math.abs(v.speed)) - 40), 1.5, 4.0);
  const maxU = limit - railMargin;
  desiredU = clamp(desiredU, -maxU, maxU);

  // ---- steering: pure pursuit toward the lookahead point on the road ----
  // Early rail avoidance: once a rival is near the rail, override the target
  // to aim back inside with real authority (grip-limited lock is tiny at 230).
  const edge = Math.abs(u);
  if (edge > 6.0) {
    const edgeDir = Math.sign(u);
    const edgePush = clamp((edge - 6.0) / (limit - 6.0), 0, 1);
    const centreSeek = -edgeDir * (limit - 1.5);
    desiredU = desiredU * (1 - edgePush * 0.6) + centreSeek * edgePush * 0.6;
    desiredU = clamp(desiredU, -limit, limit);
  }
  let steer = purePursuitSteer(v, track, desiredU, lookDist, handling);
  // Near the road edge, steer back toward the centre instead of hugging the rail.
  if (Math.abs(u) > limit - 0.2 && Math.sign(u) === Math.sign(desiredU - u)) {
    desiredU = Math.sign(u) * (limit - 1.2);
    steer = purePursuitSteer(v, track, desiredU, lookDist, handling);
  }

  // ---- throttle / brake ----
  let throttle = v.speed < targetTop ? 1 : 0.25;
  if (v.speed > targetTop + 0.4) {
    throttle = 0.12;
    const over = v.speed - targetTop;
    brake = Math.max(brake, clamp(0.3 + over * 0.16, 0.3, 1));
  }
  if (v.speed > targetTopNoBoost + 6 && !useNitro) {
    throttle = 0.15;
    brake = Math.max(brake, 0.35);
  }
  // Ease off the power while a big steering correction is underway / sliding.
  const steerDemand = Math.abs(steer);
  if (steerDemand > 0.3 && v.speed > 30) {
    throttle = Math.min(throttle, clamp(1 - (steerDemand - 0.3) * 1.3, 0.4, 1));
  }
  const bodySlip = Math.abs(Math.atan2(v.lateral || 0, Math.max(6, Math.abs(v.speed))));
  if (bodySlip > 0.045 && v.speed > 20) {
    throttle = Math.min(throttle, clamp(1 - (bodySlip - 0.045) * 6, 0.25, 1));
  }
  if (v.escActive) throttle = Math.min(throttle, 0.5);

  // Hard rail guard at speed: counter-steer toward centre and brake when close
  // to the rail and moving outward along the road's lateral axis.
  // Lateral road-space velocity along S = (cos yaw, 0, -sin yaw); + = toward +u.
  const vLatRoad = v.vel.x * Math.cos(yawRoad) - v.vel.z * Math.sin(yawRoad);
  const headingOutward = Math.sign(u || 1) === Math.sign(vLatRoad || 1);
  if ((edge > 7.0 || (edge > 6.0 && headingOutward && speedAbs > 45)) && speedAbs > 20) {
    const rdir = Math.sign(u || 1);
    const rpush = clamp((edge - 6.0) / (limit - 6.0), 0, 1);
    steer = -rdir * clamp(rpush * 1.2, 0, 1);
    brake = Math.max(brake, rpush * 0.6);
    throttle = 0;
  }

  // stuck recovery: power out toward center, reverse if facing a wall, and if
  // still pinned after ~2.4 s flag for a track-side reset (handled by the mode).
  ai.needsReset = false;
  if (v.gear === -1 || v.speed < -0.5) {
    // Rolling backwards in R: full throttle is the brake that stops the roll
    // and selects 1st gear (brake would just add reverse drive).
    return { throttle: 1, brake: 0, steer: 0, drift: false, nitro: false, slipstream: false };
  }
  if (v.speed < 5) ai.stuckTime += dt;
  else ai.stuckTime = Math.max(0, ai.stuckTime - dt * 2);
  if (ai.stuckTime > 0.9) {
    throttle = 1;
    brake = 0;
    steer = clamp(-u * 0.25, -1, 1);
    const relH = wrapAngle((v.heading || 0) - yawRoad);
    if (Math.abs(relH) > 0.8) {
      throttle = 0;
      brake = 1;
      steer = clamp(Math.sign(u || 1) * 0.9, -1, 1);
    }
  }
  if (ai.stuckTime > 2.4) {
    ai.needsReset = true;
    return { throttle: 0, brake: 0.6, steer: 0, drift: false, nitro: false, slipstream: false };
  }

  ai._steerCmd = steer;
  return {
    throttle: clamp(throttle, 0, 1),
    brake: clamp(brake, 0, 1),
    steer,
    drift: false,
    nitro: useNitro && brake < 0.25,
    slipstream: false,
  };
}

/**
 * Stabilise a rival that has just been knocked sideways by a collision:
 * brake gently while steering toward the local road direction, then hand
 * control back to the racing AI. `ai.bumpPush` is a lateral (u-space, + = left)
 * push away from the other car so two recovering rivals never merge into the
 * centre line together; the rail always wins.
 */
export function recoverSteer(ai, v) {
  // Rolling backwards (reverse engaged after being punted): in R the "brake"
  // input is reverse throttle, so only full throttle brakes the roll and slots
  // 1st gear. Never send throttle+brake together here.
  if (v.gear === -1 || v.speed < -0.5) {
    return { throttle: 1, brake: 0, steer: 0, drift: false, nitro: false, slipstream: false };
  }
  const track = ai.track;
  if (!track) {
    return { throttle: 0.25, brake: 0, steer: 0, drift: false, nitro: false, slipstream: false };
  }
  const sp = Math.abs(v.speed);
  const s = Number.isFinite(v.trackS) ? v.trackS : 0;
  const u = Number.isFinite(v.trackU) ? v.trackU : 0;
  const beta = Math.atan2(v.lateral || 0, Math.max(5, sp));
  const yawRate = v.yawRate || 0;
  const look = clamp(10 + sp * 0.3, 14, 30);
  const push = clamp(ai.bumpPush || 0, -1, 1);
  let targetU = u + push * 2.8;
  if (Math.abs(u) > 8.6) targetU = Math.sign(u) * 6.8;
  targetU = clamp(targetU, -9.4, 9.4);
  const pt = track.poseAt(s + look, targetU, 0, _pt);
  const travelTarget = Math.atan2(pt.x - v.pos.x, pt.z - v.pos.z);
  const headingTarget = wrapAngle(travelTarget - beta * 0.9);
  const err = wrapAngle(headingTarget - (v.heading || 0));
  // PD on heading with real authority: at 200 km/h the grip-limited lock is
  // only ~1°, so full-scale commands mean "use the tyres to rotate the body
  // back", and the yaw-rate term damps the knock.
  let steer = clamp(err * 5.0 - yawRate * 0.65, -1, 1);
  if (Math.abs(err) < 0.025 && Math.abs(yawRate) < 0.06) steer = 0;
  ai._steerCmd = steer;
  // Lift off while sideways; only squeeze the brakes once mostly straight so
  // a sliding car is not tipped further into a spin.
  const aligned = Math.abs(err) < 0.35;
  let throttle = 0.35;
  let brake = 0;
  if (sp < 3) throttle = 0.65;
  else if (sp < 8) throttle = 0.5;
  else if (!aligned) throttle = 0.12;
  else if (sp > 14) {
    throttle = 0;
    brake = clamp((sp - 12) / 60, 0.05, 0.3);
  }
  return { throttle, brake, steer, drift: false, nitro: false, slipstream: false };
}

/**
 * Cool-down lap for rivals that already crossed the finish line: slow to a
 * cruise and hold their lane on the racing line so they never park in a wall.
 */
export function cruiseAI(ai, dt) {
  const v = ai.vehicle;
  if (v.gear === -1 || v.speed < -0.5) {
    // In R, brake is reverse throttle: full throttle stops the roll and selects 1st.
    return { throttle: 1, brake: 0, steer: 0, drift: false, nitro: false, slipstream: false };
  }
  const track = ai.track;
  if (!track) {
    return { throttle: 0, brake: 0.2, steer: 0, drift: false, nitro: false, slipstream: false };
  }
  const handling = clamp(v.stats?.handling ?? 0.6, 0.05, 1.2);
  const sp = Math.abs(v.speed);
  const s = Number.isFinite(v.trackS) ? v.trackS : 0;
  const u = Number.isFinite(v.trackU) ? v.trackU : 0;
  const yawRoad = Number.isFinite(v.trackYaw) ? v.trackYaw : 0;
  const look = clamp(9 + sp * 0.32, 12, 34);
  ai.laneOffset += clamp(ai.baseLane * 0.75 - ai.laneOffset, -2.0 * dt, 2.0 * dt);
  const desiredU = clamp(racingLineX(s + look) * 0.6 + ai.laneOffset, -7.0, 7.0);
  const steer = purePursuitSteer(v, track, desiredU, look, handling);
  const cruise = 18;
  const headingErr = Math.abs(wrapAngle((v.heading || 0) - yawRoad));
  // Stuck against a barrier after the flag: reverse out (bounded), then reset.
  ai.stuckTime = sp < 2.2 ? (ai.stuckTime || 0) + dt : 0;
  ai.needsReset = ai.stuckTime > 2.4;
  if (sp < 2.2 && headingErr > 0.7 && ai.stuckTime > 0.5) {
    return {
      throttle: 0,
      brake: 1,
      steer: -Math.sign(u || 1) * 0.9,
      drift: false,
      nitro: false,
      slipstream: false,
    };
  }
  // If spun sideways after the flag, straighten up with the recovery controller.
  if (headingErr > 0.35 && sp > 3) {
    const r = recoverSteer(ai, v);
    return { ...r, throttle: 0.15, nitro: false };
  }
  let throttle = 0;
  let brake = 0;
  if (sp < cruise) throttle = clamp((cruise - sp) / 10, 0.12, 0.55);
  else if (sp > cruise + 2) brake = clamp((sp - cruise) / 16, 0.05, 0.6);
  return { throttle, brake, steer, drift: false, nitro: false, slipstream: false };
}

/** Lap derived from unwrapped progress. */
export function lapsFromProgress(progress, laps, trackLength) {
  const len = trackLength || TRACK_LENGTH;
  return Math.max(0, Math.min(laps, Math.floor(Math.max(0, progress) / len)));
}
