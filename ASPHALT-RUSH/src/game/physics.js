// Semi-realistic vehicle dynamics shared by the player, AI rivals and traffic-free runs.
//
// Model overview
//  - Planar rigid body: body-frame longitudinal speed (vx) + lateral slip velocity (vy),
//    yaw rate, and world position integrated every fixed 1/60 s step.
//  - Tires: front/rear axle slip angles (bicycle model) fed through a saturating
//    lateral grip curve (sin(C·atan(B·α))). Peak grip, drift slip threshold, and
//    understeer/oversteer balance come from the handling stat, surface grip and
//    the drift state. Longitudinal force is clamped by the remaining friction
//    ellipse at each axle.
//  - Drivetrain: 6-speed automatic gearbox with per-car ratios derived from top speed,
//    rev limiter, clutch/shift delay, engine braking and torque-driven rear wheel spin.
//  - Load transfer: longitudinal squat/dive and lateral roll shift per-wheel normal
//    loads; those loads drive the grip limits and per-wheel spring compression.
//  - Surface split: dry asphalt / wet puddle / curb / off-road grip + drag sampled at
//    each of the four wheel contacts.
//  - Nitro / shockwaves: finite thrust curves and impulse helpers — nothing teleports.
//  - Barriers: OBB corner collision with impulse + angular bounce (collision.js).
import * as THREE from 'three';
import { ROAD, clamp, damp, smoothstep, isValidNumber } from './constants.js';
import { resolveBarrier, syncWorldFromBody, syncBodyFromWorld } from './collision.js';

export const GEAR_COUNT = 6;
export const REDLINE_RPM = 7600;
export const IDLE_RPM = 900;
export const FINAL_DRIVE = 3.9;
const SHIFT_UP_RPM = 6950;
const SHIFT_DOWN_RPM = 2450;
const SHIFT_TIME = 0.16;
const GRAVITY = 9.81;
// Aero drag per (m/s)^2. Calibrated against the 6th-gear drive force at the
// shift point so the redline-limited 6th-gear equilibrium lands on getTopSpeed();
// nitro (thrust + 0.72× drag) then tops out around ×1.20–1.22 nominal.
const DRAG_K = 0.00067;
// Surface grip / drag factors (surface sampled per wheel contact).
export const SURFACES = {
  dry: { grip: 1.0, drag: 1.0, label: 'DRY' },
  wet: { grip: 0.8, drag: 1.05, label: 'WET' },
  curb: { grip: 0.68, drag: 1.35, label: 'CURB' },
  offroad: { grip: 0.46, drag: 2.7, label: 'OFF-ROAD' },
};

export const getTopSpeed = (stats, boosting = false) => {
  const base = 52 + (stats?.topSpeed ?? 0.5) * 55;
  return base * (boosting ? 1.22 : 1);
};
export const getAccelBase = (stats) => 14 + (stats?.accel ?? 0.5) * 20;
export const getHandling = (stats) => stats?.handling ?? 0.5;
export const getNitroCap = (stats) => 1.0 + (stats?.nitro ?? 0.5) * 0.6;

/** Per-car automatic gear ratios: 1st is fixed, 6th is solved so redline ≈ top speed. */
export function gearRatiosFor(stats, wheelRadius = 0.34) {
  const top = 52 + (stats?.topSpeed ?? 0.5) * 55;
  const redlineWheelOmega = (REDLINE_RPM * Math.PI * 2) / 60;
  const sixth = clamp((redlineWheelOmega * wheelRadius) / Math.max(20, top * FINAL_DRIVE), 0.55, 1.02);
  return [3.35, 2.22, 1.66, 1.31, 1.07, sixth];
}

/** Engine torque shape across the rev range (0.76..1.0). */
function torqueCurve(rpm) {
  const x = clamp((rpm - IDLE_RPM) / (REDLINE_RPM - IDLE_RPM), 0, 1);
  return 0.7 + 0.3 * Math.sin(Math.PI * clamp(x * 0.78 + 0.16, 0, 1));
}

/** Normalised lateral tire curve: peaks (1.0) at ~8.2° slip, then gently falls off
 *  to ~0.77 of peak at very large slip angles (progressive breakaway, no lock-up). */
function tireCurve(alpha) {
  return Math.sin(1.45 * Math.atan(13.1 * alpha));
}

/** Deterministic puddle field (matches the aesthetic wet-asphalt look: broad wet patches, not the whole road). */
export function wetnessAt(x, z) {
  const a = Math.sin(z * 0.027 + Math.sin(x * 0.43 + 1.2) * 1.75);
  const b = Math.sin(z * 0.0117 + 2.1 + x * 0.12);
  const c = Math.sin(z * 0.071 - 0.4 + x * 0.19);
  return a * 0.55 + b * 0.3 + c * 0.15;
}

/** Classify one contact patch. */
export function surfaceAt(x, z) {
  const ax = Math.abs(x);
  // Curb band (visual curb spans 10.9..11.5); beyond it is the off-road gutter before the rail.
  if (ax > 11.56) return 'offroad';
  if (ax > 10.72) return 'curb';
  if (wetnessAt(x, z) > 0.36) return 'wet';
  return 'dry';
}

export class Vehicle {
  constructor(stats, dims = null) {
    this.stats = stats || { topSpeed: 0.55, accel: 0.6, handling: 0.75, nitro: 0.5 };
    this.pos = new THREE.Vector3(0, 0, 0);
    this.vel = new THREE.Vector3(0, 0, 0);
    this.maxLateral = ROAD.DRIVE_HALF_WIDTH;
    this.setDimensions(dims || {});
    this.reset(0, 0, 0);
  }

  /** Car silhouette dimensions for collision, wheel contacts and inertia. */
  setDimensions(dims = {}) {
    const width = dims.width || 1.86;
    const length = dims.length || 4.3;
    const wheelbase = dims.wheelbase || length * 0.62;
    this.halfWidth = width * 0.5;
    this.halfLength = length * 0.5;
    this.wheelbase = wheelbase;
    this.wheelRadius = dims.wheelRadius || dims.wheelR || 0.34;
    this.frontAxle = wheelbase * 0.5;
    this.rearAxle = wheelbase * 0.5;
    this.trackHalf = width * 0.43;
    this.cgHeight = dims.cgHeight || (0.36 + length * 0.022);
    this.mass = dims.mass || (960 + width * length * 44); // ~1320 kg for a 4.3×1.86 car
    this.inertia = (this.mass * (length * length + width * width)) / 12;
    return this;
  }

