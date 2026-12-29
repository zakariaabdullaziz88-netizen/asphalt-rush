// Procedural sky dome with a per-map palette (night neon, desert sunset, alpine
// day, coastal day...) plus additive god-ray planes (volumetric layer, HIGH only).
import * as THREE from 'three';
import { createRayTexture } from './materialsPBR.js';
import { VOLUMETRIC_LAYER } from './volumetrics.js';

const SKY_VERT = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
  }
`;

const SKY_FRAG = /* glsl */ `
  uniform vec3 uSunDir;
  uniform float uTime;
  uniform vec3 uZenith;
  uniform vec3 uMid;
  uniform vec3 uHorizon;
  uniform vec3 uSunColor;
  uniform float uGlow;
  uniform float uDisc;
  uniform float uStars;
  uniform float uClouds;
  uniform vec3 uCloudColor;
  uniform vec3 uGroundColor;
  varying vec3 vDir;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

  void main() {
    vec3 d = normalize(vDir);
    float h = clamp(d.y, -1.0, 1.0);

    vec3 col = mix(uHorizon, uMid, smoothstep(-0.02, 0.24, h));
    col = mix(col, uZenith, smoothstep(0.18, 0.78, h));

    float sd = max(dot(d, normalize(uSunDir)), 0.0);
    col += uSunColor * pow(sd, 6.0) * 0.3 * uGlow;
    col += uSunColor * pow(sd, 48.0) * 0.48 * uGlow;
    col += mix(uSunColor, vec3(1.0), 0.45) * smoothstep(0.9992, 0.9997, sd) * uDisc;

    if (uStars > 0.001 && h > 0.06) {
      vec2 uv = vec2(atan(d.z, d.x) * 1.9, d.y * 2.6);
      vec2 cell = floor(uv * 46.0);
      float rnd = hash(cell);
      vec2 f = fract(uv * 46.0) - 0.5;
      float twinkle = 0.65 + 0.35 * sin(uTime * (1.2 + rnd * 2.5) + rnd * 30.0);
      float star = smoothstep(0.16, 0.0, length(f)) * step(0.92, rnd);
      col += vec3(0.75, 0.85, 1.0) * star * twinkle * smoothstep(0.08, 0.4, h) * uStars;
    }

    // Scattered cloud bands drifting slowly across the sky.
    float band = sin(d.x * 5.0 + uTime * 0.02) * sin(d.z * 3.1 - uTime * 0.013 + 1.3) * 0.5 + 0.5;
    float mask = smoothstep(0.34, 0.0, abs(h - 0.14)) + smoothstep(0.55, 0.2, h) * 0.35;
    col += uCloudColor * band * mask * uClouds * 0.5;

    col = mix(uGroundColor, col, smoothstep(-0.2, 0.02, h));
    gl_FragColor = vec4(col, 1.0);
  }
