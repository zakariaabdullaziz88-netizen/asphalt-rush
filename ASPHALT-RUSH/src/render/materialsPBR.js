// Procedural PBR texture library. Every texture is painted at runtime on a
// canvas (with DataTexture fallbacks), so the game ships zero image/audio assets
// and can never 404 on a missing file.
import * as THREE from 'three';
import { mulberry32 } from '../game/constants.js';

const cache = new Map();

function makeCanvas(size, height = size) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = height;
  return c;
}

function ctx2d(canvas) {
  if (!canvas) return null;
  try {
    return canvas.getContext('2d');
  } catch {
    return null;
  }
}

function fallbackTexture(rgb = [128, 128, 255], srgb = false) {
  const data = new Uint8Array(4 * 4 * 4);
  for (let i = 0; i < 16; i++) {
    data[i * 4] = rgb[0];
    data[i * 4 + 1] = rgb[1];
    data[i * 4 + 2] = rgb[2];
    data[i * 4 + 3] = 255;
  }
  const t = new THREE.DataTexture(data, 4, 4, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}

function texFromCanvas(canvas, opts = {}) {
  const { srgb = false, repeat = [1, 1], fallbackRgb = [128, 128, 255], anisotropy = 8 } = opts;
  if (!canvas) return fallbackTexture(fallbackRgb, srgb);
  const t = new THREE.CanvasTexture(canvas);
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat[0], repeat[1]);
  t.anisotropy = anisotropy;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}

function noiseFill(ctx, size, base, amp, seed = 1, chroma = 0) {
  const rng = mulberry32(seed);
  const img = ctx.createImageData(size, size);
  const d = img.data;
  for (let i = 0; i < size * size; i++) {
    const n = (rng() - 0.5) * 2 * amp;
    const v = Math.max(0, Math.min(255, base + n));
    d[i * 4] = Math.max(0, Math.min(255, v + (rng() - 0.5) * chroma));
    d[i * 4 + 1] = Math.max(0, Math.min(255, v + (rng() - 0.5) * chroma));
    d[i * 4 + 2] = Math.max(0, Math.min(255, v + (rng() - 0.5) * chroma));
    d[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
}

// Sobel height → tangent-space normal map (tileable).
function heightToNormalCanvas(heightCanvas, strength = 2.0) {
  const size = heightCanvas.width;
  const hc = ctx2d(heightCanvas);
  const out = makeCanvas(size);
  const oc = ctx2d(out);
  if (!hc || !oc) return null;
  const src = hc.getImageData(0, 0, size, size).data;
  const img = oc.createImageData(size, size);
  const dst = img.data;
  const at = (x, y) => src[(((y + size) % size) * size + ((x + size) % size)) * 4] / 255;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const tl = at(x - 1, y - 1), t = at(x, y - 1), tr = at(x + 1, y - 1);
      const l = at(x - 1, y), r = at(x + 1, y);
      const bl = at(x - 1, y + 1), b = at(x, y + 1), br = at(x + 1, y + 1);
      const dx = (tr + 2 * r + br - tl - 2 * l - bl) * strength;
      const dy = (bl + 2 * b + br - tl - 2 * t - tr) * strength;
      let nx = -dx, ny = dy, nz = 1;
      const len = Math.hypot(nx, ny, nz) || 1;
      nx /= len; ny /= len; nz /= len;
      const i = (y * size + x) * 4;
      dst[i] = (nx * 0.5 + 0.5) * 255;
      dst[i + 1] = (ny * 0.5 + 0.5) * 255;
      dst[i + 2] = (nz * 0.5 + 0.5) * 255;
      dst[i + 3] = 255;
    }
  }
  oc.putImageData(img, 0, 0);
  return out;
}

