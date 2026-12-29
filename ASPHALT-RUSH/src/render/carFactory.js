// Procedural arcade cars: six distinct silhouettes built from lofted bodies,
// clearcoat PBR paint, working steering/spin/suspension, emissive lights,
// nitro flames, underglow, contact shadow and additive headlight cones.
import * as THREE from 'three';
import { createCarPaintTextures, createShadowBlobTexture, makeGlowTexture } from './materialsPBR.js';
import { createConeMaterial, VOLUMETRIC_LAYER } from './volumetrics.js';
import { clamp, damp } from '../game/constants.js';

const SHAPES = {
  compact: {
    L: 3.55, W: 1.72, under: 0.22, belt: 0.80, hoodSlope: 0.16, trunkSlope: 0.05,
    wheelR: 0.32, wheelW: 0.25, wheelbase: 2.35, cabinH: 0.53, topScale: 0.76,
    cabin: { rearBase: -0.44, rearRoof: -0.30, frontRoof: 0.03, frontBase: 0.29 },
    spoiler: 'lip', exhausts: [{ x: -0.42, y: 0.3 }], exhaustR: 0.055, widebody: 0.01,
  },
  muscle: {
    L: 4.55, W: 1.96, under: 0.2, belt: 0.86, hoodSlope: 0.11, trunkSlope: 0.06,
    wheelR: 0.36, wheelW: 0.31, wheelbase: 2.85, cabinH: 0.46, topScale: 0.7,
    cabin: { rearBase: -0.37, rearRoof: -0.17, frontRoof: 0.04, frontBase: 0.21 },
    spoiler: 'duck', stripes: true, scoop: true, widebody: 0.05,
    exhausts: [{ x: -0.5, y: 0.32 }, { x: 0.5, y: 0.32 }], exhaustR: 0.07,
  },
  coupe: {
    L: 4.3, W: 1.86, under: 0.19, belt: 0.77, hoodSlope: 0.17, trunkSlope: 0.08,
    wheelR: 0.34, wheelW: 0.29, wheelbase: 2.65, cabinH: 0.46, topScale: 0.72,
    cabin: { rearBase: -0.36, rearRoof: -0.15, frontRoof: 0.06, frontBase: 0.25 },
    spoiler: 'wing', widebody: 0.06,
    exhausts: [{ x: -0.42, y: 0.3 }, { x: 0.42, y: 0.3 }], exhaustR: 0.065,
  },
  gt: {
    L: 4.65, W: 1.94, under: 0.18, belt: 0.75, hoodSlope: 0.21, trunkSlope: 0.05,
    wheelR: 0.35, wheelW: 0.32, wheelbase: 2.85, cabinH: 0.44, topScale: 0.64,
    cabin: { rearBase: -0.34, rearRoof: -0.12, frontRoof: 0.08, frontBase: 0.27 },
    spoiler: 'bigwing', fin: true, vents: true, widebody: 0.07,
    exhausts: [{ x: -0.42, y: 0.3 }, { x: 0.42, y: 0.3 }], exhaustR: 0.07,
  },
  hyper: {
    L: 4.75, W: 2.04, under: 0.17, belt: 0.71, hoodSlope: 0.23, trunkSlope: 0.07,
    wheelR: 0.36, wheelW: 0.36, wheelbase: 2.92, cabinH: 0.45, topScale: 0.55,
    cabin: { rearBase: -0.27, rearRoof: -0.09, frontRoof: 0.09, frontBase: 0.31 },
    spoiler: 'hyperwing', fin: true, vents: true, widebody: 0.1, underglow: true,
    exhausts: [{ x: -0.2, y: 0.42 }, { x: 0.2, y: 0.42 }], exhaustR: 0.085,
  },
  suv: {
    L: 4.5, W: 2.02, under: 0.36, belt: 1.1, hoodSlope: 0.12, trunkSlope: 0.02,
    wheelR: 0.44, wheelW: 0.34, wheelbase: 2.8, cabinH: 0.62, topScale: 0.84,
    cabin: { rearBase: -0.49, rearRoof: -0.43, frontRoof: 0.05, frontBase: 0.24 },
    spoiler: 'roof', rails: true, bullbar: true, widebody: 0.02,
    exhausts: [{ x: -0.55, y: 0.36 }, { x: 0.55, y: 0.36 }], exhaustR: 0.055,
  },
};

