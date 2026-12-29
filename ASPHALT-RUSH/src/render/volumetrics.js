// Additive volumetric light primitives (headlight beams, tunnel shafts, lamp cones,
// god rays). All volumetric objects live on layer 2 so the planar reflector skips them.
//
// Depth softening: a small half-res-friendly depth pre-pass (max 256x144, opaque
// layer-0 world only) feeds a packed RGBA depth texture to every cone material.
// Fragments sample the scene depth at their screen position and fade out where
// solid geometry (road, walls, cars, barriers) sits in front of the beam, so
// light cones cut softly against surfaces instead of ending in hard seams.
import * as THREE from 'three';

export const VOLUMETRIC_LAYER = 2;

// Shared uniform objects — assigned by reference into every cone material so a
// single update per frame drives all of them (headlights + instanced lamp cones).
export const volumetricDepth = {
  tDepth: { value: null },
  uDepthRes: { value: new THREE.Vector2(256, 144) },
  uDepthNear: { value: 0.25 },
  uDepthFar: { value: 500 },
  uSoftness: { value: 1.35 },
  uDepthEnabled: { value: 0 },
};

export function enableVolumetricLayer(object3d) {
  object3d.traverse((o) => o.layers.set(VOLUMETRIC_LAYER));
  return object3d;
}