  reset(x = 0, z = 0, heading = 0) {
    this.pos.set(x, 0, z);
    this.vel.set(0, 0, 0);
    this.heading = heading;
    this.yawRate = 0;
    this.speed = 0; // body-frame longitudinal velocity (m/s)
    this.lateral = 0; // body-frame lateral slip velocity (+ = local left)
    this.steerAngle = 0;
    this.steerVisual = 0;
    this.visualYaw = 0;
    this.nitroCap = getNitroCap(this.stats);
    this.nitro = this.nitroCap;
    this.gearRatios = gearRatiosFor(this.stats, this.wheelRadius);
    this.gear = 0; // 0 = N, 1..6, -1 = R
    this.gearLabel = 'N';
    this.rpm = IDLE_RPM;
    this.shiftTimer = 0;
    this.shiftCount = 0;
    this.launchTimer = 0;
    this.driftCharge = 0;
    this.drifting = false;
    this.driftDir = 0;
    this.onGround = true;
    this.airTime = 0;
    this.vy = 0;
    this.boostTimer = 0;
    this.boostActive = false;
    this.shockwave = 0;
    this.braking = false;
    this.longAccel = 0;
    this.latAccel = 0;
    this.speedNorm = 0;
    this.throttleVisual = 0;
    this.wallCd = 0;
    this.distance = 0;
    this.trackTotal = 0;
    this.rpmNorm = IDLE_RPM / REDLINE_RPM;

    // tire / load telemetry
    const staticCorner = (this.mass * GRAVITY) / 4;
    this.wheelLoads = [staticCorner, staticCorner, staticCorner, staticCorner]; // FL, FR, RL, RR
    this.suspension = [0.5, 0.5, 0.5, 0.5];
    this.wheelOmega = [0, 0, 0, 0];
    this.wheelSlip = [0, 0, 0, 0];
    this.wheelSurfaces = ['dry', 'dry', 'dry', 'dry'];
    this.frontSlipAngle = 0;
    this.rearSlipAngle = 0;
    this.frontSlip = 0;
    this.rearSlip = 0;
    this.rearSlipRatio = 0;
    this.frontGrip = 1;
    this.rearGrip = 1;
    this.surface = 'dry';
    this.surfaceGrip = 1;
    this.surfaceDrag = 1;
    this.wetness = 0;
    this.bodyPitch = 0;
    this.bodyRoll = 0;
    this.camber = 0;
    this.engineLoad = 0;

    // previous-step transform for swept collision checks
    this._px = x;
    this._pz = z;
    this._ph = heading;

    // track-space state (set by Track.placeVehicle / Track.updateVehicle)
    this.trackS = 0;
    this.trackU = 0;
    this.trackDist = 0;
    this.trackYaw = heading;
    this.trackSlope = 0;
    this.trackBank = 0;
    this._trackSurf = null;
    this._lastSurface = null;
  }

  /** Apply a finite velocity change in the vehicle's local frame (no teleport). */
  applyImpulse(dvForward = 0, dvLateral = 0, dvYaw = 0) {
    const sh = Math.sin(this.heading || 0);
    const ch = Math.cos(this.heading || 0);
    this.vel.x += sh * dvForward + ch * dvLateral;
    this.vel.z += ch * dvForward - sh * dvLateral;
    this.yawRate = clamp((this.yawRate || 0) + dvYaw, -3.2, 3.2);
    syncBodyFromWorld(this);
  }
}

/** Launch a vehicle into the air (used by jump ramps). */
export function launchVehicle(v, vy = 6) {
  if (!v.onGround) return;
  v.onGround = false;
  v.airTime = 0;
  v.vy = Math.max(2, Math.min(vy, 12));
  v.pos.y = Math.max(v.pos.y, 0.02);
  v.drifting = false;
  v.driftDir = 0;
}

/** Finite nitro / takedown / boost-pad impulse + temporary overboost envelope. */
export function applyShockwave(v, strength = 1, seconds = 1.15) {
  const s = clamp(Number(strength) || 0, 0, 1.6);
  if (!v || s <= 0) return;
  v.applyImpulse(3.4 * s, 0, 0);
  v.boostTimer = Math.max(v.boostTimer || 0, seconds * clamp(s, 0.4, 1.3));
  v.shockwave = Math.max(v.shockwave || 0, clamp(s, 0, 1));
}