export const CAR_SHAPES = SHAPES;

// ---------------------------------------------------------------------------
// Shared geometry & material caches
// ---------------------------------------------------------------------------
const UNIT_BOX = new THREE.BoxGeometry(1, 1, 1);
const geoCache = new Map();
const paintCache = new Map();
const accentCache = new Map();
let sharedMats = null;

function makeLoftGeometry(rings, ringPoints = 6) {
  const positions = [];
  const uvs = [];
  const indices = [];
  const N = ringPoints;
  const ringVerts = [];
  for (let i = 0; i < rings.length; i++) {
    const r = rings[i];
    const h = Math.max(0.01, r.y1 - r.y0);
    // 6-point rounded cross section, ordered left-bottom → left-mid → left-top → right-top → right-mid → right-bottom
    const pts = [
      [-r.w0 * 0.8, r.y0],
      [-r.w0, r.y0 + h * 0.45],
      [-r.w1, r.y1],
      [r.w1, r.y1],
      [r.w0, r.y0 + h * 0.45],
      [r.w0 * 0.8, r.y0],
    ];
    ringVerts.push(pts);
    for (let k = 0; k < N; k++) {
      positions.push(pts[k][0], pts[k][1], r.z);
      uvs.push(k / N, i / Math.max(1, rings.length - 1));
    }
  }
  for (let i = 0; i < rings.length - 1; i++) {
    for (let k = 0; k < N; k++) {
      const a = i * N + k;
      const b = i * N + ((k + 1) % N);
      const c = (i + 1) * N + k;
      const d = (i + 1) * N + ((k + 1) % N);
      indices.push(a, c, b, b, c, d);
    }
  }
  // end caps (separate vertices → flat normals)
  const addCap = (ringIndex, front) => {
    const r = rings[ringIndex];
    const pts = ringVerts[ringIndex];
    const cy = (r.y0 + r.y1) / 2;
    const base = positions.length / 3;
    positions.push(0, cy, r.z);
    uvs.push(0.5, 0.5);
    for (let k = 0; k < N; k++) {
      positions.push(pts[k][0], pts[k][1], r.z);
      uvs.push(0.5 + pts[k][0] / (r.w0 * 4 || 1), 0.5 + (pts[k][1] - cy) / 2);
    }
    for (let k = 0; k < N; k++) {
      const p = base + 1 + k;
      const q = base + 1 + ((k + 1) % N);
      if (front) indices.push(base, q, p);
      else indices.push(base, p, q);
    }
  };
  addCap(0, false);
  addCap(rings.length - 1, true);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  geo.computeBoundingSphere();
  return geo;
}

