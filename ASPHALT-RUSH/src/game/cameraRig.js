// Chase / drift / nitro / airborne camera rig + showcase orbit for the garage.
// All smoothing is frame-rate independent (exponential damping).
import * as THREE from 'three';
import { clamp, damp, lerp } from './constants.js';

const _lookTarget = new THREE.Vector3();
const _camPos = new THREE.Vector3();

export class CameraRig {
  constructor(camera) {
    this.camera = camera;
    this.mode = 'showcase'; // 'showcase' | 'chase'
    this.baseFov = 62;

    // smoothed state
    this.camYaw = 0;
    this.focus = new THREE.Vector3();
    this.focusY = 0;
    this.fov = 62;
    this.roll = 0;
    this.boostBlend = 0;
    this.airBlend = 0;
    this.driftBlend = 0;
    this.nitroKick = 0;

    // impact shake
    this.shake = 0;
    this.shakeDirX = 0;
    this.shakeDirZ = 0;
    this.shakeTime = 0;

    // showcase
    this.orbitAngle = 0.6;
    this.showRadius = 7.4;

    this._tmp = new THREE.Vector3();
  }

  onResize(aspect) {
    // Pull the camera back slightly in portrait so the road stays readable.
    this.baseFov = aspect < 0.85 ? 72 : aspect < 1.2 ? 66 : 62;
  }

  addShake(amount, dirX = 0, dirZ = 0) {
    const prev = this.shake;
    if (amount >= prev) {
      this.shakeDirX = dirX;
      this.shakeDirZ = dirZ;
    }
    this.shake = Math.min(1.4, Math.max(prev, amount));
    this.shakeTime = 0;
  }

  /** Snap instantly to the chase pose behind the vehicle (mode start / restart). */
  snapChase(vehicle) {
    this.mode = 'chase';
    const v = vehicle;
    this.camYaw = v.heading || 0;
    this.focusY = v.pos.y || 0;
    this.focus.set(v.pos.x, this.focusY + 0.8, v.pos.z);
    this.roll = 0;
    this.boostBlend = v.boostActive ? 1 : 0;
    this.airBlend = v.onGround ? 0 : 1;
    this.fov = this.baseFov;
    this._placeChase(0, v, { snap: true });
    this.camera.updateMatrixWorld();
  }

  setShowcase(vehicle, angle) {
    this.mode = 'showcase';
    this.shake = 0;
    if (typeof angle === 'number') this.orbitAngle = angle;
    if (vehicle) {
      this.focusY = vehicle.pos.y || 0;
      this.focus.set(vehicle.pos.x, this.focusY + 0.8, vehicle.pos.z);
    }
  }

