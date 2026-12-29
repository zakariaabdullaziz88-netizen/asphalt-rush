// Planar OBB collision solver shared by the player, AI rivals, traffic and barriers.
// Vehicles are oriented boxes on the XZ plane (forward = +Z at heading 0).
// Collisions transfer linear + angular impulse (yaw) through the contact point;
// optional swept sampling catches pairs that crossed between two fixed steps.
import { clamp, isValidNumber } from './constants.js';

const DEFAULT_HALF_W = 0.92;
const DEFAULT_HALF_L = 2.1;
const DEFAULT_MASS = 1250;
const DEFAULT_INERTIA = 2600;

/** Rebuild body-frame speed / lateral slip from world velocity. */
export function syncBodyFromWorld(v) {
  const sh = Math.sin(v.heading);
  const ch = Math.cos(v.heading);
  v.speed = v.vel.x * sh + v.vel.z * ch;
  v.lateral = v.vel.x * ch - v.vel.z * sh; // + = sliding toward local left (+X at h=0)
}

/** Rebuild world velocity from body-frame speed / lateral slip. */
export function syncWorldFromBody(v) {
  const sh = Math.sin(v.heading);
  const ch = Math.cos(v.heading);
  v.vel.x = sh * v.speed + ch * v.lateral;
  v.vel.z = ch * v.speed - sh * v.lateral;
}

export function makeObb(x, z, heading, halfWidth, halfLength) {
  const sh = Math.sin(heading);
  const ch = Math.cos(heading);
  return {
    x, z, heading,
    fx: sh, fz: ch,          // forward axis
    lx: ch, lz: -sh,         // left axis (+X at heading 0)
    hw: halfWidth || DEFAULT_HALF_W,
    hl: halfLength || DEFAULT_HALF_L,
  };
}

export function vehicleObb(v) {
  return makeObb(
    v.pos.x, v.pos.z, v.heading || 0,
    v.halfWidth || DEFAULT_HALF_W,
    v.halfLength || DEFAULT_HALF_L
  );
}

export function trafficObb(t) {
  return makeObb(t.x, t.z, t.heading || 0, t.halfW || 0.92, t.halfL || 2.0);
}

/** Projection radius of an OBB on an arbitrary unit axis. */
function radiusOn(o, ax, az) {
  return Math.abs(o.fx * ax + o.fz * az) * o.hl + Math.abs(o.lx * ax + o.lz * az) * o.hw;
}

/**
 * Separating-axis test. Returns null or { nx, nz, depth, px, pz } where the
 * normal points from A to B and px/pz is an approximate contact point on B.
 */
export function satObb(a, b) {
  const dx = b.x - a.x;
  const dz = b.z - a.z;
  const axes = [
    [a.fx, a.fz], [a.lx, a.lz],
    [b.fx, b.fz], [b.lx, b.lz],
  ];
  let bestOverlap = Infinity;
  let bestNx = 0;
  let bestNz = 0;
  for (let i = 0; i < 4; i++) {
    let ax = axes[i][0];
    let az = axes[i][1];
    let proj = dx * ax + dz * az;
    if (proj < 0) {
      ax = -ax;
      az = -az;
      proj = -proj;
    }
    const overlap = radiusOn(a, ax, az) + radiusOn(b, ax, az) - proj;
    if (overlap <= 0) return null;
    if (overlap < bestOverlap) {
      bestOverlap = overlap;
      bestNx = ax;
      bestNz = az;
    }
  }
  // Contact point: support point of B facing A.
  const rB = radiusOn(b, bestNx, bestNz);
  return {
    nx: bestNx,
    nz: bestNz,
    depth: bestOverlap,
    px: b.x - bestNx * rB,
    pz: b.z - bestNz * rB,
  };
}

function invMass(v) {
  if (v.fixed || v.invMass === 0) return 0;
  return 1 / Math.max(100, v.mass || DEFAULT_MASS);
}

