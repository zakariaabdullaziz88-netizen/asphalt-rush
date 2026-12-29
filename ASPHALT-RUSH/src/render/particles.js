// Lightweight GPU instanced particle system: tire smoke, drift / brake puffs,
// nitro flames, wall sparks, off-road dust and landing bursts.
// One InstancedMesh of additive billboards; particle state lives in a pooled
// object array, inactive slots are collapsed to zero scale, and per-particle
// life is baked into the instance colour fade so no custom shader is needed.
import * as THREE from 'three';

export const MAX_PARTICLES = 512;
const PARTICLE_LIFE = 1.2;

const CAP_BY_QUALITY = { low: 128, medium: 256, high: 512 };

export class ParticleSystem {
  constructor(scene, quality = 'medium') {
    this.scene = scene;
    this.quality = quality;
    this.cap = CAP_BY_QUALITY[quality] || CAP_BY_QUALITY.medium;
    this.maxParticles = MAX_PARTICLES;
    this.particles = new Array(MAX_PARTICLES).fill(null);
    this.freeIndices = [];
    this.activeCount = 0;
    this.mesh = null;
    this._color = new THREE.Color();
    this._dirtyMatrix = false;
    this._dirtyColor = false;
    this._init();
  }

  _init() {
    const geo = new THREE.PlaneGeometry(1, 1);
    geo.translate(0, 0.5, 0);
    this._geo = geo;

    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.45, 'rgba(230,230,230,0.55)');
    grad.addColorStop(1, 'rgba(120,120,120,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    this._tex = new THREE.CanvasTexture(canvas);
    this._tex.needsUpdate = true;

    this._mat = new THREE.MeshBasicMaterial({
      map: this._tex,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
      toneMapped: false,
    });

    this.mesh = new THREE.InstancedMesh(geo, this._mat, MAX_PARTICLES);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 4;
    this.mesh.count = MAX_PARTICLES;
    this.scene.add(this.mesh);

    // Initialise every instance slot: collapsed matrix + pre-allocated colors
    // (setColorAt creates the InstancedBufferAttribute on first call).
    const dummy = new THREE.Object3D();
    dummy.scale.set(0, 0, 0);
    dummy.updateMatrix();
    const white = new THREE.Color(0, 0, 0);
    for (let i = 0; i < MAX_PARTICLES; i++) {
      this.mesh.setMatrixAt(i, dummy.matrix);
      this.mesh.setColorAt(i, white);
      this.freeIndices.push(i);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
    this.mesh.instanceColor.needsUpdate = true;
    this._dummy = dummy;
    this._hidden = dummy.matrix.clone(); // zero-scale matrix
  }

  /** Change the particle budget at runtime (low 128 / medium 256 / high 512). */
  setQuality(quality) {
    this.quality = quality;
    this.cap = CAP_BY_QUALITY[quality] || CAP_BY_QUALITY.medium;
    while (this.activeCount > this.cap) {
      // Deactivate the most recently found active particle.
      let removed = false;
      for (let i = MAX_PARTICLES - 1; i >= 0; i--) {
        const p = this.particles[i];
        if (p && p.active) {
          p.active = false;
          this.particles[i] = null;
          this.freeIndices.push(i);
          this.mesh.setMatrixAt(i, this._hidden);
          this.activeCount--;
          this._dirtyMatrix = true;
          removed = true;
          break;
        }
      }
      if (!removed) break;
    }
  }

  /** Emit a particle. */
  emit(opts = {}) {
    if (this.activeCount >= this.cap || this.freeIndices.length === 0) return;
    const idx = this.freeIndices.pop();
    let p = this.particles[idx];
    if (!p) {
      p = {};
      this.particles[idx] = p;
    }
    const life = opts.life ?? PARTICLE_LIFE;
    p.active = true;
    p.x = opts.x ?? 0;
    p.y = opts.y ?? 0;
    p.z = opts.z ?? 0;
    p.vx = opts.vx ?? 0;
    p.vy = opts.vy ?? 0;
    p.vz = opts.vz ?? 0;
    p.ax = opts.ax ?? 0;
    p.ay = opts.ay ?? -9.81 * (opts.gravity ?? 0.5);
    p.az = opts.az ?? 0;
    p.life = life;
    p.maxLife = life;
    p.size = opts.size ?? 1;
    p.growth = opts.growth ?? 1.6;
    p.color = opts.color ?? 0xffffff;
    p.opacity = opts.opacity ?? 0.8;
    p.drag = opts.drag ?? 0.98;
    this.activeCount++;
    this._updateInstance(idx, p);
  }

  /** Soft grey tire / drift smoke. */
  emitTireSmoke(x, y, z, intensity = 1, color = 0xaab4c4) {
    const count = Math.max(1, Math.min(4, Math.floor(2 + intensity * 2)));
    for (let i = 0; i < count; i++) {
      if (this.freeIndices.length === 0) return;
      this.emit({
        x: x + (Math.random() - 0.5) * 0.8,
        y: y + 0.12,
        z: z + (Math.random() - 0.5) * 0.8,
        vx: (Math.random() - 0.5) * 1.2,
        vy: 0.6 + Math.random() * 0.9,
        vz: (Math.random() - 0.5) * 1.2,
        ay: -1.6,
        size: 0.9 + Math.random() * 0.9,
        growth: 2.6,
        life: 0.7 + Math.random() * 0.9,
        color,
        opacity: 0.16 + intensity * 0.14 + Math.random() * 0.1,
        drag: 0.95,
      });
    }
  }

  /** Off-road dust plume. */
  emitDust(x, y, z, intensity = 1, color = 0xc9a27a) {
    const count = Math.max(1, Math.min(4, Math.floor(1 + intensity * 2)));
    for (let i = 0; i < count; i++) {
      if (this.freeIndices.length === 0) return;
      this.emit({
        x: x + (Math.random() - 0.5) * 1.0,
        y: y + 0.08,
        z: z + (Math.random() - 0.5) * 1.0,
        vx: (Math.random() - 0.5) * 2.2,
        vy: 0.5 + Math.random() * 0.8,
        vz: (Math.random() - 0.5) * 2.2,
        ay: -3.2,
        size: 0.8 + Math.random() * 0.8,
        growth: 2.2,
        life: 0.5 + Math.random() * 0.7,
        color,
        opacity: 0.22 + intensity * 0.12,
        drag: 0.93,
      });
    }
  }

  /** Orange wall-contact sparks. */
  emitSparks(x, y, z, intensity = 1) {
    const count = Math.max(1, Math.min(14, Math.floor(2 + 8 * intensity)));
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.5 + Math.random() * 4;
      if (this.freeIndices.length === 0) return;
      this.emit({
        x, y, z,
        vx: Math.cos(angle) * speed,
        vy: 1.5 + Math.random() * 3.5,
        vz: Math.sin(angle) * speed,
        ay: -13,
        size: 0.14 + Math.random() * 0.22,
        growth: 0.6,
        life: 0.22 + Math.random() * 0.42,
        color: Math.random() < 0.35 ? 0xffe08a : 0xff9a2e,
        opacity: 1.6,
        drag: 0.93,
      });
    }
  }

