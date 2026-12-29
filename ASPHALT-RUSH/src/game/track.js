// Closed-loop 3D track system.
//
// Each map's control polygon (see src/data/maps.js) is expanded into a smooth
// centripetal Catmull-Rom loop and resampled by arc length (2 m steps) into a
// frame table: position, yaw, slope, curvature, banking and the banked road
// frame (forward tangent T, left lateral S, surface normal N).
//
// Everything else in the game speaks the same track-space language:
//   s  – arc length around the loop (0..L, wraps)
//   u  – lateral offset in metres, + = the car's LEFT (+X when yaw = 0)
// Physics stays in world space (heading, velocity) and queries getSurfaceAt()
// for height/normal and resolveBarrier() for track-relative guard rails.
import * as THREE from 'three';
import { ROAD, clamp } from './constants.js';
import { getMap } from '../data/maps.js';
import { createAsphaltTextures, createConcreteTextures, createCurbTexture, createBillboardTexture } from '../render/materialsPBR.js';
import { WetReflector } from '../render/wetReflector.js';
import { syncBodyFromWorld } from './collision.js';

const TAU = Math.PI * 2;
const wrapAngle = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const HALF = ROAD.HALF_WIDTH;

// Centripetal (alpha = 0.5) Catmull-Rom interpolation of the control polygon,
// identical to scripts/trackDesign.mjs so the validated layouts are preserved.
function centripetalClosed(ctrl, perSeg) {
  const n = ctrl.length;
  const out = [];
  for (let i = 0; i < n; i++) {
    const p0 = ctrl[(i - 1 + n) % n];
    const p1 = ctrl[i];
    const p2 = ctrl[(i + 1) % n];
    const p3 = ctrl[(i + 2) % n];
    const d = (a, b) => Math.max(1e-4, Math.hypot(b[0] - a[0], b[1] - a[1])) ** 0.5;
    const t0 = 0;
    const t1 = t0 + d(p0, p1);
    const t2 = t1 + d(p1, p2);
    const t3 = t2 + d(p2, p3);
    for (let k = 0; k < perSeg; k++) {
      const t = t1 + ((t2 - t1) * k) / perSeg;
      const L = (a, b, ta, tb) => {
        const f = (t - ta) / (tb - ta);
        return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
      };
      const A1 = L(p0, p1, t0, t1);
      const A2 = L(p1, p2, t1, t2);
      const A3 = L(p2, p3, t2, t3);
      const B1 = L(A1, A2, t0, t2);
      const B2 = L(A2, A3, t1, t3);
      out.push(L(B1, B2, t1, t2));
    }
  }
  return out;
}

function boxSmooth(arr, radius, passes, wrap = true) {
  const n = arr.length;
  let src = arr;
  for (let p = 0; p < passes; p++) {
    const dst = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      let sum = 0;
      for (let o = -radius; o <= radius; o++) {
        const j = wrap ? ((i + o) % n + n) % n : clamp(i + o, 0, n - 1);
        sum += src[j];
      }
      dst[i] = sum / (2 * radius + 1);
    }
    src = dst;
  }
  return src;
}

/** Sample a map's control polygon into an arc-length parameterised frame table. */
function sampleLoop(ctrl, step = 2.0) {
  const dense = centripetalClosed(ctrl, 32);
  const n = dense.length;
  const cum = [0];
  for (let i = 1; i <= n; i++) {
    const a = dense[i - 1];
    const b = dense[i % n];
    cum.push(cum[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]));
  }
  const L = cum[n];
  const N = Math.max(120, Math.round(L / step));
  const ds = L / N;
  const cx = new Float64Array(N);
  const cy = new Float64Array(N);
  const cz = new Float64Array(N);
  let seg = 0;
  for (let i = 0; i < N; i++) {
    const target = i * ds;
    while (seg < n - 1 && cum[seg + 1] < target) seg++;
    const a = dense[seg];
    const b = dense[(seg + 1) % n];
    const f = (target - cum[seg]) / Math.max(1e-9, cum[seg + 1] - cum[seg]);
    cx[i] = a[0] + (b[0] - a[0]) * f;
    cz[i] = a[1] + (b[1] - a[1]) * f;
    cy[i] = a[2] + (b[2] - a[2]) * f;
  }
  // Gentle elevation smoothing so crests / dips are comfortable at speed.
  cy.set(boxSmooth(cy, 2, 2, true));

  const yaw = new Float64Array(N);
  const slope = new Float64Array(N);
  const kappaRaw = new Float64Array(N);
  for (let i = 0; i < N; i++) {
    const a = (i - 1 + N) % N;
    const b = (i + 1) % N;
    yaw[i] = Math.atan2(cx[b] - cx[a], cz[b] - cz[a]);
    slope[i] = (cy[b] - cy[a]) / (2 * ds);
  }
  for (let i = 0; i < N; i++) {
    const a = (i - 1 + N) % N;
    const b = (i + 1) % N;
    kappaRaw[i] = wrapAngle(yaw[b] - yaw[a]) / (2 * ds);
  }
  const kappa = boxSmooth(kappaRaw, 3, 1, true);
  return { N, ds, L, cx, cy, cz, yaw, slope, kappa };
}

export class Track {
  constructor(scene, mapId = 'city') {
    this.scene = scene;
    this.group = new THREE.Group();
    this.group.name = 'track-group';
    scene.add(this.group);
    this.tunnelGroup = new THREE.Group();
    this.tunnelGroup.name = 'track-tunnels';
    this.group.add(this.tunnelGroup);

    this.mapId = null;
    this.map = null;
    this.N = 0;
    this.ds = 2;
    this.L = 1;
    this.ready = false;
    this._preset = null;
    this._builtGeos = [];
    this._builtMeshes = [];
    this._alphaMap = null;

    // pooled frame objects (single-threaded; callers must copy what they keep)
    this._fa = this._emptyFrame();
    this._fb = this._emptyFrame();
    this._fc = this._emptyFrame();

    // Bind the public API to this instance: physics / modes / AI receive
    // `track.getSurfaceAt`, `track.surfaceKindAt` etc. as detached callbacks.
    for (const name of [
      'loadMap', 'frameAt', 'poseAt', 'wrapS', 'deltaS', 'kappaAt', 'bankAt',
      'inTunnel', 'project', 'getSurfaceAt', 'surfaceKindAt', 'placeVehicle',
      'updateVehicle', 'attitude', 'resolveBarrier', 'setQuality', 'update',
      'recreateTargets', 'reuploadInstances', 'dispose',
    ]) {
      if (typeof this[name] === 'function') this[name] = this[name].bind(this);
    }

    this._initMaterials();
    this.loadMap(mapId);
  }

  _emptyFrame() {
    return {
      x: 0, y: 0, cy: 0, z: 0, yaw: 0, kappa: 0, slope: 0, bank: 0,
      tx: 0, ty: 0, tz: 1, sx: 1, sy: 0, sz: 0, nx: 0, ny: 1, nz: 0,
    };
  }