function invInertia(v) {
  if (v.fixed || v.invMass === 0) return 0;
  return 1 / Math.max(200, v.inertia || DEFAULT_INERTIA);
}

/** Velocity of a world point attached to a body that is translating and yawing. */
function pointVelocity(v, rx, rz) {
  const w = v.yawRate || 0;
  return {
    x: (v.vel?.x || 0) + w * rz,
    z: (v.vel?.z || 0) - w * rx,
  };
}

/** Normal + angular impulse response at a contact point. */
function applyContactImpulse(a, b, nx, nz, px, pz, restitution, friction, yawScale = 0.45) {
  // Bodies may be Vehicle instances (position on .pos) or plain {x,z} proxies.
  const ap = a.pos || a;
  const bp = b.pos || b;
  const rax = px - ap.x;
  const raz = pz - ap.z;
  const rbx = px - bp.x;
  const rbz = pz - bp.z;
  const va = pointVelocity(a, rax, raz);
  const vb = pointVelocity(b, rbx, rbz);
  let rvx = vb.x - va.x;
  let rvz = vb.z - va.z;
  const vn = rvx * nx + rvz * nz;
  if (vn > 0) return { j: 0, vn, speed: -vn }; // already separating

  const ima = invMass(a);
  const imb = invMass(b);
  const iia = invInertia(a) * yawScale;
  const iib = invInertia(b) * yawScale;
  const raCn = rax * nz - raz * nx;
  const rbCn = rbx * nz - rbz * nx;
  const denom = ima + imb + raCn * raCn * iia + rbCn * rbCn * iib;
  if (denom <= 1e-9) return { j: 0, vn, speed: -vn };

  const j = (-(1 + restitution) * vn) / denom;
  const jx = nx * j;
  const jz = nz * j;
  // Yaw rates before the contact, so one hit cannot spin a car more than ~65°/s
  // regardless of how off-centre the impact is (arcade-friendly bounded spin).
  const wa0 = a.yawRate || 0;
  const wb0 = b.yawRate || 0;
  if (ima > 0) {
    a.vel.x -= jx * ima;
    a.vel.z -= jz * ima;
    a.yawRate = wa0 - ((raz * jx - rax * jz) * iia);
  }
  if (imb > 0) {
    b.vel.x += jx * imb;
    b.vel.z += jz * imb;
    b.yawRate = wb0 + ((rbz * jx - rbx * jz) * iib);
  }

  // Coulomb friction along the tangent.
  const tx = -nz;
  const tz = nx;
  let vt = rvx * tx + rvz * tz;
  const raCt = rax * tz - raz * tx;
  const rbCtT = rbx * tz - rbz * tx;
  const denomT = ima + imb + raCt * raCt * iia + rbCtT * rbCtT * iib;
  if (denomT > 1e-9) {
    let jt = -vt / denomT;
    const maxF = friction * Math.abs(j);
    jt = clamp(jt, -maxF, maxF);
    const fx = tx * jt;
    const fz = tz * jt;
    if (ima > 0) {
      a.vel.x -= fx * ima;
      a.vel.z -= fz * ima;
      a.yawRate = (a.yawRate || 0) - ((raz * fx - rax * fz) * iia);
    }
    if (imb > 0) {
      b.vel.x += fx * imb;
      b.vel.z += fz * imb;
      b.yawRate = (b.yawRate || 0) + ((rbz * fx - rbx * fz) * iib);
    }
  }
  // Keep yaw rates finite and bound the per-contact spin change.
  const MAX_YAW = 3.2;
  const MAX_SPIN_HIT = 1.15;
  if (a.vel) a.yawRate = clamp(clamp(a.yawRate || 0, wa0 - MAX_SPIN_HIT, wa0 + MAX_SPIN_HIT), -MAX_YAW, MAX_YAW);
  if (b.vel) b.yawRate = clamp(clamp(b.yawRate || 0, wb0 - MAX_SPIN_HIT, wb0 + MAX_SPIN_HIT), -MAX_YAW, MAX_YAW);
  return { j, vn, speed: -vn, rax, raz, rbx, rbz };
}

