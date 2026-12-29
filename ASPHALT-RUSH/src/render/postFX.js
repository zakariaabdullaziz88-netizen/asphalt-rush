// Post-processing stack:
//   RenderPass (HDR linear, no tone mapping into render targets)
//   → selective HDR UnrealBloomPass (emissive intensities > 1 only)
//   → OutputPass (ACES Filmic tone mapping + sRGB)
//   → GradePass (procedural 3D LUT grading: cool dusk shadows, warm highlights,
//     filmic highlight roll-off; + S-curve, saturation, vignette, CA, grain)
//   → FXAA (medium/high)
// The HUD is DOM, so bloom can never wash it out.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { FXAAShader } from 'three/examples/jsm/shaders/FXAAShader.js';

// ---------------------------------------------------------------------------
// Procedural colour-grading LUT (no external .cube / PNG assets).
// A size³ cube is packed into a size × (size²) RGBA DataTexture strip:
//   x = red, tile row = blue, y inside tile = green.
// The LUT bakes the filmic looks that are easier to author as a 3D function:
//   • split-toning: cool blue-violet dusk shadows, warm amber highlights
//   • highlight roll-off: smooth shoulder compressing the top ~25% toward a
//     controlled ceiling instead of hard-clipping at 1.0
// Sampled in the grade shader with manual trilinear interpolation on blue.
// ---------------------------------------------------------------------------
export const LUT_SIZE = 24;

export function createGradeLut(size = LUT_SIZE) {
  const n = Math.max(2, size | 0);
  const data = new Uint8Array(n * n * n * 4);
  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const smoothstep = (a, b, x) => {
    const t = clamp01((x - a) / (b - a));
    return t * t * (3 - 2 * t);
  };
  // [shadows] cool blue-violet  /  [highlights] warm amber (linear-ish targets)
  const sh = [0.26, 0.5, 1.0];
  const hi = [1.0, 0.8, 0.52];

  for (let b = 0; b < n; b++) {
    const bf = b / (n - 1);
    for (let g = 0; g < n; g++) {
      const gf = g / (n - 1);
      for (let r = 0; r < n; r++) {
        const rf = r / (n - 1);
        let cr = rf, cg = gf, cb = bf;
        const luma = 0.2126 * cr + 0.7152 * cg + 0.0722 * cb;

        // 1. split-toning: pull shadows toward cool dusk, highs toward amber
        const sw = (1 - smoothstep(0.0, 0.55, luma)) * 0.17;
        const hw = smoothstep(0.42, 0.98, luma) * 0.15;
        cr += (sh[0] - 0.5) * sw + (hi[0] - 0.5) * hw;
        cg += (sh[1] - 0.5) * sw + (hi[1] - 0.5) * hw;
        cb += (sh[2] - 0.5) * sw + (hi[2] - 0.5) * hw;

        // 2. controlled highlight roll-off: compress [0.74..1] into [0.74..~0.89]
        const shoulder = (c) => {
          const v = clamp01(c);
          const t = smoothstep(0.74, 1.0, v);
          return v - t * (v - 0.74) * 0.42;
        };
        cr = shoulder(cr);
        cg = shoulder(cg);
        cb = shoulder(cb);

        // 3. gentler toe so deep shadows keep detail (no crushed blacks)
        const toe = (c) => 0.012 + c * 0.988;
        cr = clamp01(toe(cr));
        cg = clamp01(toe(cg));
        cb = clamp01(toe(cb));

        const i = ((b * n + g) * n + r) * 4;
        data[i] = Math.round(cr * 255);
        data[i + 1] = Math.round(cg * 255);
        data[i + 2] = Math.round(cb * 255);
        data[i + 3] = 255;
      }
    }
  }

  const tex = new THREE.DataTexture(data, n, n * n, THREE.RGBAFormat, THREE.UnsignedByteType);
  tex.name = 'AsphaltGradeLut';
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.generateMipmaps = false;
  tex.colorSpace = THREE.NoColorSpace; // values are already display-referred
  tex.needsUpdate = true;
  return { texture: tex, size: n };
}