function getShapeGeometry(silhouette) {
  if (geoCache.has(silhouette)) return geoCache.get(silhouette);
  const sh = SHAPES[silhouette] || SHAPES.compact;
  const hw = sh.W / 2;
  const L = sh.L;
  const body = makeLoftGeometry([
    { z: -0.5 * L, y0: sh.under + 0.06, y1: sh.belt - sh.trunkSlope, w0: hw * 0.84, w1: hw * 0.78 },
    { z: -0.5 * L + 0.22, y0: sh.under + 0.01, y1: sh.belt - 0.01, w0: hw * 0.98, w1: hw * 0.93 },
    { z: -0.16 * L, y0: sh.under, y1: sh.belt + 0.015, w0: hw, w1: hw * 0.95 },
    { z: 0.14 * L, y0: sh.under, y1: sh.belt, w0: hw, w1: hw * 0.94 },
    { z: 0.34 * L, y0: sh.under + 0.02, y1: sh.belt - sh.hoodSlope * 0.45, w0: hw * 0.96, w1: hw * 0.9 },
    { z: 0.5 * L, y0: sh.under + 0.07, y1: sh.belt - sh.hoodSlope, w0: hw * 0.8, w1: hw * 0.72 },
  ]);
  const c = sh.cabin;
  const cabin = makeLoftGeometry([
    { z: c.rearBase * L, y0: sh.belt - 0.02, y1: sh.belt + 0.018, w0: hw * 0.84, w1: hw * 0.8 },
    { z: c.rearRoof * L, y0: sh.belt - 0.015, y1: sh.belt + sh.cabinH, w0: hw * 0.9, w1: hw * sh.topScale },
    { z: c.frontRoof * L, y0: sh.belt - 0.015, y1: sh.belt + sh.cabinH, w0: hw * 0.9, w1: hw * sh.topScale },
    { z: c.frontBase * L, y0: sh.belt - 0.02, y1: sh.belt + 0.014, w0: hw * 0.84, w1: hw * 0.78 },
  ]);
  const roofW = 2 * hw * sh.topScale + 0.06;
  const roofTopY = sh.belt + sh.cabinH + 0.012;
  const roofRear = c.rearRoof * L - 0.02;
  const roofFront = c.frontRoof * L + 0.02;
  const roofLen = roofFront - roofRear;
  const roofZ = (roofFront + roofRear) / 2;
  const tireGeo = new THREE.CylinderGeometry(sh.wheelR, sh.wheelR, sh.wheelW, 18, 1);
  const rimGeo = new THREE.CylinderGeometry(sh.wheelR * 0.62, sh.wheelR * 0.62, sh.wheelW + 0.02, 12, 1);
  const spokeGeoA = new THREE.BoxGeometry(sh.wheelW + 0.034, sh.wheelR * 1.16, 0.055);
  const spokeGeoB = new THREE.BoxGeometry(sh.wheelW + 0.034, 0.055, sh.wheelR * 1.16);
  const hubGeo = new THREE.CylinderGeometry(sh.wheelR * 0.2, sh.wheelR * 0.2, sh.wheelW + 0.05, 10, 1);
  const entry = { body, cabin, roofW, roofLen, roofZ, roofTopY, roofRear, roofFront, tireGeo, rimGeo, spokeGeoA, spokeGeoB, hubGeo };
  geoCache.set(silhouette, entry);
  return entry;
}

function getSharedMats() {
  if (sharedMats) return sharedMats;
  sharedMats = {
    trim: new THREE.MeshStandardMaterial({ color: 0x0b0e14, roughness: 0.62, metalness: 0.35 }),
    carbon: new THREE.MeshStandardMaterial({ color: 0x12151c, roughness: 0.34, metalness: 0.55 }),
    glass: new THREE.MeshPhysicalMaterial({
      color: 0x0a1524, roughness: 0.06, metalness: 0.92, clearcoat: 1.0, clearcoatRoughness: 0.04,
      transparent: true, opacity: 0.9, envMapIntensity: 1.6,
    }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xc7d2de, roughness: 0.22, metalness: 0.95, envMapIntensity: 1.3 }),
    tire: new THREE.MeshStandardMaterial({ color: 0x0c0d10, roughness: 0.9, metalness: 0.0 }),
    rimDark: new THREE.MeshStandardMaterial({ color: 0x2a2f3a, roughness: 0.3, metalness: 0.9, envMapIntensity: 1.2 }),
    headBase: new THREE.MeshStandardMaterial({
      color: 0x0b1018, emissive: 0xd8efff, emissiveIntensity: 4.0, roughness: 0.25, metalness: 0.4,
    }),
    tailBase: new THREE.MeshStandardMaterial({
      color: 0x1a0303, emissive: 0xff1024, emissiveIntensity: 2.4, roughness: 0.3, metalness: 0.2,
    }),
    flameOuter: new THREE.MeshBasicMaterial({
      color: new THREE.Color(0x35c8ff).multiplyScalar(2.2), transparent: true, opacity: 0.85,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false,
    }),
    flameInner: new THREE.MeshBasicMaterial({
      color: new THREE.Color(0xd9f4ff).multiplyScalar(2.8), transparent: true, opacity: 0.95,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false,
    }),
    shadow: new THREE.MeshBasicMaterial({
      map: createShadowBlobTexture(), color: 0x000000, transparent: true, opacity: 0.86, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
    }),
    exhaust: new THREE.MeshStandardMaterial({ color: 0x9aa6b5, roughness: 0.25, metalness: 0.95 }),
    headCone: createConeMaterial({ color: 0xa9d4ff, opacity: 0.12, power: 2.0, hdr: 1.3 }),
  };
  return sharedMats;
}

