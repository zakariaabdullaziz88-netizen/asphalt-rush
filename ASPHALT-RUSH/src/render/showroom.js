// Premium 3D Car Showroom for Asphalt Rush.
// Provides a dedicated showroom environment with cinematic lighting,
// reflective floor, 360-degree orbit, zoom, and per-vehicle presentation.
// Works for both owned and locked vehicles.
import * as THREE from 'three';
import { createCarMesh, updateCarVisual, disposeCarMesh, getCarDims } from './carFactory.js';
import { createCarPaintTextures } from './materialsPBR.js';
import { clamp, damp, lerp } from '../game/constants.js';

// Showroom environment: reflective floor, studio lighting, HDR environment.
export class Showroom {
  constructor(container) {
    this.container = container;
    this.renderer = null;
    this.scene = null;
    this.camera = null;
    this.carMesh = null;
    this.currentCarId = null;
    this.currentCar = null;

    // Orbit state
    this.orbitAngle = 0.6;
    this.orbitRadius = 8.5;
    this.orbitHeight = 2.6;
    this.targetOrbitAngle = 0.6;
    this.targetOrbitRadius = 8.5;
    this.zoomSpeed = 0.002;

    // Lighting
    this.keyLight = null;
    this.fillLight = null;
    this.rimLight = null;
    this.ambientLight = null;
    this.showroomSpot = null;
    this.envRT = null;

    // Floor (reflective)
    this.floorMesh = null;

    // Animation
    this.autoRotate = true;
    this.autoRotateSpeed = 0.15;
    this.time = 0;

    // UI callbacks
    this.onCarChanged = null;

    this._init();
  }

  _init() {
    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(this.container.clientWidth, this.container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.container.appendChild(renderer.domElement);
    this.renderer = renderer;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x05070f);
    scene.fog = new THREE.Fog(0x05070f, 8, 40);
    this.scene = scene;

    // Camera
    const aspect = this.container.clientWidth / this.container.clientHeight;
    const camera = new THREE.PerspectiveCamera(45, aspect, 0.5, 200);
    camera.position.set(0, 3, -8);
    this.camera = camera;

    // Environment (studio)
    this._buildEnvironment();

    // Lights
    this._buildLights(scene);

    // Floor
    this._buildFloor(scene);

    // Handle resize
    this._onResize = () => this._handleResize();
    window.addEventListener('resize', this._onResize);
  }

  _buildEnvironment() {
    // PMREM studio environment for reflections
    try {
      const pmrem = new THREE.PMREMGenerator(this.renderer);
      // Simple studio environment: a box with gradient
      const envScene = new THREE.Scene();
      const envGeo = new THREE.BoxGeometry(100, 100, 100);
      const envMat = new THREE.MeshBasicMaterial({ color: 0x1a1a2e });
      const envBox = new THREE.Mesh(envGeo, envMat);
      envBox.scale.set(-1, 1, 1); // invert normals
      envScene.add(envBox);
      this.envRT = pmrem.fromScene(envScene, 0.04);
      this.scene.environment = this.envRT.texture;
      this.scene.environmentIntensity = 1.2;
      envBox.geometry.dispose();
      envMat.dispose();
      pmrem.dispose();
    } catch (err) {
      console.warn('[Showroom] Environment map unavailable:', err);
    }
  }

  _buildLights(scene) {
    // Ambient fill
    this.ambientLight = new THREE.AmbientLight(0xffffff, 0.35);
    scene.add(this.ambientLight);

    // Key light (studio key, 45 degrees)
    this.keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    this.keyLight.position.set(-6, 8, -4);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.width = 1024;
    this.keyLight.shadow.mapSize.height = 1024;
    this.keyLight.shadow.camera.near = 0.5;
    this.keyLight.shadow.camera.far = 30;
    this.keyLight.shadow.bias = -0.0005;
    scene.add(this.keyLight);

    // Fill light (soft, opposite side)
    this.fillLight = new THREE.DirectionalLight(0x4a90e2, 0.9);
    this.fillLight.position.set(6, 4, 4);
    scene.add(this.fillLight);

    // Rim light (back, for edge highlight)
    this.rimLight = new THREE.DirectionalLight(0x22d3ee, 1.8);
    this.rimLight.position.set(0, 6, 8);
    scene.add(this.rimLight);

    // Showroom spotlights (ceiling)
    this.showroomSpot = new THREE.SpotLight(0xffffff, 4.0, 25, 0.4, 0.5, 1);
    this.showroomSpot.position.set(0, 9, 0);
    this.showroomSpot.target.position.set(0, 0, 0);
    this.showroomSpot.castShadow = true;
    this.showroomSpot.shadow.mapSize.width = 512;
    this.showroomSpot.shadow.mapSize.height = 512;
    scene.add(this.showroomSpot);
    scene.add(this.showroomSpot.target);

    // Accent accent lights (cyan and amber for showroom feel)
    const accent1 = new THREE.PointLight(0x22d3ee, 3, 10);
    accent1.position.set(-4, 3, -2);
    scene.add(accent1);
    const accent2 = new THREE.PointLight(0xffb703, 3, 10);
    accent2.position.set(4, 3, -2);
    scene.add(accent2);
  }