function drawBlob(ctx, b, S, inner, outer) {
  for (let ox = -S; ox <= S; ox += S) {
    for (let oy = -S; oy <= S; oy += S) {
      ctx.save();
      ctx.translate(b.x + ox, b.y + oy);
      ctx.rotate(b.rot);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, b.rx);
      g.addColorStop(0, inner);
      g.addColorStop(0.62, inner);
      g.addColorStop(1, outer);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(0, 0, b.rx, b.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
}

// ---------------------------------------------------------------------------
// Tileable smooth value-noise field helpers (used for asphalt / wetness so the
// road never shows discrete circular puddle blobs or visible texture seams).
// ---------------------------------------------------------------------------
function tileValueNoise(size, grid, seed) {
  const rng = mulberry32(seed);
  const lat = new Float32Array(grid * grid);
  for (let i = 0; i < lat.length; i++) lat[i] = rng();
  const out = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    const fy = (y / size) * grid;
    const yi = Math.floor(fy);
    const y0 = yi % grid, y1 = (y0 + 1) % grid;
    let ty = fy - yi; ty = ty * ty * (3 - 2 * ty);
    for (let x = 0; x < size; x++) {
      const fx = (x / size) * grid;
      const xi = Math.floor(fx);
      const x0 = xi % grid, x1 = (x0 + 1) % grid;
      let tx = fx - xi; tx = tx * tx * (3 - 2 * tx);
      const top = lat[y0 * grid + x0] + (lat[y0 * grid + x1] - lat[y0 * grid + x0]) * tx;
      const bot = lat[y1 * grid + x0] + (lat[y1 * grid + x1] - lat[y1 * grid + x0]) * tx;
      out[y * size + x] = top + (bot - top) * ty;
    }
  }
  return out;
}

function fbmField(size, octaves) {
  const acc = new Float32Array(size * size);
  let wsum = 0;
  for (const o of octaves) {
    const n = tileValueNoise(size, o.grid, o.seed);
    for (let i = 0; i < n.length; i++) acc[i] += n[i] * o.weight;
    wsum += o.weight;
  }
  for (let i = 0; i < acc.length; i++) acc[i] /= wsum;
  return acc;
}

function smoothstep(e0, e1, x) {
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}

// ---------------------------------------------------------------------------
// Wet asphalt: albedo, roughness, metalness, normal, wet mask.
// Broad marbled wetness from tileable value noise — no discrete blotches.
// ---------------------------------------------------------------------------
export function createAsphaltTextures(wet = true) {
  const key = `asphalt:${wet}`;
  if (cache.has(key)) return cache.get(key);
  const S = 256;
  const rng = mulberry32(4242);
  // Low-frequency marbling (puddle / damp / dry areas blending softly).
  const low = fbmField(S, [
    { grid: 3, weight: 1.0, seed: 101 },
    { grid: 6, weight: 0.55, seed: 202 },
    { grid: 12, weight: 0.3, seed: 303 },
    { grid: 24, weight: 0.16, seed: 404 },
  ]);
  // Fine grain for roughness + height.
  const grain = fbmField(S, [
    { grid: 48, weight: 1.0, seed: 505 },
    { grid: 96, weight: 0.6, seed: 606 },
  ]);
  // Smooth puddle mask (0 dry .. 1 standing water).
  const puddle = new Float32Array(S * S);
  for (let i = 0; i < puddle.length; i++) puddle[i] = smoothstep(0.44, 0.64, low[i]);

  // ---- albedo: dark blue-grey asphalt, gently marbled, light aggregate ----
  const albedo = makeCanvas(S);
  const ac = ctx2d(albedo);
  if (ac) {
    const img = ac.createImageData(S, S);
    const d = img.data;
    const base = wet ? [31, 36, 46] : [50, 55, 66];
    for (let i = 0; i < S * S; i++) {
      const m = (low[i] - 0.5) * 14;               // gentle marbling ±7
      const g = (rng() - 0.5) * 12;                 // aggregate micro grain
      const damp = -puddle[i] * 5;                  // standing water darkens
      d[i * 4] = Math.max(0, Math.min(255, base[0] + m + g + damp));
      d[i * 4 + 1] = Math.max(0, Math.min(255, base[1] + m + g + damp));
      d[i * 4 + 2] = Math.max(0, Math.min(255, base[2] + m * 1.1 + g + damp));
      d[i * 4 + 3] = 255;
    }
    ac.putImageData(img, 0, 0);
    // worn wheel tracks (soft, vertical)
    for (const x of [S * 0.22, S * 0.72]) {
      const g = ac.createLinearGradient(x - 28, 0, x + 28, 0);
      g.addColorStop(0, 'rgba(140,150,170,0)');
      g.addColorStop(0.5, 'rgba(140,150,170,0.07)');
      g.addColorStop(1, 'rgba(140,150,170,0)');
      ac.fillStyle = g;
      ac.fillRect(x - 28, 0, 56, S);
    }
    // sparse pale aggregate flecks
    for (let i = 0; i < 420; i++) {
      const g = 96 + rng() * 54;
      ac.fillStyle = `rgba(${g},${g + 4},${g + 12},${0.1 + rng() * 0.12})`;
      ac.fillRect(rng() * S, rng() * S, 1 + rng() * 1.4, 1 + rng() * 1.4);
    }
    // faint wet sheen streaks
    if (wet) {
      for (let i = 0; i < 16; i++) {
        const y = rng() * S;
        ac.fillStyle = `rgba(170,200,255,${0.015 + rng() * 0.03})`;
        ac.fillRect(0, y, S, 1 + rng() * 2);
      }
    }
  }

  // ---- roughness: low in puddles (mirror), damp elsewhere, never chalky ----
  const rough = makeCanvas(S);
  const rc = ctx2d(rough);
  if (rc) {
    const img = rc.createImageData(S, S);
    const d = img.data;
    for (let i = 0; i < S * S; i++) {
      const dampBase = wet ? 150 : 196;
      let v = dampBase + (low[i] - 0.5) * 34 + (grain[i] - 0.5) * 26;
      if (wet) v -= puddle[i] * 96;               // ~0.22 in standing water
      v = Math.max(28, Math.min(225, v));
      d[i * 4] = v;
      d[i * 4 + 1] = v; d[i * 4 + 2] = v; d[i * 4 + 3] = 255;
    }
    rc.putImageData(img, 0, 0);
  }

  // ---- metalness: asphalt is a dielectric; tiny wet-film specular only ----
  const metal = makeCanvas(S);
  const mc = ctx2d(metal);
  if (mc) {
    const img = mc.createImageData(S, S);
    const d = img.data;
    for (let i = 0; i < S * S; i++) {
      const v = Math.max(0, Math.min(255, 20 + (low[i] - 0.5) * 12 + puddle[i] * 26));
      d[i * 4] = v; d[i * 4 + 1] = v; d[i * 4 + 2] = v; d[i * 4 + 3] = 255;
    }
    mc.putImageData(img, 0, 0);
  }

  // ---- height → normal: gentle rolling surface with fine tarmac grain ----
  const height = makeCanvas(S);
  const hc = ctx2d(height);
  if (hc) {
    const img = hc.createImageData(S, S);
    const d = img.data;
    for (let i = 0; i < S * S; i++) {
      const v = Math.max(0, Math.min(255, 128 + (low[i] - 0.5) * 26 + (grain[i] - 0.5) * 24 - puddle[i] * 8));
      d[i * 4] = v; d[i * 4 + 1] = v; d[i * 4 + 2] = v; d[i * 4 + 3] = 255;
    }
    hc.putImageData(img, 0, 0);
  }
  const normal = heightToNormalCanvas(height, 0.62);

  // ---- wet mask (mirror blend): soft marbled dampness, brighter in puddles ----
  const wetMask = makeCanvas(S);
  const wc = ctx2d(wetMask);
  if (wc) {
    const img = wc.createImageData(S, S);
    const d = img.data;
    for (let i = 0; i < S * S; i++) {
      let w = wet ? 58 + smoothstep(0.26, 0.72, low[i]) * 160 : 26;
      w += (grain[i] - 0.5) * 14;
      const v = Math.max(0, Math.min(255, w));
      d[i * 4] = v; d[i * 4 + 1] = v; d[i * 4 + 2] = v; d[i * 4 + 3] = 255;
    }
    wc.putImageData(img, 0, 0);
  }

  const result = {
    map: texFromCanvas(albedo, { srgb: true, fallbackRgb: [31, 36, 46, 255] }),
    roughnessMap: texFromCanvas(rough, { fallbackRgb: [150, 150, 150, 255] }),
    metalnessMap: texFromCanvas(metal, { fallbackRgb: [22, 22, 22, 255] }),
    normalMap: texFromCanvas(normal, { fallbackRgb: [128, 128, 255, 255] }),
    wetMask: texFromCanvas(wetMask, { fallbackRgb: [128, 128, 128, 255] }),
  };
  cache.set(key, result);
  return result;
}

function metalFill(ctx, size, base, amp, seed) {
  const rng = mulberry32(seed);
  const img = ctx.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const v = Math.max(0, Math.min(255, base + (rng() - 0.5) * 2 * amp));
    img.data[i * 4] = v; img.data[i * 4 + 1] = v; img.data[i * 4 + 2] = v; img.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
}

function noiseFillOverlay(ctx, size, base, amp, seed) {
  const rng = mulberry32(seed);
  for (let i = 0; i < 3500; i++) {
    const v = Math.max(0, Math.min(255, base + (rng() - 0.5) * 2 * amp));
    ctx.fillStyle = `rgba(${v},${v},${v},0.25)`;
    ctx.fillRect(rng() * size, rng() * size, 2, 2);
  }
}

// ---------------------------------------------------------------------------
// Concrete: walls, tunnels, curbs, barriers, sidewalks.
// ---------------------------------------------------------------------------
export function createConcreteTextures() {
  const key = 'concrete';
  if (cache.has(key)) return cache.get(key);
  const S = 256;
  const rng = mulberry32(9001);
  const albedo = makeCanvas(S);
  const ac = ctx2d(albedo);
  if (ac) {
    // light neutral base so material/instance colors can tint it
    ac.fillStyle = '#b4b7bd';
    ac.fillRect(0, 0, S, S);
    // large mottled stains
    for (let i = 0; i < 26; i++) {
      const g = 140 + rng() * 70;
      const grd = ac.createRadialGradient(rng() * S, rng() * S, 0, rng() * S, rng() * S, 30 + rng() * 50);
      grd.addColorStop(0, `rgba(${g},${g},${g + 4},0.22)`);
      grd.addColorStop(1, `rgba(${g},${g},${g + 4},0)`);
      ac.fillStyle = grd;
      ac.fillRect(0, 0, S, S);
    }
    // pores
    for (let i = 0; i < 2600; i++) {
      const g = 70 + rng() * 100;
      ac.fillStyle = `rgba(${g},${g},${g},${0.15 + rng() * 0.3})`;
      ac.fillRect(rng() * S, rng() * S, 1 + rng() * 2, 1 + rng() * 2);
    }
    // formwork seams
    ac.strokeStyle = 'rgba(40,44,52,0.4)';
    ac.lineWidth = 1.5;
    for (const y of [0.25, 0.5, 0.75]) {
      ac.beginPath(); ac.moveTo(0, S * y); ac.lineTo(S, S * y); ac.stroke();
    }
    // vertical water streaks
    for (let i = 0; i < 12; i++) {
      const x = rng() * S;
      const g = ac.createLinearGradient(0, 0, 0, S);
      g.addColorStop(0, 'rgba(40,46,56,0.35)');
      g.addColorStop(1, 'rgba(40,46,56,0)');
      ac.fillStyle = g;
      ac.fillRect(x, rng() * S * 0.4, 2 + rng() * 7, 40 + rng() * 120);
    }
    // cracks
    for (let i = 0; i < 5; i++) {
      ac.strokeStyle = 'rgba(30,32,38,0.55)';
      ac.lineWidth = 0.9;
      ac.beginPath();
      let x = rng() * S, y = rng() * S;
      ac.moveTo(x, y);
      for (let s = 0; s < 6; s++) { x += (rng() - 0.5) * 30; y += rng() * 22; ac.lineTo(x, y); }
      ac.stroke();
    }
  }
  const rough = makeCanvas(S);
  const rc = ctx2d(rough);
  if (rc) noiseFill(rc, S, 208, 26, 31, 4);
  const metal = makeCanvas(S);
  const mc = ctx2d(metal);
  if (mc) metalFill(mc, S, 14, 10, 37);
  const height = makeCanvas(S);
  const hc = ctx2d(height);
  if (hc) {
    noiseFill(hc, S, 128, 46, 55, 0);
    for (let i = 0; i < 800; i++) {
      const g = 40 + rng() * 150;
      hc.fillStyle = `rgba(${g},${g},${g},0.5)`;
      hc.fillRect(rng() * S, rng() * S, 2, 2);
    }
    hc.strokeStyle = 'rgba(30,30,30,0.8)';
    hc.lineWidth = 2;
    for (const y of [0.25, 0.5, 0.75]) { hc.beginPath(); hc.moveTo(0, S * y); hc.lineTo(S, S * y); hc.stroke(); }
  }
  const normal = heightToNormalCanvas(height, 1.7);
  const result = {
    map: texFromCanvas(albedo, { srgb: true, fallbackRgb: [170, 175, 182, 255] }),
    roughnessMap: texFromCanvas(rough, { fallbackRgb: [210, 210, 210, 255] }),
    metalnessMap: texFromCanvas(metal, { fallbackRgb: [14, 14, 14, 255] }),
    normalMap: texFromCanvas(normal, { fallbackRgb: [128, 128, 255, 255] }),
  };
  cache.set(key, result);
  return result;
}

// ---------------------------------------------------------------------------
// Building facade with emissive lit windows for the skyline bloom.
// ---------------------------------------------------------------------------
export function createBuildingTextures() {
  const key = 'building';
  if (cache.has(key)) return cache.get(key);
  const S = 256;
  const rng = mulberry32(2025);
  const cols = 6, rows = 10;
  const cw = S / cols, ch = S / rows;
  const albedo = makeCanvas(S);
  const ac = ctx2d(albedo);
  const emissive = makeCanvas(S);
  const ec = ctx2d(emissive);
  const rough = makeCanvas(S);
  const rc = ctx2d(rough);
  const metal = makeCanvas(S);
  const mc = ctx2d(metal);
  const height = makeCanvas(S);
  const hc = ctx2d(height);
  if (ac) { ac.fillStyle = '#273248'; ac.fillRect(0, 0, S, S); }
  if (ec) { ec.fillStyle = '#000000'; ec.fillRect(0, 0, S, S); }
  if (rc) { rc.fillStyle = '#d0d0d0'; rc.fillRect(0, 0, S, S); }
  if (mc) { mc.fillStyle = '#1e1e1e'; mc.fillRect(0, 0, S, S); }
  if (hc) { hc.fillStyle = '#b0b0b0'; hc.fillRect(0, 0, S, S); }
  if (ac) {
    // concrete floor bands
    for (let r = 0; r < rows; r++) {
      ac.fillStyle = r % 2 === 0 ? 'rgba(18,24,40,0.5)' : 'rgba(30,40,62,0.35)';
      ac.fillRect(0, r * ch, S, 3);
    }
    for (let i = 0; i < 900; i++) {
      const g = 30 + rng() * 50;
      ac.fillStyle = `rgba(${g},${g + 8},${g + 22},0.25)`;
      ac.fillRect(rng() * S, rng() * S, 2, 2);
    }
  }
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * cw + 4, y = r * ch + 5, w = cw - 8, h = ch - 9;
      if (ac) {
        const g = ac.createLinearGradient(x, y, x + w, y + h);
        g.addColorStop(0, '#0b1526');
        g.addColorStop(0.5, '#12233a');
        g.addColorStop(1, '#070d18');
        ac.fillStyle = g;
        ac.fillRect(x, y, w, h);
        ac.strokeStyle = 'rgba(120,150,190,0.28)';
        ac.lineWidth = 1;
        ac.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
      }
      if (rc) { rc.fillStyle = '#2a2a2a'; rc.fillRect(x, y, w, h); }
      if (mc) { mc.fillStyle = '#8c8c8c'; mc.fillRect(x, y, w, h); }
      if (hc) { hc.fillStyle = '#383838'; hc.fillRect(x, y, w, h); }
      // lit windows
      const lit = rng() < 0.44;
      if (lit && ec) {
        const warm = rng() < 0.62;
        const bright = 0.55 + rng() * 0.45;
        const col = warm
          ? [255, Math.round(190 + rng() * 40), Math.round(110 + rng() * 50)]
          : [Math.round(120 + rng() * 60), Math.round(200 + rng() * 35), 255];
        const g = ec.createLinearGradient(x, y, x, y + h);
        g.addColorStop(0, `rgba(${col[0]},${col[1]},${col[2]},${bright})`);
        g.addColorStop(1, `rgba(${col[0]},${col[1]},${col[2]},${bright * 0.45})`);
        ec.fillStyle = g;
        ec.fillRect(x, y, w, h);
        // blinds / mullion
        ec.fillStyle = 'rgba(0,0,0,0.5)';
        ec.fillRect(x + w * 0.5 - 0.8, y, 1.6, h);
        if (rng() < 0.4) ec.fillRect(x, y + h * (0.3 + rng() * 0.4), w, 2);
      }
    }
  }
  // vertical structural columns
  if (ac) {
    for (let c = 0; c <= cols; c++) {
      ac.fillStyle = 'rgba(12,18,32,0.65)';
      ac.fillRect(c * cw - 2, 0, 4, S);
    }
    // big vertical neon strips on some buildings (emissive)
  }
  const normal = heightToNormalCanvas(height, 2.2);
  const result = {
    map: texFromCanvas(albedo, { srgb: true, fallbackRgb: [40, 52, 76, 255] }),
    emissiveMap: texFromCanvas(emissive, { srgb: true, fallbackRgb: [0, 0, 0, 255] }),
    roughnessMap: texFromCanvas(rough, { fallbackRgb: [180, 180, 180, 255] }),
    metalnessMap: texFromCanvas(metal, { fallbackRgb: [40, 40, 40, 255] }),
    normalMap: texFromCanvas(normal, { fallbackRgb: [128, 128, 255, 255] }),
  };
  cache.set(key, result);
  return result;
}

