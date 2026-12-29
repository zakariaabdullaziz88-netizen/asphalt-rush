// Track layout designer/validator: samples candidate closed loops exactly like
// src/game/track.js and reports length, corner radii, grades and self-proximity.
const TAU = Math.PI * 2;
const wrapAngle = (a) => Math.atan2(Math.sin(a), Math.cos(a));

function crClosed(pts, perSeg = 24, alpha = 0.5) {
  const n = pts.length;
  const out = [];
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    const d = (a, b) => Math.max(1e-4, Math.hypot(b[0] - a[0], b[1] - a[1])) ** alpha;
    const t0 = 0;
    const t1 = t0 + d(p0, p1);
    const t2 = t1 + d(p1, p2);
    const t3 = t2 + d(p2, p3);
    for (let k = 0; k < perSeg; k++) {
      const t = t1 + ((t2 - t1) * k) / perSeg;
      const L = (a, b, ta, tb) => {
        const f = (t - ta) / (tb - ta);
        return a.map((v, j) => v + (b[j] - v) * f);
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

export function buildSamples(ctrl, perSeg = 32) {
  // ctrl: [[x, z, y], ...]
  const dense = crClosed(ctrl, perSeg);
  const n = dense.length;
  const cum = [0];
  for (let i = 1; i <= n; i++) {
    const a = dense[i - 1], b = dense[i % n];
    cum.push(cum[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1], (b[2] || 0) - (a[2] || 0)));
  }
  const L = cum[n];
  const step = 2.0;
  const N = Math.max(120, Math.round(L / step));
  const ds = L / N;
  const res = [];
  let seg = 0;
  for (let i = 0; i < N; i++) {
    const target = i * ds;
    while (seg < n - 1 && cum[seg + 1] < target) seg++;
    const a = dense[seg], b = dense[(seg + 1) % n];
    const f = (target - cum[seg]) / Math.max(1e-9, cum[seg + 1] - cum[seg]);
    res.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]);
  }
  // tangents + curvature
  const yaw = [], kappa = [], slope = [];
  for (let i = 0; i < N; i++) {
    const p = res[(i - 1 + N) % N], q = res[(i + 1) % N];
    yaw.push(Math.atan2(q[0] - p[0], q[1] - p[1]));
    slope.push((q[2] - p[2]) / (2 * ds));
  }
  for (let i = 0; i < N; i++) {
    const a = yaw[(i - 1 + N) % N], b = yaw[(i + 1) % N];
    kappa.push(wrapAngle(b - a) / (2 * ds));
  }
  // smooth kappa (box 5)
  const ks = kappa.map((_, i) => {
    let s = 0;
    for (let o = -3; o <= 3; o++) s += kappa[(i + o + N) % N];
    return s / 7;
  });
  return { pts: res, yaw, kappa: ks, slope, L, ds, N };
}

