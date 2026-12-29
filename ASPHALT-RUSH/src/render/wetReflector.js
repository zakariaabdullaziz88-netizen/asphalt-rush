// Throttled planar reflector blended over the PBR asphalt.
// Based on three.js Reflector (MIT) with four changes:
//  1. alpha-blended HDR reflection (wet-patch mask + fresnel) instead of opaque overlay
//  2. throttled render cadence (frameInterval) so medium/low presets stay fast
//  3. dynamic resolution (setSize) driven by the quality preset / FPS scaler
//  4. layer mask so additive volumetrics never render into the mirror pass
import * as THREE from 'three';

const WetReflectorShader = {
  name: 'WetReflectorShader',
  uniforms: {
    color: { value: null },
    tDiffuse: { value: null },
    textureMatrix: { value: null },
    wetMap: { value: null },
    opacity: { value: 0.6 },
    wetRepeat: { value: new THREE.Vector2(2, 28) },
    wetOffset: { value: new THREE.Vector2(0, 0) },
    reflRepeat: { value: new THREE.Vector2(3, 40) },
    reflOffset: { value: new THREE.Vector2(0, 0) },
    uClipZ: { value: 0 },
  },
  vertexShader: /* glsl */ `
    uniform mat4 textureMatrix;
    varying vec4 vUvProj;
    varying vec2 vUv;
    varying vec3 vWorldPos;
    void main() {
      vUv = uv;
      vUvProj = textureMatrix * vec4(position, 1.0);
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vWorldPos = wp.xyz;
      gl_Position = projectionMatrix * viewMatrix * wp;
    }
  `,
  fragmentShader: /* glsl */ `
    uniform vec3 color;
    uniform sampler2D tDiffuse;
    uniform sampler2D wetMap;
    uniform float opacity;
    uniform vec2 wetRepeat;
    uniform vec2 wetOffset;
    varying vec4 vUvProj;
    varying vec2 vUv;
    varying vec3 vWorldPos;
    void main() {
      // wet mask tiles across the road surface (world-anchored via wetOffset)
      vec2 wuv = vUv * wetRepeat + wetOffset;
      float wet = texture2D(wetMap, wuv).r;
      vec3 V = normalize(cameraPosition - vWorldPos);
      float fres = pow(1.0 - clamp(V.y, 0.0, 1.0), 2.0);
      // slightly jitter the projective lookup with the asphalt micro-normal
      // so reflections shimmer like wet tarmac rather than a perfect mirror
      vec2 jitter = (texture2D(wetMap, wuv * 3.7).rg - 0.5) * 0.006;
      vec4 proj = vUvProj;
      proj.xy += jitter * proj.w;
      vec3 refl = texture2DProj(tDiffuse, proj).rgb;
      float a = opacity * (0.16 + 0.84 * wet) * (0.26 + 0.74 * fres);
      gl_FragColor = vec4(refl * color, clamp(a, 0.0, 0.92));
    }
  `,
};

