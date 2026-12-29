// Theme-aware streamed scenery for every map.
//
// The circuit is divided into CHUNK_LEN slices along arc length. Each slice is
// built lazily as a set of InstancedMeshes placed with the track frame (so
// roadside furniture follows curves, banking and elevation), and disposed once
// it falls far enough behind the player. Each theme (urban night city, desert
// highway, alpine pass, coastal highway, futuristic megacity) owns its own
// set-piece generators, plus a per-map terrain mesh and (coast) ocean surface.
import * as THREE from 'three';
import { ROAD, mulberry32, clamp } from '../game/constants.js';
import {
  createConcreteTextures,
  createBuildingTextures,
  createRustTextures,
  createBillboardTexture,
} from './materialsPBR.js';
import { createConeMaterial, VOLUMETRIC_LAYER } from './volumetrics.js';

export const CHUNK_LEN = 48;

const _m = new THREE.Matrix4();
const _b = new THREE.Matrix4();
const _rot = new THREE.Matrix4();
const _scl = new THREE.Matrix4();
const _pos = new THREE.Vector3();
const _cS = new THREE.Vector3();
const _cU = new THREE.Vector3();
const _cF = new THREE.Vector3();
const _e = new THREE.Euler();

function hash2(x, z) {
  const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
function vnoise(x, z) {
  const xi = Math.floor(x);
  const zi = Math.floor(z);
  const xf = x - xi;
  const zf = z - zi;
  const u = xf * xf * (3 - 2 * xf);
  const v = zf * zf * (3 - 2 * zf);
  const a = hash2(xi, zi);
  const b = hash2(xi + 1, zi);
  const c = hash2(xi, zi + 1);
  const d = hash2(xi + 1, zi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbm(x, z) {
  return vnoise(x, z) * 0.55 + vnoise(x * 2.03 + 11.3, z * 2.03 - 7.1) * 0.28 + vnoise(x * 4.1 - 3.3, z * 4.1 + 5.7) * 0.17;
}

function chunkSeed(idx, mapId) {
  let h = 2166136261 ^ idx;
  for (let i = 0; i < mapId.length; i++) h = Math.imul(h ^ mapId.charCodeAt(i), 16777619);
  return (h >>> 0) || 1;
}

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  if (ctx) draw(ctx, w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

function makeWaterTexture() {
  const t = canvasTex(256, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#0d5e8a');
    g.addColorStop(0.35, '#1786b4');
    g.addColorStop(0.6, '#0e6a97');
    g.addColorStop(1, '#1a93c0');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    const rng = mulberry32(771);
    for (let i = 0; i < 240; i++) {
      const x = rng() * w;
      const y = rng() * h;
      const len = 14 + rng() * 42;
      ctx.strokeStyle = `rgba(210,240,255,${0.05 + rng() * 0.16})`;
      ctx.lineWidth = 1 + rng() * 1.6;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + len * 0.5, y - 3 - rng() * 4, x + len, y + (rng() - 0.5) * 4);
      ctx.stroke();
    }
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = `rgba(4,40,70,${0.05 + rng() * 0.1})`;
      ctx.beginPath();
      ctx.ellipse(rng() * w, rng() * h, 10 + rng() * 26, 3 + rng() * 6, rng() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
  });
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export class InstancedCity {
  constructor(scene, track) {
    this.scene = scene;
    this.track = track || null;
    this.map = null;
    this.mapId = null;
    this.chunks = new Map();
    this.ahead = 6;
    this.behind = 1;
    this.drawDistance = 265;
    this.showCones = false;
    this.showLampCones = true;
    this._terrain = null;
    this._water = null;
    this._waterTex = null;
    this._lastPlayerS = null;

    const concrete = createConcreteTextures();
    const facade = createBuildingTextures();
    const rust = createRustTextures();

    const white = 0xffffff;
    this.mats = {
      concrete: new THREE.MeshStandardMaterial({
        map: concrete.map, roughnessMap: concrete.roughnessMap, metalnessMap: concrete.metalnessMap,
        normalMap: concrete.normalMap, normalScale: new THREE.Vector2(0.9, 0.9),
        roughness: 1.0, metalness: 1.0, envMapIntensity: 0.55, color: white,
      }),
      buildingCool: new THREE.MeshStandardMaterial({
        map: facade.map, emissiveMap: facade.emissiveMap, emissive: new THREE.Color(0.62, 0.78, 1.0),
        emissiveIntensity: 1.12, roughnessMap: facade.roughnessMap, metalnessMap: facade.metalnessMap,
        normalMap: facade.normalMap, normalScale: new THREE.Vector2(0.7, 0.7),
        roughness: 1.0, metalness: 0.9, envMapIntensity: 1.0, color: white,
      }),
      buildingWarm: new THREE.MeshStandardMaterial({
        map: facade.map, emissiveMap: facade.emissiveMap, emissive: new THREE.Color(1.0, 0.62, 0.32),
        emissiveIntensity: 1.02, roughnessMap: facade.roughnessMap, metalnessMap: facade.metalnessMap,
        normalMap: facade.normalMap, normalScale: new THREE.Vector2(0.7, 0.7),
        roughness: 1.0, metalness: 0.9, envMapIntensity: 0.85, color: white,
      }),
      steel: new THREE.MeshStandardMaterial({
        map: rust.map, roughnessMap: rust.roughnessMap, metalnessMap: rust.metalnessMap,
        normalMap: rust.normalMap, normalScale: new THREE.Vector2(0.8, 0.8),
        roughness: 0.95, metalness: 1.0, envMapIntensity: 1.0, color: white,
      }),
      foliage: new THREE.MeshStandardMaterial({ color: white, roughness: 0.92, metalness: 0, flatShading: true, envMapIntensity: 0.4 }),
      trunk: new THREE.MeshStandardMaterial({ color: white, roughness: 0.95, metalness: 0, envMapIntensity: 0.3 }),
      rock: new THREE.MeshStandardMaterial({ color: white, roughness: 0.96, metalness: 0.02, flatShading: true, envMapIntensity: 0.35 }),
      emissive: new THREE.MeshBasicMaterial({ color: white, toneMapped: true }),
      cone: createConeMaterial({ color: 0xbfd6ff, opacity: 0.07, power: 1.55, hdr: 0.85 }),
      terrain: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.98, metalness: 0.0, flatShading: true, envMapIntensity: 0.35 }),
      water: null,
    };
    this.mats.cone.uniforms.uHeight.value = 8.5;

    const box = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
    const tower = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
    {
      // tile the facade texture 2x horizontally and 6x vertically on every face
      const uv = tower.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 2, uv.getY(i) * 6);
    }
    const rock = new THREE.IcosahedronGeometry(1, 1);
    const trunk = new THREE.CylinderGeometry(0.2, 0.3, 3.2, 7).translate(0, 1.6, 0);
    const foliage = new THREE.IcosahedronGeometry(1.6, 1);
    const pine = new THREE.ConeGeometry(1.55, 4.2, 7).translate(0, 2.1, 0);
    const frond = new THREE.BoxGeometry(0.34, 0.07, 3.0).translate(0, 0, 1.5);
    const ring = new THREE.TorusGeometry(3.4, 0.17, 8, 30);
    const cone = new THREE.ConeGeometry(5.2, 8.5, 12, 1, true);
    const lampPole = new THREE.CylinderGeometry(0.11, 0.17, 9.4, 6).translate(0, 4.7, 0);
    const lampArm = new THREE.BoxGeometry(2.7, 0.11, 0.13).translate(-1.35, 0, 0); // reaches toward -X (road) when placed on +U side
    const sign = new THREE.PlaneGeometry(6.4, 3.2);
    const billboard = new THREE.PlaneGeometry(12.5, 6.25);

    this.geos = { box, tower, rock, trunk, foliage, pine, frond, ring, cone, lampPole, lampArm, sign, billboard };

    this.signMats = [];
    this.billMats = [];
    for (let i = 0; i < 4; i++) {
      const tex = createBillboardTexture(i);
      this.signMats.push(new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(1.38, 1.38, 1.38), side: THREE.DoubleSide }));
      this.billMats.push(new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(1.48, 1.48, 1.48), side: THREE.DoubleSide }));
    }

    this.stats = { chunks: 0, lastBuild: 0 };
  }

  // ----------------------------------------------------------------- quality / theme
  setQuality(preset) {
    this.ahead = clamp(Math.ceil((preset.drawDistance || 260) / CHUNK_LEN) + 1, 3, 9);
    this.behind = 1;
    this.drawDistance = preset.drawDistance;
    const showCones = preset.volumetric > 0;
    this.showCones = showCones;
    this.showLampCones = !!preset.lampCones && showCones;
    for (const chunk of this.chunks.values()) {
      if (chunk.buckets.cones) chunk.buckets.cones.visible = this.showLampCones;
    }
  }

  _disposeChunks() {
    for (const chunk of this.chunks.values()) {
      chunk.group.traverse((o) => {
        if (o.isInstancedMesh) o.dispose();
      });
      this.scene.remove(chunk.group);
    }
    this.chunks.clear();
  }

  _disposeTerrain() {
    if (this._terrain) {
      this.scene.remove(this._terrain);
      this._terrain.geometry?.dispose?.();
      this._terrain = null;
    }
    if (this._water) {
      this.scene.remove(this._water);
      this._water.geometry?.dispose?.();
      this._water = null;
    }
    if (this._waterTex) {
      this._waterTex.dispose();
      this._waterTex = null;
    }
  }

  /** Switch map theme: retint materials, rebuild terrain + clear chunk cache. */
  setTheme(map) {
    if (!map) return;
    const id = map.id || map.environment;
    if (this.mapId === id) return;
    this._disposeChunks();
    this._disposeTerrain();
    this.map = map;
    this.mapId = id;
    this._retint(map);
    this._buildTerrain(map);
    this._lastPlayerS = null;
  }

  _retint(map) {
    const env = map.environment || 'city';
    const cool = this.mats.buildingCool;
    const warm = this.mats.buildingWarm;
    const concrete = this.mats.concrete;
    const emissive = this.mats.emissive;
    const coneColor = this.mats.cone?.uniforms?.uColor?.value;
    cool.emissiveIntensity = 1.0;
    warm.emissiveIntensity = 1.0;
    if (env === 'desert') {
      cool.emissive.setHex(0xffc978); cool.emissiveIntensity = 0.22;
      warm.emissive.setHex(0xffa64d); warm.emissiveIntensity = 0.3;
      concrete.color.setHex(0xd9b98a);
      emissive.color.setHex(0xffffff);
      cool.color.setHex(0xf0d8b8); warm.color.setHex(0xe9c79c);
      coneColor?.setHex(0xffd08a);
    } else if (env === 'mountain') {
      cool.emissive.setHex(0x7fb3d5); cool.emissiveIntensity = 0.25;
      warm.emissive.setHex(0xffd2a1); warm.emissiveIntensity = 0.4;
      concrete.color.setHex(0xb8c6d1);
      emissive.color.setHex(0xffffff);
      cool.color.setHex(0xc8d4e0); warm.color.setHex(0xd9c7b0);
      coneColor?.setHex(0xc4e4ff);
    } else if (env === 'coast') {
      cool.emissive.setHex(0x8fd0ff); cool.emissiveIntensity = 0.2;
      warm.emissive.setHex(0xffd9a8); warm.emissiveIntensity = 0.3;
      concrete.color.setHex(0xf1ebe0);
      emissive.color.setHex(0xffffff);
      cool.color.setHex(0xeef4f8); warm.color.setHex(0xf3e3cc);
      coneColor?.setHex(0xd8f0ff);
    } else if (env === 'neon') {
      cool.emissive.setHex(0x22d3ee); cool.emissiveIntensity = 1.9;
      warm.emissive.setHex(0xd946ef); warm.emissiveIntensity = 1.75;
      concrete.color.setHex(0x5c609c);
      cool.color.setHex(0x9fb6ff); warm.color.setHex(0xc4a4ff);
      emissive.color.setHex(0xffffff);
      coneColor?.setHex(0xc084fc);
    } else {
      cool.emissive.setHex(0x9ec7ff); cool.emissiveIntensity = 1.15;
      warm.emissive.setHex(0xff9e52); warm.emissiveIntensity = 1.05;
      concrete.color.setHex(0xffffff);
      cool.color.setHex(0xdfe8f8); warm.color.setHex(0xf2e0cc);
      emissive.color.setHex(0xffffff);
      coneColor?.setHex(0xbfd6ff);
    }
    // Emissive basic material gets instance colours in HDR; base color white.
    emissive.color.setHex(0xffffff);
    this.mats.rock.color.setHex(0xffffff);
    this.mats.foliage.color.setHex(0xffffff);
  }

  // ----------------------------------------------------------------- terrain
  _trackBounds() {
    const t = this.track;
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (let i = 0; i < t.N; i++) {
      const x = t.cx[i];
      const z = t.cz[i];
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (z < minZ) minZ = z;
      if (z > maxZ) maxZ = z;
    }
    return { minX, maxX, minZ, maxZ, cx: (minX + maxX) / 2, cz: (minZ + maxZ) / 2, span: Math.max(maxX - minX, maxZ - minZ) };
  }

  _buildTerrain(map) {
    const track = this.track;
    if (!track) return;
    const b = this._trackBounds();
    const kind = map.terrain?.kind || 'urban';
    const base = map.terrain?.base ?? 0;

    if (kind === 'urban' || kind === 'neon') {
      // Flat base slab under the elevated / sunken road.
      const size = b.span + 1400;
      const geo = new THREE.PlaneGeometry(size, size, 1, 1);
      geo.rotateX(-Math.PI / 2);
      const mat = new THREE.MeshStandardMaterial({
        color: kind === 'neon' ? 0x0c0d26 : 0x0a0f1a,
        roughness: kind === 'neon' ? 0.55 : 0.9,
        metalness: kind === 'neon' ? 0.35 : 0.1,
        envMapIntensity: 0.5,
      });
      const m = new THREE.Mesh(geo, mat);
      m.position.set(b.cx, base, b.cz);
      m.matrixAutoUpdate = false;
      m.updateMatrix();
      m.name = `terrain-${kind}`;
      this.scene.add(m);
      this._terrain = m;
      return;
    }

    const SEG = 76;
    const size = b.span + (kind === 'mountain' ? 1250 : 900);
    const half = size / 2;
    const sea = map.terrain?.seaLevel ?? 0;
    const dune = map.terrain?.dune ?? 10;
    const geo = new THREE.PlaneGeometry(size, size, SEG, SEG);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const col = new THREE.Color();
    const cA = new THREE.Color();
    const cB = new THREE.Color();
    let minY = Infinity;
    let maxY = -Infinity;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) + b.cx;
      const z = pos.getZ(i) + b.cz;
      const q = track.project(x, z);
      const d = Math.abs(q.u);
      const roadY = q.y;
      const n = fbm(x * 0.006 + 3.1, z * 0.006 - 1.7);
      const n2 = fbm(x * 0.014 - 8.4, z * 0.014 + 4.2);
      let y;
      if (kind === 'desert') {
        const blend = clamp((d - 19) / 42, 0, 1);
        const open = roadY + 0.6 + (n - 0.42) * dune * 1.7 + clamp((d - 40) / 170, 0, 1) * dune * 0.7;
        y = (roadY - 1.5) * (1 - blend) + open * blend;
        cA.setHex(0xb9793f); cB.setHex(0xe0ab68);
        col.copy(cA).lerp(cB, clamp(n * 1.2 - 0.1, 0, 1));
        if (n2 > 0.62) col.lerp(new THREE.Color(0xc98a52), 0.5);
      } else if (kind === 'mountain') {
        const rise = clamp((d - 18) / 26, 0, 1);
        const wall = Math.pow(clamp((d - 18) / 150, 0, 1), 0.8);
        const open = roadY - 1.2 + rise * (3 + (n * 0.8 + 0.25) * (d - 18) * 0.48) + wall * n2 * 26 + clamp((d - 180) / 260, 0, 1) * 34;
        y = roadY - 1.4 + (open - (roadY - 1.4)) * clamp((d - 17) / 10, 0, 1);
        y = Math.min(y, roadY + 110);
        cA.setHex(0x4c6b45); cB.setHex(0x6f8a55);
        col.copy(cA).lerp(cB, clamp(n2 * 1.3, 0, 1));
        const rockMix = clamp((y - (roadY + 16)) / 16, 0, 1);
        col.lerp(new THREE.Color(0x7b7e84), rockMix);
        const snowMix = clamp((y - 58 - n2 * 10) / 12, 0, 1);
        col.lerp(new THREE.Color(0xf2f6fc), snowMix);
      } else {
        // coast: land shelf near the road dropping to the sea, with headlands
        const shelf = 46 + (n - 0.5) * 78 + (n2 - 0.5) * 26;
        const drop = clamp((d - 19) / Math.max(24, shelf), 0, 1);
        const land = roadY - 1.0 + (n2 - 0.45) * 5.5 * clamp((d - 18) / 24, 0, 1);
        y = land - drop * drop * (roadY + 13) - clamp((d - 19) / 14, 0, 1) * 0.9;
        cA.setHex(0xe6cf99); cB.setHex(0x6f9b57);
        const greenMix = clamp((y - sea - 2.2) / 4.5, 0, 1);
        col.copy(cA).lerp(cB, greenMix);
        if (drop > 0.15 && drop < 0.85) col.lerp(new THREE.Color(0x9c8f78), 0.55 * (1 - Math.abs(drop - 0.45) * 1.6));
      }
      pos.setY(i, y);
      pos.setX(i, x - b.cx);
      pos.setZ(i, z - b.cz);
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, this.mats.terrain);
    mesh.position.set(b.cx, 0, b.cz);
    mesh.matrixAutoUpdate = false;
    mesh.updateMatrix();
    mesh.name = `terrain-${kind}`;
    mesh.frustumCulled = false;
    this.scene.add(mesh);
    this._terrain = mesh;

    if (kind === 'coast') {
      this._waterTex = makeWaterTexture();
      this._waterTex.repeat.set(90, 90);
      const waterMat = new THREE.MeshStandardMaterial({
        map: this._waterTex,
        color: 0xffffff,
        roughness: 0.16,
        metalness: 0.35,
        envMapIntensity: 1.15,
        transparent: true,
        opacity: 0.9,
      });
      this.mats.water = waterMat;
      const wgeo = new THREE.PlaneGeometry(5200, 5200, 1, 1);
      wgeo.rotateX(-Math.PI / 2);
      const water = new THREE.Mesh(wgeo, waterMat);
      water.position.set(b.cx, sea + 0.05, b.cz);
      water.matrixAutoUpdate = false;
      water.updateMatrix();
      water.name = 'ocean';
      water.renderOrder = 1;
      this.scene.add(water);
      this._water = water;
    }
  }

  // ----------------------------------------------------------------- frame placement helpers
  _frame(s) {
    const t = this.track;
    return t.poseAt(t.wrapS(s), 0, 0, this._pf || (this._pf = {}));
  }

  /**
   * Matrix for an object at arc length s, lateral offset u and lift (metres
   * above the banked road surface). Object local axes: X = world/road left,
   * Y = world up, Z = road forward. yawOff rotates around Y; tiltX/Z tilt the
   * object itself. Geometry origin is its base unless the geometry is centred.
   */
  _place(s, u, lift, sx, sy, sz, yawOff = 0, tiltX = 0, tiltZ = 0) {
    const t = this.track;
    const fr = t.poseAt(t.wrapS(s), u, lift, this._pf || (this._pf = {}));
    const yaw = fr.yaw + yawOff;
    const cy = Math.cos(yaw);
    const sy2 = Math.sin(yaw);
    _cS.set(cy, 0, -sy2); // left
    _cU.set(0, 1, 0);
    _cF.set(sy2, 0, cy); // forward
    _b.makeBasis(_cS, _cU, _cF);
    _e.set(tiltX, 0, tiltZ);
    _rot.makeRotationFromEuler(_e);
    _scl.makeScale(sx, sy, sz);
    _m.copy(_b).multiply(_rot).multiply(_scl);
    _pos.set(fr.x, fr.y, fr.z);
    _m.setPosition(_pos.x, _pos.y, _pos.z);
    return _m.clone();
  }

  _push(b, key, s, u, lift, sx, sy, sz, r, g, bl, yawOff = 0, tiltX = 0, tiltZ = 0) {
    const arr = b[key];
    arr.push({ m: this._place(s, u, lift, sx, sy, sz, yawOff, tiltX, tiltZ), c: new THREE.Color(r, g, bl) });
  }

  // ----------------------------------------------------------------- streaming
  update(playerS, time = 0) {
    const track = this.track;
    if (!track || !this.map || !Number.isFinite(playerS)) return;
    const L = track.L;
    const total = Math.max(1, Math.ceil(L / CHUNK_LEN - 1e-6));
    const cur = Math.floor(track.wrapS(playerS) / CHUNK_LEN) % total;
    if (this._lastPlayerS === null) this._lastPlayerS = cur;
    else if (this._lastPlayerS !== cur) this._lastPlayerS = cur;

    const want = new Set();
    for (let d = -this.behind; d <= this.ahead; d++) {
      const key = (((cur + d) % total) + total) % total;
      want.add(key);
    }
    for (const [k, chunk] of this.chunks) {
      if (!want.has(k)) {
        chunk.group.traverse((o) => {
          if (o.isInstancedMesh) o.dispose();
        });
        this.scene.remove(chunk.group);
        this.chunks.delete(k);
      }
    }
    // Build at most 2 missing chunks per frame so streaming never hitches hard.
    let built = 0;
    for (const key of want) {
      if (this.chunks.has(key)) continue;
      if (built >= 2) break;
      this._createChunk(key, L, total);
      built++;
    }
    this.stats.chunks = this.chunks.size;

    if (this._waterTex) {
      this._waterTex.offset.x = (time * 0.0045) % 1;
      this._waterTex.offset.y = (time * 0.0028) % 1;
    }
  }

  _createChunk(key, L, total) {
    const t0 = performance.now();
    const start = key * CHUNK_LEN;
    const len = Math.min(CHUNK_LEN, L - start);
    const map = this.map;
    const env = map.environment || 'city';
    const rng = mulberry32(chunkSeed(key + 1, this.mapId || 'map'));

    const b = {
      bldCool: [], bldWarm: [], concrete: [], steel: [], rock: [], foliage: [], trunk: [],
      pine: [], frond: [], ring: [], emissive: [], cones: [], planes: [],
    };
    const mid = start + len / 2;

    // shared: guard-rail delineator posts + reflectors on both sides
    for (const side of [-1, 1]) {
      const U = side * (ROAD.BARRIER_X + 0.32);
      for (let d = 8; d < len; d += 16) {
        const s = start + d;
        this._push(b, 'concrete', s, U, 0.0, 0.16, 0.72, 0.16, 0.32, 0.34, 0.4);
        const night = map.timeOfDay === 'night';
        const col = side > 0 ? [3.4, 1.5, 0.35] : [3.2, 0.5, 0.45];
        this._push(b, 'emissive', s, U, 0.56, 0.09, 0.12, 0.2, col[0] * (night ? 1 : 0.55), col[1] * (night ? 1 : 0.55), col[2] * (night ? 1 : 0.55));
      }
    }

    if (env === 'desert') this._themeDesert(b, rng, start, len, mid, map);
    else if (env === 'mountain') this._themeMountain(b, rng, start, len, mid, map);
    else if (env === 'coast') this._themeCoast(b, rng, start, len, mid, map);
    else if (env === 'neon') this._themeNeon(b, rng, start, len, mid, map, key);
    else this._themeCity(b, rng, start, len, mid, map, key);

    // ---- build group ----
    const group = new THREE.Group();
    group.name = `scenery-chunk-${key}`;
    group.matrixAutoUpdate = false;
    const addInstanced = (geo, mat, items, opts = {}) => {
      if (!items.length) return null;
      const mesh = new THREE.InstancedMesh(geo, mat, items.length);
      for (let i = 0; i < items.length; i++) {
        mesh.setMatrixAt(i, items[i].m);
        if (items[i].c) mesh.setColorAt(i, items[i].c);
      }
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      if (opts.layer !== undefined) mesh.layers.set(opts.layer);
      if (opts.renderOrder !== undefined) mesh.renderOrder = opts.renderOrder;
      mesh.frustumCulled = false;
      group.add(mesh);
      return mesh;
    };

    addInstanced(this.geos.tower, this.mats.buildingCool, b.bldCool);
    addInstanced(this.geos.tower, this.mats.buildingWarm, b.bldWarm);
    addInstanced(this.geos.box, this.mats.concrete, b.concrete);
    addInstanced(this.geos.box, this.mats.steel, b.steel);
    addInstanced(this.geos.rock, this.mats.rock, b.rock);
    addInstanced(this.geos.foliage, this.mats.foliage, b.foliage);
    addInstanced(this.geos.trunk, this.mats.trunk, b.trunk);
    addInstanced(this.geos.pine, this.mats.foliage, b.pine);
    addInstanced(this.geos.frond, this.mats.foliage, b.frond);
    addInstanced(this.geos.ring, this.mats.emissive, b.ring, { renderOrder: 3 });
    addInstanced(this.geos.box, this.mats.emissive, b.emissive, { renderOrder: 3 });
    const cones = addInstanced(this.geos.cone, this.mats.cone, b.cones, { layer: VOLUMETRIC_LAYER, renderOrder: 6 });
    if (cones) cones.visible = this.showLampCones;

    for (const p of b.planes) {
      const mesh = new THREE.Mesh(p.geo === 'sign' ? this.geos.sign : this.geos.billboard, p.mat);
      mesh.matrixAutoUpdate = false;
      mesh.matrix.copy(p.m);
      mesh.renderOrder = 2;
      group.add(mesh);
    }

    this.scene.add(group);
    this.chunks.set(key, { group, buckets: { cones } });
    this.stats.lastBuild = performance.now() - t0;
  }

  // ----------------------------------------------------------------- helpers per theme
  _lamp(b, s, side, map, rng, h = 9.2) {
    const U = side * 13.5;
    const steel = tintSteel(0.3 + rng() * 0.08);
    this._push(b, 'steel', s, U, 0, 1, 1, 1, steel[0], steel[1], steel[2]);
    // arm reaches toward the road (-side direction in U)
    this._push(b, 'steel', s, U - side * 0.0, h - 0.55, side, 1, 1, steel[0], steel[1], steel[2], 0, 0, 0);
    const lampU = U - side * 2.5;
    const accent = map.accentColor ?? 0xffd9a0;
    const c = new THREE.Color(accent);
    const warm = map.timeOfDay === 'night';
    const hk = warm ? 4.2 : 2.6;
    this._push(b, 'emissive', s, lampU, h - 0.42, 0.95, 0.14, 0.48, c.r * hk + 0.6, c.g * hk + 0.5, c.b * hk + 0.4);
    // volumetric cone: geometry is centred, 8.5 m tall
    const cc = this._place(s, lampU, h - 0.5 - 4.25, 0.82, 0.95, 0.82);
    b.cones.push({ m: cc });
  }

  _tree(b, s, u, scale, rng, green = null) {
    const g = green ?? [0.16 + rng() * 0.08, 0.34 + rng() * 0.12, 0.14 + rng() * 0.06];
    this._push(b, 'trunk', s, u, -0.05, scale, scale, scale, 0.27, 0.19, 0.13);
    this._push(b, 'foliage', s, u, 3.55 * scale, scale * 1.05, scale * 1.32, scale * 1.05, g[0], g[1], g[2], rng() * 6.28);
  }

  _billboard(b, s, u, lift, side, rng, variant, frameColor) {
    const fc = frameColor || [0.3, 0.34, 0.44];
    for (const off of [-4.2, 4.2]) {
      this._push(b, 'steel', s, u + off, lift - 5.2, 0.36, 5.6, 0.36, fc[0], fc[1], fc[2]);
    }
    this._push(b, 'steel', s, u, lift - 0.2, 12.8, 0.35, 0.4, fc[0], fc[1], fc[2]);
    // face oncoming traffic: plane default +Z = forward, rotate PI to face -T
    b.planes.push({ geo: 'bill', mat: this.billMats[variant % 4], m: this._place(s, u, lift + 2.3, 1, 1, 1, Math.PI) });
    const accent = this.map?.accentColor ?? 0x22d3ee;
    const c = new THREE.Color(accent);
    this._push(b, 'emissive', s, u + side * 0.28, lift + 5.6, 12.2, 0.12, 0.14, c.r * 3.2, c.g * 3.2, c.b * 3.2);
  }

  // ----------------------------------------------------------------- URBAN NIGHT CITY
  _themeCity(b, rng, start, len, mid, map, key) {
    const track = this.track;
    const inTunnel = (s) => track.inTunnel(s);
    const night = map.timeOfDay === 'night';

    // Sidewalk slabs
    for (const side of [-1, 1]) {
      for (let d = 0; d < len; d += 6) {
        const s = start + d + 3;
        if (inTunnel(s)) continue;
        const sh = 0.48 + rng() * 0.06;
        this._push(b, 'concrete', s, side * 17.9, -0.36, 8.6, 0.36, 5.94, sh, sh * 1.04, sh * 1.14);
      }
    }

    if (inTunnel(mid) && inTunnel(start + 4) && inTunnel(start + len - 4)) {
      // Inside long tunnels: just wall lights every 16 m
      for (const side of [-1, 1]) {
        for (let d = 8; d < len; d += 16) {
          const s = start + d;
          const cyan = (Math.floor(s / 16) % 2) === 0;
          this._push(b, 'emissive', s, side * 13.15, 4.6, 0.08, 0.5, 3.0, cyan ? 0.5 : 3.6, cyan ? 2.4 : 1.7, cyan ? 3.4 : 0.4);
        }
      }
      return;
    }

    // High-rise rows
    for (const side of [-1, 1]) {
      for (let k = 0; k < 3; k++) {
        const s = start + 8 + k * 15 + (rng() - 0.5) * 4;
        if (inTunnel(s)) continue;
        // front row
        const w = 11 + rng() * 7;
        const h = rng() < 0.28 ? 52 + rng() * 42 : 16 + rng() * 26;
        const d = 13 + rng() * 8;
        const u = side * (24 + w * 0.28 + rng() * 4);
        const cool = rng() < 0.6;
        const t = 0.82 + rng() * 0.18;
        const arr = cool ? 'bldCool' : 'bldWarm';
        this._push(b, arr, s, u, -1.5, w, h + 1.5, d, cool ? t * 0.88 : t, cool ? t * 0.94 : t * 0.9, cool ? t * 1.05 : t * 0.8, (rng() - 0.5) * 0.1);
        // rooftop antenna + beacon on some towers
        if (h > 48) {
          this._push(b, 'steel', s, u, h, 0.3, 6 + rng() * 6, 0.3, 0.35, 0.38, 0.46);
          this._push(b, 'emissive', s, u, h + 6.2, 0.36, 0.36, 0.36, 4.2, 0.7, 0.5);
        }
        // back row tower
        if (rng() < 0.75) {
          const w2 = 14 + rng() * 10;
          const h2 = 34 + rng() * 55;
          const u2 = side * (46 + w2 * 0.3 + rng() * 8);
          const cool2 = rng() < 0.5;
          const t2 = 0.72 + rng() * 0.2;
          this._push(b, cool2 ? 'bldCool' : 'bldWarm', s + (rng() - 0.5) * 10, u2, -2, w2, h2 + 2, 14 + rng() * 10, cool2 ? t2 * 0.84 : t2, cool2 ? t2 * 0.9 : t2 * 0.88, cool2 ? t2 * 1.02 : t2 * 0.8, (rng() - 0.5) * 0.16);
        }
      }
      // street lamps (2 per chunk / side)
      for (let k = 0; k < 2; k++) {
        const s = start + (side > 0 ? 6 : 18) + k * 24 + (rng() - 0.5) * 3;
        if (inTunnel(s)) continue;
        this._lamp(b, s, side, map, rng);
      }
      // street trees
      for (let k = 0; k < 2; k++) {
        const s = start + 12 + k * 24 + rng() * 6;
        const u = side * (15.8 + rng() * 1.8);
        if (inTunnel(s)) continue;
        this._tree(b, s, u, 0.82 + rng() * 0.34, rng);
      }
      // tactile neon strip along the kerb (urban accent)
      const away = 1;
      this._push(b, 'emissive', mid, side * 13.05, 0.94, 0.1, 0.08, len * 0.86, map.accentColor ? new THREE.Color(map.accentColor).r * 2.2 : 0.2, map.accentColor ? new THREE.Color(map.accentColor).g * 2.2 : 1.8, map.accentColor ? new THREE.Color(map.accentColor).b * 2.2 : 2.6);
      void away;
    }

    // Billboards every 2nd chunk
    if (key % 2 === 0) {
      const side = (key / 2) % 2 === 0 ? 1 : -1;
      const s = mid + (rng() - 0.5) * 8;
      if (!inTunnel(s)) this._billboard(b, s, side * 26.5, 7.2, side, rng, key % 4);
    }

    // Overhead sign gantry every 3rd chunk
    if (key % 3 === 1) {
      const s = start + len * 0.5;
      if (!inTunnel(s)) {
        const sc = [0.36, 0.4, 0.52];
        this._push(b, 'steel', s, -(ROAD.BARRIER_X + 0.9), 0, 0.34, 7.8, 0.34, sc[0], sc[1], sc[2]);
        this._push(b, 'steel', s, ROAD.BARRIER_X + 0.9, 0, 0.34, 7.8, 0.34, sc[0], sc[1], sc[2]);
        this._push(b, 'steel', s, 0, 7.55, 27.2, 0.42, 0.42, sc[0], sc[1], sc[2]);
        const signU = rng() < 0.5 ? -3.8 : 3.8;
        b.planes.push({ geo: 'sign', mat: this.signMats[key % 4], m: this._place(s - 0.25, signU, 7.1 + 1.6, 1, 1, 1, Math.PI) });
        for (const lu of [-9.5, 9.5]) {
          this._push(b, 'emissive', s - 0.2, lu, 7.86, 0.34, 0.16, 0.16, 3.8, 1.5, 0.35);
        }
      }
    }
    void night;
  }

  // ----------------------------------------------------------------- DESERT HIGHWAY
  _themeDesert(b, rng, start, len, mid, map) {
    const track = this.track;
    const inTunnel = (s) => track.inTunnel(s);
    // Red-rock mesas & buttes
    for (const side of [-1, 1]) {
      for (let k = 0; k < 3; k++) {
        const s = start + 6 + k * 16 + (rng() - 0.5) * 8;
        if (inTunnel(s)) continue;
        const near = k === 0;
        const sx = near ? 5 + rng() * 6 : 10 + rng() * 16;
        const sy = near ? 4 + rng() * 7 : 11 + rng() * 22;
        const sz = near ? 5 + rng() * 6 : 10 + rng() * 16;
        const u = side * (near ? 30 + rng() * 18 : 62 + rng() * 55);
        const warm = rng();
        const r = 0.62 + warm * 0.24;
        const g = 0.3 + warm * 0.16;
        const bl = 0.17 + warm * 0.1;
        this._push(b, 'rock', s, u, -sy * 0.32, sx, sy, sz, r, g, bl, rng() * 6.28, (rng() - 0.5) * 0.15, (rng() - 0.5) * 0.15);
      }
      // distant giant mesas (hazy)
      if (rng() < 0.8) {
        const s = mid + (rng() - 0.5) * 20;
        const sx = 26 + rng() * 34;
        const sy = 26 + rng() * 30;
        this._push(b, 'rock', s, side * (150 + rng() * 90), -6, sx, sy, sx * (0.7 + rng() * 0.6), 0.72, 0.42, 0.30, rng() * 6.28);
      }
      // boulders and scrub near the shoulder
      for (let k = 0; k < 4; k++) {
        const s = start + 4 + k * 12 + rng() * 8;
        if (inTunnel(s)) continue;
        const u = side * (15.5 + rng() * 14);
        if (rng() < 0.55) {
          const sc = 0.7 + rng() * 1.7;
          const sh = 0.56 + rng() * 0.16;
          this._push(b, 'rock', s, u, -sc * 0.2, sc * (0.9 + rng() * 0.5), sc * 0.75, sc, sh, sh * 0.72, sh * 0.52, rng() * 6.28);
        } else {
          const sc = 0.5 + rng() * 0.6;
          this._push(b, 'foliage', s, u, 0.25, sc * 0.8, sc * 0.55, sc * 0.8, 0.52, 0.48, 0.28, rng() * 6.28);
        }
      }
      // cacti
      for (let k = 0; k < 2; k++) {
        const s = start + 10 + k * 22 + rng() * 8;
        if (inTunnel(s) || rng() < 0.25) continue;
        const u = side * (16.5 + rng() * 12);
        const sc = 0.75 + rng() * 0.55;
        this._push(b, 'trunk', s, u, 0, sc * 0.6, sc * 1.2, sc * 0.6, 0.2, 0.42, 0.24);
        this._push(b, 'trunk', s, u + side * 0.55 * sc, 2.2 * sc, sc * 0.36, sc * 0.55, sc * 0.36, 0.2, 0.42, 0.24);
        this._push(b, 'trunk', s, u - side * 0.5 * sc, 1.7 * sc, sc * 0.34, sc * 0.48, sc * 0.34, 0.2, 0.42, 0.24);
      }
    }
    // Wooden utility poles with crossbars
    for (let k = 0; k < 2; k++) {
      const s = start + 12 + k * 24;
      if (inTunnel(s)) continue;
      const side = (Math.floor(s / 24) % 2) === 0 ? 1 : -1;
      const u = side * 19.5;
      this._push(b, 'trunk', s, u, -0.1, 0.5, 3.6, 0.5, 0.28, 0.2, 0.14);
      this._push(b, 'steel', s, u, 9.8, 2.6, 0.13, 0.13, 0.3, 0.24, 0.18);
    }
    // Roadside vintage billboards every 3rd chunk
    const key = Math.round(start / CHUNK_LEN);
    if (key % 3 === 1) {
      const side = key % 2 === 0 ? 1 : -1;
      const s = mid;
      if (!inTunnel(s)) this._billboard(b, s, side * 25, 6.6, side, rng, 1 + (key % 3), [0.42, 0.3, 0.2]);
    }
  }

  // ----------------------------------------------------------------- MOUNTAIN PASS
  _themeMountain(b, rng, start, len, mid, map) {
    const track = this.track;
    const inTunnel = (s) => track.inTunnel(s);
    const ridgeSide = (Math.floor(start / CHUNK_LEN) % 2) === 0 ? 1 : -1;
    for (const side of [-1, 1]) {
      // rock walls / cliffs
      for (let k = 0; k < 4; k++) {
        const s = start + 4 + k * 12 + (rng() - 0.5) * 6;
        if (inTunnel(s)) continue;
        const inner = side === ridgeSide;
        const sx = 5 + rng() * 8;
        const sy = inner ? 10 + rng() * 20 : 5 + rng() * 10;
        const sz = 6 + rng() * 8;
        const u = side * (inner ? 24 + rng() * 12 : 30 + rng() * 34);
        const shade = 0.38 + rng() * 0.2;
        this._push(b, 'rock', s, u, -sy * 0.35, sx, sy, sz, shade, shade * 1.02, shade * 1.06, rng() * 6.28, (rng() - 0.5) * 0.2, (rng() - 0.5) * 0.2);
      }
      // pine forest
      for (let k = 0; k < 5; k++) {
        const s = start + 5 + k * 10 + rng() * 6;
        if (inTunnel(s)) continue;
        const u = side * (15.5 + rng() * 22);
        const sc = 0.75 + rng() * 0.75;
        this._push(b, 'trunk', s, u, -0.1, sc * 0.55, sc * 1.15, sc * 0.55, 0.28, 0.2, 0.14);
        const g = 0.1 + rng() * 0.07;
        this._push(b, 'pine', s, u, 1.6 * sc, sc * 1.05, sc * 1.1, sc * 1.05, g * 0.6, g + 0.2, g * 0.75, rng() * 6.28);
        this._push(b, 'pine', s, u, 3.4 * sc, sc * 0.72, sc * 0.88, sc * 0.72, g * 0.55, g + 0.18, g * 0.7, rng() * 6.28);
      }
      // roadside reflector posts
      for (let d = 6; d < len; d += 12) {
        const s = start + d;
        if (inTunnel(s)) continue;
        this._push(b, 'concrete', s, side * (ROAD.BARRIER_X + 0.34), 0.72, 0.14, 0.82, 0.12, 0.86, 0.86, 0.86);
        this._push(b, 'emissive', s, side * (ROAD.BARRIER_X + 0.28), 1.22, 0.05, 0.14, 0.14, 2.6, 0.9, 0.35);
      }
      // sparse alpine lamps
      if (Math.floor(start / CHUNK_LEN) % 3 === 0) {
        const s = start + (side > 0 ? 14 : 34);
        if (!inTunnel(s)) this._lamp(b, s, side, map, rng, 8.6);
      }
    }
    // distant snow peaks
    const key = Math.round(start / CHUNK_LEN);
    if (key % 2 === 0) {
      for (let k = 0; k < 2; k++) {
        const side = k === 0 ? 1 : -1;
        const s = mid + (rng() - 0.5) * 40;
        const w = 46 + rng() * 42;
        const h = 54 + rng() * 48;
        const u = side * (190 + rng() * 110);
        const shade = 0.42 + rng() * 0.14;
        this._push(b, 'pine', s, u, -8, w, h, w, shade, shade * 1.08, shade * 1.2, rng() * 6.28);
        // snowy cap
        this._push(b, 'pine', s, u, -8 + h * 0.62, w * 0.44, h * 0.4, w * 0.44, 0.93, 0.96, 1.0, rng() * 6.28);
      }
    }
    // alpine chalet every 4th chunk
    if (key % 4 === 2) {
      const side = ridgeSide;
      const s = mid;
      if (!inTunnel(s)) {
        this._push(b, 'concrete', s, side * 27, -0.6, 7.5, 3.6, 5.5, 0.78, 0.66, 0.52);
        this._push(b, 'pine', s, side * 27, 2.95, 5.6, 2.6, 4.2, 0.36, 0.2, 0.14, Math.PI / 4);
        this._push(b, 'emissive', s, side * 27, 1.5, 0.9, 0.9, 0.12, 3.4, 2.4, 1.2);
      }
    }
  }

  // ----------------------------------------------------------------- COASTAL HIGHWAY
  _themeCoast(b, rng, start, len, mid, map) {
    const track = this.track;
    const inTunnel = (s) => track.inTunnel(s);
    const key = Math.round(start / CHUNK_LEN);
    for (const side of [-1, 1]) {
      // palms
      for (let k = 0; k < 2; k++) {
        const s = start + 6 + k * 22 + rng() * 8;
        if (inTunnel(s)) continue;
        const u = side * (15.6 + rng() * 5.5);
        const sc = 0.9 + rng() * 0.5;
        const tilt = (rng() - 0.5) * 0.2;
        this._push(b, 'trunk', s, u, -0.1, sc * 0.62, sc * 2.3, sc * 0.62, 0.46, 0.34, 0.22, 0, 0, tilt);
        const topH = 3.2 * sc * 2.3;
        const topU = u + Math.sin(-tilt) * topH;
        const topS = s + Math.sin(0) * topH;
        for (let f = 0; f < 6; f++) {
          this._push(b, 'frond', topS, topU, topH - 0.15, sc, sc, sc, 0.14 + rng() * 0.06, 0.42 + rng() * 0.1, 0.14, (f * Math.PI * 2) / 6 + rng() * 0.2, 0.48 + rng() * 0.25);
        }
        this._push(b, 'foliage', topS, topU, topH - 0.3, 0.42 * sc, 0.36 * sc, 0.42 * sc, 0.2, 0.4, 0.16);
      }
      // shoreline rocks
      for (let k = 0; k < 3; k++) {
        const s = start + 5 + k * 15 + rng() * 7;
        if (inTunnel(s)) continue;
        const u = side * (21 + rng() * 26);
        const sc = 1.1 + rng() * 2.8;
        const sh = 0.52 + rng() * 0.16;
        this._push(b, 'rock', s, u, -sc * 0.4, sc * 1.25, sc * 0.8, sc, sh, sh * 0.94, sh * 0.84, rng() * 6.28);
      }
      // beach umbrellas + villas on the land side
      for (let k = 0; k < 2; k++) {
        const s = start + 10 + k * 20 + rng() * 6;
        if (inTunnel(s)) continue;
        const u = side * (26 + rng() * 16);
        if (rng() < 0.5) {
          const bc = PALETTE_UMBRELLA[Math.floor(rng() * PALETTE_UMBRELLA.length)];
          this._push(b, 'trunk', s, u, -0.4, 0.28, 0.85, 0.28, 0.9, 0.9, 0.88);
          this._push(b, 'pine', s, u, 1.55, 1.35, 0.55, 1.35, bc[0], bc[1], bc[2], rng() * 6.28);
        } else {
          const w = 7 + rng() * 4;
          const h = 4 + rng() * 2.5;
          const wh = 0.92;
          this._push(b, 'concrete', s, u + side * 4, -1.2, w, h + 1.2, 6.5, wh, wh * 0.98, wh * 0.94);
          this._push(b, 'pine', s, u + side * 4, h - 1.15, w * 0.78, 2.4, 5.3, 0.74, 0.36, 0.22, Math.PI / 4);
          this._push(b, 'emissive', s, u + side * 4 - side * 3.3, 0.6, 1.1, 1.2, 0.1, 0.5, 0.4, 0.25);
        }
      }
    }
    // lighthouse every 6th chunk on the outer side
    if (key % 6 === 3) {
      const side = key % 2 === 0 ? 1 : -1;
      const s = mid;
      if (!inTunnel(s)) {
        const u = side * 36;
        this._push(b, 'trunk', s, u, -3, 2.6, 4.6, 2.6, 0.94, 0.93, 0.9);
        this._push(b, 'trunk', s, u, 3.5, 2.2, 0.8, 2.2, 0.78, 0.18, 0.16);
        this._push(b, 'trunk', s, u, -1.2, 2.6, 1.2, 2.6, 0.78, 0.18, 0.16);
        this._push(b, 'emissive', s, u, 11.6, 1.5, 1.5, 1.5, 4.4, 3.8, 2.2);
        this._push(b, 'pine', s, u, 13.0, 1.9, 1.4, 1.9, 0.7, 0.16, 0.14, Math.PI / 4);
      }
    }
    // coastal tourist billboard every 4th chunk
    if (key % 4 === 1) {
      const side = key % 2 === 0 ? 1 : -1;
      if (!inTunnel(mid)) this._billboard(b, mid, side * 27, 6.4, side, rng, key % 4, [0.86, 0.88, 0.92]);
    }
  }

  // ----------------------------------------------------------------- FUTURISTIC CITY
  _themeNeon(b, rng, start, len, mid, map, key) {
    const track = this.track;
    const inTunnel = (s) => track.inTunnel(s);
    const accentA = new THREE.Color(map.accentColor ?? 0xc084fc);
    const accentB = new THREE.Color(map.accent2 ?? 0x22d3ee);

    // glass spires
    for (const side of [-1, 1]) {
      for (let k = 0; k < 3; k++) {
        const s = start + 8 + k * 15 + (rng() - 0.5) * 5;
        if (inTunnel(s)) continue;
        const w = 10 + rng() * 8;
        const h = k === 1 ? 48 + rng() * 62 : 24 + rng() * 30;
        const u = side * (30 + rng() * 10 + w * 0.3);
        const cool = rng() < 0.55;
        const t = 0.8 + rng() * 0.2;
        this._push(b, cool ? 'bldCool' : 'bldWarm', s, u, -2, w, h + 2, 11 + rng() * 7, cool ? t * 0.82 : t, cool ? t * 0.92 : t * 0.82, cool ? t * 1.06 : t * 1.02, (rng() - 0.5) * 0.12);
        // energy crown
        const c = cool ? accentB : accentA;
        this._push(b, 'emissive', s, u, h + 0.1, w * 0.72, 0.5, 11 * 0.6, c.r * 3.6, c.g * 3.6, c.b * 3.6);
        if (rng() < 0.6) {
          this._push(b, 'steel', s, u, h, 0.32, 7 + rng() * 8, 0.32, 0.3, 0.28, 0.5);
          this._push(b, 'emissive', s, u, h + 8, 0.5, 0.5, 0.5, c.r * 4.5, c.g * 4.5, c.b * 4.5);
        }
      }
      // distant megatowers
      if (rng() < 0.85) {
        const w = 20 + rng() * 16;
        const h = 70 + rng() * 90;
        const u = side * (82 + rng() * 70);
        const cool = rng() < 0.5;
        this._push(b, cool ? 'bldCool' : 'bldWarm', mid + (rng() - 0.5) * 20, u, -4, w, h, w * 0.8, cool ? 0.5 : 0.86, cool ? 0.62 : 0.5, cool ? 0.95 : 0.95, (rng() - 0.5) * 0.25);
      }
      // energy pylons every 16 m
      for (let d = 6; d < len; d += 16) {
        const s = start + d;
        if (inTunnel(s)) continue;
        const c = ((Math.floor(s / 16) % 2) === 0) ? accentA : accentB;
        this._push(b, 'steel', s, side * 14.3, 0, 0.36, 7.4, 0.36, 0.22, 0.2, 0.42);
        this._push(b, 'emissive', s, side * 14.3, 6.2, 0.46, 1.5, 0.46, c.r * 3.4, c.g * 3.4, c.b * 3.4);
        this._push(b, 'emissive', s, side * 14.3, 8.1, 0.7, 0.24, 0.7, c.r * 5, c.g * 5, c.b * 5);
      }
      // Tron-style road-edge light strips
      const c = side > 0 ? accentB : accentA;
      this._push(b, 'emissive', start + len * 0.25, side * (ROAD.BARRIER_X + 0.2), 0.98, 0.1, 0.1, len * 0.42, c.r * 3.2, c.g * 3.2, c.b * 3.2);
      this._push(b, 'emissive', start + len * 0.75, side * (ROAD.BARRIER_X + 0.2), 0.98, 0.1, 0.1, len * 0.42, c.r * 3.2, c.g * 3.2, c.b * 3.2);
    }

    // holo rings floating beside the road
    {
      const side = key % 2 === 0 ? 1 : -1;
      const c = side > 0 ? accentA : accentB;
      const s = mid + (rng() - 0.5) * 10;
      if (!inTunnel(s)) {
        // torus default normal = +Z (forward); rotate 90 deg so it faces the road
        b.ring.push({ m: this._place(s, side * 21.5, 13.5 + rng() * 3, 1.4, 1.4, 1.4, Math.PI / 2 + side * 0.35), c: new THREE.Color(c.r * 3.4, c.g * 3.4, c.b * 3.4) });
        b.ring.push({ m: this._place(s + 6, side * 25, 17.5, 0.9, 0.9, 0.9, Math.PI / 2 - side * 0.3), c: new THREE.Color(c.r * 2.6, c.g * 2.6, c.b * 2.6) });
      }
    }
    // floating holo billboard every 2nd chunk
    if (key % 2 === 1) {
      const side = key % 4 === 1 ? 1 : -1;
      const s = mid;
      if (!inTunnel(s)) this._billboard(b, s, side * 25.5, 8.4, side, rng, key % 4, [0.34, 0.28, 0.6]);
    }
    // arch gate spanning the skyway every 3rd chunk
    if (key % 3 === 0) {
      const s = start + len * 0.5;
      if (!inTunnel(s)) {
        const c = key % 6 === 0 ? accentA : accentB;
        for (const side of [-1, 1]) {
          this._push(b, 'steel', s, side * 14.6, 0, 0.7, 9.6, 0.7, 0.24, 0.22, 0.46);
          this._push(b, 'emissive', s, side * 14.6, 0.5, 0.86, 7.6, 0.3, c.r * 2.6, c.g * 2.6, c.b * 2.6);
        }
        this._push(b, 'steel', s, 0, 9.0, 30.2, 0.7, 0.9, 0.24, 0.22, 0.46);
        this._push(b, 'emissive', s - 0.42, 0, 9.15, 28.4, 0.16, 0.3, c.r * 4.2, c.g * 4.2, c.b * 4.2);
        this._push(b, 'emissive', s - 0.42, 0, 9.55, 28.4, 0.12, 0.3, c.r * 2.2, c.g * 2.2, c.b * 2.2);
      }
    }
  }

  /** Force every live InstancedMesh to re-upload after a WebGL context restore. */
  reuploadInstances() {
    let meshes = 0;
    for (const chunk of this.chunks.values()) {
      chunk.group.traverse((o) => {
        if (!o.isInstancedMesh) return;
        o.instanceMatrix.needsUpdate = true;
        if (o.instanceColor) o.instanceColor.needsUpdate = true;
        meshes++;
      });
    }
    return meshes;
  }

  dispose() {
    this._disposeChunks();
    this._disposeTerrain();
    for (const g of Object.values(this.geos)) g.dispose();
    for (const m of Object.values(this.mats)) m?.dispose?.();
    for (const m of this.signMats) m.dispose();
    for (const m of this.billMats) m.dispose();
  }
}

const PALETTE_UMBRELLA = [
  [0.92, 0.32, 0.28], [0.95, 0.76, 0.25], [0.2, 0.62, 0.78], [0.9, 0.5, 0.24], [0.86, 0.86, 0.82],
];

function tintSteel(v) {
  return [v, v * 1.04, v * 1.16];
}
