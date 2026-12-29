// Instanced traffic fleet: every civilian car in Endless Traffic is drawn with
// 4 instanced batches (painted bodies, glass cabins, wheels, glowing tail lights)
// instead of per-car meshes — zero geometry/material churn on spawn or despawn.
import * as THREE from 'three';

export const TRAFFIC_CAPACITY = 36;

export const TRAFFIC_COLORS = [
  0xe8ecf2, 0x9aa6b8, 0x1c2333, 0xd92b3a, 0x2563eb, 0xf59e0b,
  0x10b981, 0x7c3aed, 0xf1f5f9, 0x334155, 0xe11d48, 0x0ea5e9,
];

// sx: width multiplier, sy: height multiplier, sz: length multiplier
export const TRAFFIC_TYPES = {
  sedan: { sx: 1.0, sy: 1.0, sz: 1.0, halfW: 0.93, halfL: 2.02, weight: 0.5 },
  compact: { sx: 0.88, sy: 0.94, sz: 0.84, halfW: 0.82, halfL: 1.72, weight: 0.25 },
  van: { sx: 1.06, sy: 1.32, sz: 1.14, halfW: 0.98, halfL: 2.3, weight: 0.17 },
  taxi: { sx: 1.0, sy: 1.02, sz: 1.02, halfW: 0.93, halfL: 2.04, weight: 0.08 },
};

export const TAXI_COLOR = 0xfacc15;

export class TrafficFleet {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.group.name = 'traffic-fleet';
    scene.add(this.group);