export class WetReflector extends THREE.Mesh {
  constructor(geometry, options = {}) {
    super(geometry);
    this.isWetReflector = true;
    this.type = 'WetReflector';
    this.camera = new THREE.PerspectiveCamera();

    const color = options.color !== undefined ? new THREE.Color(options.color) : new THREE.Color(0xb8c8e0);
    const textureWidth = options.textureWidth || 512;
    const textureHeight = options.textureHeight || 512;
    const clipBias = options.clipBias || 0.003;
    const shader = options.shader || WetReflectorShader;

    this.enabled = true;
    this.frameInterval = options.frameInterval || 1;
    this._frame = 0;
    this._hasRendered = false;
    // Optional explicit mirror plane (world-space). When set, the reflection
    // plane is decoupled from the mesh transform so a curved road ribbon can
    // be mirrored about the local tangent plane under the player.
    this.planeNormal = null;
    this.planePosition = null;

    const reflectorPlane = new THREE.Plane();
    const normal = new THREE.Vector3();
    const reflectorWorldPosition = new THREE.Vector3();
    const cameraWorldPosition = new THREE.Vector3();
    const rotationMatrix = new THREE.Matrix4();
    const lookAtPosition = new THREE.Vector3(0, 0, -1);
    const clipPlane = new THREE.Vector4();
    const view = new THREE.Vector3();
    const target = new THREE.Vector3();
    const q = new THREE.Vector4();
    const textureMatrix = new THREE.Matrix4();
    const virtualCamera = this.camera;

    let renderTarget = this._createTarget(textureWidth, textureHeight);

    const material = new THREE.ShaderMaterial({
      name: shader.name,
      uniforms: THREE.UniformsUtils.clone(shader.uniforms),
      fragmentShader: shader.fragmentShader,
      vertexShader: shader.vertexShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    material.uniforms.tDiffuse.value = renderTarget.texture;
    material.uniforms.color.value = color;
    material.uniforms.textureMatrix.value = textureMatrix;
    material.uniforms.wetMap.value = options.wetMap || null;
    material.uniforms.opacity.value = options.opacity ?? 0.62;
    if (options.wetRepeat) material.uniforms.wetRepeat.value.copy(options.wetRepeat);
    this.material = material;
    this.renderOrder = 2;

    this.getRenderTarget = () => renderTarget;

    this.setSize = (w, h) => {
      const width = Math.max(64, Math.floor(w));
      const height = Math.max(64, Math.floor(h));
      if (renderTarget.width === width && renderTarget.height === height) return;
      const old = renderTarget;
      renderTarget = this._createTarget(width, height);
      material.uniforms.tDiffuse.value = renderTarget.texture;
      old.dispose();
      this._hasRendered = false;
    };

    this.setInterval = (frames) => {
      this.frameInterval = Math.max(1, Math.floor(frames) || 1);
    };

    this.setEnabled = (enabled) => {
      this.enabled = !!enabled;
      this.visible = this.enabled;
      this._hasRendered = false;
    };

    // Re-allocate the HDR mirror target after a WebGL context loss: the old
    // GL renderbuffer/texture handles died with the context, so a fresh target
    // is created at the same resolution and re-bound to the shader uniform.
    this.recreateTargets = () => {
      const w = renderTarget?.width || textureWidth;
      const h = renderTarget?.height || textureHeight;
      const old = renderTarget;
      renderTarget = this._createTarget(w, h);
      material.uniforms.tDiffuse.value = renderTarget.texture;
      try {
        old?.dispose?.();
      } catch {
        /* ignore */
      }
      this._frame = 0;
      this._hasRendered = false;
    };

    this.dispose = () => {
      renderTarget.dispose();
      material.dispose();
    };

    this.onBeforeRender = (renderer, scene, camera) => {
      if (!this.enabled) return;
      this._frame++;
      // Throttled update: keep sampling the last render target between updates.
      if (this._hasRendered && this._frame % this.frameInterval !== 0) return;

      cameraWorldPosition.setFromMatrixPosition(camera.matrixWorld);
      if (this.planeNormal && this.planePosition) {
        reflectorWorldPosition.copy(this.planePosition);
        normal.copy(this.planeNormal).normalize();
      } else {
        reflectorWorldPosition.setFromMatrixPosition(this.matrixWorld);
        rotationMatrix.extractRotation(this.matrixWorld);
        normal.set(0, 0, 1).applyMatrix4(rotationMatrix);
      }
      view.subVectors(reflectorWorldPosition, cameraWorldPosition);
      if (view.dot(normal) > 0) return; // facing away
      view.reflect(normal).negate();
      view.add(reflectorWorldPosition);

      rotationMatrix.extractRotation(camera.matrixWorld);
      lookAtPosition.set(0, 0, -1).applyMatrix4(rotationMatrix).add(cameraWorldPosition);
      target.subVectors(reflectorWorldPosition, lookAtPosition);
      target.reflect(normal).negate();
      target.add(reflectorWorldPosition);

      virtualCamera.position.copy(view);
      virtualCamera.up.set(0, 1, 0).applyMatrix4(rotationMatrix).reflect(normal);
      virtualCamera.lookAt(target);
      virtualCamera.far = camera.far;
      virtualCamera.near = camera.near;
      // Reflect only the world layer (no additive volumetrics / god rays).
      virtualCamera.layers.set(0);
      virtualCamera.updateMatrixWorld();
      virtualCamera.projectionMatrix.copy(camera.projectionMatrix);

      textureMatrix.set(
        0.5, 0.0, 0.0, 0.5,
        0.0, 0.5, 0.0, 0.5,
        0.0, 0.0, 0.5, 0.5,
        0.0, 0.0, 0.0, 1.0
      );
      textureMatrix.multiply(virtualCamera.projectionMatrix);
      textureMatrix.multiply(virtualCamera.matrixWorldInverse);
      textureMatrix.multiply(this.matrixWorld);

      // Oblique near-plane clipping (Lengyel) so geometry behind the road is clipped.
      reflectorPlane.setFromNormalAndCoplanarPoint(normal, reflectorWorldPosition);
      reflectorPlane.applyMatrix4(virtualCamera.matrixWorldInverse);
      clipPlane.set(reflectorPlane.normal.x, reflectorPlane.normal.y, reflectorPlane.normal.z, reflectorPlane.constant);
      const projectionMatrix = virtualCamera.projectionMatrix;
      q.x = (Math.sign(clipPlane.x) + projectionMatrix.elements[8]) / projectionMatrix.elements[0];
      q.y = (Math.sign(clipPlane.y) + projectionMatrix.elements[9]) / projectionMatrix.elements[5];
      q.z = -1.0;
      q.w = (1.0 + projectionMatrix.elements[10]) / projectionMatrix.elements[14];
      clipPlane.multiplyScalar(2.0 / clipPlane.dot(q));
      projectionMatrix.elements[2] = clipPlane.x;
      projectionMatrix.elements[6] = clipPlane.y;
      projectionMatrix.elements[10] = clipPlane.z + 1.0 - clipBias;
      projectionMatrix.elements[14] = clipPlane.w;

      this.visible = false;
      const currentRenderTarget = renderer.getRenderTarget();
      const currentXrEnabled = renderer.xr.enabled;
      const currentShadowAutoUpdate = renderer.shadowMap.autoUpdate;
      renderer.xr.enabled = false;
      renderer.shadowMap.autoUpdate = false;
      try {
        renderer.setRenderTarget(renderTarget);
        renderer.state.buffers.depth.setMask(true);
        if (renderer.autoClear === false) renderer.clear();
        renderer.render(scene, virtualCamera);
      } finally {
        renderer.xr.enabled = currentXrEnabled;
        renderer.shadowMap.autoUpdate = currentShadowAutoUpdate;
        renderer.setRenderTarget(currentRenderTarget);
        if (camera.viewport !== undefined) renderer.state.viewport(camera.viewport);
        this.visible = true;
        this._hasRendered = true;
      }
    };
  }

  _createTarget(width, height) {
    const rt = new THREE.WebGLRenderTarget(width, height, {
      type: THREE.HalfFloatType,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: true,
      stencilBuffer: false,
      generateMipmaps: false,
    });
    rt.texture.name = 'WetReflector.texture';
    return rt;
  }
}