export function report(name, ctrl) {
  const s = buildSamples(ctrl);
  const { pts, kappa, slope, L, N } = s;
  let minR = Infinity, minRi = 0, maxSlope = 0, maxBank = 0;
  const radii = [];
  for (let i = 0; i < N; i++) {
    const k = Math.abs(kappa[i]);
    maxSlope = Math.max(maxSlope, Math.abs(slope[i]));
    if (k > 1e-4) {
      const r = 1 / k;
      radii.push(r);
      if (r < minR) { minR = r; minRi = i; }
    }
  }
  radii.sort((a, b) => a - b);
  // bounds
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const p of pts) {
    minX = Math.min(minX, p[0]); maxX = Math.max(maxX, p[0]);
    minZ = Math.min(minZ, p[1]); maxZ = Math.max(maxZ, p[1]);
    minY = Math.min(minY, p[2]); maxY = Math.max(maxY, p[2]);
  }
  // self proximity: non-neighbouring sections within 45 m (arc distance > 90 m)
  let minSelf = Infinity, selfPair = null;
  const arcLimit = 90;
  const minArcSamples = Math.round(arcLimit / s.ds);
  for (let i = 0; i < N; i += 2) {
    for (let j = i + minArcSamples; j < N; j += 2) {
      if (N - (j - i) < minArcSamples) continue;
      const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]);
      if (d < minSelf) { minSelf = d; selfPair = [i, j]; }
    }
  }
  // sharp corner list: local minima of kappa radius < 60 m
  const corners = [];
  for (let i = 0; i < N; i++) {
    const r0 = 1 / Math.max(1e-5, Math.abs(kappa[(i - 1 + N) % N]));
    const r1 = 1 / Math.max(1e-5, Math.abs(kappa[i]));
    const r2 = 1 / Math.max(1e-5, Math.abs(kappa[(i + 1) % N]));
    if (r1 < 80 && r1 <= r0 && r1 <= r2) {
      corners.push(`${(i / N * 100).toFixed(0)}% r${r1.toFixed(0)}m ${kappa[i] > 0 ? 'L' : 'R'}`);
    }
  }
  console.log(`\n== ${name} ==  L=${L.toFixed(0)} m  N=${N}  bounds x[${minX.toFixed(0)},${maxX.toFixed(0)}] z[${minZ.toFixed(0)},${maxZ.toFixed(0)}] y[${minY.toFixed(1)},${maxY.toFixed(1)}]`);
  console.log(`   min radius ${minR.toFixed(1)} m at ${(minRi / N * 100).toFixed(0)}%  p10 radius ${radii[Math.floor(radii.length * 0.1)]?.toFixed(0)} m  max grade ${(maxSlope * 100).toFixed(1)}%  self-gap ${minSelf.toFixed(0)} m`);
  console.log(`   corners: ${corners.join(' | ') || 'none'}`);
}

// ---------------------------------------------------------------- candidates
const MAPS = {
  city: [
    [-150, -250, 0], [40, -285, 1], [170, -255, 2], [225, -170, 2], [235, -40, 0],
    [190, 70, -1], [215, 160, 0], [140, 255, 2], [10, 280, 3], [-110, 225, 2],
    [-160, 120, 1], [-255, 55, 0], [-280, -80, -1], [-225, -190, -1],
  ],
  desert: [
    [-420, 250, 2], [-300, 110, 6], [-120, 55, 11], [60, 125, 8], [230, 35, 4], [390, 85, 8],
    [470, -45, 2], [385, -165, -4], [235, -125, -2], [165, -255, 4], [15, -300, 0],
    [-85, -185, -1], [-235, -225, 2], [-335, -95, 5], [-465, -35, 3], [-495, 120, 0],
  ],
  mountain: [
    [-260, 330, 14], [-80, 380, 18], [90, 360, 22], [230, 290, 26], [300, 180, 30],
    [230, 95, 34], [95, 120, 38], [60, 220, 42], [-50, 250, 46], [-95, 160, 44],
    [-30, 55, 40], [110, 20, 36], [250, -30, 30], [300, -160, 24], [170, -250, 18],
    [0, -210, 14], [-130, -270, 10], [-290, -180, 6], [-360, -30, 6], [-300, 140, 10],
  ],
  coast: [
    [-320, 160, 9], [-160, 95, 12], [20, 120, 14], [140, 210, 16], [160, 330, 14],
    [330, 390, 12], [460, 300, 10], [440, 160, 9], [330, 90, 10], [340, -60, 12],
    [470, -150, 10], [430, -290, 8], [260, -330, 8], [130, -240, 10], [0, -300, 9],
    [-140, -240, 8], [-230, -110, 9], [-380, -60, 10], [-440, 60, 8],
  ],
  neon: [
    [-160, -280, 4], [80, -300, 6], [250, -230, 10], [310, -90, 12], [230, 20, 10],
    [90, 0, 8], [20, 100, 12], [110, 200, 16], [270, 210, 14], [360, 320, 10],
    [220, 420, 8], [-20, 400, 6], [-170, 310, 8], [-150, 190, 10], [-290, 130, 8],
    [-400, 0, 6], [-350, -170, 4], [-230, -250, 3],
  ],
};

const which = process.argv[2];
for (const [name, ctrl] of Object.entries(MAPS)) {
  if (which && which !== name) continue;
  report(name, ctrl);
}