// ---------------------------------------------------------------------------
// Car paint: base + metallic flakes + micro scratches + clearcoat normal.
// ---------------------------------------------------------------------------
export function createCarPaintTextures(color = '#ff2222') {
  const key = `paint:${color}`;
  if (cache.has(key)) return cache.get(key);
  const S = 128;
  const rng = mulberry32(4242 + color.length * 97);
  const albedo = makeCanvas(S);
  const ac = ctx2d(albedo);
  const rough = makeCanvas(S);
  const rc = ctx2d(rough);
  const metal = makeCanvas(S);
  const mc = ctx2d(metal);
  const height = makeCanvas(S);
  const hc = ctx2d(height);
  if (ac) {
    ac.fillStyle = color;
    ac.fillRect(0, 0, S, S);
    // panel sheen gradient
    const g = ac.createLinearGradient(0, 0, 0, S);
    g.addColorStop(0, 'rgba(255,255,255,0.16)');
    g.addColorStop(0.45, 'rgba(255,255,255,0.0)');
    g.addColorStop(1, 'rgba(0,0,0,0.22)');
    ac.fillStyle = g;
    ac.fillRect(0, 0, S, S);
    // metallic flakes
    for (let i = 0; i < 1500; i++) {
      ac.fillStyle = rng() < 0.5 ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)';
      ac.fillRect(rng() * S, rng() * S, 1, 1);
    }
  }
  if (rc) noiseFill(rc, S, 56, 26, 61, 0);
  if (mc) noiseFill(mc, S, 158, 26, 67, 0);
  if (hc) noiseFill(hc, S, 128, 22, 71, 0);
  // micro scratches on all maps
  for (let i = 0; i < 54; i++) {
    const x = rng() * S, y = rng() * S;
    const a = rng() * Math.PI;
    const len = 4 + rng() * 16;
    const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
    if (ac) {
      ac.strokeStyle = `rgba(255,255,255,${0.05 + rng() * 0.09})`;
      ac.lineWidth = 0.7;
      ac.beginPath(); ac.moveTo(x, y); ac.lineTo(x2, y2); ac.stroke();
    }
    if (rc) {
      rc.strokeStyle = 'rgba(110,110,110,0.6)';
      rc.lineWidth = 0.8;
      rc.beginPath(); rc.moveTo(x, y); rc.lineTo(x2, y2); rc.stroke();
    }
    if (hc) {
      hc.strokeStyle = 'rgba(70,70,70,0.75)';
      hc.lineWidth = 0.8;
      hc.beginPath(); hc.moveTo(x, y); hc.lineTo(x2, y2); hc.stroke();
    }
  }
  const normal = heightToNormalCanvas(height, 0.85);
  const result = {
    map: texFromCanvas(albedo, { srgb: true, fallbackRgb: [255, 60, 60, 255], anisotropy: 4 }),
    roughnessMap: texFromCanvas(rough, { fallbackRgb: [60, 60, 60, 255], anisotropy: 4 }),
    metalnessMap: texFromCanvas(metal, { fallbackRgb: [160, 160, 160, 255], anisotropy: 4 }),
    normalMap: texFromCanvas(normal, { fallbackRgb: [128, 128, 255, 255], anisotropy: 4 }),
  };
  cache.set(key, result);
  return result;
}