  /** Blue/orange nitro exhaust flames. */
  emitNitro(x, y, z, intensity = 1, vx = 0, vy = 0, vz = 0) {
    const count = Math.max(1, Math.min(4, Math.floor(1 + intensity * 3)));
    for (let i = 0; i < count; i++) {
      if (this.freeIndices.length === 0) return;
      const hot = Math.random() < 0.4;
      this.emit({
        x: x + (Math.random() - 0.5) * 0.22,
        y: y + (Math.random() - 0.5) * 0.1,
        z: z + (Math.random() - 0.5) * 0.22,
        vx: vx + (Math.random() - 0.5) * 1.6,
        vy: vy + 0.3 + Math.random() * 0.8,
        vz: vz + (Math.random() - 0.5) * 1.6,
        ay: 0.4,
        size: 0.28 + Math.random() * 0.3,
        growth: 1.2,
        life: 0.16 + Math.random() * 0.22,
        color: hot ? 0xffb45a : 0x54d8ff,
        opacity: 1.4 + intensity * 0.5,
        drag: 0.92,
      });
    }
  }

  /** Brake-heat glow puffs from the calipers/pads. */
  emitBrake(x, y, z, intensity = 1) {
    if (this.freeIndices.length === 0) return;
    this.emit({
      x: x + (Math.random() - 0.5) * 0.3,
      y: y + 0.05,
      z: z + (Math.random() - 0.5) * 0.3,
      vx: (Math.random() - 0.5) * 0.8,
      vy: 0.35 + Math.random() * 0.4,
      vz: (Math.random() - 0.5) * 0.8,
      ay: -0.6,
      size: 0.35 + Math.random() * 0.35,
      growth: 2.0,
      life: 0.28 + Math.random() * 0.35,
      color: 0xff6a3a,
      opacity: 0.28 + intensity * 0.25,
      drag: 0.94,
    });
  }