  // ------------------------------------------------------------------ materials
  _initMaterials() {
    const asphalt = createAsphaltTextures(true);
    this._asphalt = asphalt;
    for (const t of [asphalt.map, asphalt.roughnessMap, asphalt.metalnessMap, asphalt.normalMap]) {
      t.repeat.set(4, 3.33);
    }
    this.roadMat = new THREE.MeshStandardMaterial({
      map: asphalt.map,
      roughnessMap: asphalt.roughnessMap,
      metalnessMap: asphalt.metalnessMap,
      normalMap: asphalt.normalMap,
      normalScale: new THREE.Vector2(0.7, 0.7),
      metalness: 1.0,
      roughness: 1.0,
      color: 0xb4bfd2,
      envMapIntensity: 0.6,
    });
    this.shoulderMat = new THREE.MeshStandardMaterial({
      color: 0x2a3244, roughness: 0.92, metalness: 0.0,
    });
    this.curbMat = new THREE.MeshStandardMaterial({
      map: createCurbTexture(),
      vertexColors: true,
      roughness: 0.62,
      metalness: 0.05,
    });
    this.lineMat = new THREE.MeshStandardMaterial({
      color: 0xe9f0ff,
      roughness: 0.45,
      metalness: 0.0,
      emissive: 0x5f7fb8,
      emissiveIntensity: 0.22,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    const concrete = createConcreteTextures();
    this.concreteMat = new THREE.MeshStandardMaterial({
      map: concrete.map,
      roughnessMap: concrete.roughnessMap,
      normalMap: concrete.normalMap,
      normalScale: new THREE.Vector2(0.8, 0.8),
      roughness: 1.0,
      metalness: 0.2,
      color: 0x9aa4b4,
      side: THREE.DoubleSide,
    });
    this.barrierMat = new THREE.MeshStandardMaterial({
      color: 0x8a96aa, roughness: 0.55, metalness: 0.65, side: THREE.DoubleSide,
    });
    this.emissiveMat = new THREE.MeshBasicMaterial({
      color: 0xffffff, vertexColors: true, side: THREE.DoubleSide, toneMapped: true,
    });
    this.checkerMat = new THREE.MeshBasicMaterial({ color: 0xffffff, vertexColors: true, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
    this.gantryMat = new THREE.MeshStandardMaterial({ color: 0x39445c, roughness: 0.5, metalness: 0.7 });
    const bb = createBillboardTexture(0);
    this.gantrySignMat = new THREE.MeshBasicMaterial({ map: bb, color: new THREE.Color(1.35, 1.35, 1.35), side: THREE.DoubleSide });

    this._sharedMaterials = [
      this.roadMat, this.shoulderMat, this.curbMat, this.lineMat, this.concreteMat,
      this.barrierMat, this.emissiveMat, this.checkerMat, this.gantryMat, this.gantrySignMat,
    ];
  }

  // ------------------------------------------------------------------ load
  loadMap(mapId) {
    const map = getMap(mapId);
    this.mapId = map.id;
    this.map = map;

    this._disposeReflector();
    this._clearBuilt();

    // ---- frame table ----
    const s = sampleLoop(map.ctrl, 2.0);
    this.N = s.N;
    this.ds = s.ds;
    this.L = s.L;
    this.Nc = s.N;
    this.cx = s.cx;
    this.cy = s.cy;
    this.cz = s.cz;
    this.yaw = s.yaw;
    this.slope = s.slope;
    this.kappa = s.kappa;
    let bank = new Float64Array(this.N);
    for (let i = 0; i < this.N; i++) {
      bank[i] = clamp(this.kappa[i] * (map.bankGain ?? 4.5), -(map.maxBank ?? 0.2), map.maxBank ?? 0.2);
    }
    bank = boxSmooth(bank, 6, 2, true);
    this.bank = bank;

    // ---- map-specific ranges ----
    this.tunnels = (map.tunnels || []).map((t) => ({ s0: t.from * this.L, s1: t.to * this.L }));
    this.bridges = (map.bridges || []).map((b) => ({ s0: b.from * this.L, s1: b.to * this.L }));

    // ---- retint shared materials ----
    this.roadMat.color.setHex(map.roadTint ?? 0xb4bfd2);
    this.roadMat.envMapIntensity = map.wetness >= 0.5 ? 0.85 : 0.35;
    this.shoulderMat.color.setHex(map.shoulderColor ?? (map.timeOfDay === 'night' ? 0x1c2436 : 0x8a8372));
    this.lineMat.color.setHex(map.laneColor ?? 0xe9f0ff);
    this.lineMat.emissive.setHex(map.laneColor ?? 0xe9f0ff);
    this.lineMat.emissiveIntensity = map.timeOfDay === 'night' ? 0.32 : 0.06;
    this.barrierMat.color.setHex(map.barrierColor ?? 0x8a96aa);
    this.concreteMat.color.setHex(map.timeOfDay === 'night' ? 0x5c667c : 0xc2c8d2);
    this.gantryMat.color.setHex(map.timeOfDay === 'night' ? 0x39445c : 0x8b96aa);

    // ---- geometry ----
    this._buildGeometry();

    // ---- planar wet-road reflector ----
    if (map.reflection && this.roadGeo) {
      this._buildReflector(map);
    }
    if (this._preset) this.setQuality(this._preset);
    this.ready = true;
  }

  _clearBuilt() {
    for (const m of this._builtMeshes) {
      m.parent?.remove(m);
    }
    // The wet-road reflector and sheen overlay are tracked separately.
    this.reflector?.parent?.remove(this.reflector);
    this.sheenMesh?.parent?.remove(this.sheenMesh);
    for (const g of this._builtGeos) {
      try { g.dispose(); } catch { /* ignore */ }
    }
    this._builtMeshes.length = 0;
    this._builtGeos.length = 0;
    this.roadGeo = null;
    this.reflector = null;
    this.sheenMesh = null;
    while (this.tunnelGroup.children.length) this.tunnelGroup.remove(this.tunnelGroup.children[0]);
  }

  _disposeReflector() {
    if (this.reflector) {
      try { this.reflector.dispose?.(); } catch { /* ignore */ }
      this.reflector.parent?.remove(this.reflector);
      this.reflector = null;
    }
    if (this._alphaMap) {
      this._alphaMap.dispose?.();
      this._alphaMap = null;
    }
    if (this.sheenMat) {
      this.sheenMat.dispose?.();
      this.sheenMat = null;
    }
    if (this.sheenMesh) {
      this.sheenMesh.parent?.remove(this.sheenMesh);
      this.sheenMesh = null;
    }
  }

  // ------------------------------------------------------------------ frames
  _fillFrame(s, out) {
    const N = this.N;
    const ds = this.ds;
    let ss = s % this.L;
    if (ss < 0) ss += this.L;
    let f = ss / ds;
    let i0 = Math.floor(f);
    if (i0 >= N) { i0 = 0; f = 0; }
    const t = f - i0;
    const i1 = (i0 + 1) % N;
    const cyaw = wrapAngle(this.yaw[i0] + wrapAngle(this.yaw[i1] - this.yaw[i0]) * t);
    out.yaw = cyaw;
    out.kappa = this.kappa[i0] + (this.kappa[i1] - this.kappa[i0]) * t;
    out.slope = this.slope[i0] + (this.slope[i1] - this.slope[i0]) * t;
    out.bank = this.bank[i0] + (this.bank[i1] - this.bank[i0]) * t;
    const cx = this.cx[i0] + (this.cx[i1] - this.cx[i0]) * t;
    const cy = this.cy[i0] + (this.cy[i1] - this.cy[i0]) * t;
    const cz = this.cz[i0] + (this.cz[i1] - this.cz[i0]) * t;
    out.cy = cy;

    const sy = Math.sin(cyaw);
    const cyw = Math.cos(cyaw);
    // tangent
    let tx = sy, ty = out.slope, tz = cyw;
    const tl = Math.hypot(tx, ty, tz) || 1;
    tx /= tl; ty /= tl; tz /= tl;
    // horizontal left lateral S
    const Sx = cyw, Sz = -sy;
    // U0 = normalize(T x S)
    let u0x = ty * Sz;
    let u0y = tz * Sx - tx * Sz;
    let u0z = -ty * Sx;
    const u0l = Math.hypot(u0x, u0y, u0z) || 1;
    u0x /= u0l; u0y /= u0l; u0z /= u0l;
    const sb = Math.sin(out.bank);
    const cb = Math.cos(out.bank);
    // banked lateral S' = S*cb - U0*sb ; banked up N = U0*cb + S*sb
    const BSx = Sx * cb - u0x * sb;
    const BSy = -u0y * sb;
    const BSz = Sz * cb - u0z * sb;
    const Nx = u0x * cb + Sx * sb;
    const Ny = u0y * cb;
    const Nz = u0z * cb + Sz * sb;

    out.tx = tx; out.ty = ty; out.tz = tz;
    out.sx = BSx; out.sy = BSy; out.sz = BSz;
    out.nx = Nx; out.ny = Ny; out.nz = Nz;
    out.x = cx; out.y = cy; out.z = cz;
    void TAU;
    return out;
  }

  /** Interpolated road-centre frame at arc length s (pooled object). */
  frameAt(s) {
    return this._fillFrame(s, this._fa);
  }

  /** World pose of the road surface at (s, u), u = lateral offset (+ = left). */
  poseAt(s, u = 0, lift = 0, out = null) {
    const fr = out || this._fb;
    this._fillFrame(s, fr);
    fr.cy = fr.y;
    // apply lift along un-banked/banked normal then lateral offset on the surface plane
    const lx = fr.x + fr.nx * lift + fr.sx * u;
    const ly = fr.y + fr.ny * lift + fr.sy * u;
    const lz = fr.z + fr.nz * lift + fr.sz * u;
    fr.x = lx; fr.y = ly; fr.z = lz;
    return fr;
  }

  wrapS(s) {
    const L = this.L;
    return ((s % L) + L) % L;
  }

  /** Signed shortest arc delta from s0 to s1 in [-L/2, L/2). */
  deltaS(s0, s1) {
    const L = this.L;
    let d = (s1 - s0) % L;
    if (d >= L / 2) d -= L;
    else if (d < -L / 2) d += L;
    return d;
  }

  kappaAt(s) {
    const ds = this.ds;
    const N = this.N;
    let ss = s % this.L;
    if (ss < 0) ss += this.L;
    const f = ss / ds;
    const i0 = Math.floor(f) % N;
    const i1 = (i0 + 1) % N;
    const t = f - Math.floor(f);
    return this.kappa[i0] + (this.kappa[i1] - this.kappa[i0]) * t;
  }

  bankAt(s) {
    const ds = this.ds;
    const N = this.N;
    let ss = s % this.L;
    if (ss < 0) ss += this.L;
    const f = ss / ds;
    const i0 = Math.floor(f) % N;
    const i1 = (i0 + 1) % N;
    const t = f - Math.floor(f);
    return this.bank[i0] + (this.bank[i1] - this.bank[i0]) * t;
  }

  _inRange(s, range, margin = 0) {
    let ss = s % this.L;
    if (ss < 0) ss += this.L;
    const a = range.s0 - margin;
    const b = range.s1 + margin;
    if (a < 0) return ss >= a + this.L || ss <= b;
    if (b > this.L) return ss >= a || ss <= b - this.L;
    return ss >= a && ss <= b;
  }

  inTunnel(s) {
    for (const t of this.tunnels) if (this._inRange(s, t, 0.4)) return true;
    return false;
  }

  // ------------------------------------------------------------------ queries
  /**
   * Project a world XZ position onto the nearest road centreline.
   * Returns { s, u, y, nx, ny, nz, yaw, bank, kappa, slope, tx.. }
   */
  project(x, z) {
    const N = this.N;
    const ds = this.ds;
    const X = this.cx;
    const Z = this.cz;
    let bestI = 0;
    let bestD = Infinity;
    for (let i = 0; i < N; i += 4) {
      const dx = x - X[i];
      const dz = z - Z[i];
      const d = dx * dx + dz * dz;
      if (d < bestD) { bestD = d; bestI = i; }
    }
    let bi = bestI;
    bestD = Infinity;
    for (let k = -4; k <= 4; k++) {
      const i = (bestI + k + N) % N;
      const dx = x - X[i];
      const dz = z - Z[i];
      const d = dx * dx + dz * dz;
      if (d < bestD) { bestD = d; bi = i; }
    }
    // Test the two neighbouring segments so s/u are continuous along the road.
    let bestSeg = bi;
    let bestT = 0;
    let bestU = 0;
    let bestErr = Infinity;
    let bestYaw = this.yaw[bi];
    const prev = (bi - 1 + N) % N;
    for (let pass = 0; pass < 2; pass++) {
      const a = pass === 0 ? prev : bi;
      const b = (a + 1) % N;
      const ax = X[a];
      const az = Z[a];
      const bx = X[b] - ax;
      const bz = Z[b] - az;
      const len2 = bx * bx + bz * bz || 1e-9;
      const t = clamp(((x - ax) * bx + (z - az) * bz) / len2, 0, 1);
      const px = ax + bx * t;
      const pz = az + bz * t;
      const yaw = wrapAngle(this.yaw[a] + wrapAngle(this.yaw[b] - this.yaw[a]) * t);
      const dx = x - px;
      const dz = z - pz;
      const u = dx * Math.cos(yaw) - dz * Math.sin(yaw);
      const err = dx * dx + dz * dz - u * u;
      if (err < bestErr) {
        bestErr = err;
        bestSeg = a;
        bestT = t;
        bestU = u;
        bestYaw = yaw;
      }
    }
    const s = this.wrapS((bestSeg + bestT) * ds);
    const fr = this._fillFrame(s, this._fc);
    void bestYaw;
    const res = this._projectOut || (this._projectOut = {});
    res.s = s;
    res.u = bestU;
    res.centerY = fr.y;
    res.y = fr.y + fr.sy * bestU;
    res.yaw = fr.yaw;
    res.kappa = fr.kappa;
    res.slope = fr.slope;
    res.bank = fr.bank;
    res.nx = fr.nx; res.ny = fr.ny; res.nz = fr.nz;
    res.tx = fr.tx; res.ty = fr.ty; res.tz = fr.tz;
    res.sx = fr.sx; res.sy = fr.sy; res.sz = fr.sz;
    return res;
  }

  /** Surface query in the shape physics expects. */
  getSurfaceAt(x, z) {
    const q = this.project(x, z);
    this._surfOut = this._surfOut || {};
    const o = this._surfOut;
    o.found = true;
    o.x = x;
    o.z = z;
    o.y = q.y;
    o.nx = q.nx; o.ny = q.ny; o.nz = q.nz;
    o.width = ROAD.WIDTH;
    o.banking = q.bank;
    o.elevation = q.y;
    o.slope = q.slope;
    o.s = q.s;
    o.u = q.u;
    o.yaw = q.yaw;
    o.kappa = q.kappa;
    return o;
  }

  /** Surface classification for wheel grip: dry / wet / curb / offroad. */
  surfaceKindAt(x, z) {
    const q = this.project(x, z);
    const au = Math.abs(q.u);
    if (au > 11.56) return 'offroad';
    if (au > 10.72) return 'curb';
    const wet = this.map?.wetness ?? 0;
    if (wet >= 0.5) {
      const u = q.u;
      const s = q.s;
      const w =
        Math.sin(s * 0.027 + Math.sin(u * 0.43 + 1.2) * 1.75) * 0.55 +
        Math.sin(s * 0.0117 + 2.1 + u * 0.12) * 0.3 +
        Math.sin(s * 0.071 - 0.4 + u * 0.19) * 0.15;
      if (w > 0.36) return 'wet';
    }
    return 'dry';
  }

  // ------------------------------------------------------------------ vehicle helpers
  /** Put a vehicle on the road at arc length s, lateral offset u. */
  placeVehicle(v, s, u, dist = 0) {
    const fr = this.poseAt(s, u, 0);
    v.pos.set(fr.x, fr.y, fr.z);
    v.heading = fr.yaw;
    v.yawRate = 0;
    v.steerAngle = 0;
    v.steerVisual = 0;
    v.visualYaw = 0;
    v.lateral = 0;
    v.drifting = false;
    v.driftDir = 0;
    v.driftCharge = 0;
    v.vy = 0;
    v.onGround = true;
    v.airTime = 0;
    const spd = Number.isFinite(v.speed) ? v.speed : 0;
    const hx = Math.sin(fr.yaw);
    const hz = Math.cos(fr.yaw);
    v.vel.set(hx * spd, 0, hz * spd);
    v._px = fr.x;
    v._pz = fr.z;
    v._ph = v.heading;
    v.trackS = this.wrapS(s);
    v._trackPrevS = v.trackS;
    v.trackU = u;
    v.trackDist = dist;
    v.trackYaw = fr.yaw;
    v.trackSlope = fr.slope;
    v.trackBank = fr.bank;
    v._trackSurf = { nx: fr.nx, ny: fr.ny, nz: fr.nz, yaw: fr.yaw };
    return fr;
  }

  /** Re-project a vehicle after a physics step and accumulate lap distance. */
  updateVehicle(v) {
    const prevS = v.trackS;
    const q = this.project(v.pos.x, v.pos.z);
    if (!Number.isFinite(prevS)) {
      v.trackDist = q.s;
    } else {
      v.trackDist = (Number.isFinite(v.trackDist) ? v.trackDist : 0) + this.deltaS(prevS, q.s);
    }
    v.trackS = q.s;
    v._trackPrevS = q.s;
    v.trackU = q.u;
    v.trackYaw = q.yaw;
    v.trackSlope = q.slope;
    v.trackBank = q.bank;
    v._trackSurf = { nx: q.nx, ny: q.ny, nz: q.nz, yaw: q.yaw };
  }

  /** Pitch/roll (radians) so a car mesh sits flush on the banked/sloped road. */
  attitude(v) {
    const surf = v._trackSurf;
    if (!surf) return { pitch: 0, roll: 0 };
    const ny = Math.max(0.3, surf.ny || 1);
    const h = (v.heading || 0) + (v.visualYaw || 0);
    const fx = Math.sin(h);
    const fz = Math.cos(h);
    const lx = Math.cos(h);
    const lz = -Math.sin(h);
    const pitch = Math.asin(clamp((surf.nx * fx + surf.nz * fz) / ny, -0.45, 0.45));
    const roll = Math.asin(clamp(-(surf.nx * lx + surf.nz * lz) / ny, -0.5, 0.5));
    return { pitch, roll };
  }

  // ------------------------------------------------------------------ barrier collision
  /**
   * Track-relative guardrail collision: each OBB corner is projected into (s, u);
   * corners beyond ±(BARRIER_X - 0.06) are pushed back along the road's lateral
   * normal with an impulse + yaw torque, so barriers follow hairpins and bridges.
   */
  resolveBarrier(v, events = null) {
    const pos = v.pos;
    const heading = v.heading || 0;
    const sh = Math.sin(heading);
    const ch = Math.cos(heading);
    const hw = v.halfWidth || 0.92;
    const hl = v.halfLength || 2.1;
    const limit = ROAD.BARRIER_X - 0.06;
    const corners = [[hw, hl], [-hw, hl], [hw, -hl], [-hw, -hl]];
    let worst = null;
    for (const [lx, lz] of corners) {
      const cx = pos.x + lx * ch + lz * sh;
      const cz = pos.z - lx * sh + lz * ch;
      const q = this.project(cx, cz);
      const side = q.u >= 0 ? 1 : -1;
      const pen = Math.abs(q.u) - limit;
      if (pen > 0 && (!worst || pen > worst.pen)) {
        worst = { pen, side, cx, cz, yaw: q.yaw, u: q.u };
      }
    }
    if (!worst) return null;

    const { side, cx, cz, pen, yaw } = worst;
    const rx = cx - pos.x;
    const rz = cz - pos.z;
    // Inward normal: -side * S where S = (cos yaw, 0, -sin yaw)
    const nx = -side * Math.cos(yaw);
    const nz = side * Math.sin(yaw);
    const m = v.mass || 1250;
    const I = v.inertia || 2600;
    const im = 1 / m;
    const ii = 1 / I;

    pos.x += nx * pen;
    pos.z += nz * pen;

    const w = v.yawRate || 0;
    const rvx = v.vel.x + w * rz;
    const rvz = v.vel.z - w * rx;
    const vn = rvx * nx + rvz * nz;
    let j = 0;
    if (vn < 0) {
      const rn = rx * nz - rz * nx;
      const denom = im + rn * rn * ii;
      j = (-(1 + 0.2) * vn) / Math.max(1e-9, denom);
      const jx = nx * j;
      const jz = nz * j;
      v.vel.x += jx * im;
      v.vel.z += jz * im;
      v.yawRate = clamp(w + (rz * jx - rx * jz) * ii, -3.2, 3.2);
      // Rail friction along the road tangent T = (sin yaw, 0, cos yaw).
      const tx = Math.sin(yaw);
      const tz = Math.cos(yaw);
      const vt = rvx * tx + rvz * tz;
      const rt = rx * tz - rz * tx;
      const denomT = im + rt * rt * ii;
      const jt = clamp(-vt / Math.max(1e-9, denomT), -0.32 * Math.abs(j), 0.32 * Math.abs(j));
      v.vel.x += tx * jt * im;
      v.vel.z += tz * jt * im;
      v.yawRate = clamp(v.yawRate + (rz * tx * jt - rx * tz * jt) * ii, -3.2, 3.2);
    } else {
      v.vel.x *= 1 - 0.25 / 60;
      v.vel.z *= 1 - 0.25 / 60;
    }
    syncBodyFromWorld(v);
    const strength = clamp(0.16 + (-vn) / 22 + pen * 0.8, 0.15, 1);
    const ev = { side, strength, impulse: j, depth: pen, x: cx, z: cz };
    if (events && !(v.wallCd > 0)) {
      v.wallCd = 0.24;
      events.push({ type: 'wall', ...ev });
    }
    return ev;
  }

  // ------------------------------------------------------------------ geometry builders
  _rowsFull(stepMeters = 4) {
    // Rows for a full loop, every `stepMeters`, with row0 duplicated at the end.
    const stride = Math.max(1, Math.round(stepMeters / this.ds));
    const rows = [];
    for (let i = 0; i < this.N; i += stride) rows.push(i * this.ds);
    rows.push(this.L);
    return rows;
  }

  _rowsRange(s0, s1, stepMeters = 4) {
    const len = s1 - s0;
    const n = Math.max(1, Math.ceil(len / stepMeters));
    const rows = [];
    for (let i = 0; i <= n; i++) rows.push(s0 + (len * i) / n);
    return rows;
  }

  /**
   * Generic ribbon builder following the track frame.
   * cols: [{ u, lift, uvU }] static column descriptors (ascending u for +Y winding)
   * or a function (rowIndex, s, frame) -> [{u, lift, uvU}].
   * opts: uvV(s), color(colIdx,rowIdx,s), normal(colIdx,rowIdx,frame), flip.
   */
  _makeRibbon(rows, cols, material, opts = {}) {
    const C = Array.isArray(cols) ? cols.length : cols(0, rows[0], this.poseAt(rows[0], 0, 0, this._fb)).length;
    const R = rows.length;
    const positions = new Float32Array(R * C * 3);
    const normals = new Float32Array(R * C * 3);
    const uvs = new Float32Array(R * C * 2);
    const colors = opts.color ? new Float32Array(R * C * 3) : null;
    const uvV = opts.uvV || ((s) => s / 20);
    const colNormal = opts.normal || null;
    const fr = this._fb;
    for (let r = 0; r < R; r++) {
      const s = rows[r];
      this._fillFrame(s, fr);
      const rowCols = Array.isArray(cols) ? cols : cols(r, s, fr);
      for (let c = 0; c < C; c++) {
        const desc = rowCols[c];
        const u = desc.u;
        const lift = desc.lift || 0;
        const vi = r * C + c;
        positions[vi * 3] = fr.x + fr.nx * lift + fr.sx * u;
        positions[vi * 3 + 1] = fr.y + fr.ny * lift + fr.sy * u;
        positions[vi * 3 + 2] = fr.z + fr.nz * lift + fr.sz * u;
        let nx = fr.nx, ny = fr.ny, nz = fr.nz;
        if (colNormal) {
          const n = colNormal(c, r, fr);
          nx = n[0]; ny = n[1]; nz = n[2];
        }
        normals[vi * 3] = nx;
        normals[vi * 3 + 1] = ny;
        normals[vi * 3 + 2] = nz;
        uvs[vi * 2] = desc.uvU ?? c / (C - 1);
        uvs[vi * 2 + 1] = uvV(s);
        if (colors) {
          const col = opts.color(c, r, s);
          colors[vi * 3] = col[0];
          colors[vi * 3 + 1] = col[1];
          colors[vi * 3 + 2] = col[2];
        }
      }
    }
    const indices = [];
    const flip = !!opts.flip;
    for (let r = 0; r < R - 1; r++) {
      for (let c = 0; c < C - 1; c++) {
        const a = r * C + c;
        const b = a + 1;
        const c2 = a + C;
        const d = c2 + 1;
        if (flip) indices.push(a, b, c2, b, d, c2);
        else indices.push(a, c2, b, b, c2, d);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    if (colors) geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setIndex(indices);
    geo.computeBoundingSphere();
    this._builtGeos.push(geo);
    return geo;
  }

  _addMesh(geo, material, parent = this.group, opts = {}) {
    const mesh = new THREE.Mesh(geo, material);
    if (opts.noCull) mesh.frustumCulled = false;
    if (opts.renderOrder != null) mesh.renderOrder = opts.renderOrder;
    mesh.matrixAutoUpdate = false;
    mesh.updateMatrix();
    parent.add(mesh);
    this._builtMeshes.push(mesh);
    return mesh;
  }

  _basisMatrix(poser, w, h, d) {
    // Box (unit, base at y=0) aligned to the road frame: X=left S', Y=up N, Z=forward T.
    const m = new THREE.Matrix4();
    const basis = new THREE.Matrix4().makeBasis(
      new THREE.Vector3(poser.sx, poser.sy, poser.sz),
      new THREE.Vector3(poser.nx, poser.ny, poser.nz),
      new THREE.Vector3(poser.tx, poser.ty, poser.tz)
    );
    // note: S' x N = T (right-handed)
    const scale = new THREE.Matrix4().makeScale(w, h, d);
    m.multiplyMatrices(basis, scale);
    m.setPosition(poser.x, poser.y, poser.z);
    return m;
  }

  _buildGeometry() {
    const map = this.map;
    const rowsAll = this._rowsFull(4);
    const HW = HALF;

    // ---- road surface ----
    const roadUs = [-HW, -HW / 3, HW / 3, HW];
    const roadCols = roadUs.map((u) => ({ u, lift: 0, uvU: (u + HW) / (2 * HW) }));
    const roadGeo = this._makeRibbon(rowsAll, roadCols, this.roadMat, {
      uvV: (s) => s / 20,
    });
    this.roadGeo = roadGeo;
    this._addMesh(roadGeo, this.roadMat, this.group, { renderOrder: 0 });

    // ---- shoulders (gravel / sidewalk apron) ----
    for (const side of [-1, 1]) {
      const a = side * (HW + 0.62);
      const b = side * (HW + 5.6);
      const cols = side > 0
        ? [{ u: a, lift: 0.0, uvU: 0 }, { u: b, lift: -0.35, uvU: 1 }]
        : [{ u: b, lift: -0.35, uvU: 0 }, { u: a, lift: 0.0, uvU: 1 }];
      const geo = this._makeRibbon(rowsAll, cols, this.shoulderMat, { uvV: (s) => s / 8 });
      this._addMesh(geo, this.shoulderMat, this.group, { renderOrder: 0 });
    }

    // ---- curbs ----
    const cA = new THREE.Color(map.curbA ?? 0xff2d55);
    const cB = new THREE.Color(map.curbB ?? 0xf4f7ff);
    for (const side of [-1, 1]) {
      const inner = side * (HW + 0.02);
      const outer = side * (HW + 0.68);
      const cols = side > 0
        ? [{ u: inner, lift: 0.035, uvU: 0 }, { u: outer, lift: 0.13, uvU: 1 }]
        : [{ u: outer, lift: 0.13, uvU: 0 }, { u: inner, lift: 0.035, uvU: 1 }];
      const geo = this._makeRibbon(rowsAll, cols, this.curbMat, {
        uvV: (s) => s / 3.84,
        color: (c, r, s) => {
          const col = Math.floor(s / 3.84 + 1e-6) % 2 === 0 ? cA : cB;
          return [col.r, col.g, col.b];
        },
      });
      this._addMesh(geo, this.curbMat, this.group, { renderOrder: 1 });
    }

    // ---- solid edge lines ----
    for (const side of [-1, 1]) {
      const e = side * ROAD.EDGE_X;
      const cols = side > 0
        ? [{ u: e - 0.1, lift: 0.028, uvU: 0 }, { u: e + 0.1, lift: 0.028, uvU: 1 }]
        : [{ u: e - 0.1, lift: 0.028, uvU: 0 }, { u: e + 0.1, lift: 0.028, uvU: 1 }];
      const geo = this._makeRibbon(rowsAll, cols, this.lineMat, { uvV: (s) => s / 8 });
      this._addMesh(geo, this.lineMat, this.group, { renderOrder: 2 });
    }

    // ---- dashed lane dividers ----
    {
      const positions = [];
      const normals = [];
      const uvs = [];
      const indices = [];
      let quad = 0;
      const halfLen = 2.1;
      const halfW = 0.11;
      const period = 12;
      for (let sc = 4; sc < this.L; sc += period) {
        const s0 = sc - halfLen;
        const s1 = Math.min(this.L, sc + halfLen);
        const f0 = this._fillFrame(s0, this._fa);
        const p0 = { x: f0.x, y: f0.y, z: f0.z, sx: f0.sx, sy: f0.sy, sz: f0.sz, nx: f0.nx, ny: f0.ny, nz: f0.nz };
        const f1 = this._fillFrame(s1, this._fb);
        const p1 = { x: f1.x, y: f1.y, z: f1.z, sx: f1.sx, sy: f1.sy, sz: f1.sz, nx: f1.nx, ny: f1.ny, nz: f1.nz };
        for (const laneU of ROAD.DASH_X) {
          const corners = [
            [laneU - halfW, p0, 0], [laneU + halfW, p0, 1],
            [laneU - halfW, p1, 0], [laneU + halfW, p1, 1],
          ];
          for (const [off, p, uu] of corners) {
            positions.push(p.x + p.nx * 0.03 + p.sx * off, p.y + p.ny * 0.03 + p.sy * off, p.z + p.nz * 0.03 + p.sz * off);
            normals.push(p.nx, p.ny, p.nz);
            uvs.push(uu, p === p0 ? 0 : 1);
          }
          indices.push(quad, quad + 2, quad + 1, quad + 1, quad + 2, quad + 3);
          quad += 4;
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeBoundingSphere();
      this._builtGeos.push(geo);
      this._addMesh(geo, this.lineMat, this.group, { renderOrder: 2 });
    }

    // ---- guard rails (vertical bands following the road frame) ----
    for (const side of [-1, 1]) {
      const U = side * (ROAD.BARRIER_X + 0.06);
      const cols = [
        { u: U, lift: 0.06, uvU: 0 },
        { u: U, lift: 0.96, uvU: 1 },
      ];
      const geo = this._makeRibbon(rowsAll, cols, this.barrierMat, {
        uvV: (s) => s / 4,
        normal: (c, r, fr) => [-side * Math.cos(fr.yaw), 0, side * Math.sin(fr.yaw)],
        flip: side > 0,
      });
      this._addMesh(geo, this.barrierMat, this.group, { renderOrder: 1 });
      // top rail cap (horizontal thin strip so the guard rail reads as 3D)
      const capCols = [{ u: U - 0.09, lift: 0.97, uvU: 0 }, { u: U + 0.09, lift: 0.97, uvU: 1 }];
      const capGeo = this._makeRibbon(rowsAll, capCols, this.barrierMat, { uvV: (s) => s / 4 });
      this._addMesh(capGeo, this.barrierMat, this.group, { renderOrder: 1 });
    }

    // ---- start / finish checker band + gantry ----
    this._buildStartLine();

    // ---- tunnels ----
    for (const t of this.tunnels) this._buildTunnel(t.s0, t.s1);

    // ---- bridge pylons ----
    for (const b of this.bridges) this._buildBridge(b.s0, b.s1);
  }

  _buildStartLine() {
    // checker band spanning s ∈ [-4.2, 0]
    const positions = [];
    const normals = [];
    const colors = [];
    const indices = [];
    let quad = 0;
    const colsN = 20;
    const rowS = [-4.2, -2.1, 0];
    const frames = rowS.map((s) => {
      const fr = this._fillFrame(s, this._ef || (this._ef = this._emptyFrame()));
      return { x: fr.x, y: fr.y, z: fr.z, sx: fr.sx, sy: fr.sy, sz: fr.sz, nx: fr.nx, ny: fr.ny, nz: fr.nz };
    });
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < colsN; c++) {
        const u0 = -HALF + 0.25 + (c / colsN) * (2 * HALF - 0.5);
        const u1 = -HALF + 0.25 + ((c + 1) / colsN) * (2 * HALF - 0.5);
        const fa = frames[r];
        const fb = frames[r + 1];
        const pts = [[u0, fa], [u1, fa], [u0, fb], [u1, fb]];
        for (const [u, f] of pts) {
          positions.push(f.x + f.nx * 0.035 + f.sx * u, f.y + f.ny * 0.035 + f.sy * u, f.z + f.nz * 0.035 + f.sz * u);
          normals.push(f.nx, f.ny, f.nz);
        }
        const white = (r + c) % 2 === 0;
        const v = white ? 1.0 : 0.03;
        for (let k = 0; k < 4; k++) colors.push(v, v, v);
        indices.push(quad, quad + 2, quad + 1, quad + 1, quad + 2, quad + 3);
        quad += 4;
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.setIndex(indices);
    geo.computeBoundingSphere();
    this._builtGeos.push(geo);
    this._addMesh(geo, this.checkerMat, this.group, { renderOrder: 3 });

    // gantry arch at s = 0
    const boxGeo = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
    this._builtGeos.push(boxGeo);
    const addBox = (s, u, lift, w, h, d, mat, parent = this.group) => {
      const fr = this.poseAt(s, u, lift, this._fb);
      const b = new THREE.Matrix4().makeBasis(
        new THREE.Vector3(fr.sx, fr.sy, fr.sz),
        new THREE.Vector3(fr.nx, fr.ny, fr.nz),
        new THREE.Vector3(fr.tx, fr.ty, fr.tz)
      );
      const m = new THREE.Matrix4().multiplyMatrices(b, new THREE.Matrix4().makeScale(w, h, d));
      m.setPosition(fr.x, fr.y, fr.z);
      const mesh = new THREE.Mesh(boxGeo, mat);
      mesh.matrixAutoUpdate = false;
      mesh.matrix.copy(m);
      parent.add(mesh);
      this._builtMeshes.push(mesh);
      return mesh;
    };
    addBox(-0.6, -(ROAD.BARRIER_X + 0.4), 0, 1.0, 8.0, 1.0, this.gantryMat);
    addBox(-0.6, ROAD.BARRIER_X + 0.4, 0, 1.0, 8.0, 1.0, this.gantryMat);
    const fr = this.poseAt(-0.6, 0, 7.7, this._fb);
    const top = addBox(-0.6, 0, 6.55, 27.2, 2.2, 1.1, this.gantryMat);
    void fr;
    void top;
    // banner sign hanging under the beam (faces oncoming cars = -T)
    const signPos = this.poseAt(-0.05, 0, 6.2, this._fb);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(10.5, 2.2), this.gantrySignMat);
    sign.matrixAutoUpdate = false;
    const sb = new THREE.Matrix4().makeBasis(
      new THREE.Vector3(-Math.cos(signPos.yaw), 0, Math.sin(signPos.yaw)),
      new THREE.Vector3(0, 1, 0),
      new THREE.Vector3(-Math.sin(signPos.yaw), 0, -Math.cos(signPos.yaw))
    );
    // basis above: X = -S (flip texture horizontally only), Y = up, Z = -T (facing back toward approaching cars)
    sign.matrix.copy(sb);
    sign.matrix.setPosition(signPos.x, signPos.y + 1.1, signPos.z);
    this.group.add(sign);
    this._builtMeshes.push(sign);
  }

  _buildTunnel(s0, s1) {
    const rows = this._rowsRange(s0 - 1.5, s1 + 1.5, 4);
    const concrete = this.concreteMat;
    const wallU = ROAD.TUNNEL_WALL_X + 0.25;
    // walls
    for (const side of [-1, 1]) {
      const U = side * wallU;
      const cols = [
        { u: U, lift: 0.0, uvU: 0 },
        { u: U, lift: 8.15, uvU: 1 },
      ];
      const geo = this._makeRibbon(rows, cols, concrete, {
        uvV: (s) => s / 6,
        normal: (c, r, fr) => [-side * Math.cos(fr.yaw), 0, side * Math.sin(fr.yaw)],
      });
      const mesh = this._addMesh(geo, concrete, this.tunnelGroup, { renderOrder: 0 });
      void mesh;
    }
    // ceiling
    {
      const cols = [
        { u: -(wallU + 0.6), lift: 8.3, uvU: 0 },
        { u: 0, lift: 8.3, uvU: 0.5 },
        { u: wallU + 0.6, lift: 8.3, uvU: 1 },
      ];
      const geo = this._makeRibbon(rows, cols, concrete, {
        uvV: (s) => s / 6,
        normal: () => [0, -1, 0],
        flip: true,
      });
      this._addMesh(geo, concrete, this.tunnelGroup, { renderOrder: 0 });
    }
    // emissive wall strips + ceiling lamps
    const em = this.emissiveMat;
    const len = s1 - s0;
    for (const side of [-1, 1]) {
      for (let d = 4; d < len - 2; d += 8) {
        const a = s0 + d;
        const b = Math.min(s1 - 1, a + 3.2);
        const rws = [a, b];
        const cols = [
          { u: side * (wallU - 0.12), lift: 4.5, uvU: 0 },
          { u: side * (wallU - 0.12), lift: 5.05, uvU: 1 },
        ];
        const geo = this._makeRibbon(rws, cols, em, {
          uvV: (s) => s / 4,
          color: (c, r, s) => {
            const k = Math.round((s - s0) / 8) % 3;
            return k === 0 ? [3.6, 1.6, 0.35] : [0.4, 2.2, 3.2];
          },
        });
        this._addMesh(geo, em, this.tunnelGroup, { renderOrder: 3, noCull: true });
      }
    }
    for (let d = 6; d < len - 2; d += 14) {
      const a = s0 + d;
      const b = Math.min(s1 - 1, a + 1.1);
      const rws = [a, b];
      const cols = [
        { u: -1.7, lift: 8.22, uvU: 0 },
        { u: 1.7, lift: 8.22, uvU: 1 },
      ];
      const geo = this._makeRibbon(rws, cols, em, {
        uvV: (s) => s / 4,
        color: () => [4.6, 3.9, 2.9],
        normal: () => [0, -1, 0],
        flip: true,
      });
      this._addMesh(geo, em, this.tunnelGroup, { renderOrder: 3, noCull: true });
    }
    // portals at both ends
    const boxGeo = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
    this._builtGeos.push(boxGeo);
    for (const sP of [s0 - 0.2, s1 + 0.2]) {
      for (const [u, lift, w, h, d] of [
        [0, 8.55, 28.8, 1.9, 1.6],
        [-(wallU + 0.65), 0, 1.6, 9.3, 1.8],
        [wallU + 0.65, 0, 1.6, 9.3, 1.8],
      ]) {
        const fr = this.poseAt(sP, u, lift, this._fb);
        const b = new THREE.Matrix4().makeBasis(
          new THREE.Vector3(fr.sx, fr.sy, fr.sz),
          new THREE.Vector3(fr.nx, fr.ny, fr.nz),
          new THREE.Vector3(fr.tx, fr.ty, fr.tz)
        );
        const m = new THREE.Matrix4().multiplyMatrices(b, new THREE.Matrix4().makeScale(w, h, d));
        m.setPosition(fr.x, fr.y, fr.z);
        const mesh = new THREE.Mesh(boxGeo, concrete);
        mesh.matrixAutoUpdate = false;
        mesh.matrix.copy(m);
        this.tunnelGroup.add(mesh);
        this._builtMeshes.push(mesh);
      }
    }
  }

  _buildBridge(s0, s1) {
    const boxGeo = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
    this._builtGeos.push(boxGeo);
    const baseY = this.map?.terrain?.base ?? -6;
    const rows = this._rowsRange(s0, s1, 4);
    // Deck slab underside + side fascias so the bridge reads as a real deck.
    {
      const under = [{ u: -13.2, lift: -0.62, uvU: 0 }, { u: 13.2, lift: -0.62, uvU: 1 }];
      const g = this._makeRibbon(rows, under, this.concreteMat, {
        uvV: (s) => s / 6,
        normal: (c, r, fr) => [-fr.nx, -fr.ny, -fr.nz],
        flip: true,
      });
      this._addMesh(g, this.concreteMat, this.group);
      for (const side of [-1, 1]) {
        const U = side * 13.2;
        const cols = [{ u: U, lift: -0.62, uvU: 0 }, { u: U, lift: 0.02, uvU: 1 }];
        const fg = this._makeRibbon(rows, cols, this.concreteMat, {
          uvV: (s) => s / 6,
          normal: (c, r, fr) => [side * Math.cos(fr.yaw), 0, -side * Math.sin(fr.yaw)],
          flip: side < 0,
        });
        this._addMesh(fg, this.concreteMat, this.group);
      }
    }
    const spacing = 28;
    for (let s = s0 + 8; s < s1 - 4; s += spacing) {
      const fr = this.poseAt(s, 0, 0, this._fb);
      const deckY = fr.y - 1.1;
      const h = Math.max(4, deckY - baseY + 2);
      // Pier columns (world-vertical, anchored at the terrain / seabed).
      for (const side of [-1, 1]) {
        const fp = this.poseAt(s, side * 6.8, 0, this._fb);
        const b = new THREE.Matrix4().makeBasis(
          new THREE.Vector3(fr.sx, 0, fr.sz).normalize(),
          new THREE.Vector3(0, 1, 0),
          new THREE.Vector3(fr.tx, 0, fr.tz).normalize()
        );
        const m = new THREE.Matrix4().multiplyMatrices(b, new THREE.Matrix4().makeScale(1.9, h, 2.2));
        m.setPosition(fp.x, baseY - 2, fp.z);
        const mesh = new THREE.Mesh(boxGeo, this.concreteMat);
        mesh.matrixAutoUpdate = false;
        mesh.matrix.copy(m);
        this.group.add(mesh);
        this._builtMeshes.push(mesh);
      }
      // deck cross-beam under the road
      const cb = new THREE.Matrix4().makeBasis(
        new THREE.Vector3(fr.sx, fr.sy, fr.sz),
        new THREE.Vector3(fr.nx, fr.ny, fr.nz),
        new THREE.Vector3(fr.tx, fr.ty, fr.tz)
      );
      const cm = new THREE.Matrix4().multiplyMatrices(cb, new THREE.Matrix4().makeScale(20.5, 1.0, 2.4));
      cm.setPosition(fr.x, fr.y - 1.7, fr.z);
      const beam = new THREE.Mesh(boxGeo, this.gantryMat);
      beam.matrixAutoUpdate = false;
      beam.matrix.copy(cm);
      this.group.add(beam);
      this._builtMeshes.push(beam);
      void h;
    }
  }

  _buildReflector(map) {
    const makeTarget = () => {
      const r = new WetReflector(this.roadGeo, {
        color: map.reflectColor ?? 0x9fb8e0,
        textureWidth: this._preset?.reflectionSize || 256,
        textureHeight: this._preset?.reflectionSize || 256,
        frameInterval: this._preset?.reflectionInterval || 2,
        clipBias: 0.004,
        wetMap: this._asphalt.wetMask,
        opacity: map.wetness >= 0.5 ? 0.62 : 0.3,
        wetRepeat: new THREE.Vector2(2, 0.667),
      });
      r.planePosition = new THREE.Vector3(0, 0, 0);
      r.planeNormal = new THREE.Vector3(0, 1, 0);
      r.frustumCulled = false;
      r.renderOrder = 2;
      r.matrixAutoUpdate = false;
      r.updateMatrix();
      r.layers.set(0);
      // The reflector must not render itself or additive volumetrics into its mirror.
      r.userData.isRoadMirror = true;
      return r;
    };
    this.reflector = makeTarget();
    this.group.add(this.reflector);

    // Screen-space-free env-map sheen fallback (LOW preset / reflection off).
    if (!this._alphaMap) {
      const clone = this._asphalt.wetMask.clone();
      clone.repeat.set(2, 0.667);
      clone.needsUpdate = true;
      this._alphaMap = clone;
      this.sheenMat = new THREE.MeshStandardMaterial({
        color: map.reflectColor ?? 0x9fb8e0,
        roughness: 0.08,
        metalness: 1.0,
        envMapIntensity: 1.6,
        alphaMap: clone,
        transparent: true,
        opacity: map.wetness >= 0.5 ? 0.55 : 0.25,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      });
    }
    this.sheenMesh = new THREE.Mesh(this.roadGeo, this.sheenMat);
    this.sheenMesh.frustumCulled = false;
    this.sheenMesh.renderOrder = 2;
    this.sheenMesh.matrixAutoUpdate = false;
    this.sheenMesh.visible = false;
    this.group.add(this.sheenMesh);
  }

  // ------------------------------------------------------------------ runtime
  setQuality(preset) {
    this._preset = preset;
    if (this.reflector) {
      const size = preset.reflectionSize || 256;
      this.reflector.setSize(size, size);
      this.reflector.setInterval(preset.reflectionInterval || 2);
      const on = !!preset.reflection && !!this.map?.reflection;
      this.reflector.setEnabled(on);
      this.reflector.visible = on;
      if (this.sheenMesh) this.sheenMesh.visible = !on;
    }
  }

  /** Called every frame with the player's arc position and vehicle. */
  update(playerS, time = 0, playerVehicle = null) {
    if (!this.ready) return;
    if (this.reflector && this.reflector.enabled) {
      // Mirror about the road tangent plane just behind the player so the
      // reflection stays anchored to the wet surface on hills and banking.
      let ss = Number.isFinite(playerS) ? playerS : 0;
      if (playerVehicle && Number.isFinite(playerVehicle.trackS)) ss = playerVehicle.trackS;
      const fr = this.poseAt(this.wrapS(ss), 0, 0.02, this._fb);
      this.reflector.planePosition.set(fr.x, fr.y, fr.z);
      this.reflector.planeNormal.set(fr.nx, fr.ny, fr.nz);
    }
    if (this.sheenMesh && this.sheenMesh.visible && Number.isFinite(time)) {
      // subtle shimmer of the wet sheen via env intensity
      this.sheenMat.envMapIntensity = 1.5 + 0.15 * Math.sin(time * 0.7);
    }
  }

  recreateTargets() {
    this.reflector?.recreateTargets?.();
  }

  reuploadInstances() {
    /* road geometry is static; instance buffers live in the scenery module */
  }

  dispose() {
    this._disposeReflector();
    this._clearBuilt();
    for (const m of this._sharedMaterials || []) {
      try { m?.dispose?.(); } catch { /* ignore */ }
    }
    this.scene.remove(this.group);
    this.ready = false;
  }
}