// ---------------------------------------------------------------------------
// Rust / worn metal for guardrails, gantry frames and billboard poles.
// ---------------------------------------------------------------------------
export function createRustTextures() {
  const key = 'rust';
  if (cache.has(key)) return cache.get(key);
  const S = 128;
  const rng = mulberry32(7331);
  const albedo = makeCanvas(S);
  const ac = ctx2d(albedo);
  if (ac) {
    ac.fillStyle = '#5b6068';
    ac.fillRect(0, 0, S, S);
    for (let i = 0; i < 46; i++) {
      const x = rng() * S, y = rng() * S, r = 6 + rng() * 26;
      const g = ac.createRadialGradient(x, y, 0, x, y, r);
      const rust = rng() < 0.65;
      g.addColorStop(0, rust ? `rgba(${120 + rng() * 50},${55 + rng() * 25},22,0.8)` : 'rgba(40,44,52,0.7)');
      g.addColorStop(1, 'rgba(80,40,20,0)');
      ac.fillStyle = g;
      ac.beginPath(); ac.arc(x, y, r, 0, Math.PI * 2); ac.fill();
    }
    for (let i = 0; i < 900; i++) {
      const g = 60 + rng() * 100;
      ac.fillStyle = `rgba(${g},${g * 0.7},${g * 0.45},0.25)`;
      ac.fillRect(rng() * S, rng() * S, 2, 2);
    }
  }
  const rough = makeCanvas(S);
  const rc = ctx2d(rough);
  if (rc) noiseFill(rc, S, 190, 40, 73, 0);
  const metal = makeCanvas(S);
  const mc = ctx2d(metal);
  if (mc) noiseFill(mc, S, 120, 50, 79, 0);
  const height = makeCanvas(S);
  const hc = ctx2d(height);
  if (hc) noiseFill(hc, S, 128, 70, 83, 0);
  const normal = heightToNormalCanvas(height, 1.6);
  const result = {
    map: texFromCanvas(albedo, { srgb: true, fallbackRgb: [110, 70, 50, 255] }),
    roughnessMap: texFromCanvas(rough, { fallbackRgb: [190, 190, 190, 255] }),
    metalnessMap: texFromCanvas(metal, { fallbackRgb: [120, 120, 120, 255] }),
    normalMap: texFromCanvas(normal, { fallbackRgb: [128, 128, 255, 255] }),
  };
  cache.set(key, result);
  return result;
}