  /** Landing burst: a low radial ring of dust/impact smoke. */
  emitLanding(x, y, z, intensity = 1, color = 0xb8c0cc) {
    const n = Math.max(4, Math.min(14, Math.floor(6 + intensity * 8)));
    for (let i = 0; i < n; i++) {
      if (this.freeIndices.length === 0) return;
      const a = (i / n) * Math.PI * 2 + Math.random() * 0.4;
      const sp = 1.6 + Math.random() * 2.2 + intensity * 1.5;
      this.emit({
        x: x + Math.cos(a) * 0.9,
        y: y + 0.06,
        z: z + Math.sin(a) * 0.9,
        vx: Math.cos(a) * sp,
        vy: 0.3 + Math.random() * 0.7,
        vz: Math.sin(a) * sp,
        ay: -2.4,
        size: 0.6 + Math.random() * 0.5,
        growth: 2.4,
        life: 0.45 + Math.random() * 0.5,
        color,
        opacity: 0.26 + intensity * 0.16,
        drag: 0.9,
      });
    }
  }

  _hideInstance(idx) {
    this.mesh.setMatrixAt(idx, this._hidden);
    this._dirtyMatrix = true;
  }

  _updateInstance(idx, p) {
    const m = this.mesh;
    const d = this._dummy;
    const fade = Math.min(1, Math.max(0, p.life / p.maxLife));
    // Smoke grows as it ages; sparks/flames shrink with the growth factor.
    const age = 1 - fade;
    const grow = 1 + age * (p.growth - 1);
    const s = Math.max(0.001, p.size * grow * (0.35 + 0.65 * Math.min(1, (1 - fade) * 6 + 0.35)));
    d.position.set(p.x, p.y, p.z);
    d.quaternion.copy(this._camQuat || IDENTITY);
    d.scale.set(s, s, s);
    d.updateMatrix();
    m.setMatrixAt(idx, d.matrix);
    // Additive blending: fade via RGB intensity (alpha ramp is quadratic-ish).
    const a = p.opacity * fade * fade;
    this._color.setHex(p.color).convertSRGBToLinear();
    this._color.multiplyScalar(a);
    m.setColorAt(idx, this._color);
    this._dirtyMatrix = true;
    this._dirtyColor = true;
  }

  /** Billboard every particle toward the active camera each frame. */
  update(dt, camera = null) {
    if (camera) this._camQuat = camera.quaternion;
    else this._camQuat = null;
    let any = false;
    for (let i = 0; i < MAX_PARTICLES; i++) {
      const p = this.particles[i];
      if (!p || !p.active) continue;
      any = true;
      p.vx += p.ax * dt;
      p.vy += p.ay * dt;
      p.vz += p.az * dt;
      const dragK = Math.pow(p.drag, dt * 60);
      p.vx *= dragK;
      p.vy *= dragK;
      p.vz *= dragK;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        this.activeCount = Math.max(0, this.activeCount - 1);
        this.freeIndices.push(i);
        this._hideInstance(i);
        this._dirtyColor = true;
        continue;
      }
      this._updateInstance(i, p);
    }
    // Hide stale instance colours for empty slots once (after deactivation) is
    // handled by the zero-scale matrix, so no per-frame cleanup is required.
    if (any || this._dirtyMatrix) {
      this.mesh.instanceMatrix.needsUpdate = true;
    }
    if (any || this._dirtyColor) {
      this.mesh.instanceColor.needsUpdate = true;
    }
    this._dirtyMatrix = false;
    this._dirtyColor = false;
  }

  setColor(color) {
    this._mat.color.set(color);
  }

  setOpacity(opacity) {
    this._mat.opacity = opacity;
  }

  dispose() {
    if (this.mesh) {
      this.scene.remove(this.mesh);
      this.mesh.dispose?.();
    }
    this._geo?.dispose?.();
    this._mat?.dispose?.();
    this._tex?.dispose?.();
    this.mesh = null;
    if (_particleSystem === this) _particleSystem = null;
  }
}

const IDENTITY = new THREE.Quaternion();

// Singleton (one particle system per scene; recreated after dispose).
let _particleSystem = null;
export function createParticleSystem(scene, quality) {
  if (!_particleSystem) _particleSystem = new ParticleSystem(scene, quality);
  return _particleSystem;
}
export function getParticleSystem() {
  return _particleSystem;
}