  _placeChase(dt, v, { snap = false } = {}) {
    const speedNorm = clamp(Math.abs(v.speed || 0) / 85, 0, 1.25);
    const boosting = !!(v.boostActive || (v.boostTimer || 0) > 0.05);
    const airborne = v.onGround === false;

    this.boostBlend = snap ? (boosting ? 1 : 0) : damp(this.boostBlend, boosting ? 1 : 0, boosting ? 7 : 3.2, dt);
    this.airBlend = snap ? (airborne ? 1 : 0) : damp(this.airBlend, airborne ? 1 : 0, 6, dt);
    this.driftBlend = snap ? (v.drifting ? 1 : 0) : damp(this.driftBlend, v.drifting ? 1 : 0, 5, dt);

    // Camera yaw lags behind the car's heading → natural drift/slide framing.
    const targetYaw = v.heading || 0;
    this.camYaw = snap ? targetYaw : this.camYaw + Math.atan2(Math.sin(targetYaw - this.camYaw), Math.cos(targetYaw - this.camYaw)) * (1 - Math.exp(-5.2 * dt));

    // Focus point lags position very slightly.
    if (snap) {
      this.focusY = v.pos.y || 0;
      this.focus.set(v.pos.x, this.focusY + 0.85, v.pos.z);
    } else {
      this.focus.x = damp(this.focus.x, v.pos.x, 14, dt);
      this.focus.z = damp(this.focus.z, v.pos.z, 16, dt);
      this.focusY = damp(this.focusY, v.pos.y || 0, 9, dt);
    }

    const back = 7.4 + speedNorm * 1.35 + this.boostBlend * 1.55 + this.airBlend * 0.9 + this.driftBlend * 0.35;
    const height = 3.05 + this.airBlend * 0.75 + speedNorm * 0.25;
    const sideSwing = clamp(v.steerVisual || 0, -1, 1) * 0.95 + (v.lateral || 0) * 0.06;

    const sinY = Math.sin(this.camYaw);
    const cosY = Math.cos(this.camYaw);
    // right vector (screen right) = (-cosY, sinY)
    const desiredX = this.focus.x - sinY * back - cosY * sideSwing;
    const desiredZ = this.focus.z - cosY * back + sinY * sideSwing;
    // Full road elevation is carried by the camera so crests, dips, bridges and
    // mountain passes keep a constant chase height above the car.
    const desiredY = this.focusY + height;

    if (snap) {
      _camPos.set(desiredX, desiredY, desiredZ);
    } else {
      _camPos.set(
        damp(this.camera.position.x, desiredX, 9.5, dt),
        damp(this.camera.position.y, desiredY, 8.0, dt),
        damp(this.camera.position.z, desiredZ, 11, dt)
      );
    }
    this.camera.position.copy(_camPos);

    // Look slightly ahead of the car and down the road.
    const ahead = 4.2 + speedNorm * 2.2 + this.boostBlend * 0.6;
    _lookTarget.set(
      this.focus.x + sinY * ahead,
      this.focusY + 1.15 + this.airBlend * 0.2,
      this.focus.z + cosY * ahead
    );
    this.camera.up.set(0, 1, 0);
    this.camera.lookAt(_lookTarget);

    // Banking roll from steering + drift, plus a subtle lean with the road's
    // banking so banked corners read through the camera horizon.
    const bankRoll = -clamp(Number(v.trackBank) || 0, -0.25, 0.25) * 0.55;
    const rollTarget = -clamp(v.steerVisual || 0, -1, 1) * (0.032 + this.driftBlend * 0.03) * clamp(speedNorm * 1.6, 0, 1)
      - clamp(v.lateral || 0, -10, 10) * 0.0028 + bankRoll;
    this.roll = snap ? rollTarget : damp(this.roll, rollTarget, 6.5, dt);
    this.camera.rotateZ(this.roll);

    // Velocity-based FOV kick (nitro adds a sharp extra push).
    const fovTarget = this.baseFov + speedNorm * 10.5 + this.boostBlend * 8.5 + this.airBlend * 3.2 + this.driftBlend * 2.0;
    this.fov = snap ? fovTarget : damp(this.fov, fovTarget, boosting ? 6.5 : 4.2, dt);
  }

  update(dt, v, time) {
    if (this.mode === 'showcase') {
      const cx = v ? v.pos.x : 0;
      const cz = v ? v.pos.z : 0;
      const cy = v ? v.pos.y || 0 : 0;
      this.orbitAngle += dt * 0.24;
      const radius = this.showRadius + Math.sin(this.orbitAngle * 0.7) * 0.5;
      const h = 2.55 + Math.sin(this.orbitAngle * 1.3) * 0.35;
      this.camera.position.set(cx + Math.sin(this.orbitAngle) * radius, cy + h, cz - Math.cos(this.orbitAngle) * radius);
      _lookTarget.set(cx, cy + 0.82, cz);
      this.camera.up.set(0, 1, 0);
      this.camera.lookAt(_lookTarget);
      this.fov = damp(this.fov, 46, 4, dt);
      this.roll = 0;
      this.focus.set(cx, cy + 0.85, cz);
      this.focusY = cy;
    } else {
      this._placeChase(dt, v);
    }

    // Impact shake: directional, decaying, frame-rate independent.
    if (this.shake > 0.002) {
      this.shakeTime += dt;
      const decayed = this.shake * Math.exp(-7.5 * dt);
      this.shake = decayed < 0.003 ? 0 : decayed;
      const amp = this.shake * 0.42;
      const t = time * 86;
      const nx = Math.sin(t * 1.13) * 0.6 + Math.sin(t * 2.31 + 1.7) * 0.4;
      const ny = Math.sin(t * 0.97 + 2.1) * 0.6 + Math.sin(t * 2.71) * 0.4;
      // camera-local right & up offsets, biased by impact direction
      const right = this._tmp.set(1, 0, 0).applyQuaternion(this.camera.quaternion);
      this.camera.position.addScaledVector(right, nx * amp + this.shakeDirX * this.shake * 0.2);
      this.camera.position.y += ny * amp * 0.85;
      this.camera.rotateZ(nx * this.shake * 0.03);
    }

    // Apply FOV if it changed meaningfully.
    if (Math.abs(this.camera.fov - this.fov) > 0.01) {
      this.camera.fov = this.fov;
      this.camera.updateProjectionMatrix();
    }
    return this.fov;
  }
}

export { lerp };