// ---------------------------------------------------------------------------
// Small utility textures: billboards, chevrons, glow, shadow blob, god-rays.
// ---------------------------------------------------------------------------
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

const BILLBOARDS = [
  { bg1: '#041226', bg2: '#0b2a55', accent: '#22d3ee', accent2: '#ff2d87', lines: ['ASPHALT', 'RUSH'], badge: 'NITRO LEAGUE' },
  { bg1: '#2a0505', bg2: '#7a1206', accent: '#ffb703', accent2: '#ff3b30', lines: ['NITRO', 'COLA'], badge: 'ICE COLD TURBO' },
  { bg1: '#1c1300', bg2: '#4a2b00', accent: '#ffe600', accent2: '#ff7a1a', lines: ['TURBO', 'ENERGY'], badge: 'DRINK THE BOOST' },
  { bg1: '#140524', bg2: '#3b0a66', accent: '#c084fc', accent2: '#22d3ee', lines: ['NEON', 'DRIFT'], badge: 'MIDNIGHT CIRCUIT' },
];

export function createBillboardTexture(variant = 0) {
  const v = BILLBOARDS[((variant % BILLBOARDS.length) + BILLBOARDS.length) % BILLBOARDS.length];
  const key = `billboard:${v.lines.join('')}`;
  if (cache.has(key)) return cache.get(key);
  const W = 512, H = 256;
  const canvas = makeCanvas(W, H);
  const ctx = ctx2d(canvas);
  if (ctx) {
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, v.bg1);
    g.addColorStop(1, v.bg2);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    // diagonal speed stripes
    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.strokeStyle = v.accent;
    ctx.lineWidth = 18;
    for (let i = -H; i < W; i += 74) {
      ctx.beginPath(); ctx.moveTo(i, H); ctx.lineTo(i + H * 0.7, 0); ctx.stroke();
    }
    ctx.restore();
    // neon frame
    ctx.shadowColor = v.accent;
    ctx.shadowBlur = 26;
    ctx.strokeStyle = v.accent;
    ctx.lineWidth = 8;
    roundRect(ctx, 12, 12, W - 24, H - 24, 22);
    ctx.stroke();
    ctx.shadowBlur = 0;
    // main title
    ctx.save();
    ctx.translate(W * 0.5, H * 0.47);
    ctx.transform(1, 0, -0.14, 1, 0, 0);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'italic 900 86px "Arial Black", Impact, sans-serif';
    ctx.lineWidth = 12;
    ctx.strokeStyle = 'rgba(0,0,0,0.75)';
    ctx.strokeText(v.lines[0], 0, -42);
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = v.accent2;
    ctx.shadowBlur = 24;
    ctx.fillText(v.lines[0], 0, -42);
    ctx.strokeText(v.lines[1], 0, 46);
    ctx.fillStyle = v.accent;
    ctx.fillText(v.lines[1], 0, 46);
    ctx.restore();
    // badge
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    roundRect(ctx, W * 0.5 - 150, H - 46, 300, 28, 14);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 16px "Segoe UI", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(v.badge, W * 0.5, H - 31);
  }
  const t = texFromCanvas(canvas, { srgb: true, fallbackRgb: [30, 120, 220, 255], anisotropy: 4 });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  cache.set(key, t);
  return t;
}