/**
 * Resolve one dynamic vehicle-vs-vehicle pair.
 * a, b: vehicles with pos, heading, vel, yawRate, mass, inertia.
 * opts.prevA / opts.prevB: previous {x,z,h} for swept sub-sampling.
 */
export function resolveVehiclePair(a, b, opts = {}) {
  if (!a || !b) return null;
  let oa = vehicleObb(a);
  let ob = vehicleObb(b);
  let hit = satObb(oa, ob);
  let swept = false;

  // Swept fallback: if a fast pair crossed during this step, sub-sample the
  // relative motion and use the first overlap's normal to separate them.
  if (!hit && opts.prevA && opts.prevB && opts.swept !== false) {
    const pa = opts.prevA;
    const pb = opts.prevB;
    const steps = 4;
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const oaT = makeObb(
        pa.x + (a.pos.x - pa.x) * t, pa.z + (a.pos.z - pa.z) * t,
        (pa.h || 0) + ((a.heading || 0) - (pa.h || 0)) * t,
        a.halfWidth || DEFAULT_HALF_W, a.halfLength || DEFAULT_HALF_L
      );
      const obT = makeObb(
        pb.x + (b.pos.x - pb.x) * t, pb.z + (b.pos.z - pb.z) * t,
        (pb.h || 0) + ((b.heading || 0) - (pb.h || 0)) * t,
        b.halfWidth || DEFAULT_HALF_W, b.halfLength || DEFAULT_HALF_L
      );
      const h = satObb(oaT, obT);
      if (h) {
        hit = h;
        swept = true;
        break;
      }
    }
  }
  if (!hit) return null;

  // Positional correction weighted by inverse mass.
  const ima = invMass(a);
  const imb = invMass(b);
  const sum = ima + imb || 1;
  const corr = Math.max(0, hit.depth - 0.001) * 0.86;
  // (hit.nx,nz points from A to B: A backs off along -n, B along +n.)
  if (ima > 0) {
    a.pos.x -= hit.nx * corr * (ima / sum);
    a.pos.z -= hit.nz * corr * (ima / sum);
  }
  if (imb > 0) {
    b.pos.x += hit.nx * corr * (imb / sum);
    b.pos.z += hit.nz * corr * (imb / sum);
  }

  // Use current geometry for the contact point; impulse acts on current velocity.
  const res = applyContactImpulse(a, b, hit.nx, hit.nz, hit.px, hit.pz, opts.restitution ?? 0.24, opts.friction ?? 0.3, opts.yawScale ?? 0.42);
  if (ima > 0) syncBodyFromWorld(a);
  if (imb > 0) syncBodyFromWorld(b);
  return {
    nx: hit.nx, nz: hit.nz, depth: hit.depth, px: hit.px, pz: hit.pz,
    impulse: res.j, closingSpeed: res.speed, swept,
  };
}

/**
 * Resolve a dynamic vehicle (a) against a kinematic traffic car (t: {x,z,heading,halfW,halfL,speed}).
 * Traffic is treated as immovable for the impulse, then its own forward speed is
 * reduced slightly in proportion to momentum transfer.
 */