function getPaintMaterial(color) {
  if (paintCache.has(color)) return paintCache.get(color);
  const tex = createCarPaintTextures(color);
  const mat = new THREE.MeshPhysicalMaterial({
    map: tex.map,
    roughnessMap: tex.roughnessMap,
    metalnessMap: tex.metalnessMap,
    normalMap: tex.normalMap,
    normalScale: new THREE.Vector2(0.22, 0.22),
    roughness: 1.0,
    metalness: 1.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.07,
    clearcoatNormalMap: tex.normalMap,
    clearcoatNormalScale: new THREE.Vector2(0.07, 0.07),
    envMapIntensity: 1.25,
  });
  paintCache.set(color, mat);
  return mat;
}

function getAccentMaterial(color) {
  if (accentCache.has(color)) return accentCache.get(color);
  const mat = new THREE.MeshPhysicalMaterial({
    color, roughness: 0.25, metalness: 0.35, clearcoat: 1.0, clearcoatRoughness: 0.08, envMapIntensity: 1.3,
  });
  accentCache.set(color, mat);
  return mat;
}

let flameGeo = null;
let flameInnerGeo = null;
let beamGeo = null;
let unitCylGeo = null;

function addBox(parent, mat, w, h, d, x, y, z, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(UNIT_BOX, mat);
  m.scale.set(w, h, d);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  parent.add(m);
  return m;
}

function addCylinder(parent, mat, r, len, x, y, z, rx = 0, ry = 0, rz = 0) {
  if (!unitCylGeo) unitCylGeo = new THREE.CylinderGeometry(1, 1, 1, 12, 1);
  const m = new THREE.Mesh(unitCylGeo, mat);
  m.scale.set(r, len, r);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  parent.add(m);
  return m;
}

function buildSpoiler(sh, hw, L, parts, paintMat, mats) {
  const { bodyPivot } = parts;
  const type = sh.spoiler;
  if (type === 'lip') {
    addBox(bodyPivot, mats.carbon, 2 * hw * 0.78, 0.045, 0.2, 0, sh.belt - sh.trunkSlope + 0.035, -L / 2 + 0.1, 0.12);
  } else if (type === 'duck') {
    addBox(bodyPivot, paintMat, 2 * hw * 0.86, 0.055, 0.36, 0, sh.belt - sh.trunkSlope + 0.14, -L / 2 + 0.14, 0.32);
  } else if (type === 'wing' || type === 'bigwing') {
    const tall = type === 'bigwing' ? 1 : 0.72;
    const z = -L / 2 + 0.36;
    for (const side of [-1, 1]) {
      addBox(bodyPivot, mats.carbon, 0.06, 0.26 * tall, 0.16, side * hw * 0.52, sh.belt + 0.11 * tall, z);
      addBox(bodyPivot, mats.carbon, 0.04, 0.2 * tall, 0.44, side * hw * (type === 'bigwing' ? 1.0 : 0.92), sh.belt + 0.25 * tall, z);
    }
    addBox(bodyPivot, mats.carbon, 2 * hw * (type === 'bigwing' ? 1.04 : 0.94), 0.05, 0.38, 0, sh.belt + 0.25 * tall, z - 0.02, 0.15);
  } else if (type === 'hyperwing') {
    const z = -L / 2 + 0.3;
    for (const side of [-1, 1]) {
      addBox(bodyPivot, mats.carbon, 0.07, 0.34, 0.22, side * hw * 0.44, sh.belt + 0.16, z, -0.25);
      addBox(bodyPivot, mats.carbon, 0.035, 0.24, 0.4, side * hw * 0.97, sh.belt + 0.36, z - 0.02);
    }
    addBox(bodyPivot, mats.carbon, 2 * hw * 0.98, 0.05, 0.34, 0, sh.belt + 0.35, z, 0.18);
  } else if (type === 'roof') {
    const roofRear = sh.cabin.rearRoof * L - 0.06;
    addBox(bodyPivot, mats.carbon, 2 * hw * 0.8, 0.055, 0.16, 0, sh.belt + sh.cabinH + 0.045, roofRear);
  }
}

/**
 * Build a complete car. All parts are procedural; per-instance materials are
 * limited to head/tail lights so the rest is shared across the grid.
 */