/** Cone light beam: brightest at the apex (local +Y), fading to the open base. */
export function createConeMaterial({ color = 0x9fd8ff, opacity = 0.22, power = 1.7, hdr = 1.4 } = {}) {
  return new THREE.ShaderMaterial({
    name: 'VolumetricCone',
    uniforms: {
      uColor: { value: new THREE.Color(color).multiplyScalar(hdr) },
      uOpacity: { value: opacity },
      uPower: { value: power },
      uHeight: { value: 1 },
      tDepth: volumetricDepth.tDepth,
      uDepthRes: volumetricDepth.uDepthRes,
      uDepthNear: volumetricDepth.uDepthNear,
      uDepthFar: volumetricDepth.uDepthFar,
      uSoftness: volumetricDepth.uSoftness,
      uDepthEnabled: volumetricDepth.uDepthEnabled,
    },
    vertexShader: /* glsl */ `
      uniform float uHeight;
      varying float vT;
      varying vec4 vClip;
      varying float vViewDepth;
      void main() {
        vT = clamp(position.y / uHeight + 0.5, 0.0, 1.0);
        vec3 transformed = position;
        #include <project_vertex>
        // Clip-space position + linear view depth for scene-depth comparison.
        vClip = gl_Position;
        vViewDepth = -mvPosition.z;
      }
    `,
    fragmentShader: /* glsl */ `
      #include <packing>
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uPower;
      uniform sampler2D tDepth;
      uniform vec2 uDepthRes;
      uniform float uDepthNear;
      uniform float uDepthFar;
      uniform float uSoftness;
      uniform float uDepthEnabled;
      varying float vT;
      varying vec4 vClip;
      varying float vViewDepth;
      void main() {
        // ---- depth softening (soft-particle intersection against the scene) ----
        float depthFade = 1.0;
        if (uDepthEnabled > 0.5) {
          vec2 suv = (vClip.xy / max(vClip.w, 1e-5)) * 0.5 + 0.5;
          float raw = unpackRGBAToDepth(texture2D(tDepth, clamp(suv, 0.0, 1.0)));
          // Nothing rendered behind this pixel (cleared depth) → treat as far.
          float sceneDist = raw <= 0.0001
            ? uDepthFar
            : -perspectiveDepthToViewZ(raw, uDepthNear, uDepthFar);
          // Fade over uSoftness metres where geometry crosses the beam.
          depthFade = clamp((sceneDist - vViewDepth) / max(uSoftness, 0.001), 0.0, 1.0);
          depthFade *= depthFade * (3.0 - 2.0 * depthFade);
        }
        // Soft base fade so the open end of the cone never shows a hard rim.
        float baseFade = 1.0 - smoothstep(0.86, 1.0, vT) * 0.55;
        float a = pow(clamp(vT, 0.0, 1.0), uPower) * uOpacity * depthFade * baseFade;
        gl_FragColor = vec4(uColor * a, a);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
}

export function createConeLight(radius, height, material, segments = 14) {
  const geo = new THREE.ConeGeometry(radius, height, segments, 1, true);
  material.uniforms.uHeight.value = height;
  const mesh = new THREE.Mesh(geo, material);
  mesh.layers.set(VOLUMETRIC_LAYER);
  mesh.renderOrder = 6;
  mesh.frustumCulled = false;
  return mesh;
}

/** Large soft additive quad used for dusk god-rays. */
export function createRayMaterial(map, color = 0xffc08a, opacity = 0.22) {
  return new THREE.MeshBasicMaterial({
    map,
    color: new THREE.Color(color).multiplyScalar(1.6),
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    fog: false,
  });
}

// ---------------------------------------------------------------- depth pre-pass
let depthRT = null;
let depthMat = null;

/**
 * Render a tiny opaque-only depth map into a packed RGBA target and publish it
 * to all volumetric materials. Must run BEFORE the main scene render each frame.
 * Disabled presets (LOW) simply switch the shader path off with zero cost.
 */
export function renderVolumetricDepth(renderer, scene, camera, enabled, width = 256, height = 144) {
  if (!enabled) {
    volumetricDepth.uDepthEnabled.value = 0;
    return false;
  }
  try {
    if (!depthRT || depthRT.width !== width || depthRT.height !== height) {
      depthRT?.dispose();
      depthRT = new THREE.WebGLRenderTarget(width, height, {
        minFilter: THREE.NearestFilter,
        magFilter: THREE.NearestFilter,
        depthBuffer: true,
        stencilBuffer: false,
        generateMipmaps: false,
      });
      depthRT.texture.name = 'VolumetricDepth';
      depthMat = depthMat || new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
      volumetricDepth.tDepth.value = depthRT.texture;
      volumetricDepth.uDepthRes.value.set(width, height);
    }
    const prevTarget = renderer.getRenderTarget();
    const prevAutoClear = renderer.autoClear;
    const prevOverride = scene.overrideMaterial;
    const prevMask = camera.layers.mask;
    const prevShadowAuto = renderer.shadowMap.autoUpdate;
    const prevShadowNeeds = renderer.shadowMap.needsUpdate;
    try {
      renderer.shadowMap.autoUpdate = false;
      // Layer 0 only: excludes additive volumetrics (layer 2) and the planar
      // mirror. The road, curbs, cars, barriers and buildings write depth.
      camera.layers.mask = 1 << 0;
      scene.overrideMaterial = depthMat;
      renderer.autoClear = true;
      renderer.setRenderTarget(depthRT);
      renderer.clear(true, true, true);
      renderer.render(scene, camera);
    } finally {
      scene.overrideMaterial = prevOverride;
      camera.layers.mask = prevMask;
      renderer.shadowMap.autoUpdate = prevShadowAuto;
      renderer.shadowMap.needsUpdate = prevShadowNeeds;
      renderer.autoClear = prevAutoClear;
      renderer.setRenderTarget(prevTarget);
    }
    volumetricDepth.uDepthNear.value = camera.near;
    volumetricDepth.uDepthFar.value = camera.far;
    volumetricDepth.uDepthRes.value.set(width, height);
    volumetricDepth.uDepthEnabled.value = 1;
    return true;
  } catch (err) {
    // Depth softening is a visual nicety — never let it break rendering.
    volumetricDepth.uDepthEnabled.value = 0;
    console.warn('[Volumetrics] depth pre-pass unavailable:', err?.message || err);
    return false;
  }
}

/** Drop the GPU depth target (context restore / dispose). Recreated on demand. */
export function disposeVolumetricDepth() {
  volumetricDepth.uDepthEnabled.value = 0;
  volumetricDepth.tDepth.value = null;
  try {
    depthRT?.dispose();
  } catch {
    /* ignore */
  }
  depthRT = null;
  try {
    depthMat?.dispose();
  } catch {
    /* ignore */
  }
  depthMat = null;
}