    // ---- geometry (ground origin so instance y = 0 sits on the road) ----
    const bodyGeo = new THREE.BoxGeometry(1.82, 0.62, 4.0);
    bodyGeo.translate(0, 0.65, 0);
    const cabinGeo = new THREE.BoxGeometry(1.6, 0.56, 2.05);
    cabinGeo.translate(0, 1.22, -0.24);
    const wheelGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.24, 10, 1);
    wheelGeo.rotateZ(Math.PI / 2);
    const tailGeo = new THREE.BoxGeometry(0.44, 0.13, 0.07);
    this._geos = [bodyGeo, cabinGeo, wheelGeo, tailGeo];

    // ---- materials ----
    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.36,
      metalness: 0.5,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.15,
    });
    const cabinMat = new THREE.MeshStandardMaterial({
      color: 0x0b1322,
      roughness: 0.1,
      metalness: 0.92,
      envMapIntensity: 1.5,
    });
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x0a0b0f, roughness: 0.86, metalness: 0.1 });
    const tailMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    this._mats = [bodyMat, cabinMat, wheelMat, tailMat];

    const cap = TRAFFIC_CAPACITY;
    this.body = new THREE.InstancedMesh(bodyGeo, bodyMat, cap);
    this.cabin = new THREE.InstancedMesh(cabinGeo, cabinMat, cap);
    this.wheels = new THREE.InstancedMesh(wheelGeo, wheelMat, cap * 4);
    this.tails = new THREE.InstancedMesh(tailGeo, tailMat, cap * 2);
    for (const m of [this.body, this.cabin, this.wheels, this.tails]) {
      m.frustumCulled = false; // always wrapped around the player
      m.count = 0;
      this.group.add(m);
    }
    this.tails.renderOrder = 3;

    // Pre-allocate instance color buffers so setColorAt never resizes mid-run.
    const white = new THREE.Color(1, 1, 1);
    for (let i = 0; i < cap; i++) {
      this.body.setColorAt(i, white);
      this.cabin.setColorAt(i, white);
    }
    for (let i = 0; i < cap * 4; i++) this.wheels.setColorAt(i, white);
    for (let i = 0; i < cap * 2; i++) this.tails.setColorAt(i, white);
    this.body.instanceColor.needsUpdate = true;
    this.cabin.instanceColor.needsUpdate = true;
    this.wheels.instanceColor.needsUpdate = true;
    this.tails.instanceColor.needsUpdate = true;

    this._dummy = new THREE.Object3D();
    this._dummy.rotation.order = 'YXZ';
    this._tailColor = new THREE.Color();
    this._white = white;
    this.lastCount = 0;
  }

  /** Sync logical traffic entities ({x,z,heading,type,color,braking}) to instances. */
  sync(traffic) {
    const n = Math.min(traffic.length, TRAFFIC_CAPACITY);
    const d = this._dummy;
    const tail = this._tailColor;
    const white = this._white;
    const colorObj = TrafficFleet._tmpColor || (TrafficFleet._tmpColor = new THREE.Color());

    for (let i = 0; i < n; i++) {
      const t = traffic[i];
      const type = TRAFFIC_TYPES[t.type] || TRAFFIC_TYPES.sedan;
      const sx = t.sx || type.sx;
      const sy = t.sy || type.sy;
      const sz = t.sz || type.sz;
      const heading = t.heading || 0;
      const cosH = Math.cos(heading);
      const sinH = Math.sin(heading);

      const baseY = t.y || 0;
      // Road surface normal (from the track frame) lets traffic sit flush on
      // banked / climbing road sections instead of floating horizontally.
      const nx = t.nx || 0;
      const ny = t.ny || 1;
      const nz = t.nz || 0;
      const invNy = 1 / Math.max(0.4, ny);
      const slopeX = (nx * cosH - nz * sinH) * invNy;
      const slopeZ = (nx * sinH + nz * cosH) * invNy;
      const pitch = Math.asin(Math.max(-0.45, Math.min(0.45, nx * sinH + nz * cosH)));
      const roll = Math.asin(Math.max(-0.45, Math.min(0.45, -(nx * cosH - nz * sinH))));

      // body + cabin
      d.position.set(t.x, baseY, t.z);
      d.rotation.set(pitch, heading, roll);
      d.scale.set(sx, sy, sz);
      d.updateMatrix();
      this.body.setMatrixAt(i, d.matrix);
      this.cabin.setMatrixAt(i, d.matrix);
      colorObj.setHex(t.color ?? 0x9aa6b8);
      this.body.setColorAt(i, colorObj);
      this.cabin.setColorAt(i, white);

      // wheels (4): offsets rotate with heading
      let w = i * 4;
      const wheelLift = sy > 1.1 ? 1.06 : 1;
      for (let k = 0; k < 4; k++) {
        const lx = (k % 2 === 0 ? -1 : 1) * 0.86 * sx;
        const lz = (k < 2 ? 1 : -1) * 1.28 * sz;
        const wx = t.x + lx * cosH + lz * sinH;
        const wz = t.z - lx * sinH + lz * cosH;
        d.position.set(wx, baseY + 0.34 * wheelLift + lx * slopeX + lz * slopeZ, wz);
        d.rotation.set(0, heading, 0);
        const ws = 0.86 + sx * 0.14;
        d.scale.set(ws, wheelLift, ws);
        d.updateMatrix();
        this.wheels.setMatrixAt(w++, d.matrix);
      }

      // tail lights (2) — flare bright red (HDR → blooms)
      const brakeBoost = t.braking ? 1.75 : 1.0;
      tail.setRGB(2.6 * brakeBoost, 0.2 * brakeBoost, 0.17 * brakeBoost);
      let ti = i * 2;
      for (let k = 0; k < 2; k++) {
        const lx = (k === 0 ? -1 : 1) * 0.54 * sx;
        const lz = -2.03 * sz;
        const lxr = lx * cosH + lz * sinH;
        const lzr = -lx * sinH + lz * cosH;
        d.position.set(t.x + lxr, baseY + 0.8 * sy + lx * slopeX + lz * slopeZ, t.z + lzr);
        d.rotation.set(pitch, heading, roll);
        d.scale.set(sx, sy, 1);
        d.updateMatrix();
        this.tails.setMatrixAt(ti, d.matrix);
        this.tails.setColorAt(ti, tail);
        ti++;
      }
    }

    this.body.count = n;
    this.cabin.count = n;
    this.wheels.count = n * 4;
    this.tails.count = n * 2;
    this.lastCount = n;

    this.body.instanceMatrix.needsUpdate = true;
    this.cabin.instanceMatrix.needsUpdate = true;
    this.wheels.instanceMatrix.needsUpdate = true;
    this.tails.instanceMatrix.needsUpdate = true;
    this.body.instanceColor.needsUpdate = true;
    this.tails.instanceColor.needsUpdate = true;
  }

  /**
   * Mark all instance buffers for re-upload after a WebGL context restore.
   * Matrices/colors are re-applied on the next sync(); flagging now forces the
   * buffers to be recreated on the new GL context even before traffic moves.
   */
  reuploadInstances() {
    for (const m of [this.body, this.cabin, this.wheels, this.tails]) {
      if (!m) continue;
      m.instanceMatrix.needsUpdate = true;
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
    }
  }

  dispose() {
    this.scene.remove(this.group);
    for (const g of this._geos) g.dispose();
    for (const m of this._mats) m.dispose();
    this.body.dispose?.();
    this.cabin.dispose?.();
    this.wheels.dispose?.();
    this.tails.dispose?.();
  }
}