export function createCarMesh(car, opts = {}) {
  const shape = SHAPES[car.silhouette] || SHAPES.compact;
  const color = opts.color || car.color || '#22d3ee';
  const accent = car.accent || '#ffffff';
  const geo = getShapeGeometry(car.silhouette in SHAPES ? car.silhouette : 'compact');
  const mats = getSharedMats();
  const paintMat = getPaintMaterial(color);
  const accentMat = getAccentMaterial(accent);
  const hw = shape.W / 2;
  const L = shape.L;

  const root = new THREE.Group();
  root.name = `car-${car.id || 'car'}`;
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  // ---- lofted body + glass greenhouse + painted roof ----
  const body = new THREE.Mesh(geo.body, paintMat);
  bodyPivot.add(body);
  const cabin = new THREE.Mesh(geo.cabin, mats.glass);
  bodyPivot.add(cabin);
  addBox(bodyPivot, paintMat, geo.roofW, 0.04, geo.roofLen, 0, geo.roofTopY - 0.004, geo.roofZ);

  // ---- trim: splitter, diffuser, side skirts, grille ----
  addBox(bodyPivot, mats.carbon, shape.W * 0.94, 0.055, 0.34, 0, shape.under + 0.015, L / 2 - 0.14);
  addBox(bodyPivot, mats.carbon, shape.W * 0.84, 0.09, 0.26, 0, shape.under + 0.06, -L / 2 + 0.12);
  for (const side of [-1, 1]) {
    addBox(bodyPivot, mats.trim, 0.09, 0.14, shape.wheelbase - 0.42, side * (hw + 0.012), shape.under + 0.095, 0);
  }
  addBox(bodyPivot, mats.trim, shape.W * 0.46, 0.16, 0.07, 0, shape.belt - shape.hoodSlope - 0.13, L / 2 - 0.03);
  // side mirrors
  for (const side of [-1, 1]) {
    addBox(bodyPivot, paintMat, 0.2, 0.085, 0.13, side * (hw * 0.99 + 0.06), shape.belt + shape.cabinH * 0.32, shape.cabin.frontBase * L - 0.2);
  }

  // ---- silhouette-specific extras ----
  if (shape.scoop) {
    addBox(bodyPivot, mats.trim, shape.W * 0.3, 0.1, 0.86, 0, shape.belt - shape.hoodSlope * 0.24 + 0.05, L * 0.2);
    addBox(bodyPivot, mats.carbon, shape.W * 0.2, 0.03, 0.08, 0, shape.belt - shape.hoodSlope * 0.24 + 0.1, L * 0.2 + 0.4);
  }
  if (shape.stripes) {
    const hoodAngle = Math.atan2(shape.hoodSlope, 0.36 * L);
    for (const side of [-0.19, 0.19]) {
      addBox(bodyPivot, accentMat, 0.15, 0.014, L * 0.34, side, shape.belt - shape.hoodSlope * 0.56 + 0.022, L * 0.31, hoodAngle);
      addBox(bodyPivot, accentMat, 0.15, 0.012, geo.roofLen * 0.92, side, geo.roofTopY + 0.032, geo.roofZ);
      addBox(bodyPivot, accentMat, 0.15, 0.012, 0.5, side, shape.belt - shape.trunkSlope * 0.5 + 0.022, -L * 0.42);
    }
  }
  if (shape.vents) {
    const hoodAngle = Math.atan2(shape.hoodSlope, 0.36 * L);
    for (const side of [-1, 1]) {
      addBox(bodyPivot, mats.carbon, 0.36, 0.02, 0.42, side * hw * 0.4, shape.belt - shape.hoodSlope * 0.4 + 0.02, L * 0.31, hoodAngle);
      // side intakes
      addBox(bodyPivot, mats.carbon, 0.07, 0.18, 0.52, side * (hw * 0.985), shape.under + (shape.belt - shape.under) * 0.55, -L * 0.17);
    }
  }
  if (shape.fin) {
    addBox(bodyPivot, mats.carbon, 0.07, 0.15, L * 0.17, 0, geo.roofTopY + 0.07, -L * 0.21, -0.12);
  }
  if (shape.rails) {
    for (const side of [-1, 1]) {
      addBox(bodyPivot, mats.carbon, 0.06, 0.055, geo.roofLen * 0.86, side * hw * shape.topScale * 0.82, geo.roofTopY + 0.05, geo.roofZ);
    }
  }
  if (shape.bullbar) {
    for (const side of [-1, 1]) addBox(bodyPivot, mats.chrome, 0.08, 0.44, 0.09, side * 0.44, shape.under + 0.26, L / 2 + 0.05);
    addBox(bodyPivot, mats.chrome, 1.42, 0.075, 0.08, 0, shape.under + 0.36, L / 2 + 0.07);
    addBox(bodyPivot, mats.chrome, 1.3, 0.065, 0.075, 0, shape.under + 0.52, L / 2 + 0.07);
  }
  // wheel-arch flares for a wider stance on sports silhouettes
  if (shape.widebody >= 0.05) {
    for (const side of [-1, 1]) {
      for (const z of [shape.wheelbase / 2, -shape.wheelbase / 2]) {
        addBox(bodyPivot, mats.trim, 0.12, 0.1, shape.wheelR * 2.5, side * (hw + shape.widebody + 0.02), shape.wheelR + 0.08, z);
      }
    }
  }
  buildSpoiler(shape, hw, L, { bodyPivot }, paintMat, mats);

  // ---- lights (per-car materials so brake lights can flare independently) ----
  const tailMat = mats.tailBase.clone();
  const headMat = mats.headBase.clone();
  const headY = shape.belt - shape.hoodSlope - 0.085;
  for (const side of [-1, 1]) {
    addBox(bodyPivot, headMat, 0.36, 0.115, 0.08, side * hw * 0.56, headY, L / 2 - 0.035);
  }
  const tailY = shape.belt - shape.trunkSlope - 0.13;
  if (shape.silhouette === 'muscle') {
    addBox(bodyPivot, tailMat, shape.W * 0.74, 0.095, 0.06, 0, tailY, -L / 2 - 0.02);
  } else {
    for (const side of [-1, 1]) {
      addBox(bodyPivot, tailMat, 0.42, 0.1, 0.06, side * hw * 0.56, tailY, -L / 2 - 0.02);
    }
  }

  // ---- exhausts + nitro flames ----
  if (!flameGeo) flameGeo = new THREE.ConeGeometry(0.16, 1.15, 8, 1, true);
  if (!flameInnerGeo) flameInnerGeo = new THREE.ConeGeometry(0.08, 0.78, 8, 1, true);
  const flames = [];
  for (const ex of shape.exhausts) {
    addCylinder(bodyPivot, mats.exhaust, shape.exhaustR, 0.2, ex.x, ex.y, -L / 2 + 0.02, Math.PI / 2);
    const flame = new THREE.Group();
    flame.position.set(ex.x, ex.y, -L / 2 - 0.06);
    const outer = new THREE.Mesh(flameGeo, mats.flameOuter);
    outer.rotation.x = -Math.PI / 2;
    outer.position.z = -0.55;
    const inner = new THREE.Mesh(flameInnerGeo, mats.flameInner);
    inner.rotation.x = -Math.PI / 2;
    inner.position.z = -0.36;
    flame.add(outer, inner);
    flame.visible = false;
    bodyPivot.add(flame);
    flames.push(flame);
  }

  // ---- underglow (hyper only, extra pop under boost) ----
  let underglow = null;
  if (shape.underglow) {
    const glowMat = new THREE.MeshBasicMaterial({
      map: makeGlowTexture(color), color: new THREE.Color(color).multiplyScalar(1.3), transparent: true,
      opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
    });
    underglow = new THREE.Mesh(new THREE.PlaneGeometry(shape.W * 1.8, L * 1.2), glowMat);
    underglow.rotation.x = -Math.PI / 2;
    underglow.position.y = 0.06;
    underglow.visible = false;
    root.add(underglow);
  }

  // ---- wheels: steering pivots + spin groups ----
  const wx = hw - shape.wheelW * 0.28 + (shape.widebody || 0);
  const wheels = [];
  for (const z of [shape.wheelbase / 2, -shape.wheelbase / 2]) {
    for (const side of [-1, 1]) {
      const pivot = new THREE.Group();
      pivot.position.set(side * wx, shape.wheelR, z);
      const spinner = new THREE.Group();
      pivot.add(spinner);
      const tire = new THREE.Mesh(geo.tireGeo, mats.tire);
      tire.rotation.z = Math.PI / 2;
      spinner.add(tire);
      const rim = new THREE.Mesh(geo.rimGeo, mats.rimDark);
      rim.rotation.z = Math.PI / 2;
      spinner.add(rim);
      const spokeA = new THREE.Mesh(geo.spokeGeoA, mats.rimDark);
      spinner.add(spokeA);
      const spokeB = new THREE.Mesh(geo.spokeGeoB, mats.rimDark);
      spinner.add(spokeB);
      const hub = new THREE.Mesh(geo.hubGeo, mats.chrome);
      hub.rotation.z = Math.PI / 2;
      spinner.add(hub);
      root.add(pivot);
      // Physics wheel order is FL(+X), FR(-X), RL(+X), RR(-X); car side -1 is -X.
      const physIndex = z > 0 ? (side > 0 ? 0 : 1) : (side > 0 ? 2 : 3);
      wheels.push({ pivot, spinner, front: z > 0, baseY: shape.wheelR, physIndex });
    }
  }

  // ---- contact shadow ----
  const shadowMat = mats.shadow;
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(shape.W * 1.55, L * 1.12), shadowMat);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.05;
  shadow.renderOrder = 1;
  root.add(shadow);

  // ---- additive volumetric headlight cones (layer 2, toggled per preset) ----
  if (!beamGeo) beamGeo = new THREE.ConeGeometry(1.9, 12, 12, 1, true);
  const headlights = new THREE.Group();
  headlights.name = 'headlight-cones';
  for (const side of [-1, 1]) {
    const cone = new THREE.Mesh(beamGeo, mats.headCone);
    cone.position.set(side * hw * 0.56, headY + 0.05, L / 2 + 6.05);
    cone.rotation.x = -Math.PI / 2;
    cone.layers.set(VOLUMETRIC_LAYER);
    cone.renderOrder = 6;
    cone.frustumCulled = false;
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.4), new THREE.MeshBasicMaterial({
      map: makeGlowTexture('#dff2ff'), color: new THREE.Color(0xcfe8ff).multiplyScalar(1.7), transparent: true,
      opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
    }));
    halo.position.set(side * hw * 0.56, headY, L / 2 + 0.08);
    halo.layers.set(VOLUMETRIC_LAYER);
    headlights.add(cone, halo);
  }
  headlights.visible = false;
  root.add(headlights);

  root.userData.parts = {
    bodyPivot, wheels, tailMat, headMat, flames, underglow, headlights, shadow,
    wheelRadius: shape.wheelR, shape, paintMat,
  };
  root.userData.visual = { spin: 0, pitch: 0, roll: 0, burning: 0 };
  root.userData.carId = car.id || null;
  return root;
}