export function resolveTrafficContact(a, t, opts = {}) {
  const oa = vehicleObb(a);
  const ot = trafficObb(t);
  let hit = satObb(oa, ot);
  let swept = false;
  if (!hit && opts.prevA && opts.prevT) {
    const pa = opts.prevA;
    const pt = opts.prevT;
    const steps = 4;
    for (let i = 1; i < steps; i++) {
      const k = i / steps;
      const oaT = makeObb(
        pa.x + (a.pos.x - pa.x) * k, pa.z + (a.pos.z - pa.z) * k,
        (pa.h || 0) + ((a.heading || 0) - (pa.h || 0)) * k,
        a.halfWidth || DEFAULT_HALF_W, a.halfLength || DEFAULT_HALF_L
      );
      const otT = makeObb(
        pt.x + (t.x - pt.x) * k, pt.z + (t.z - pt.z) * k,
        (pt.h || 0) + ((t.heading || 0) - (pt.h || 0)) * k,
        t.halfW || 0.92, t.halfL || 2.0
      );
      const h = satObb(oaT, otT);
      if (h) {
        hit = h;
        swept = true;
        break;
      }
    }
  }
  if (!hit) return null;

  // Traffic as a kinematic body with no inverse mass: push only the player.
  const th = t.heading || 0;
  const trafficBody = {
    x: t.x, z: t.z, fixed: true,
    vel: { x: Math.sin(th) * (t.speed || 0), z: Math.cos(th) * (t.speed || 0) },
    yawRate: 0,
  };
  // Move player out along the normal (away from traffic).
  const corr = Math.max(0, hit.depth - 0.001) * 0.92;
  a.pos.x -= hit.nx * corr;
  a.pos.z -= hit.nz * corr;

  const rax = hit.px - a.pos.x;
  const raz = hit.pz - a.pos.z;
  const rbx = hit.px - t.x;
  const rbz = hit.pz - t.z;
  const va = pointVelocity(a, rax, raz);
  const vb = pointVelocity(trafficBody, rbx, rbz);
  const rvx = vb.x - va.x;
  const rvz = vb.z - va.z;
  const vn = rvx * hit.nx + rvz * hit.nz;
  let j = 0;
  if (vn < 0) {
    const im = invMass(a);
    const ii = invInertia(a);
    const raCn = rax * hit.nz - raz * hit.nx;
    const denom = im + raCn * raCn * ii;
    j = (-(1 + (opts.restitution ?? 0.2)) * vn) / Math.max(1e-9, denom);
    const ima = im;
    const jx = hit.nx * j;
    const jz = hit.nz * j;
    a.vel.x -= jx * ima;
    a.vel.z -= jz * ima;
    a.yawRate = clamp((a.yawRate || 0) - ((raz * jx - rax * jz) * ii), -3.2, 3.2);
    // A little tangential scrub.
    const tx = -hit.nz;
    const tz = hit.nx;
    const vt = rvx * tx + rvz * tz;
    const raCt = rax * tz - raz * tx;
    const denomT = ima + raCt * raCt * ii;
    const jt = clamp(-vt / Math.max(1e-9, denomT), -0.25 * Math.abs(j), 0.25 * Math.abs(j));
    a.vel.x -= tx * jt * ima;
    a.vel.z -= tz * jt * ima;
    a.yawRate = clamp((a.yawRate || 0) - ((raz * tx * jt - rax * tz * jt) * ii), -3.2, 3.2);
  }
  syncBodyFromWorld(a);
  // Momentum lost by the player slows the traffic car a touch.
  if (j > 0 && t.speed > 0) {
    const jPerMass = j / Math.max(100, a.mass || DEFAULT_MASS);
    const slow = clamp(jPerMass * 0.22, 0, t.speed * 0.5);
    t.speed = Math.max(0, t.speed - slow * 0.4);
    t.baseSpeed = Math.min(t.baseSpeed || t.speed, t.speed + 0.5);
  }
  return {
    nx: hit.nx, nz: hit.nz, depth: hit.depth, px: hit.px, pz: hit.pz,
    impulse: j, closingSpeed: Math.max(0, -vn), speed: Math.max(0, -vn), swept,
  };
}

/**
 * Barrier (guardrail) collision using the four OBB corners. Produces inward
 * normal impulse + yaw torque when a corner clips the rail at an angle, so
 * scraping a wall rotates the car instead of sliding flat.
 * Returns null or { side, strength, impulse, x, z, depth }.
 */