export const GradeShader = {
  name: 'AsphaltGradeShader',
  uniforms: {
    tDiffuse: { value: null },
    tLut: { value: null },
    lutSize: { value: LUT_SIZE },
    lutStrength: { value: 1.0 },
    time: { value: 0 },
    contrast: { value: 1.14 },
    saturation: { value: 1.16 },
    vignette: { value: 0.36 },
    grain: { value: 0.022 },
    aberration: { value: 0.01 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform sampler2D tLut;
    uniform float lutSize;
    uniform float lutStrength;
    uniform float time;
    uniform float contrast;
    uniform float saturation;
    uniform float vignette;
    uniform float grain;
    uniform float aberration;
    varying vec2 vUv;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    // Trilinear sample of the packed 2D-strip LUT (x = red, y = green, tile = blue).
    vec3 sampleLut(vec3 c) {
      c = clamp(c, 0.0, 1.0);
      float n = lutSize;
      float b = c.b * (n - 1.0);
      float b0 = floor(b);
      float b1 = min(b0 + 1.0, n - 1.0);
      float fb = b - b0;
      float x = (c.r * (n - 1.0) + 0.5) / n;
      float y0 = (b0 * n + c.g * (n - 1.0) + 0.5) / (n * n);
      float y1 = (b1 * n + c.g * (n - 1.0) + 0.5) / (n * n);
      vec3 lo = texture2D(tLut, vec2(x, y0)).rgb;
      vec3 hi = texture2D(tLut, vec2(x, y1)).rgb;
      return mix(lo, hi, fb);
    }

    void main() {
      vec2 c = vUv - 0.5;
      float dist = length(c);
      // subtle radial chromatic aberration (arcade lens feel)
      vec2 off = c * (aberration * dist);
      vec3 col;
      col.r = texture2D(tDiffuse, vUv + off).r;
      col.g = texture2D(tDiffuse, vUv).g;
      col.b = texture2D(tDiffuse, vUv - off).b;

      // ---- procedural LUT: cool dusk shadows, warm highs, highlight roll-off ----
      vec3 graded = sampleLut(col);
      col = mix(col, graded, lutStrength);
      col = clamp(col, 0.0, 1.0);

      // punchy S-curve then contrast/saturation
      vec3 sc = col * col * (3.0 - 2.0 * col);
      col = mix(col, sc, 0.42);
      col = (col - 0.5) * contrast + 0.5;
      float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(luma), col, saturation);

      // vignette
      float vig = smoothstep(0.36, 0.9, dist);
      col *= 1.0 - vignette * vig;

      // film grain (very light, hides gradient banding)
      float n = hash(vUv * vec2(1621.0, 911.0) + fract(time) * 97.0) - 0.5;
      col += n * grain;

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `,
};

// FXAA 3.11 as shipped samples with a -100.0 LOD bias, which D3D11/ANGLE
// clamps to -16.0 and reports as a shader warning on every compile. The
// composer target is single-mip anyway, so drop the bias and stay warning-free.
const fxaaShader = {
  name: 'AsphaltFXAAShader',
  uniforms: THREE.UniformsUtils.clone(FXAAShader.uniforms),
  vertexShader: FXAAShader.vertexShader,
  fragmentShader: FXAAShader.fragmentShader.replaceAll(', -100.0)', ')'),
};

export function buildPostFX(renderer, scene, camera, preset, width, height, pixelRatio = 1) {
  const composer = new EffectComposer(renderer);
  composer.setPixelRatio(pixelRatio);
  composer.setSize(width, height);

  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);

  let bloomPass = null;
  if (preset.bloom) {
    bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      preset.bloomStrength,
      preset.bloomRadius,
      preset.bloomThreshold
    );
    composer.addPass(bloomPass);
  }

  const outputPass = new OutputPass();
  composer.addPass(outputPass);

  // Procedural grading LUT (3D cube packed into a 2D strip, no asset file).
  const lut = createGradeLut(LUT_SIZE);
  const gradePass = new ShaderPass(GradeShader);
  gradePass.uniforms.tLut.value = lut.texture;
  gradePass.uniforms.lutSize.value = lut.size;
  gradePass.uniforms.lutStrength.value = 1.0;
  gradePass.uniforms.grain.value = preset.bloom ? 0.02 : 0.014;
  gradePass.uniforms.aberration.value = preset.fxaa ? 0.009 : 0.0;
  composer.addPass(gradePass);

  let fxaaPass = null;
  if (preset.fxaa) {
    fxaaPass = new ShaderPass(fxaaShader);
    const pr = renderer.getPixelRatio ? renderer.getPixelRatio() : pixelRatio;
    fxaaPass.material.uniforms.resolution.value.set(1 / (width * pr), 1 / (height * pr));
    composer.addPass(fxaaPass);
  }

  const passes = [renderPass, bloomPass, outputPass, gradePass, fxaaPass].filter(Boolean);

  return {
    composer,
    bloomPass,
    gradePass,
    lutTexture: lut.texture,
    render(time = 0) {
      gradePass.uniforms.time.value = time;
      composer.render();
    },
    setSize(w, h, pr = 1) {
      composer.setPixelRatio(pr);
      composer.setSize(w, h);
      if (fxaaPass) fxaaPass.material.uniforms.resolution.value.set(1 / Math.max(1, w * pr), 1 / Math.max(1, h * pr));
    },
    dispose() {
      for (const p of passes) {
        try { p.dispose?.(); } catch { /* noop */ }
      }
      try { lut.texture.dispose(); } catch { /* noop */ }
      try { composer.dispose?.(); } catch { /* noop */ }
    },
  };
}