  _buildFloor(scene) {
    // Large reflective showroom floor
    const floorGeo = new THREE.PlaneGeometry(40, 40);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x11131b,
      roughness: 0.18,
      metalness: 0.9,
      envMapIntensity: 1.5,
    });
    this.floorMesh = new THREE.Mesh(floorGeo, floorMat);
    this.floorMesh.rotation.x = -Math.PI / 2;
    this.floorMesh.position.y = -0.5;
    this.floorMesh.receiveShadow = true;
    scene.add(this.floorMesh);

    // Floor reflection accent (glow under car)
    const glowGeo = new THREE.CircleGeometry(6, 32);
    const glowMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.15,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const glow = new THREE.Mesh(glowGeo, glowMat);
    glow.rotation.x = -Math.PI / 2;
    glow.position.y = -0.49;
    scene.add(glow);
  }

  // ------------------------------------------------------------------ load car
  /** Load and display a car in the showroom. Works for any car ID (locked or owned). */
  loadCar(car, color = car.color) {
    this.currentCar = car;
    this.currentCarId = car.id;

    // Remove existing car
    if (this.carMesh) {
      try { disposeCarMesh(this.carMesh); } catch {}
      this.scene.remove(this.carMesh);
      this.carMesh = null;
    }

    // Build new car mesh
    const mesh = createCarMesh(car, { color });
    mesh.position.set(0, 0.15, 0);
    mesh.rotation.y = 0;
    this.scene.add(mesh);
    this.carMesh = mesh;

    // Position camera for a good front-three-quarter view
    this.targetOrbitAngle = 0.6;
    this.orbitAngle = 0.6;
    this.targetOrbitRadius = 8.5;
    this.orbitRadius = 8.5;
    this._updateCamera();

    if (this.onCarChanged) this.onCarChanged(car);
  }

  // ------------------------------------------------------------------ orbit / zoom
  /** Set orbit angle (radians). 0 = front, PI/2 = left side, PI = rear, etc. */
  setOrbitAngle(angle) {
    this.targetOrbitAngle = angle;
  }

  /** Orbit by delta (used for drag/touch). */
  orbitBy(delta) {
    this.targetOrbitAngle += delta * 0.005;
  }

  /** Zoom by delta (positive = closer). */
  zoomBy(delta) {
    this.targetOrbitRadius = clamp(this.targetOrbitRadius - delta * 0.5, 4, 16);
  }

  // ------------------------------------------------------------------ update
  update(dt) {
    this.time += dt;

    // Auto-rotate
    if (this.autoRotate) {
      this.targetOrbitAngle += this.autoRotateSpeed * dt;
    }

    // Smooth orbit
    this.orbitAngle = lerp(this.orbitAngle, this.targetOrbitAngle, 4 * dt);
    this.orbitRadius = lerp(this.orbitRadius, this.targetOrbitRadius, 4 * dt);
    this._updateCamera();

    // Animate car (wheels spin slowly, lights breathe)
    if (this.carMesh) {
      const parts = this.carMesh.userData.parts;
      if (parts) {
        // Slow wheel spin for showroom presence
        if (parts.wheels) {
          const spin = (this.time * 2) % (Math.PI * 2);
          for (const w of parts.wheels) {
            w.spinner.rotation.x = spin;
          }
        }
        // Breathing headlights
        const hl = parts.headlights;
        if (hl) {
          const breath = 0.5 + 0.5 * Math.sin(this.time * 2);
          hl.children.forEach((c) => {
            if (c.material && c.material.opacity !== undefined) {
              c.material.opacity = 0.4 + breath * 0.3;
            }
          });
        }
        // Underglow pulse
        if (parts.underglow) {
          parts.underglow.visible = true;
          parts.underglow.material.opacity = 0.35 + 0.15 * Math.sin(this.time * 3);
        }
        // Body pitch/roll slight sway
        if (parts.bodyPivot) {
          const sway = Math.sin(this.time * 1.5) * 0.01;
          parts.bodyPivot.rotation.x = sway;
          parts.bodyPivot.rotation.z = Math.cos(this.time * 1.5) * 0.008;
        }
      }
      // Slowly rotate the car if not auto-orbiting via camera
      if (!this.autoRotate) {
        this.carMesh.rotation.y += 0.02 * dt;
      }
    }

    // Animate spot light position slightly
    if (this.showroomSpot) {
      this.showroomSpot.position.x = Math.sin(this.time * 0.7) * 2;
      this.showroomSpot.target.position.x = Math.sin(this.time * 0.7) * 1;
      this.showroomSpot.target.lookAt(new THREE.Vector3(0, 0, 0));
    }
  }

  _updateCamera() {
    if (!this.camera) return;
    const x = Math.sin(this.orbitAngle) * this.orbitRadius;
    const z = -Math.cos(this.orbitAngle) * this.orbitRadius;
    this.camera.position.set(x, this.orbitHeight, z);
    this.camera.lookAt(0, 1, 0);
    this.camera.updateProjectionMatrix();
  }

  // ------------------------------------------------------------------ resize / dispose
  _handleResize() {
    if (!this.renderer || !this.camera || !this.container) return;
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  render() {
    if (!this.renderer || !this.scene || !this.camera) return;
    this.renderer.render(this.scene, this.camera);
  }

  setAutoRotate(enabled) {
    this.autoRotate = !!enabled;
  }

  dispose() {
    window.removeEventListener('resize', this._onResize);
    if (this.carMesh) {
      try { disposeCarMesh(this.carMesh); } catch {}
    }
    this.envRT?.dispose?.();
    this.renderer?.dispose?.();
  }
}

// Export a singleton factory so UI can create one showroom instance
let _showroomInstance = null;
export function createShowroom(container) {
  if (!_showroomInstance) _showroomInstance = new Showroom(container);
  return _showroomInstance;
}
export function getShowroom() {
  return _showroomInstance;
}