export function resolveBarrier(v, barrierX, events = null) {
  const pos = v.pos;
  const heading = v.heading || 0;
  const sh = Math.sin(heading);
  const ch = Math.cos(heading);
  const hw = v.halfWidth || DEFAULT_HALF_W;
  const hl = v.halfLength || DEFAULT_HALF_L;
  const corners = [
    [hw, hl], [-hw, hl], [hw, -hl], [-hw, -hl],
  ];
  let worst = null;
  for (const [lx, lz] of corners) {
    const cx = pos.x + lx * ch + lz * sh;
    const cz = pos.z - lx * sh + lz * ch;
    const side = cx >= 0 ? 1 : -1;
    const pen = Math.abs(cx) - barrierX;
    if (pen > 0 && (!worst || pen > worst.pen)) {
      worst = { pen, side, cx, cz, lx, lz };
    }
  }
  if (!worst) return null;

  const { side, cx, cz, pen } = worst;
  const rx = cx - pos.x;
  const rz = cz - pos.z;
  // Normal points from the rail into the playable road.
  const nx = -side;
  const nz = 0;
  const m = v.mass || DEFAULT_MASS;
  const I = v.inertia || DEFAULT_INERTIA;
  const im = 1 / m;
  const ii = 1 / I;

  // Push the centre back inside by the deepest corner penetration.
  pos.x += nx * pen;

  const w = v.yawRate || 0;
  const rvx = v.vel.x + w * rz;
  const rvz = v.vel.z - w * rx;
  const vn = rvx * nx + rvz * nz; // negative when moving into the wall
  let j = 0;
  if (vn < 0) {
    const rn = rx * nz - rz * nx;
    const denom = im + rn * rn * ii;
    j = (-(1 + 0.2) * vn) / Math.max(1e-9, denom);
    const jx = nx * j;
    const jz = nz * j;
    v.vel.x += jx * im;
    v.vel.z += jz * im;
    v.yawRate = clamp(w + ((rz * jx - rx * jz) * ii), -3.2, 3.2);
    // Rail friction along Z + a little inward lateral friction.
    const tz = 1;
    const vt = rvz;
    const rt = rx * tz;
    const denomT = im + rt * rt * ii;
    const jt = clamp(-vt / Math.max(1e-9, denomT), -0.32 * Math.abs(j), 0.32 * Math.abs(j));
    v.vel.z += tz * jt * im;
    v.yawRate = clamp((v.yawRate || 0) + ((rz * 0 - rx * tz * jt) * ii), -3.2, 3.2);
    syncBodyFromWorld(v);
  } else {
    // Resting against the rail: scrub speed slightly.
    v.vel.z *= 1 - 0.25 / 60;
    syncBodyFromWorld(v);
  }
  const strength = clamp(0.16 + (-vn) / 22 + pen * 0.8, 0.15, 1);
  const ev = { side, strength, impulse: j, depth: pen, x: cx, z: cz };
  if (events) {
    if (!(v.wallCd > 0)) {
      v.wallCd = 0.24;
      events.push({ type: 'wall', ...ev });
    }
  }
  return ev;
}

/** Corners of a vehicle OBB in world space (used by barrier/visual debug). */
export function vehicleCorners(v) {
  const heading = v.heading || 0;
  const sh = Math.sin(heading);
  const ch = Math.cos(heading);
  const hw = v.halfWidth || DEFAULT_HALF_W;
  const hl = v.halfLength || DEFAULT_HALF_L;
  return [[hw, hl], [-hw, hl], [hw, -hl], [-hw, -hl]].map(([lx, lz]) => ({
    x: v.pos.x + lx * ch + lz * sh,
    z: v.pos.z - lx * sh + lz * ch,
  }));
}

export function isFiniteVehicle(v) {
  return !!v && isValidNumber(v.pos?.x) && isValidNumber(v.pos?.z) && isValidNumber(v.heading) &&
    isValidNumber(v.vel?.x) && isValidNumber(v.vel?.z) && isValidNumber(v.yawRate);
}