export function createChevronTexture(color = '#22d3ee') {
  const key = `chevron:${color}`;
  if (cache.has(key)) return cache.get(key);
  const W = 128, H = 256;
  const canvas = makeCanvas(W, H);
  const ctx = ctx2d(canvas);
  if (ctx) {
    ctx.fillStyle = 'rgba(0,0,0,0)';
    ctx.clearRect(0, 0, W, H);
    ctx.shadowColor = color;
    ctx.shadowBlur = 16;
    ctx.strokeStyle = color;
    ctx.lineWidth = 14;
    ctx.lineJoin = 'miter';
    for (let k = 0; k < 3; k++) {
      const y = 54 + k * 70;
      ctx.globalAlpha = 0.55 + k * 0.22;
      ctx.beginPath();
      ctx.moveTo(16, y + 34);
      ctx.lineTo(W / 2, y);
      ctx.lineTo(W - 16, y + 34);
      ctx.stroke();
    }
  }
  const t = texFromCanvas(canvas, { srgb: true, fallbackRgb: [40, 220, 255, 255], anisotropy: 4 });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  cache.set(key, t);
  return t;
}

export function createHazardTexture() {
  const key = 'hazard';
  if (cache.has(key)) return cache.get(key);
  const S = 128;
  const canvas = makeCanvas(S);
  const ctx = ctx2d(canvas);
  if (ctx) {
    ctx.fillStyle = '#14171f';
    ctx.fillRect(0, 0, S, S);
    ctx.fillStyle = '#ffc61a';
    for (let i = -S; i < S * 2; i += 44) {
      ctx.beginPath();
      ctx.moveTo(i, 0); ctx.lineTo(i + 22, 0); ctx.lineTo(i + 22 - S, S); ctx.lineTo(i - S, S);
      ctx.closePath();
      ctx.fill();
    }
  }
  const t = texFromCanvas(canvas, { srgb: true, fallbackRgb: [240, 190, 30, 255], anisotropy: 4 });
  cache.set(key, t);
  return t;
}