`;

export const SUN_DIRECTION = new THREE.Vector3(-0.32, 0.17, 1.0).normalize();

const DEFAULT_PALETTE = {
  zenith: [0.006, 0.010, 0.036], mid: [0.035, 0.036, 0.115], horizon: [0.25, 0.095, 0.21],
  sunColor: [0.72, 0.78, 1.0], glow: 0.4, disc: 0.8, stars: 0.8, clouds: 0.95,
  cloudColor: [0.22, 0.10, 0.24],
};

export function createSky(scene) {
  const uniforms = {
    uSunDir: { value: SUN_DIRECTION.clone() },
    uTime: { value: 0 },
    uZenith: { value: new THREE.Vector3(0.006, 0.010, 0.036) },
    uMid: { value: new THREE.Vector3(0.035, 0.036, 0.115) },
    uHorizon: { value: new THREE.Vector3(0.25, 0.095, 0.21) },
    uSunColor: { value: new THREE.Vector3(0.72, 0.78, 1.0) },
    uGlow: { value: 0.4 },
    uDisc: { value: 0.8 },
    uStars: { value: 0.8 },
    uClouds: { value: 0.95 },
    uCloudColor: { value: new THREE.Vector3(0.22, 0.10, 0.24) },
    uGroundColor: { value: new THREE.Vector3(0.012, 0.015, 0.035) },
  };
  const mat = new THREE.ShaderMaterial({
    name: 'DuskSky',
    uniforms,
    vertexShader: SKY_VERT,
    fragmentShader: SKY_FRAG,
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: false,
    fog: false,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(520, 32, 20), mat);
  sky.name = 'sky-dome';
  sky.frustumCulled = false;
  sky.renderOrder = -100;
  scene.add(sky);

  // ---- volumetric god rays (visible on the HIGH preset) ----
  const rayTex = createRayTexture();
  const rayMat = new THREE.MeshBasicMaterial({
    map: rayTex,
    color: new THREE.Color(1.0, 0.62, 0.36).multiplyScalar(0.7),
    transparent: true,
    opacity: 0.11,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    fog: false,
  });
  const rayGeo = new THREE.PlaneGeometry(1, 1);
  const rayGroup = new THREE.Group();
  rayGroup.name = 'god-rays';
  // x/y are offsets in camera space (x = camera right), dist = metres ahead.
  const rayDefs = [
    { x: -30, y: 26, dist: 150, w: 62, h: 120, tilt: 0.5, op: 0.42 },
    { x: -4, y: 34, dist: 210, w: 86, h: 175, tilt: 0.46, op: 0.34 },
    { x: 26, y: 30, dist: 270, w: 96, h: 205, tilt: 0.42, op: 0.26 },
    { x: -58, y: 24, dist: 190, w: 80, h: 160, tilt: 0.56, op: 0.22 },
  ];
  const rays = [];
  for (const def of rayDefs) {
    const m = new THREE.Mesh(rayGeo, rayMat.clone());
    m.material.opacity = def.op;
    m.userData.def = def;
    m.layers.set(VOLUMETRIC_LAYER);
    m.renderOrder = 5;
    m.frustumCulled = false;
    rayGroup.add(m);
    rays.push(m);
  }
  rayGroup.visible = false;
  scene.add(rayGroup);

  let godRaysOn = true;
  let sunDir = SUN_DIRECTION.clone();
  const _fwd = new THREE.Vector3();

  /** Apply a map's sky palette (see src/data/maps.js `sky`). */
  function setPalette(map) {
    const p = map?.sky || DEFAULT_PALETTE;
    const set = (v, arr, s = 1) => v.set(arr[0] * s, arr[1] * s, arr[2] * s);
    set(uniforms.uZenith.value, p.zenith || DEFAULT_PALETTE.zenith);
    set(uniforms.uMid.value, p.mid || DEFAULT_PALETTE.mid);
    set(uniforms.uHorizon.value, p.horizon || DEFAULT_PALETTE.horizon);
    set(uniforms.uSunColor.value, p.sunColor || DEFAULT_PALETTE.sunColor);
    set(uniforms.uCloudColor.value, p.cloudColor || DEFAULT_PALETTE.cloudColor);
    uniforms.uGlow.value = p.glow ?? 0.4;
    uniforms.uDisc.value = p.disc ?? 0.8;
    uniforms.uStars.value = p.stars ?? 0;
    uniforms.uClouds.value = p.clouds ?? 0.5;
    // Below-horizon haze follows the fog colour so distant terrain blends in.
    if (map?.fogColor != null) {
      const c = new THREE.Color(map.fogColor);
      uniforms.uGroundColor.value.set(c.r * 0.55, c.g * 0.55, c.b * 0.55);
    }
    if (Array.isArray(map?.sunDir)) {
      sunDir.set(map.sunDir[0], map.sunDir[1], map.sunDir[2]).normalize();
    } else {
      sunDir.copy(SUN_DIRECTION);
    }
    uniforms.uSunDir.value.copy(sunDir);
    // Tint the god rays with the map's sun colour.
    const sc = uniforms.uSunColor.value;
    rayMat.color.setRGB(sc.x * 0.8 + 0.2, sc.y * 0.8 + 0.2, sc.z * 0.8 + 0.2);
    for (const m of rays) m.material.color.copy(rayMat.color);
    // Lower the god rays a bit for night scenes so they read as moonlight shafts.
    rayGroup.userData.opacityScale = (p.stars ?? 0) > 0.5 ? 0.45 : 1.0;
  }

  function update(time, camera) {
    uniforms.uTime.value = time;
    sky.position.copy(camera.position);
    rayGroup.visible = godRaysOn;
    if (!godRaysOn) return;
    // Anchor the ray planes in camera space ahead of the viewer so they always
    // hang low over the horizon and parallax naturally while cornering.
    camera.getWorldDirection(_fwd);
    const yaw = Math.atan2(_fwd.x, _fwd.z);
    rayGroup.position.set(camera.position.x, 0, camera.position.z);
    rayGroup.rotation.y = yaw;
    // Shift the fan slightly toward the sun's horizontal bearing.
    const sunYaw = Math.atan2(sunDir.x, sunDir.z);
    const rel = Math.max(-0.8, Math.min(0.8, Math.atan2(Math.sin(sunYaw - yaw), Math.cos(sunYaw - yaw))));
    const shift = -rel * 90;
    const opScale = rayGroup.userData.opacityScale ?? 1;
    for (let i = 0; i < rays.length; i++) {
      const m = rays[i];
      const d = m.userData.def;
      m.position.set(d.x + shift + Math.sin(time * 0.07 + i) * 4, d.y + camera.position.y * 0.15, d.dist);
      m.scale.set(d.w, d.h, 1);
      m.rotation.set(0, 0, -d.tilt + Math.sin(time * 0.11 + i * 1.7) * 0.02);
      m.material.opacity = d.op * opScale * (0.75 + 0.25 * Math.sin(time * 0.5 + i * 2.1));
    }
  }

  function setGodRays(enabled) {
    godRaysOn = !!enabled;
    if (!godRaysOn) rayGroup.visible = false;
  }

  function dispose() {
    scene.remove(sky);
    scene.remove(rayGroup);
    sky.geometry.dispose();
    mat.dispose();
    rayGeo.dispose();
    for (const m of rays) m.material.dispose();
    rayMat.dispose();
  }

  return { sky, rayGroup, update, setPalette, setGodRays, dispose };
}