/** Animate wheels, suspension pitch/roll, brake lights, nitro flames, shadow. */
export function updateCarVisual(root, state = {}, dt = 1 / 60) {
  const parts = root?.userData?.parts;
  if (!parts) return;
  const vis = root.userData.visual || (root.userData.visual = { spin: 0, pitch: 0, roll: 0, burning: 0 });
  const speed = Number(state.speed) || 0;
  const steer = clamp(Number(state.steer) || 0, -1, 1);
  const t = dt > 0 ? Math.min(dt, 0.05) : 1 / 60;

  // wheels: spin from wheel angular velocity (rad/s), steering from physics steerAngle,
  // per-wheel vertical travel from suspension compression (0.5 = static ride height).
  const omegas = Array.isArray(state.wheelOmega) ? state.wheelOmega : null;
  const susp = Array.isArray(state.suspension) ? state.suspension : null;
  if (!omegas) {
    vis.spin += (speed / Math.max(0.2, parts.wheelRadius)) * t;
    if (vis.spin > Math.PI * 200 || vis.spin < -Math.PI * 200) vis.spin %= Math.PI * 2;
  }
  const frontSteer = Number.isFinite(state.steerAngle) ? clamp(state.steerAngle, -0.6, 0.6) : steer * 0.5;
  for (const w of parts.wheels) {
    const pi = w.physIndex ?? 0;
    if (omegas) {
      // Integrate each wheel separately so lock-up / wheelspin is visible.
      if (!w.angle && w.angle !== 0) w.angle = 0;
      const wdt = dt > 0 ? Math.min(dt, 0.05) : 1 / 60;
      w.angle += (Number(omegas[pi]) || 0) * wdt;
      if (w.angle > Math.PI * 200 || w.angle < -Math.PI * 200) w.angle %= Math.PI * 2;
      w.spinner.rotation.x = w.angle;
    } else {
      w.spinner.rotation.x = vis.spin;
    }
    if (w.front) w.pivot.rotation.y = frontSteer;
    if (susp) {
      const comp = clamp(Number(susp[pi]) || 0.5, 0, 1);
      const targetY = w.baseY + (comp - 0.5) * 0.11;
      w.pivot.position.y = t > 0 ? damp(w.pivot.position.y, targetY, 22, t) : targetY;
    }
    // Slight visual camber lean with suspension load.
    if (susp) {
      const comp = clamp(Number(susp[pi]) || 0.5, 0, 1);
      w.pivot.rotation.z = damp(w.pivot.rotation.z || 0, (comp - 0.5) * -0.12, 10, t);
    }
  }

  // suspension pitch / roll: prefer physics body attitude, fall back to legacy inputs
  let pitchTarget;
  if (Number.isFinite(state.bodyPitch)) pitchTarget = clamp(state.bodyPitch, -0.09, 0.1);
  else pitchTarget = clamp(-(Number(state.dv) || 0) * 0.0022, -0.055, 0.08);
  if (state.onGround === false) pitchTarget = clamp(-(Number(state.vy) || 0) * 0.02, -0.12, 0.16);
  const speedRatio = clamp(Math.abs(speed) / 60, 0, 1);
  const rollTarget = Number.isFinite(state.bodyRoll)
    ? clamp(state.bodyRoll, -0.1, 0.1)
    : steer * speedRatio * 0.06 + (state.drifting ? steer * 0.035 : 0);
  vis.pitch = damp(vis.pitch, pitchTarget, 10, t);
  vis.roll = damp(vis.roll, rollTarget, 10, t);
  parts.bodyPivot.rotation.x = vis.pitch;
  parts.bodyPivot.rotation.z = vis.roll;

  // brake lights
  const braking = !!state.braking;
  const targetTail = braking ? 6.4 : 2.4;
  parts.tailMat.emissiveIntensity = damp(parts.tailMat.emissiveIntensity, targetTail, 18, t);

  // nitro flames
  const boosting = !!state.boosting;
  vis.burning = damp(vis.burning, boosting ? 1 : 0, 14, t);
  for (let i = 0; i < parts.flames.length; i++) {
    const flame = parts.flames[i];
    flame.visible = vis.burning > 0.04;
    if (flame.visible) {
      const flick = 0.82 + Math.random() * 0.42;
      const s = vis.burning;
      flame.scale.set(0.8 + Math.random() * 0.3, s * flick, 0.8 + Math.random() * 0.3);
    }
  }
  if (parts.underglow) {
    parts.underglow.visible = vis.burning > 0.3 || !!state.showGlow;
    if (parts.underglow.visible) parts.underglow.material.opacity = 0.3 + vis.burning * 0.45;
  }

  // shadow stays glued to the road while airborne
  if (parts.shadow) {
    const h = Math.max(0, root.position.y);
    parts.shadow.position.y = 0.05 - h;
    const ss = 1 + h * 0.14;
    parts.shadow.scale.set(ss, ss, 1);
  }
}

/** Remove per-instance materials (shared geometry/materials stay cached). */
export function disposeCarMesh(root) {
  if (!root) return;
  const parts = root.userData?.parts;
  if (root.parent) root.parent.remove(root);
  if (parts) {
    parts.tailMat?.dispose?.();
    parts.headMat?.dispose?.();
  }
}

export function getCarDims(car) {
  const sh = SHAPES[car.silhouette] || SHAPES.compact;
  // Use the car's declared weight from the database, falling back to a
  // silhouette-based estimate for older / custom entries.
  const mass = car.weight != null ? car.weight : 940 + sh.W * sh.L * 40 + (sh.silhouette === 'suv' ? 180 : 0);
  return { width: sh.W, length: sh.L, wheelbase: sh.wheelbase, wheelR: sh.wheelR, mass };
}
