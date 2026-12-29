// Shared gameplay/world constants.
export const ROAD = {
  WIDTH: 23.5,
  HALF_WIDTH: 11.75,
  DRIVE_HALF_WIDTH: 10.45,
  LANES: [-8.25, -2.75, 2.75, 8.25],
  DASH_X: [-5.5, 0, 5.5],
  EDGE_X: 10.7,
  CURB_X: 11.2,
  BARRIER_X: 12.3,
  SIDEWALK_X: 15.4,
  LAMP_X: 13.0,
  LAMP_ARM_X: 10.9,
  TUNNEL_WALL_X: 12.8,
  TUNNEL_CEILING_Y: 8.2,
};

export const TRACK_LENGTH = 2000;
export const RACE_LAPS = 3;
export const MAX_TRAFFIC = 30;
export const FIXED_DT = 1 / 60;
export const WORLD_CHUNK = 80;
export const MAX_CREDITS = 9_999_999;

export const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
export const lerp = (a, b, t) => a + (b - a) * t;
// Frame-rate independent exponential damping.
export const damp = (current, target, lambda, dt) => current + (target - current) * (1 - Math.exp(-lambda * dt));
export const wrap = (value, length) => ((value % length) + length) % length;
export const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
export const randRange = (rng, a, b) => a + (b - a) * rng();
export const randInt = (rng, a, b) => Math.floor(randRange(rng, a, b + 1));
export const pick = (rng, arr) => arr[Math.min(arr.length - 1, Math.floor(rng() * arr.length))];

// Deterministic PRNG for procedural world chunks.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function rng() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const isValidNumber = (n) => typeof n === 'number' && Number.isFinite(n);