export function makeGlowTexture(color = '#ffffff') {
  const key = `glow:${color}`;
  if (cache.has(key)) return cache.get(key);
  const S = 128;
  const canvas = makeCanvas(S);
  const ctx = ctx2d(canvas);
  if (ctx) {
    const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
    g.addColorStop(0, color);
    g.addColorStop(0.25, color);
    g.addColorStop(0.6, 'rgba(255,255,255,0.18)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);
  }
  const t = texFromCanvas(canvas, { srgb: true, fallbackRgb: [255, 255, 255, 255] });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  cache.set(key, t);
  return t;
}

export function createShadowBlobTexture() {
  const key = 'shadowBlob';
  if (cache.has(key)) return cache.get(key);
  const S = 128;
  const canvas = makeCanvas(S);
  const ctx = ctx2d(canvas);
  if (ctx) {
    const g = ctx.createRadialGradient(S / 2, S / 2, 4, S / 2, S / 2, S / 2);
    g.addColorStop(0, 'rgba(0,0,0,0.82)');
    g.addColorStop(0.55, 'rgba(0,0,0,0.5)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);
  }
  const t = texFromCanvas(canvas, { srgb: false, fallbackRgb: [0, 0, 0, 160] });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  cache.set(key, t);
  return t;
}

export function createRayTexture() {
  const key = 'godray';
  if (cache.has(key)) return cache.get(key);
  const W = 128, H = 256;
  const canvas = makeCanvas(W, H);
  const ctx = ctx2d(canvas);
  if (ctx) {
    ctx.clearRect(0, 0, W, H);
    // vertical beams: bright at top, fading to bottom, multiple soft streaks
    for (let i = 0; i < 7; i++) {
      const x = 14 + i * 17 + (i % 2) * 4;
      const w = 6 + (i % 3) * 5;
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, `rgba(255,220,170,${0.42 + (i % 3) * 0.1})`);
      g.addColorStop(0.55, 'rgba(255,170,120,0.16)');
      g.addColorStop(1, 'rgba(255,140,100,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x, 0, w, H);
    }
    // horizontal soft mask at edges
    const mask = ctx.createLinearGradient(0, 0, W, 0);
    mask.addColorStop(0, 'rgba(0,0,0,1)');
    mask.addColorStop(0.25, 'rgba(0,0,0,0)');
    mask.addColorStop(0.75, 'rgba(0,0,0,0)');
    mask.addColorStop(1, 'rgba(0,0,0,1)');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = mask;
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'source-over';
  }
  const t = texFromCanvas(canvas, { srgb: true, fallbackRgb: [255, 190, 140, 90] });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  cache.set(key, t);
  return t;
}

export function createCurbTexture() {
  // Slightly worn concrete for curbs; tinted per-instance red/white.
  const key = 'curb';
  if (cache.has(key)) return cache.get(key);
  const S = 128;
  const rng = mulberry32(555);
  const canvas = makeCanvas(S);
  const ctx = ctx2d(canvas);
  if (ctx) {
    ctx.fillStyle = '#e9edf2';
    ctx.fillRect(0, 0, S, S);
    for (let i = 0; i < 900; i++) {
      const g = 150 + rng() * 90;
      ctx.fillStyle = `rgba(${g},${g},${g},${0.3})`;
      ctx.fillRect(rng() * S, rng() * S, 1 + rng() * 2, 1 + rng() * 2);
    }
    ctx.fillStyle = 'rgba(30,36,46,0.35)';
    ctx.fillRect(0, 0, S, 4);
    ctx.fillRect(0, S - 6, S, 6);
  }
  const t = texFromCanvas(canvas, { srgb: true, fallbackRgb: [235, 238, 242, 255] });
  cache.set(key, t);
  return t;
}

export function disposeTextureCache() {
  for (const value of cache.values()) {
    if (value && typeof value.dispose === 'function') value.dispose();
    else if (value && typeof value === 'object') {
      for (const k of Object.keys(value)) value[k]?.dispose?.();
    }
  }
  cache.clear();
}