/** Run the per-wheel surface probe, camera-friendly smoothing values and tire/gearbox model. */
export function stepVehicle(v, input = {}, dt = 1 / 60, world = null) {
  const events = [];
  if (!v || !Number.isFinite(dt) || dt <= 0) return events;
  dt = Math.min(dt, 0.05);
  // External impulse helpers may have changed vel between steps: keep body values in sync.
  syncBodyFromWorld(v);

  const s = v.stats || {};
  const topSpeed = 52 + (s.topSpeed ?? 0.5) * 55;
  const accelBase = 14 + (s.accel ?? 0.5) * 20;
  const handling = clamp(s.handling ?? 0.5, 0.05, 1.2);
  const braking = clamp(s.braking ?? 0.5, 0.3, 1.2);
  const driftPerf = clamp(s.driftPerformance ?? 0.5, 0.3, 1.2);
  const nitroCap = getNitroCap(s);
  v.nitroCap = nitroCap;
  const r = v.wheelRadius || 0.34;
  const L = v.wheelbase || 2.6;
  const a = v.frontAxle || L * 0.5;
  const b = v.rearAxle || L * 0.5;
  const mass = v.mass || 1250;
  const I = v.inertia || 2600;
  const trackW = Math.max(1.2, (v.trackHalf || 0.8) * 2);
  const hcg = v.cgHeight || 0.45;

  const throttle = clamp(Number(input.throttle) || 0, 0, 1);
  const brake = clamp(Number(input.brake) || 0, 0, 1);
  const steerIn = clamp(Number(input.steer) || 0, -1, 1);
  const wantDrift = !!input.drift;
  const boostFromInput = !!input.nitro && v.nitro > 0.005 && v.onGround;
  const playerSurfGrip = typeof world?.gripAt === 'function' ? world.gripAt : null;
  const trackSurface = typeof world?.getSurfaceAt === 'function' ? world.getSurfaceAt : null;

  // ------------------------------------------------------------ nitro state
  const wasNitro = !!v._nitroInput;
  if (boostFromInput) {
    v.nitro = Math.max(0, v.nitro - dt * 0.34);
    v.boostTimer = Math.max(v.boostTimer || 0, 0.1);
  } else if (v.boostTimer > 0) {
    v.boostTimer = Math.max(0, v.boostTimer - dt);
  }
  v._nitroInput = boostFromInput;
  if (boostFromInput && !wasNitro) events.push('nitro');
  v.boostActive = boostFromInput;
  if (v.shockwave > 0) v.shockwave = Math.max(0, v.shockwave - dt * 1.4);
  const padBoost = !boostFromInput && v.boostTimer > 0.02;
  const boosting = boostFromInput || padBoost;

  // ------------------------------------------------------------ drift state
  const absSpeed = Math.abs(v.speed);
  // Drift is a deliberate handbrake initiation: it should engage reliably at
  // arcade-racing speeds without requiring a perfect full-lock input.
  const canDrift = wantDrift && v.onGround && absSpeed > 10 && Math.abs(steerIn) > 0.08;
  if (canDrift) {
    if (!v.drifting) {
      v.drifting = true;
      v.driftDir = Math.sign(steerIn) || 0;
    }
    v.driftDir = Math.sign(steerIn) || v.driftDir;
    // Drift performance affects how quickly charge builds and how much nitro is banked.
    const driftRate = 0.45 + driftPerf * 0.45;
    v.driftCharge = Math.min(1.25, v.driftCharge + dt * driftRate);
  } else if (v.drifting) {
    if (v.onGround && v.driftCharge > 0.04) {
      const gain = Math.min(v.driftCharge, 1.25) * (0.35 + driftPerf * 0.25);
      v.nitro = Math.min(nitroCap, v.nitro + gain);
      events.push({ type: 'driftBank', amount: gain });
    }
    v.drifting = false;
    v.driftDir = 0;
    v.driftCharge = 0;
  }

  // -------------------------------------------------- per-wheel surface probe
  // Wheel order: FL, FR, RL, RR. Local +X is the vehicle's left.
  const sh0 = Math.sin(v.heading);
  const ch0 = Math.cos(v.heading);
  const localWheels = [
    [v.trackHalf, a], [-v.trackHalf, a], [v.trackHalf, -b], [-v.trackHalf, -b],
  ];
  let gripSum = 0;
  let gripFrontSum = 0;
  let gripRearSum = 0;
  let dragSum = 0;
  let wetSum = 0;
  let worstRank = 0;
  let worstSurf = 'dry';
  const rank = { dry: 0, wet: 1, curb: 2, offroad: 3 };
  for (let i = 0; i < 4; i++) {
    const lx = localWheels[i][0];
    const lz = localWheels[i][1];
    const wx = v.pos.x + lx * ch0 + lz * sh0;
    const wz = v.pos.z - lx * sh0 + lz * ch0;
    let surf = surfaceAt(wx, wz);
    if (playerSurfGrip) {
      const g = playerSurfGrip.call(world, wx, wz);
      if (typeof g === 'string') surf = g;
    }
    const def = SURFACES[surf] || SURFACES.dry;
    v.wheelSurfaces[i] = surf;
    gripSum += def.grip;
    if (i < 2) gripFrontSum += def.grip;
    else gripRearSum += def.grip;
    dragSum += def.drag;
    if (surf === 'wet') wetSum += 1;
    if (rank[surf] > worstRank) {
      worstRank = rank[surf];
      worstSurf = surf;
    }
  }
  const gripFront = gripFrontSum / 2;
  const gripRear = gripRearSum / 2;
  v.frontGrip = gripFront;
  v.rearGrip = gripRear;
  v.surfaceGrip = gripSum / 4;
  v.surfaceDrag = dragSum / 4;
  v.wetness = wetSum / 4;
  v.surface = worstSurf;
  if (worstSurf === 'curb' || worstSurf === 'offroad') {
    // Subtle surface rumble through the chassis at speed.
    v._bump = Math.sin(v.pos.z * 1.9) * 0.012 * clamp(absSpeed / 25, 0, 1);
  } else if (worstSurf === 'wet') {
    v._bump = Math.sin(v.pos.z * 0.7) * 0.003 * clamp(absSpeed / 40, 0, 1);
  } else {
    v._bump = 0;
  }

  // --------------------------------------------------------- steering angle
  // Speed-sensitive lock tied to available lateral grip: the lock shrinks ~1/v²
  // so full steer at high speed asks for ~1.45× the grip-limited yaw (tires
  // reach peak slip and push slightly) instead of demanding impossible yaw
  // rates that would spin the car. Low speed keeps the full ~0.56 rad lock.
  const speedAbs = Math.abs(v.speed);
  const latGripG = (1.28 + handling * 0.34) * GRAVITY * (0.55 + (v.surfaceGrip ?? 1) * 0.45);
  const steerGrip = (latGripG * L) / Math.max(9, speedAbs * speedAbs);
  const steerMax = Math.min(0.62, steerGrip * (1.62 + (v.drifting ? 0.58 : 0)));
  const steerLimit = steerMax * (0.9 + handling * 0.24) * (v.onGround ? 1 : 0.5);
  const steerTarget = steerIn * steerLimit;
  // Quicker rack response at low speed, calmer at high speed. This makes
  // keyboard/touch steering feel intentional instead of delayed or floaty.
  const steerResponse = (v.drifting ? 18 : 14) + handling * 5;
  v.steerAngle = damp(v.steerAngle, steerTarget, steerResponse, dt);

  // ------------------------------------------------------------- gearbox
  const wheelRpm = (Math.abs(v.speed) / r) * 60 / (2 * Math.PI);
  const gearLabelOf = (g) => (g === 0 ? 'N' : g === -1 ? 'R' : String(g));
  // Neutral / reverse / launch engagement.
  if (v.gear === 0) {
    if (throttle > 0.05) {
      v.gear = 1;
      v.shiftTimer = 0.045;
      v.launchTimer = 0.25;
      events.push({ type: 'gear', gear: 1 });
    } else if (brake > 0.05 && v.speed < 0.35) {
      v.gear = -1;
      v.shiftTimer = 0.06;
      events.push({ type: 'gear', gear: -1 });
    }
  } else if (v.gear === -1) {
    if (throttle > 0.05 && v.speed > -0.6) {
      v.gear = 1;
      v.shiftTimer = 0.09;
      events.push({ type: 'gear', gear: 1 });
    } else if (v.speed > -0.25 && brake <= 0.05 && throttle <= 0.05) {
      v.gear = 0;
      events.push({ type: 'gear', gear: 0 });
    }
  } else {
    // Forward gears
    if (v.speed < -0.5) {
      v.gear = -1;
      v.shiftTimer = 0.08;
      events.push({ type: 'gear', gear: -1 });
    } else if (v.speed < 0.3 && throttle <= 0.04 && brake <= 0.04) {
      v.gear = 0;
      events.push({ type: 'gear', gear: 0 });
    }
  }
  if (v.shiftTimer > 0) v.shiftTimer = Math.max(0, v.shiftTimer - dt);
  if (v.launchTimer > 0) v.launchTimer = Math.max(0, v.launchTimer - dt);

  if (v.gear >= 1) {
    const ratios = gearRatiosFor(s, r);
    v.gearRatios = ratios;
    const ratioNow = ratios[v.gear - 1];
    const rpmRun = wheelRpm * ratioNow * FINAL_DRIVE;
    if (v.shiftTimer <= 0) {
      if (v.gear < GEAR_COUNT && rpmRun > SHIFT_UP_RPM + throttle * 180 && v.speed > 2.5) {
        v.gear++;
        v.shiftTimer = SHIFT_TIME;
        v.shiftCount++;
        events.push({ type: 'shift', gear: v.gear, up: true });
      } else if (v.gear > 1 && rpmRun < SHIFT_DOWN_RPM && v.speed > 1) {
        v.gear--;
        v.shiftTimer = 0.12;
        v.shiftCount++;
        events.push({ type: 'shift', gear: v.gear, up: false });
      } else if (v.gear > 1 && throttle > 0.85 && rpmRun < 3600 && v.speed > 1) {
        // Skip a gear under hard acceleration (e.g. after a heavy hit).
        v.gear = Math.max(1, v.gear - 1);
        v.shiftTimer = 0.1;
        events.push({ type: 'shift', gear: v.gear, up: false });
      }
    }
  }

  // Engine speed (rpm) target.
  let rpmTarget = IDLE_RPM;
  if (v.gear === 0) {
    rpmTarget = IDLE_RPM + throttle * 2600;
  } else if (v.gear === -1) {
    const revRatio = v.gearRatios[0] * 0.82;
    rpmTarget = IDLE_RPM + Math.abs(v.speed) / r * revRatio * FINAL_DRIVE * 60 / (2 * Math.PI);
    rpmTarget = Math.max(rpmTarget, IDLE_RPM + brake * 1500 * clamp(1 - Math.abs(v.speed) / 16, 0, 1));
  } else {
    const ratioNow = v.gearRatios[v.gear - 1];
    const rpmRun = wheelRpm * ratioNow * FINAL_DRIVE;
    if (v.shiftTimer > 0) {
      rpmTarget = IDLE_RPM + throttle * 900 + rpmRun * 0.3;
    } else {
      const launchRpm = IDLE_RPM + throttle * (1600 + 1800 * clamp(Math.abs(v.speed) / 18, 0, 1));
      rpmTarget = Math.max(rpmRun, launchRpm);
    }
  }
  v.rpm = damp(v.rpm, clamp(rpmTarget, IDLE_RPM, REDLINE_RPM + 420), 11, dt);
  v.rpmNorm = clamp(v.rpm / REDLINE_RPM, 0, 1.12);
  v.gearLabel = gearLabelOf(v.gear);

  // ----------------------------------------------------- tire normal loads
  const downforceK = 0.0005 + handling * 0.00024;
  const FzTotal = mass * (GRAVITY + downforceK * v.speed * v.speed);
  let Fz = v.wheelLoads;
  if (!Fz || Fz.length !== 4 || !Number.isFinite(Fz[0])) {
    Fz = [FzTotal / 4, FzTotal / 4, FzTotal / 4, FzTotal / 4];
  }
  const FzFrontAxle = Math.max(Fz[0] + Fz[1], mass * GRAVITY * 0.1);
  const FzRearAxle = Math.max(Fz[2] + Fz[3], mass * GRAVITY * 0.1);

  // ---------------------------------------------------------- tire lateral
  const vx = v.speed;
  const vy = v.lateral;
  const yaw = v.yawRate || 0;
  const tireMu = 1.28 + handling * 0.34;
  const muF = tireMu * gripFront * (0.95 + handling * 0.11);
  const muR = tireMu * gripRear * (1.02 - handling * 0.04) * (v.drifting ? 0.62 : 1);
  let alphaF = 0;
  let alphaR = 0;
  let Fyf = 0;
  let Fyr = 0;
  const forward = vx > 0.25;
  if (v.onGround && forward) {
    const slipDen = Math.max(vx, 1.6);
    const blend = smoothstep(0.25, 3.2, vx);
    alphaF = Math.atan2(vy + a * yaw, slipDen) - v.steerAngle;
    alphaR = Math.atan2(vy - b * yaw, slipDen);
    Fyf = -muF * FzFrontAxle * tireCurve(alphaF) * blend;
    Fyr = -muR * FzRearAxle * tireCurve(alphaR) * blend;
  } else if (!v.onGround) {
    alphaF = -v.steerAngle;
    alphaR = 0;
  }
  v.frontSlipAngle = alphaF;
  v.rearSlipAngle = alphaR;

  // ------------------------------------------ longitudinal drive / brake force
  // Clutch engagement: 0 in neutral, ramps back in over the shift delay.
  const clutch = v.gear === 0 ? 0 : v.shiftTimer > 0 ? clamp(1 - v.shiftTimer / SHIFT_TIME, 0.12, 1) : 1;
  const limiterCut = v.rpm > REDLINE_RPM ? clamp(1 - (v.rpm - REDLINE_RPM) / 160, 0, 0.92) : 1;
  const ratio = v.gear >= 1 ? v.gearRatios[v.gear - 1] : v.gear === -1 ? v.gearRatios[0] * 0.82 : 0;
  const firstRatio = v.gearRatios[0];
  let driveDesired = 0;
  if (v.gear >= 1 && v.onGround) {
    const launchBonus = v.launchTimer > 0 ? 0.1 : 0;
    driveDesired = accelBase * torqueCurve(v.rpm) * (ratio / firstRatio) * throttle * clutch * limiterCut * (1 + launchBonus);
    driveDesired += accelBase * 0.16 * throttle * clutch * limiterCut * clamp(1 - v.speed / 20, 0, 1);
  } else if (v.gear === -1 && v.onGround) {
    driveDesired = -accelBase * 0.72 * torqueCurve(v.rpm) * (ratio / firstRatio) * brake * clutch * limiterCut;
  }

  // Engine braking when coasting in gear.
  let engineBrake = 0;
  if (v.gear >= 1 && v.onGround && throttle <= 0.03 && brake <= 0.03 && v.speed > 1.2) {
    engineBrake = Math.sign(v.speed) * accelBase * 0.085 * (ratio / firstRatio);
  }

  // Service brakes (front 62% / rear 38%). Braking stat scales stopping power.
  const brakeMult = 0.85 + braking * 0.5; // 1.0 .. 1.85
  let brakeDesired = 0;
  if (brake > 0.01 && v.gear !== -1 && v.speed > 0.35) {
    // Strong arcade service brake with progressive ABS-like modulation below
    // wheel lock speed. The handbrake drift path deliberately moves more load
    // off the rear axle below.
    const absMod = v.speed < 5 ? clamp(v.speed / 5, 0.35, 1) : 1;
    brakeDesired = brake * accelBase * 1.42 * brakeMult * absMod;
  } else if (brake > 0.01 && v.gear >= 1 && v.speed > 0) {
    brakeDesired = brake * accelBase * 0.5 * brakeMult;
  } else if (v.gear === -1 && throttle > 0.01 && v.speed < -0.35) {
    // Rolling backwards in reverse: pressing throttle brakes the reverse motion
    // first so the car stops and engages 1st gear instead of coasting backwards.
    brakeDesired = throttle * accelBase * 1.12 * brakeMult;
  }
  // Brakes are split 62/38 front/rear (also while stopping a reverse roll).
  const brakeBias = v.drifting ? 0.78 : 0.62;
  let frontLong = -brakeDesired * brakeBias;
  let rearLong = driveDesired - brakeDesired * (1 - brakeBias) - engineBrake;
  if (v.drifting) {
    // Rear handbrake bite creates a controllable rotation rather than a dead
    // straight-line stop; the reduced rear grip below supplies the slide.
    rearLong -= brakeDesired * 0.16;
  }

  // Friction ellipse: lateral demand first, remaining grip goes to drive/brake.
  const capFront = (muF * FzFrontAxle * Math.sqrt(Math.max(0, 1 - Math.pow(clamp(Fyf / Math.max(1e-3, muF * FzFrontAxle), -1, 1), 2)))) / mass;
  const capRear = (muR * FzRearAxle * Math.sqrt(Math.max(0, 1 - Math.pow(clamp(Fyr / Math.max(1e-3, muR * FzRearAxle), -1, 1), 2)))) / mass;
  const rearDemand = rearLong;
  frontLong = clamp(frontLong, -capFront, capFront);
  rearLong = clamp(rearLong, -capRear, capRear);
  const slideScrub = v.drifting || Math.abs(alphaR) > 0.16
    ? Math.sign(vx) * Math.abs(vx) * (v.drifting ? 0.16 : 0.07) * clamp(Math.abs(alphaR) / 0.2, 0, 1)
    : 0;

  // ------------------------------------------ stability assist (ESC / VDC)
  // While not deliberately drifting, a production-style stability controller
  // keeps the chassis from spinning under digital (full-lock) steering:
  //  - caps yaw rate at what the tires can actually support at this speed
  //  - pulls body sideslip back toward the velocity vector once it exceeds ~7°
  //  - trims drive torque while intervening (kills power-on oversteer)
  // It only adds corrective yaw damping and torque cut, never grip or speed, so
  // cornering limits and the drift model are untouched. Takedowns can block it.
  let escYaw = 0;
  let escCut = 1;
  if (v._assistBlock > 0) v._assistBlock = Math.max(0, v._assistBlock - dt);
  if (!v.drifting && v.onGround && forward && Math.abs(vx) > 6 && !(v._assistBlock > 0)) {
    const beta = Math.atan2(vy, Math.max(Math.abs(vx), 4));
    // Normal grip-limited cornering carries only 1–2° of body slip, so the
    // controller steps in past ~4.3° (or above the grip-limited yaw rate).
    // Once the car is genuinely sliding, the front tyres (lock is <1° at
    // 200 km/h) are dragged sideways and add a large yaw torque *into* the
    // spin, so the controller needs full authority — up to 18 rad/s² — to
    // beat that drag torque and pull the body back onto its velocity vector.
    const betaMax = 0.05;
    const latCap = (muF * (FzFrontAxle / mass) + muR * (FzRearAxle / mass)) * 0.92;
    const yawCap = (latCap / Math.max(6, Math.abs(vx))) * 1.0;
    const betaOver = Math.abs(beta) - betaMax;
    const yawOver = Math.abs(yaw) - yawCap;
    if (betaOver > 0) {
      // Slide: rotate the body toward its velocity direction. Ease off as the
      // yaw already swings the right way so the recovery does not overshoot.
      const alignYaw = yaw * Math.sign(beta); // > 0 while already rotating the right way
      const gain = betaOver * 180 - Math.max(0, alignYaw - 0.22) * 28;
      escYaw += Math.sign(beta) * clamp(gain, 0, 18);
    } else if (yawOver > 0) {
      escYaw -= Math.sign(yaw) * clamp(yawOver * 30, 0, 8);
    }
    // Heading keeping: body heading is measured against the local road tangent
    // (trackYaw follows every bend, so hairpins do not trip this). Cornering and
    // lane changes stay inside ~10°; beyond ~12° at speed the car is sliding
    // sideways, and with a sub-1° lock at 200 km/h the front tyres cannot rotate
    // it back before the barrier arrives. This term adds the yaw authority a
    // human driver would get from countersteering.
    const relHeading = Math.atan2(
      Math.sin((v.heading || 0) - (Number.isFinite(v.trackYaw) ? v.trackYaw : 0)),
      Math.cos((v.heading || 0) - (Number.isFinite(v.trackYaw) ? v.trackYaw : 0))
    );
    const hAbs = Math.abs(relHeading);
    if (hAbs > 0.16) {
      escYaw -= Math.sign(relHeading) * clamp((hAbs - 0.16) * 90, 0, 12);
    }
    if (Math.abs(escYaw) > 0.05) {
      escYaw = clamp(escYaw, -20.0, 20.0);
      escCut = clamp(1 - Math.max(0, Math.abs(escYaw) - 1.5) * 0.09, 0.25, 1);
    } else {
      escYaw = 0;
    }
  }
  v.escYaw = escYaw;
  v.escActive = Math.abs(escYaw) > 0.05;
  if (escCut < 1 && rearLong > 0) rearLong *= escCut;

  // Nitro rocket thrust (finite, tapers toward its ceiling, independent of wheel traction).
  // Thrust grows with road speed so nitro is a high-speed overtaking surge rather
  // than a 4 g drag-race launch: ~1.2 g off the line, ~1.4 g at 250 km/h.
  let nitroThrust = 0;
  if (v.onGround && boosting && vx > -0.5) {
    const boostCeiling = topSpeed * 1.3;
    const speedFrac = clamp(Math.max(vx, 0) / topSpeed, 0, 1.3);
    const taper = Math.max(0, 1 - Math.pow(clamp(Math.max(vx, 0) / boostCeiling, 0, 1), 2));
    nitroThrust = boostFromInput
      ? (12 + 30 * speedFrac) * taper
      : (8 + 17 * speedFrac) * taper;
  }

  // Aerodynamic drag + rolling / surface resistance.
  // Per-car drag coefficient: solved so 6th-gear drive at redline balances drag
  // at exactly getTopSpeed() (the 6th ratio is already pinned to redline ≈ top).
  if (v._dragTop !== topSpeed || v._dragAccel !== accelBase || v._dragRatio !== v.gearRatios?.[5]) {
    v._dragTop = topSpeed;
    v._dragAccel = accelBase;
    v._dragRatio = v.gearRatios?.[5] ?? 0.8;
    const driveAtRedline = accelBase * torqueCurve(REDLINE_RPM) * (v._dragRatio / v.gearRatios[0]);
    v._dragK = clamp((driveAtRedline - 0.55) / Math.max(1, topSpeed * topSpeed), 0.0002, 0.0016);
  }
  const dragK = v._dragK || DRAG_K;
  const dragMul = (input.slipstream ? 0.62 : 1) * (boosting ? 0.72 : 1);
  const aeroDrag = dragK * vx * Math.abs(vx) * dragMul;
  const rollResist = (0.55 + (v.surfaceDrag - 1) * 2.1) * Math.tanh(vx / 0.9);

  // Body-frame acceleration (rotating frame terms included).
  // driveDesired is already folded into rearLong (and clamped by the rear friction ellipse).
  let axBody = frontLong + rearLong
    - Fyf * Math.sin(v.steerAngle) / mass
    + nitroThrust - aeroDrag - rollResist - slideScrub
    + yaw * vy;
  let ayBody = (Fyf * Math.cos(v.steerAngle) + Fyr) / mass - yaw * vx;

  // 3D road geometry: gravity along the grade (downhill accelerates, uphill
  // slows) and across the banked surface (the inside of a banked bend sits
  // lower, so gravity pulls the car toward the apex). Uses the last projected
  // track frame (one fixed step behind, ~1.5 cm at speed).
  if (v.onGround && Number.isFinite(v.trackSlope) && Number.isFinite(v.trackBank)) {
    const relH = (v.heading || 0) - (v.trackYaw || 0);
    axBody -= GRAVITY * v.trackSlope * Math.cos(relH) * 0.9;
    ayBody += GRAVITY * Math.sin(v.trackBank) * 0.8;
  }

  if (!v.onGround) {
    axBody = -vx * 0.02;
    ayBody = -vy * 0.15;
    nitroThrust = 0;
  }

  // ------------------------------------------------------------- integrate
  const prevVx = vx;
  let newVx = vx + axBody * dt;
  if (!forward && vx >= 0 && v.gear === 0 && throttle <= 0.02 && brake <= 0.02) newVx = damp(newVx, 0, 12, dt);
  if (Math.abs(newVx) < 0.06 && throttle <= 0.02 && brake <= 0.02) newVx = 0;
  newVx = clamp(newVx, -13, 152);

  let newVy = vy + ayBody * dt;
  // Tire yaw acceleration (+ stability-assist correction).
  let yawAcc = (a * Fyf * Math.cos(v.steerAngle) - b * Fyr) / I + escYaw;
  // Aerodynamic yaw damping.
  yawAcc -= yaw * (0.35 + Math.abs(newVx) * 0.012);
  let newYaw = yaw + yawAcc * dt;

  // Drift yaw assist: while drifting the yaw rate is servo-controlled toward a
  // speed-dependent drift rate (~21/v rad/s while steering into the slide), so
  // the car rotates at a deliberate rate and holds a controllable ~15–28° slip
  // angle. Only a small slice of the raw tire yaw moment survives, preventing
  // load-transfer from snowballing into a spin. Counter-steering or releasing
  // drops the target (rear hooks up) so the exit is clean and the drift banks.
  if (v.drifting && v.onGround && Math.abs(newVx) > 6) {
    const dir = v.driftDir || Math.sign(steerIn) || 1;
    const into = Math.sign(steerIn) === dir;
    const yawMag = Math.min(1.45, (into ? 21 : 6.5) / Math.max(10, Math.abs(newVx)));
    const driftTarget = dir * yawMag;
    const k = into ? 3.4 : 5.5;
    const tireYaw = clamp(yawAcc * dt, -0.05, 0.05) * 0.25;
    newYaw = driftTarget + (yaw - driftTarget) * Math.exp(-k * dt) + tireYaw;
  }

  // Low-speed kinematic steering blend (stable parking / launch / reverse).
  // While crawling (or pinned nose-first against a wall at walking pace) the
  // tires cannot generate slip-angle force yet, so steer uses drive intent for
  // a gentle pivot: throttling with lock turns the nose away from the wall.
  const lowBlend = smoothstep(1.0, 7.5, Math.abs(newVx));
  if (newVx >= 0) {
    const drivePivot = (1 - lowBlend) * (throttle > 0.05 ? throttle * 4.2 : 0);
    const kinYaw = ((newVx + drivePivot) * Math.tan(v.steerAngle)) / L;
    newYaw = kinYaw + (newYaw - kinYaw) * lowBlend;
    newVy *= 1 - (1 - lowBlend) * Math.min(1, dt * 9);
  } else {
    const kinYaw = (newVx * Math.tan(v.steerAngle)) / L;
    newYaw = kinYaw * 0.9;
    newVy = damp(newVy, 0, 8, dt);
  }
  newYaw = clamp(newYaw, -3.0, 3.0);
  newVy = clamp(newVy, -34, 34);

  // Airborne / ramp motion.
  // When on ground, snap to track surface height (supports elevation/ramps).
  // When airborne, apply gravity and check for landing against track height.
  let groundY = v.pos.y;
  let groundNormal = { x: 0, y: 1, z: 0 };
  if (trackSurface) {
    const surf = trackSurface.call(world, v.pos.x, v.pos.z);
    if (surf && surf.found && Number.isFinite(surf.y)) {
      groundY = surf.y;
      groundNormal = {
        x: Number.isFinite(surf.nx) ? surf.nx : 0,
        y: Number.isFinite(surf.ny) ? surf.ny : 1,
        z: Number.isFinite(surf.nz) ? surf.nz : 0,
      };
      v._lastSurface = surf;
    } else {
      v._lastSurface = null;
    }
  } else {
    v._lastSurface = null;
  }

  if (!v.onGround) {
    v.vy -= 24 * dt;
    v.pos.y += v.vy * dt;
    v.airTime += dt;
    // Check landing: car is above track surface and descending
    if (v.vy < 0 && v.pos.y <= groundY + 0.05) {
      const impact = Math.abs(v.vy);
      v.pos.y = groundY;
      v.vy = 0;
      v.onGround = true;
      v.airTime = 0;
      events.push({ type: 'land', impact, normal: groundNormal });
    }
  } else {
    v.pos.y = groundY;
    v.vy = 0;
    v.airTime = 0;
    // Align body to road normal (banking) - tilt chassis toward surface normal
    if (groundNormal && Math.abs(groundNormal.y) > 0.3) {
      // Gentle alignment to road bank
      const bankAngle = Math.atan2(groundNormal.x, groundNormal.y);
      v._roadBank = clamp(bankAngle, -0.4, 0.4);
    } else {
      v._roadBank = 0;
    }
  }

  v.heading += newYaw * dt;
  // Keep heading bounded.
  if (v.heading > Math.PI * 4 || v.heading < -Math.PI * 4) {
    v.heading = Math.atan2(Math.sin(v.heading), Math.cos(v.heading));
  }
  v.speed = newVx;
  v.lateral = newVy;
  v.yawRate = newYaw;
  syncWorldFromBody(v);

  // Integrate position; keep previous transform for swept vehicle contacts.
  v._px = v.pos.x;
  v._pz = v.pos.z;
  v._ph = v.heading;
  v.pos.x += v.vel.x * dt;
  v.pos.z += v.vel.z * dt;
  v.distance += Math.abs(v.speed) * dt;

  // -------------------------------------------------------- barrier collision
  v.wallCd = Math.max(0, (v.wallCd || 0) - dt);
  // barrier already synced body-frame speed/lateral back from the impulse.
  // On the 3D track the guard rail follows the road laterally (|u| limit), so
  // delegate to the track's corner-projection solver when one is supplied.
  if (typeof world?.resolveBarrier === 'function') {
    world.resolveBarrier.call(world, v, events);
  } else {
    resolveBarrier(v, ROAD.BARRIER_X - 0.06, events);
  }

  // --------------------------------------------------- accelerations / loads
  const rawLong = (v.speed - prevVx) / dt;
  v.longAccel = clamp(damp(v.longAccel || 0, rawLong, 16, dt), -55, 55);
  const rawLat = (Fyf * Math.cos(v.steerAngle) + Fyr) / mass;
  v.latAccel = clamp(damp(v.latAccel || 0, rawLat, 14, dt), -30, 30);
  const brakingNow = brake > 0.08 && v.speed > 0.8;
  v.braking = brakingNow || (v.speed > 3 && v.longAccel < -1.8 && throttle < 0.05);
  v.speedNorm = clamp(Math.abs(v.speed) / topSpeed, 0, 1.25);
  v.engineLoad = v.gear >= 1 || v.gear === -1 ? throttle * clutch : 0;

  // ------------------------------------------------------------- wheel spin
  const groundOmega = v.speed / r;
  const capRearRaw = capRear;
  const excess = Math.max(0, rearDemand - capRearRaw);
  const spinTarget = clamp(excess / Math.max(3.5, capRearRaw + 0.4), 0, 1) * 0.55
    + (v.drifting ? 0.1 : 0) + (boosting && v.speed < topSpeed * 0.6 ? 0.16 : 0);
  v.rearSlipRatio = damp(v.rearSlipRatio || 0, spinTarget, 10, dt);
  const rearOmegaTarget = groundOmega * (1 + v.rearSlipRatio) + Math.sign(groundOmega || 1) * v.rearSlipRatio * 4;
  const frontLock = brakingNow && brake > 0.82 && Math.abs(v.speed) < 2.5 ? 0 : groundOmega;
  v.wheelOmega[0] = damp(v.wheelOmega[0] || 0, frontLock, 20, dt);
  v.wheelOmega[1] = damp(v.wheelOmega[1] || 0, frontLock, 20, dt);
  const rearTarget = v.gear === -1 ? groundOmega * (1 - Math.min(0.25, v.rearSlipRatio)) : rearOmegaTarget;
  v.wheelOmega[2] = damp(v.wheelOmega[2] || 0, rearTarget, 14, dt);
  v.wheelOmega[3] = damp(v.wheelOmega[3] || 0, rearTarget, 14, dt);
  const frontSlip = clamp(Math.abs(alphaF) * 2.6, 0, 1);
  const rearSlip = clamp(Math.max(Math.abs(alphaR) * 2.6, v.rearSlipRatio), 0, 1);
  v.frontSlip = frontSlip;
  v.rearSlip = rearSlip;
  v.wheelSlip[0] = frontSlip;
  v.wheelSlip[1] = frontSlip;
  v.wheelSlip[2] = rearSlip;
  v.wheelSlip[3] = rearSlip;

  // ---------------------------------------- load transfer + suspension travel
  const FzNow = mass * (GRAVITY + downforceK * v.speed * v.speed);
  const longTransfer = (mass * v.longAccel * hcg) / L;
  let fzF = FzNow * 0.5 - longTransfer;
  let fzR = FzNow * 0.5 + longTransfer;
  fzF = clamp(fzF, FzNow * 0.14, FzNow * 0.86);
  fzR = clamp(fzR, FzNow * 0.14, FzNow * 0.86);
  // Use the vehicle's effective wheel track for lateral load transfer. The
  // width is clamped above so narrow/custom silhouettes cannot divide by zero.
  const latTransfer = (mass * v.latAccel * hcg) / trackW;
  const staticCorner = (mass * GRAVITY) / 4;
  const minCorner = mass * GRAVITY * 0.055;
  const fl = Math.max(minCorner, fzF * 0.5 - latTransfer * 0.5);
  const fr = Math.max(minCorner, fzF * 0.5 + latTransfer * 0.5);
  const rl = Math.max(minCorner, fzR * 0.5 - latTransfer * 0.5);
  const rr = Math.max(minCorner, fzR * 0.5 + latTransfer * 0.5);
  v.wheelLoads = [fl, fr, rl, rr];
  for (let i = 0; i < 4; i++) {
    const ratioLoad = v.wheelLoads[i] / staticCorner;
    const targetComp = clamp(0.5 + (ratioLoad - 1) * 0.27, 0.06, 0.95);
    v.suspension[i] = damp(v.suspension[i], targetComp, 11, dt);
  }
  const pitchTarget = clamp(-v.longAccel * 0.0031, -0.06, 0.078);
  const rollTarget = clamp(v.latAccel * 0.0042, -0.085, 0.085);
  v.bodyPitch = damp(v.bodyPitch || 0, pitchTarget, 9, dt);
  v.bodyRoll = damp(v.bodyRoll || 0, rollTarget, 9, dt);
  v.camber = clamp(-v.bodyRoll * 0.7, -0.09, 0.09);

  // Visual smoothing values.
  v.steerVisual = damp(v.steerVisual || 0, steerIn, 12, dt);
  const slipYaw = Math.atan2(v.lateral, Math.max(4, Math.abs(v.speed)));
  v.visualYaw = damp(v.visualYaw || 0, clamp(slipYaw * 0.55 + (v.drifting ? -steerIn * 0.08 : 0), -0.32, 0.32), 8, dt);
  v.throttleVisual = damp(v.throttleVisual || 0, throttle, 8, dt);

  // Passive nitro trickle.
  v.nitro = Math.min(nitroCap, v.nitro + dt * 0.012);

  // ------------------------------------------------------------ NaN guard
  if (
    !isValidNumber(v.pos.x) || !isValidNumber(v.pos.y) || !isValidNumber(v.pos.z) ||
    !isValidNumber(v.speed) || !isValidNumber(v.heading) || !isValidNumber(v.lateral) ||
    !isValidNumber(v.nitro) || !isValidNumber(v.yawRate) || !isValidNumber(v.vel.x) || !isValidNumber(v.vel.z)
  ) {
    if (typeof world?.recoverVehicle === 'function') {
      // Track-aware recovery: put the car back on the road surface at its last
      // known arc position instead of clamping to straight-road coordinates.
      world.recoverVehicle.call(world, v);
    } else {
      v.pos.x = isValidNumber(v.pos.x) ? clamp(v.pos.x, -ROAD.BARRIER_X, ROAD.BARRIER_X) : 0;
      v.pos.y = 0;
      v.pos.z = isValidNumber(v.pos.z) ? v.pos.z : 0;
      v.heading = isValidNumber(v.heading) ? v.heading : 0;
    }
    v.speed = 0;
    v.lateral = 0;
    v.vel.set(0, 0, 0);
    v.yawRate = 0;
    v.vy = 0;
    v.onGround = true;
    v.heading = isValidNumber(v.heading) ? v.heading : 0;
    v.nitro = isValidNumber(v.nitro) ? clamp(v.nitro, 0, nitroCap) : 0;
    v.drifting = false;
    v.boostActive = false;
    v.boostTimer = 0;
    v.gear = 0;
    v.gearLabel = 'N';
    v.rpm = IDLE_RPM;
    v.shiftTimer = 0;
    events.push('reset');
  }
  return events;
}
