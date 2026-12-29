// GameEngine: owns the renderer, fixed-timestep simulation, modes, world
// streaming, post-processing quality, camera rig, audio and Playgama hooks.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ROAD, FIXED_DT, clamp, damp } from './constants.js';
import { QUALITY_PRESETS, QualityManager } from './quality.js';
import { InputManager } from './input.js';
import { Vehicle, stepVehicle, getTopSpeed, getNitroCap, REDLINE_RPM, GEAR_COUNT } from './physics.js';
import { CameraRig } from './cameraRig.js';
import { GarageHud } from '../ui/garageHud.js';
import { PlaygamaBridge } from '../bridge/playgama.js';
import { MultiplayerStub } from '../bridge/multiplayerStub.js';
import { AudioManager } from '../audio/audioManager.js';
import { InstancedCity } from '../render/instancedCity.js';
import { Track } from './track.js';
import { createSky } from '../render/sky.js';
import { TrafficFleet } from '../render/trafficFleet.js';
import { buildPostFX } from '../render/postFX.js';
import { createCarMesh, updateCarVisual, disposeCarMesh, getCarDims } from '../render/carFactory.js';
import { VOLUMETRIC_LAYER, renderVolumetricDepth, disposeVolumetricDepth } from '../render/volumetrics.js';
import { EndlessTrafficMode } from './modes/endlessTraffic.js';
import { RaceGridMode } from './modes/raceGrid.js';
import { getCar, MAX_UPGRADE_LEVEL } from '../data/cars.js';
import { createParticleSystem } from '../render/particles.js';

const MAX_STEPS_PER_FRAME = 5;
const FOG_COLOR_OPEN = new THREE.Color(0x0c1328);
const FOG_COLOR_TUNNEL = new THREE.Color(0x05070f);

export class GameEngine {
  constructor(container) {
    this.container = container;
    this.ui = null;
    this.bridge = PlaygamaBridge;

    // core three objects (created in init so WebGL failures can be caught)
    this.renderer = null;
    this.scene = null;
    this.camera = null;

    // systems
    this.garage = new GarageHud();
    this.input = new InputManager();
    this.audio = new AudioManager();
    this.quality = new QualityManager(this);
    this.rig = null;
    this.multiplayer = new MultiplayerStub();
    this.city = null;
    this.track = null;
    this.sky = null;
    this.trafficFleet = null;
    this.particles = null;
    this.postFX = null;
    this.carLight = null;
    this.envRT = null;

    // state
    this.state = 'menu'; // 'menu' | 'playing' | 'results'
    this.mode = null;
    this.modeName = null;
    this.pauseReasons = new Set();
    this.time = 0;
    this.hitStop = 0;
    this.slowMo = 0;
    this._fixedAcc = 0;
    this._gameplayActive = false;
    this._contextLost = false;
    this._adCount = 0;
    this._runsFinished = 0;
    this._mpTimer = 0;
    this._initialized = false;
    this._disposed = false;

    // banner
    this.banner = null;

    // player
    this.playerCar = getCar(this.garage.selectedCarId);
    this.playerVehicle = new Vehicle(this.garage.getEffectiveStats(this.playerCar.id), getCarDims(this.playerCar));
    this.playerVehicle.reset(0, 0, 0);
    this.playerMesh = null;
    this.playerProgress = 0;
    this.playerFinished = false;
    this.lastInput = { throttle: 0, brake: 0, steer: 0, drift: false, nitro: false, slipstream: false };

    // rivals
    this.rivalMeshes = [];

    // results / rewards
    this.lastResult = null;
    this.rewardMeta = null;

    // quality
    this.qualityLevel = 'medium';
    this.preset = QUALITY_PRESETS.medium;
    this._headlightsOn = true;
    this._baseFogNear = 42;
    this._baseFogFar = 300;

    // mute
    this.muted = false;
    this.platformMuted = false;

    // bindings
    this._onWindowResize = () => this.onResize();
    this._onContextLost = (e) => this._handleContextLost(e);
    this._onContextRestored = () => this._handleContextRestored();
    this._onWindowBlur = () => {
      if (this.state === 'playing') this.pause('blur');
    };
    this._onWindowFocus = () => this.resume('blur');
    this._onVisibility = () => {
      if (document.hidden) this.pause('hidden');
      else this.resume('hidden');
    };
    this._lastFrameStamp = 0;
  }

  /** Build (or rebuild) the PMREM studio environment from scratch. */
  _buildEnvironment() {
    try {
      const pmrem = new THREE.PMREMGenerator(this.renderer);
      const room = new RoomEnvironment();
      const old = this.envRT;
      this.envRT = pmrem.fromScene(room, 0.04);
      if (this.scene) this.scene.environment = this.envRT.texture;
      room.traverse?.((o) => {
        o.geometry?.dispose?.();
        if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose?.());
        else o.material?.dispose?.();
      });
      pmrem.dispose();
      try {
        old?.dispose?.();
      } catch {
        /* ignore */
      }
      return true;
    } catch (err) {
      console.warn('[Engine] Environment map unavailable, using lights only:', err?.message || err);
      return false;
    }
  }

  // ------------------------------------------------------------------ boot
  async init() {
    // ---- Playgama Bridge + garage (storage falls back to localStorage) ----
    await this.bridge.init();
    await this.garage.load(this.bridge);
    this.muted = !!this.garage.settings.muted;
    this.audio.setMuted(this.muted);

    // ---- renderer ----
    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: false,
      stencil: false,
      depth: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
    });
    this.renderer = renderer;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = false;
    renderer.info.autoReset = true;
    const canvas = renderer.domElement;
    canvas.id = 'game-canvas';
    canvas.setAttribute('aria-label', 'Asphalt Rush game view');
    canvas.tabIndex = -1;
    this.container.appendChild(canvas);
    canvas.addEventListener('webglcontextlost', this._onContextLost, false);
    canvas.addEventListener('webglcontextrestored', this._onContextRestored, false);

    // ---- scene, camera, environment, lights ----
    const width = Math.max(1, this.container.clientWidth || window.innerWidth);
    const height = Math.max(1, this.container.clientHeight || window.innerHeight);
    this.scene = new THREE.Scene();
    this.scene.environmentIntensity = 0.55; // dusk: keep studio IBL as a subtle fill, not a floodlight
    this.scene.fog = new THREE.Fog(FOG_COLOR_OPEN.getHex(), 42, 300);

    this.camera = new THREE.PerspectiveCamera(62, width / height, 0.15, 1400);
    this.camera.position.set(6, 3.2, -7);
    this.camera.layers.enable(VOLUMETRIC_LAYER);

    this._buildEnvironment();

    this.hemiLight = new THREE.HemisphereLight(0x9fc0ff, 0x1a1230, 0.55);
    this.scene.add(this.hemiLight);
    this.keyLight = new THREE.DirectionalLight(0xffb27a, 1.45);
    this.keyLight.position.set(-28, 24, 46);
    this.scene.add(this.keyLight);
    this.fillLight = new THREE.DirectionalLight(0x5d8dff, 0.5);
    this.fillLight.position.set(30, 16, -34);
    this.scene.add(this.fillLight);
    this.carLight = new THREE.PointLight(0xcfe4ff, 0, 30, 2);
    this.scene.add(this.carLight);

    // ---- world ----
    this.sky = createSky(this.scene);
    this.track = new Track(this.scene, this.garage.settings.selectedMapId || 'city');
    this.city = new InstancedCity(this.scene, this.track);
    this.trafficFleet = new TrafficFleet(this.scene);
    this.particles = createParticleSystem(this.scene, this.qualityLevel);
    this.rig = new CameraRig(this.camera);
    this.rig.onResize(width / height);

    // ---- player car (parked on the start straight of the selected map) ----
    this._applyGarageCar(true);
    this.applyMapEnvironment(this.track.map);
    this.rig.setShowcase(this.playerVehicle, 0.6);

    // ---- audio buses (saved music / sfx levels) ----
    this.audio.setMusicVolume(this.garage.settings.musicVolume ?? 0.55);
    this.audio.setSfxVolume(this.garage.settings.sfxVolume ?? 0.85);

    // ---- quality (boots the saved preset, builds PostFX + applies sizes) ----
    this.quality.boot(this.garage.settings.quality, this.garage.settings.autoQuality);

    // ---- input / system hooks ----
    this.input.onAnyKey = () => this.unlockAudio();
    this.input.onPauseToggle = () => this.toggleUserPause();
    window.addEventListener('resize', this._onWindowResize);
    window.addEventListener('orientationchange', this._onWindowResize);
    window.addEventListener('blur', this._onWindowBlur);
    window.addEventListener('focus', this._onWindowFocus);
    document.addEventListener('visibilitychange', this._onVisibility);
    const unlock = () => this.unlockAudio();
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock);

    // ---- Playgama lifecycle hooks ----
    this.bridge.onPause(() => this.pause('bridge'));
    this.bridge.onResume(() => this.resume('bridge'));
    this.bridge.onMute((muted) => {
      this.platformMuted = !!muted;
      this.audio.setPlatformMuted(this.platformMuted);
      this.ui?.onMuteChanged?.(this.isEffectivelyMuted());
    });
    this.bridge.onAdStart(() => {
      this._adCount++;
      this.pause('ad');
    });
    this.bridge.onAdEnd(() => {
      this._adCount = Math.max(0, this._adCount - 1);
      this.resume('ad');
    });

    // ---- UI initial sync ----
    this.state = 'menu';
    this.ui?.onGarageChanged?.();
    this.ui?.onMuteChanged?.(this.isEffectivelyMuted());
    this.ui?.onQualityChanged?.();
    this.ui?.onVolumeChanged?.();
    this.ui?.showMenu?.(true);
    this.ui?.showPause?.(false);
    this.ui?.showResults?.(null);

    this._initialized = true;
    this.bridge.gameReady();
    this.bridge.analytics('game_ready', {
      platform: this.bridge.getPlatformId(),
      quality: this.quality.level,
      auto: this.quality.auto,
    });
  }

  // --------------------------------------------------------------- quality
  applyQuality(level, reason = 'manual') {
    const key = QUALITY_PRESETS[level] ? level : 'medium';
    const preset = QUALITY_PRESETS[key];
    this.qualityLevel = key;
    this.preset = preset;
    if (!this.renderer || !this.scene || !this.camera) return;

    const w = Math.max(1, this.container.clientWidth || window.innerWidth);
    const h = Math.max(1, this.container.clientHeight || window.innerHeight);
    const pr = Math.min(Math.max(window.devicePixelRatio || 1, 0.5), preset.maxPixelRatio);

    this.renderer.setPixelRatio(pr);
    this.renderer.setSize(w, h, false);
    const baseExposure = key === 'high' ? 1.02 : key === 'medium' ? 0.98 : 0.94;
    this.renderer.toneMappingExposure = baseExposure * (this._mapExposure ?? 1);

    // Rebuild the composer (dispose the old passes/render targets first).
    if (this.postFX) {
      try {
        this.postFX.dispose();
      } catch {
        /* ignore */
      }
      this.postFX = null;
    }
    try {
      this.postFX = buildPostFX(this.renderer, this.scene, this.camera, preset, w, h, pr);
    } catch (err) {
      console.warn('[Engine] PostFX unavailable, falling back to direct render:', err?.message || err);
      this.postFX = null;
    }

    // World presentation per preset.
    this.track?.setQuality(preset);
    this.city?.setQuality(preset);
    this.particles?.setQuality?.(key);
    this.sky?.setGodRays(!!preset.godRays);
    this._baseFogNear = preset.fogNear;
    this._baseFogFar = preset.fogNear + preset.drawDistance + 34;
    this._updateMapFog();
    this._headlightsOn = preset.volumetric > 0;
    if (this.carLight) this.carLight.intensity = preset.volumetric > 0 ? 22 : 0;
    this._applyHeadlightVisibility();

    this.ui?.onQualityChanged?.();
    void reason;
  }

  /** Blend the map's atmosphere distances with the active quality preset. */
  _updateMapFog() {
    const map = this.track?.map || this._envMap;
    if (!map) return;
    const baseNear = this._baseFogNear ?? 42;
    const baseFar = this._baseFogFar ?? 330;
    const fogNear = Math.max(baseNear, (map.fogNear ?? 45) * 0.62);
    const fogFar = Math.max(fogNear + 80, Math.min(baseFar, map.fogFar ?? 320));
    this._presetFogNear = Math.max(fogNear, 14);
    this._presetFogFar = fogFar;
    if (this.scene?.fog && !this._inTunnelFog) {
      this.scene.fog.color.copy(this._mapFogColor || FOG_COLOR_OPEN);
      this.scene.fog.near = this._presetFogNear;
      this.scene.fog.far = this._presetFogFar;
    }
  }

  /** Apply map-specific lighting, fog, and sky environment. */
  applyMapEnvironment(map) {
    if (!map) return;
    this._envMap = map;
    this._mapFogColor = new THREE.Color(map.fogColor ?? 0x081020);
    this._mapExposure = map.exposure ?? 1;
    this._updateMapFog();
    if (this.scene) this.scene.environmentIntensity = map.envIntensity ?? 0.55;
    this.city?.setTheme?.(map);
    // Ambient / hemisphere light
    if (this.hemiLight) {
      this.hemiLight.color.setHex(map.ambientLight ?? 0x404060);
      this.hemiLight.groundColor.setHex(map.groundColor ?? 0x0b101c);
      this.hemiLight.intensity = map.ambientIntensity ?? 0.6;
    }
    // Key directional light (sun / moon) + coloured rim fill
    const sd = Array.isArray(map.sunDir) ? map.sunDir : [-0.32, 0.55, -0.45];
    if (this.keyLight) {
      this.keyLight.color.setHex(map.directionalLight ?? 0xffffff);
      this.keyLight.intensity = map.directionalIntensity ?? 1.2;
      this.keyLight.position.set(sd[0] * 60, Math.max(10, sd[1] * 60), sd[2] * 60);
    }
    if (this.fillLight) {
      this.fillLight.color.setHex(map.fillLight ?? 0x5d8dff);
      this.fillLight.intensity = map.fillIntensity ?? 0.5;
      this.fillLight.position.set(-sd[0] * 50, 24, -sd[2] * 50);
    }
    // Sky palette + sun direction
    if (this.sky?.setPalette) this.sky.setPalette(map);
    // Renderer clear colour + exposure
    if (this.renderer) {
      this.renderer.setClearColor(map.bgColor ?? 0x04060f);
      const baseExposure = this.qualityLevel === 'high' ? 1.02 : this.qualityLevel === 'medium' ? 0.98 : 0.94;
      this.renderer.toneMappingExposure = baseExposure * this._mapExposure;
    }
  }

  _applyHeadlightVisibility() {
    const on = this._headlightsOn;
    const toggle = (mesh, driving) => {
      const hl = mesh?.userData?.parts?.headlights;
      if (hl) hl.visible = on && driving;
    };
    // The garage showcase orbits in front of the car, so the additive beam
    // cones / halos stay hidden while in the menu to avoid washing out the paint.
    toggle(this.playerMesh, this.state === 'playing');
    for (const r of this.rivalMeshes) toggle(r.mesh, this.state === 'playing');
  }

  // ---------------------------------------------------------------- garage
  _applyGarageCar(rebuildMesh) {
    const carId = this.garage.selectedCarId;
    const car = getCar(carId);
    const stats = this.garage.getEffectiveStats(carId);
    if (rebuildMesh || !this.playerCar || this.playerCar.id !== car.id) {
      this.playerCar = car;
      const v = new Vehicle(stats, getCarDims(car));
      v.reset(0, 0, 0);
      if (this.track?.ready) this.track.placeVehicle(v, 8, ROAD.LANES[1], 0);
      this.playerVehicle = v;
      this.playerProgress = 0;
      this._buildPlayerMesh();
      this.rig?.setShowcase(v);
    } else {
      this.playerCar = car;
      this.playerVehicle.stats = stats;
      this.playerVehicle.nitroCap = getNitroCap(stats);
      this.playerVehicle.nitro = Math.min(this.playerVehicle.nitro, this.playerVehicle.nitroCap);
    }
  }

  _buildPlayerMesh() {
    if (this.playerMesh) {
      try {
        disposeCarMesh(this.playerMesh);
      } catch {
        /* ignore */
      }
      this.playerMesh = null;
    }
    if (!this.scene || !this.playerCar) return;
    const mesh = createCarMesh(this.playerCar, { color: this.garage.getPaint?.(this.playerCar.id) || this.playerCar.color });
    mesh.rotation.order = 'YXZ';
    this.scene.add(mesh);
    this.playerMesh = mesh;
    const v = this.playerVehicle;
    mesh.position.set(v.pos.x, v.pos.y, v.pos.z);
    const att = this.track ? this.track.attitude(v) : { pitch: 0, roll: 0 };
    mesh.rotation.set(att.pitch, v.heading || 0, att.roll);
    const hl = mesh.userData?.parts?.headlights;
    if (hl) hl.visible = this._headlightsOn && this.state === 'playing';
  }

  selectCar(carId) {
    if (this.state !== 'menu') return false;
    const car = getCar(carId);
    if (!this.garage.selectCar(car.id)) return false;
    this._applyGarageCar(true);
    this.garage.save(this.bridge);
    this.audio.sfx('click');
    this.ui?.onGarageChanged?.();
    return true;
  }

  tryUnlockCar(carId) {
    const car = getCar(carId);
    if (this.garage.isUnlocked(car.id)) return false;
    if (!this.garage.unlockCar(car.id)) {
      this.audio.sfx('error');
      this.ui?.toast?.('NOT ENOUGH CREDITS', 'warn');
      return false;
    }
    this.audio.sfx('buy');
    this.garage.selectCar(car.id);
    if (this.state === 'menu') this._applyGarageCar(true);
    this.garage.save(this.bridge);
    this.ui?.toast?.(`${car.model.toUpperCase()} UNLOCKED`, 'good');
    this.ui?.onGarageChanged?.();
    this.bridge.analytics('car_unlock', { car: car.id });
    return true;
  }

  tryBuyUpgrade(carId, trackId) {
    const car = getCar(carId);
    const ups = this.garage.getUpgrades(car.id);
    if (!(trackId in ups)) return false;
    if ((ups[trackId] | 0) >= MAX_UPGRADE_LEVEL) return false;
    if (!this.garage.buyUpgrade(car.id, trackId)) {
      this.audio.sfx('error');
      this.ui?.toast?.('NOT ENOUGH CREDITS', 'warn');
      return false;
    }
    this.audio.sfx('buy');
    this._applyGarageCar(false);
    this.garage.save(this.bridge);
    this.ui?.onGarageChanged?.();
    return true;
  }

  saveGarage() {
    this.garage.save(this.bridge);
  }

  // ------------------------------------------------------------- lifecycle
  startMode(name) {
    if (!this._initialized || this._disposed) return;
    const modeKey = name === 'race' ? 'race' : 'endless';
    this._endMode();
    this._clearPauseReasons();

    this.unlockAudio();

    // Load the selected map's track before starting.
    const selectedMap = this.garage.settings.selectedMapId || 'city';
    if (this.track && this.track.mapId !== selectedMap) {
      this.track.loadMap(selectedMap);
      this.track.setQuality(this.preset);
    }
    const mapDef = this.track?.map;
    if (mapDef) this.applyMapEnvironment(mapDef);

    // Fresh vehicle for the selected garage car.
    this.playerCar = getCar(this.garage.selectedCarId);
    const stats = this.garage.getEffectiveStats(this.playerCar.id);
    if (!this.playerVehicle || this.playerVehicle.stats !== stats) {
      // Effective stats are a fresh object on every call: keep the existing
      // vehicle (and its dims/telemetry arrays) and only refresh the stats.
      if (this.playerVehicle) {
        this.playerVehicle.stats = stats;
        this.playerVehicle.nitroCap = getNitroCap(stats);
      } else {
        this.playerVehicle = new Vehicle(stats, getCarDims(this.playerCar));
      }
    }
    if (this.playerMesh?.userData?.carId !== this.playerCar.id) this._buildPlayerMesh();
    const p = this.playerVehicle;
    p.reset(0, 0, 0);
    if (this.track?.ready) {
      // Mode.start() re-places the car (race grid / endless lane), this is
      // just a safe default on the start straight before the mode takes over.
      this.track.placeVehicle(p, 8, modeKey === 'race' ? 2 : ROAD.LANES[1], 0);
    }

    this.hitStop = 0;
    this.slowMo = 0;
    this._fixedAcc = 0;
    this.banner = null;
    this.lastResult = null;
    this.rewardMeta = null;
    this.playerProgress = 0;
    this.playerFinished = false;
    this.modeName = modeKey;
    this.mode = modeKey === 'race' ? new RaceGridMode(this) : new EndlessTrafficMode(this);
    this.state = 'playing';

    this.mode.start();
    this.rig.snapChase(p);

    this.garage.settings.lastMode = modeKey;
    this.saveGarage();

    this.ui?.showMenu?.(false);
    this.ui?.showPause?.(false);
    this.ui?.showResults?.(null);
    this.ui?.onModeStart?.(modeKey);

    if (!this._gameplayActive) {
      this._gameplayActive = true;
      this.bridge.gameplayStarted();
    }
    this.bridge.analytics('mode_start', {
      mode: modeKey,
      car: this.playerCar.id,
      quality: this.qualityLevel,
      auto: this.quality.auto,
    });

    if (modeKey === 'race' && this.multiplayer) {
      this.multiplayer.refresh();
      this.multiplayer.quickMatch().catch(() => {});
    }
    this.audio.sfx('click');
  }

  /**
   * Garage backdrop preview: load a map into the live scene while in the menu
   * so selecting a circuit immediately shows its road, sky, fog and scenery.
   */
  previewMap(mapId) {
    if (this.state !== 'menu' || !this.track) return;
    if (this.garage.settings.selectedMapId === mapId && this.track.mapId === mapId) return;
    this.garage.settings.selectedMapId = mapId;
    if (this.track.mapId !== mapId) {
      this.track.loadMap(mapId);
      this.track.setQuality(this.preset);
    }
    const mapDef = this.track.map;
    if (mapDef) this.applyMapEnvironment(mapDef);
    const v = this.playerVehicle;
    if (v && this.track.ready) {
      const keepSpeed = 0;
      v.speed = keepSpeed;
      this.track.placeVehicle(v, 8, ROAD.LANES[1], 0);
      this.rig?.setShowcase(v, 0.6);
    }
    this.saveGarage();
  }

  restart() {
    if (!this.modeName) return;
    this.startMode(this.modeName);
  }

  exitToMenu() {
    if (!this._initialized) return;
    this._endMode();
    this._clearPauseReasons();
    this.state = 'menu';
    this.modeName = null;
    this.hitStop = 0;
    this.slowMo = 0;
    this.banner = null;
    this.lastResult = null;
    this.playerCar = getCar(this.garage.selectedCarId);
    this.playerVehicle.stats = this.garage.getEffectiveStats(this.playerCar.id);
    this.playerVehicle.reset(0, 0, 0);
    if (this.track?.ready) this.track.placeVehicle(this.playerVehicle, 8, ROAD.LANES[1], 0);
    this.playerProgress = 0;
    this.ui?.showResults?.(null);
    this.ui?.showPause?.(false);
    this.ui?.showMenu?.(true);
    this.rig?.setShowcase(this.playerVehicle, 0.6);
    this.audio.sfx('click');
  }

  _endMode() {
    this.multiplayer?.leave?.();
    if (this.mode) {
      try {
        this.mode.dispose?.();
      } catch (err) {
        console.warn('[Engine] mode dispose failed', err);
      }
      this.mode = null;
    }
    for (const r of this.rivalMeshes) {
      try {
        disposeCarMesh(r.mesh);
      } catch {
        /* ignore */
      }
    }
    this.rivalMeshes.length = 0;
    this.trafficFleet?.sync([]);
    this.input.clear();
    if (this._gameplayActive) {
      this._gameplayActive = false;
      this.bridge.gameplayStopped();
    }
  }

  // ----------------------------------------------------------------- pause
  get paused() {
    return this.pauseReasons.size > 0;
  }

  pause(reason = 'user') {
    if (this._disposed) return;
    const had = this.pauseReasons.has(reason);
    this.pauseReasons.add(reason);
    this.input.clear();
    if (this.state === 'playing') {
      this.audio.setPaused(true);
      this.ui?.showPause?.(true);
    } else if (reason === 'ad' || reason === 'hidden' || reason === 'bridge') {
      this.audio.setPaused(true);
    }
    if (!had && reason === 'context-lost') this.ui?.setContextLost?.(true);
  }

  resume(reason = 'user') {
    if (!this.pauseReasons.has(reason)) return;
    this.pauseReasons.delete(reason);
    if (this.pauseReasons.size === 0) {
      this.audio.setPaused(false);
      this.input.clear();
      this._fixedAcc = 0;
      if (this.state === 'playing') this.ui?.showPause?.(false);
    }
  }

  /** Esc/P or HUD pause button: user-initiated pause toggle / resume. */
  toggleUserPause() {
    if (this.state !== 'playing') return;
    if (this.pauseReasons.has('user')) {
      this.resume('user');
      this.audio.sfx('click');
      return;
    }
    if (this.pauseReasons.size > 0) {
      // Paused by the platform/bridge/context: Resuming from the menu clears
      // every non-ad, non-context reason so the player is never stuck.
      for (const r of [...this.pauseReasons]) {
        if (r !== 'ad' && r !== 'context-lost') this.resume(r);
      }
      this.audio.sfx('click');
      return;
    }
    this.pause('user');
    this.audio.unlock();
    this.audio.sfx('click');
  }

  _clearPauseReasons() {
    this.pauseReasons.clear();
    this.audio.setPaused(false);
    this.ui?.showPause?.(false);
  }

  // ----------------------------------------------------------- feedback API
  triggerHitStop(seconds) {
    this.hitStop = Math.max(this.hitStop, clamp(Number(seconds) || 0, 0, 0.5));
  }

  triggerSlowMo(seconds) {
    this.slowMo = Math.max(this.slowMo, clamp(Number(seconds) || 0, 0, 3));
  }

  triggerShake(amount, dirX = 0, dirZ = 0) {
    this.rig?.addShake(clamp(Number(amount) || 0, 0, 1.4), dirX, dirZ);
  }

  showBanner(text, kind = 'info', sub = '') {
    const prio = { combo: 1, info: 2, drift: 1, count: 4, go: 4, gold: 5 };
    const cur = this.banner;
    if (cur && cur.t < cur.dur && (prio[kind] || 1) < (prio[cur.kind] || 1)) return;
    const dur = kind === 'count' ? 0.85 : kind === 'gold' ? 2.3 : kind === 'go' ? 1.25 : kind === 'combo' ? 0.95 : 1.6;
    this.banner = { text: String(text), sub: sub ? String(sub) : '', kind, t: 0, dur };
  }

  onCombo(combo, label) {
    if (!label) return;
    const sub = combo > 1 ? `×${combo}` : label === 'BOOST PAD' ? '+NITRO' : '';
    this.showBanner(label, label === 'BOOST PAD' ? 'info' : 'combo', sub);
  }

  // --------------------------------------------------------------- rivals
  addRival(ai) {
    const mesh = createCarMesh(ai.car, { color: ai.car.color });
    const hl = mesh.userData?.parts?.headlights;
    if (hl) hl.visible = this._headlightsOn;
    mesh.rotation.order = 'YXZ';
    mesh.position.set(ai.vehicle.pos.x, ai.vehicle.pos.y, ai.vehicle.pos.z);
    const att0 = this.track ? this.track.attitude(ai.vehicle) : { pitch: 0, roll: 0 };
    mesh.rotation.set(att0.pitch, ai.vehicle.heading || 0, att0.roll);
    this.scene.add(mesh);
    ai.mesh = mesh;
    this.rivalMeshes.push({ ai, mesh });
  }

  /** Visual telemetry snapshot consumed by updateCarVisual (per-wheel + body attitude). */
  _carVisualState(v) {
    return {
      speed: v.speed,
      steer: v.steerVisual || 0,
      steerAngle: v.steerAngle || 0,
      wheelOmega: v.wheelOmega,
      suspension: v.suspension,
      bodyPitch: v.bodyPitch,
      bodyRoll: v.bodyRoll,
      dv: v.longAccel || 0,
      onGround: v.onGround,
      vy: v.vy || 0,
      drifting: !!v.drifting,
      braking: !!v.braking,
      boosting: !!(v.boostActive || (v.boostTimer || 0) > 0.05),
      showGlow: (v.boostTimer || 0) > 0.05,
    };
  }

  syncRival(ai) {
    const mesh = ai?.mesh;
    if (!mesh) return;
    const v = ai.vehicle;
    mesh.position.set(v.pos.x, v.pos.y, v.pos.z);
    const att = this.track ? this.track.attitude(v) : { pitch: 0, roll: 0 };
    if (mesh.rotation.order !== 'YXZ') mesh.rotation.order = 'YXZ';
    mesh.rotation.set(att.pitch, v.heading + (v.visualYaw || 0), att.roll);
    updateCarVisual(mesh, this._carVisualState(v), FIXED_DT);
  }

  removeFromScene(obj) {
    if (obj?.parent) obj.parent.remove(obj);
  }

  // ------------------------------------------------------------ simulation
  /**
   * World hooks consumed by physics.js: surface height/slope (getSurfaceAt),
   * grip classification (gripAt), the track-following guard rail
   * (resolveBarrier) and track-aware NaN recovery (recoverVehicle). They are
   * arrow closures bound to the active track so physics / AI can call them
   * detached from the Track instance.
   */
  makeWorld() {
    const track = this.track;
    return {
      getSurfaceAt: (x, z) => track.getSurfaceAt(x, z),
      gripAt: (x, z) => track.surfaceKindAt(x, z),
      resolveBarrier: (veh, events) => track.resolveBarrier(veh, events),
      recoverVehicle: (veh) => {
        const s = Number.isFinite(veh.trackS) ? veh.trackS : 0;
        const u = clamp(Number.isFinite(veh.trackU) ? veh.trackU : 0, -6, 6);
        track.placeVehicle(veh, s, u, Number.isFinite(veh.trackDist) ? veh.trackDist : 0);
      },
    };
  }

  _stepFixed(dt) {
    const v = this.playerVehicle;
    if (!v || !this.mode) return;

    let input = { throttle: 0, brake: 0, steer: 0, drift: false, nitro: false, slipstream: false };
    const locked = this.mode.isInputLocked ? this.mode.isInputLocked() : false;
    if (!locked) {
      input = this.input.getVehicleInput();
      if (this.mode.modifyPlayerInput) {
        input = this.mode.modifyPlayerInput(input) || input;
      }
    }
    this.lastInput = input;

    const world = this._world || (this._world = this.makeWorld());
    const events = stepVehicle(v, input, dt, world);
    this.track.updateVehicle(v);
    this._handleVehicleEvents(events);
    this.mode.update(dt);
  }

  _handleVehicleEvents(events) {
    if (!events || !events.length) return;
    for (const ev of events) {
      if (ev === 'nitro') {
        this.audio.sfx('nitro');
        this.rig?.addShake(0.2, 0, -0.5);
      } else if (ev === 'reset') {
        this.audio.sfx('error');
      } else if (ev && typeof ev === 'object') {
        if (ev.type === 'gear') {
          // Launch / reverse engagement clunk.
          if (ev.gear === 1 || ev.gear === -1) this.audio.sfx('gear');
        } else if (ev.type === 'shift') {
          this.audio.sfx('shift', { up: !!ev.up });
        } else if (ev.type === 'wall') {
          const s = clamp(Number(ev.strength) || 0.4, 0.15, 1);
          this.audio.sfx('wall', { strength: s });
          this.rig?.addShake(0.2 + s * 0.34, ev.side || 0, 0);
          if (s > 0.62) this.triggerHitStop(0.02 + s * 0.02);
          // Sparks on wall impact
          if (this.particles && ev.x != null && ev.z != null) {
            this.particles.emitSparks(ev.x, (ev.y ?? this.playerVehicle?.pos?.y ?? 0) + 0.25, ev.z, s);
          }
        } else if (ev.type === 'land') {
          const s = clamp((Number(ev.impact) || 6) / 12, 0.2, 1);
          this.audio.sfx('land', { strength: s * 12 });
          this.rig?.addShake(0.14 + s * 0.3, 0, -0.3);
          this.triggerHitStop(0.025);
          const pv = this.playerVehicle;
          if (this.particles && pv) {
            this.particles.emitLanding(pv.pos.x, pv.pos.y + 0.04, pv.pos.z, s);
          }
        } else if (ev.type === 'driftBank') {
          this.audio.sfx('driftBank');
          this.showBanner('DRIFT BANK', 'drift', `+${Math.round((Number(ev.amount) || 0) * 100)} NITRO`);
        }
      }
    }
  }

  // ------------------------------------------------------------- main tick
  update(rawDt) {
    if (!this._initialized || this._disposed) return;
    const realDt = Number.isFinite(rawDt) && rawDt > 0 ? Math.min(rawDt, 0.1) : 0;
    this.time += realDt;

    // Adaptive quality / FPS sampling (ignores pause spikes, context loss, hidden tab).
    if (realDt > 0 && !this.paused && !this._contextLost && this.state !== 'results') this.quality.sample(realDt);

    if (this.state === 'playing' && !this.paused) {
      let simDt = realDt;
      if (this.hitStop > 0) {
        this.hitStop = Math.max(0, this.hitStop - realDt);
        simDt *= 0.05;
      } else if (this.slowMo > 0) {
        this.slowMo = Math.max(0, this.slowMo - realDt);
        simDt *= 0.35;
      }
      this._fixedAcc += simDt;
      let steps = 0;
      while (this._fixedAcc >= FIXED_DT && steps < MAX_STEPS_PER_FRAME) {
        this._fixedAcc -= FIXED_DT;
        steps++;
        this._stepFixed(FIXED_DT);
        if (this.state !== 'playing') {
          this._fixedAcc = 0;
          break;
        }
      }
      if (steps >= MAX_STEPS_PER_FRAME) this._fixedAcc = Math.min(this._fixedAcc, FIXED_DT);
    } else {
      this._fixedAcc = 0;
    }

    this._updateVisuals(realDt);
    this.ui?.update?.(this._buildHudModel(), realDt);
  }

  _updateVisuals(realDt) {
    const v = this.playerVehicle;
    const tdt = Math.min(realDt, 0.05);
    const paused = this.paused;

    // ---- camera ----
    if (this.rig) {
      if (this.state === 'menu') {
        this.rig.setShowcase(v);
        this.rig.update(tdt, v, this.time);
      } else if (!paused) {
        this.rig.update(tdt, v, this.time);
      }
    }

    // Headlight beams only render while actually driving (not in menu/results).
    if (this.playerMesh?.userData?.parts?.headlights) {
      const show = this._headlightsOn && this.state === 'playing';
      const hl = this.playerMesh.userData.parts.headlights;
      if (hl.visible !== show) hl.visible = show;
    }

    // ---- player mesh + car visual animation ----
    if (this.playerMesh) {
      const m = this.playerMesh;
      m.position.set(v.pos.x, v.pos.y, v.pos.z);
      const att = this.track ? this.track.attitude(v) : { pitch: 0, roll: 0 };
      if (m.rotation.order !== 'YXZ') m.rotation.order = 'YXZ';
      // Damp the road pitch/roll slightly so crests and camber changes don't pop.
      m.rotation.x = damp(m.rotation.x, att.pitch, 12, tdt);
      m.rotation.z = damp(m.rotation.z, att.roll, 12, tdt);
      m.rotation.y = v.heading + (v.visualYaw || 0);
      updateCarVisual(m, this._carVisualState(v), paused ? 0 : tdt);
    }

    // ---- headlight pool follows the player ----
    if (this.carLight) {
      const h = v.heading || 0;
      this.carLight.position.set(v.pos.x + Math.sin(h) * 6.0, 1.15 + v.pos.y, v.pos.z + Math.cos(h) * 6.0);
    }

    // ---- traffic fleet (instanced) ----
    if (this.trafficFleet) {
      if (this.mode && this.modeName === 'endless' && this.mode.getTraffic) {
        this.trafficFleet.sync(this.mode.getTraffic());
      } else if (this.trafficFleet.lastCount !== 0) {
        this.trafficFleet.sync([]);
      }
    }

    // ---- streaming world (all keyed to the player's arc position on the loop) ----
    const playerS = Number.isFinite(v.trackS) ? v.trackS : 0;
    if (this.city) this.city.update(playerS, this.time);
    if (this.track) this.track.update(playerS, this.time, v);
    if (this.sky) this.sky.update(this.time, this.camera);

    // ---- fog: open road vs tunnel ----
    if (this.scene?.fog) {
      const inTunnel = this.track ? this.track.inTunnel(playerS + 10) : false;
      this._inTunnelFog = inTunnel;
      const nearTarget = inTunnel ? 9 : (this._presetFogNear ?? this._baseFogNear);
      const farTarget = inTunnel ? 88 : (this._presetFogFar ?? this._baseFogFar);
      const fogColor = inTunnel ? FOG_COLOR_TUNNEL : (this._mapFogColor || FOG_COLOR_OPEN);
      if (paused || this.state === 'menu') {
        // keep current fog frozen while paused / in the garage
      } else {
        this.scene.fog.near = damp(this.scene.fog.near, nearTarget, 3.4, tdt);
        this.scene.fog.far = damp(this.scene.fog.far, farTarget, 3.4, tdt);
        this.scene.fog.color.lerp(fogColor, 1 - Math.exp(-3.4 * tdt));
      }
    }

    // ---- banner lifetime ----
    if (this.banner) {
      if (this.state !== 'playing' || paused) {
        // freeze banner while paused
      } else {
        this.banner.t += realDt;
      }
      if (this.banner.t >= this.banner.dur + 0.35) this.banner = null;
    }

    // ---- multiplayer snapshot broadcast (race, ~2.5 Hz) ----
    if (this.modeName === 'race' && this.state === 'playing' && !paused && this.multiplayer) {
      this._mpTimer -= tdt;
      if (this._mpTimer <= 0) {
        this._mpTimer = 0.4;
        this.multiplayer.broadcast(
          this.playerProgress,
          this.mode?.getHud?.().lap || 1,
          Math.abs(v.speed) * 3.6,
          !!this.mode?.playerFinished,
          this.playerCar?.model || 'PLAYER'
        );
      }
    }

    // ---- particles: drift smoke, brake heat, nitro trail, dust, sparks, landing ----
    if (this.particles && this.state === 'playing' && !paused) {
      this.particles.update(tdt, this.camera);
      const drift = !!v.drifting && v.onGround;
      const speedAbs = Math.abs(v.speed);
      const h = v.heading || 0;
      const sh = Math.sin(h);
      const ch = Math.cos(h);
      if (drift && speedAbs > 15) {
        // Rear-wheel contact patches: local (+-trackHalf, -rearAxle) rotated by heading.
        const half = v.trackHalf || 0.8;
        const rear = v.rearAxle || 1.35;
        for (const side of [-1, 1]) {
          const lx = side * half;
          const wx = v.pos.x + lx * ch - rear * sh;
          const wz = v.pos.z - lx * sh - rear * ch;
          this.particles.emitTireSmoke(wx, v.pos.y + 0.1, wz, v.driftCharge || 0.5, v.surface === 'wet' ? 0xcfe2ff : 0xaab4c4);
        }
        // Extra front scrub puff at speed.
        if (speedAbs > 42) {
          this.particles.emitTireSmoke(v.pos.x + 1.2 * sh, v.pos.y + 0.08, v.pos.z + 1.2 * ch, 0.35);
        }
      }
      // Brake heat glow puffs while threshold braking.
      if (v.braking && speedAbs > 22 && v.onGround) {
        for (const side of [-1, 1]) {
          const lx = side * (v.trackHalf || 0.8);
          const fx = v.pos.x + lx * ch + (v.frontAxle || 1.3) * sh;
          const fz = v.pos.z - lx * sh + (v.frontAxle || 1.3) * ch;
          this.particles.emitBrake(fx, v.pos.y + 0.16, fz, clamp(speedAbs / 70, 0.3, 1));
        }
      }
      // Nitro twin exhaust flames.
      const boosting = (v.boostActive || (v.boostTimer || 0) > 0.05) && v.onGround;
      if (boosting) {
        for (const side of [-1, 1]) {
          const lx = side * 0.5;
          const ex = v.pos.x + lx * ch - 2.1 * sh;
          const ez = v.pos.z - lx * sh - 2.1 * ch;
          this.particles.emitNitro(ex, v.pos.y + 0.4, ez, 0.7, v.vel.x * 0.18, 0.4, v.vel.z * 0.18);
        }
      }
      // Dust when off-road / on the shoulder.
      if ((v.surface === 'offroad' || (v.surface === 'curb' && speedAbs > 25)) && speedAbs > 8) {
        this.particles.emitDust(v.pos.x - 1.6 * sh, v.pos.y + 0.05, v.pos.z - 1.6 * ch, v.surface === 'offroad' ? 0.65 : 0.3);
      }
    } else if (this.particles) {
      this.particles.update(tdt, this.camera);
    }

    // ---- audio engine mix ----
    const tunnel = this.track ? this.track.inTunnel(playerS + 8) : false;
    const topSpeed = getTopSpeed(v.stats);
    this.audio.update({
      speedNorm: clamp(Math.abs(v.speed) / topSpeed, 0, 1.3),
      rpm: clamp(v.rpmNorm || 0, 0, 1.12),
      gear: v.gear || 0,
      throttle: this.state === 'playing' && !paused ? clamp(v.throttleVisual || 0, 0, 1) : 0,
      boosting: !!(v.boostActive || (v.boostTimer || 0) > 0.08) && this.state === 'playing' && !paused,
      drifting: !!v.drifting && v.onGround && this.state === 'playing' && !paused,
      tunnel,
    });
  }

  // ---------------------------------------------------------------- results
  finishRun(result) {
    if (this.state !== 'playing' || !result) return;
    this.state = 'results';
    this.input.clear();
    this._runsFinished++;
    const baseReward = Math.max(0, Math.floor(this.garage.recordRun(result) || 0));
    result.reward = baseReward;
    result.adBonus = 0;
    this.lastResult = result;
    this.rewardMeta = {
      base: baseReward,
      bonus: 0,
      claimed: false,
      canReward: !!this.bridge.isRewardedSupported() && baseReward > 0,
      // Reflect a real rewarded ad that is already in flight (e.g. a fast Retry + finish).
      pending: typeof this.bridge.isAdPending === 'function' ? !!this.bridge.isAdPending() : false,
    };
    if (this.rewardMeta.pending) {
      // Ad still pending from a previous run: it can no longer reward this run.
      this.rewardMeta.canReward = false;
    }
    this.garage.save(this.bridge);

    this.bridge.analytics('run_finish', {
      mode: result.mode,
      score: result.score || 0,
      distance: result.distance || 0,
      position: result.position || 0,
      time: Math.round((result.time || 0) * 100) / 100,
      reward: baseReward,
    });

    this.ui?.showPause?.(false);
    this.ui?.showResults?.(result, this.rewardMeta);
    this.ui?.onGarageChanged?.();

    if (this._gameplayActive) {
      this._gameplayActive = false;
      this.bridge.gameplayStopped();
    }
    this.multiplayer?.leave?.();

    // Interstitial cadence: only every 2nd finished run, never on the first.
    if (this._runsFinished % 2 === 0 && this.bridge.isInterstitialSupported()) {
      setTimeout(() => {
        if (this.state === 'results' && !this._disposed && !this.paused) {
          this.bridge.showInterstitial().catch(() => {});
        }
      }, 900);
    }
  }

  async claimRewardedBonus() {
    const meta = this.rewardMeta;
    const result = this.lastResult;
    if (this.state !== 'results') return;
    // One claim per run; never overlap with an in-flight rewarded/interstitial ad.
    if (!meta || !result || meta.claimed || meta.pending || !meta.canReward) return;
    if (!this.bridge.isRewardedSupported()) {
      this.ui?.toast?.('REWARDED ADS UNAVAILABLE', 'warn');
      return;
    }
    if (typeof this.bridge.isAdPending === 'function' && this.bridge.isAdPending()) {
      this.ui?.toast?.('AD IN PROGRESS — TRY AGAIN', 'warn');
      return;
    }
    meta.pending = true;
    this.ui?.onResultsReward?.(this.rewardMeta);
    let res = null;
    try {
      res = await this.bridge.showRewarded();
    } catch (err) {
      console.warn('[Engine] showRewarded failed', err);
      res = { rewarded: false };
    }
    meta.pending = false;
    if (res && res.rewarded) {
      // Only lock the claim when the reward was actually granted; the bridge
      // itself guarantees one pending ad at a time and the SDK one "rewarded" event.
      meta.claimed = true;
      meta.bonus = meta.base;
      meta.canReward = false;
      result.adBonus = meta.bonus;
      this.garage.addCredits(meta.bonus);
      this.garage.save(this.bridge);
      this.audio.sfx('buy');
      this.ui?.toast?.(`+${meta.bonus} BONUS CREDITS`, 'good');
      this.bridge.analytics('rewarded_ad', { mode: result.mode, granted: true, bonus: meta.bonus });
      this.ui?.onResultsReward?.(this.rewardMeta);
      this.ui?.onGarageChanged?.();
    } else {
      this.audio.sfx('error');
      this.ui?.toast?.('REWARD NOT GRANTED', 'warn');
      // A dismissed/failed ad may be retried while this run's results are still open.
      if (this.state !== 'results' || this.rewardMeta !== meta) return;
      this.ui?.onResultsReward?.(this.rewardMeta);
    }
  }

  // --------------------------------------------------------------- settings
  isEffectivelyMuted() {
    return !!(this.muted || this.platformMuted);
  }

  setMuted(muted) {
    this.muted = !!muted;
    this.audio.setMuted(this.muted);
    this.garage.settings.muted = this.muted;
    this.saveGarage();
    this.ui?.onMuteChanged?.(this.isEffectivelyMuted());
  }

  toggleMute() {
    this.setMuted(!this.muted);
    this.unlockAudio();
    this.audio.sfx('click');
  }

  setQualityLevel(level, auto = false) {
    if (auto) this.quality.setAuto(true);
    else this.quality.setManual(level);
    this.audio.sfx('click');
  }

  setAutoQuality(enabled) {
    this.quality.setAuto(!!enabled);
    this.audio.sfx('click');
  }

  /** Music bus volume (0..1), persisted in garage settings. */
  setMusicVolume(v) {
    const level = clamp(Number(v), 0, 1);
    if (!Number.isFinite(level)) return;
    this.garage.settings.musicVolume = level;
    this.audio?.setMusicVolume?.(level);
    this.saveGarage();
    this.ui?.onVolumeChanged?.();
  }

  /** SFX bus volume (0..1), persisted in garage settings. */
  setSfxVolume(v) {
    const level = clamp(Number(v), 0, 1);
    if (!Number.isFinite(level)) return;
    this.garage.settings.sfxVolume = level;
    this.audio?.setSfxVolume?.(level);
    this.saveGarage();
    this.ui?.onVolumeChanged?.();
  }

  cycleQuality() {
    this.quality.cycle();
    this.audio.sfx('click');
  }

  toggleFullscreen() {
    try {
      const doc = document;
      const el = doc.documentElement;
      if (!doc.fullscreenElement && !doc.webkitFullscreenElement) {
        const req = el.requestFullscreen || el.webkitRequestFullscreen;
        req?.call(el)?.catch?.(() => {});
      } else {
        const exit = doc.exitFullscreen || doc.webkitExitFullscreen;
        exit?.call(doc)?.catch?.(() => {});
      }
    } catch {
      /* fullscreen not permitted in this frame */
    }
    this.unlockAudio();
  }

  unlockAudio() {
    this.audio.unlock();
  }

  // ---------------------------------------------------------------- resize
  onResize() {
    if (!this.renderer || !this.camera) return;
    const w = Math.max(1, this.container.clientWidth || window.innerWidth);
    const h = Math.max(1, this.container.clientHeight || window.innerHeight);
    const aspect = w / h;
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
    this.rig?.onResize(aspect);
    const pr = Math.min(Math.max(window.devicePixelRatio || 1, 0.5), this.preset.maxPixelRatio);
    this.renderer.setPixelRatio(pr);
    this.renderer.setSize(w, h, false);
    this.postFX?.setSize(w, h, pr);
    this.ui?.onResize?.();
  }

  _handleContextLost(e) {
    try {
      e?.preventDefault?.();
    } catch {
      /* ignore */
    }
    if (this._contextLost) return;
    this._contextLost = true;
    // Full pause: clears held keys, suspends Web Audio, swaps in the restore overlay.
    this.pause('context-lost');
  }

  _handleContextRestored() {
    this._contextLost = false;
    const step = (name, fn) => {
      try {
        fn();
      } catch (err) {
        console.warn(`[Engine] context restore step "${name}" failed:`, err?.message || err);
      }
    };

    // 0. Volumetric depth pre-pass target is GPU-resident: drop it (recreated lazily).
    step('volumetric-depth', () => disposeVolumetricDepth());

    // 1. Environment IBL (PMREM render target is GPU-resident and lost).
    step('environment', () => this._buildEnvironment());

    // 2. Quality pipeline: rebuilds shaders, composer (bloom/OutputPass/grade/FXAA
    //    targets), road reflector sizing, city cone visibility and fog distances.
    step('postfx-quality', () => this.applyQuality(this.quality.level, 'context-restored'));

    // 3. Planar reflection: allocate a fresh HDR mirror target and invalidate the
    //    cached mirror frame so the very next frame re-renders it.
    step('planar-reflection', () => {
      this.track?.recreateTargets?.();
    });

    // 4. InstancedMesh matrices + colors: bump attribute versions so every
    //    instance buffer (city chunks, road dashes/curbs, traffic fleet) re-uploads.
    step('road-instances', () => this.track?.reuploadInstances?.());
    step('city-instances', () => this.city?.reuploadInstances?.());
    step('traffic-instances', () => this.trafficFleet?.reuploadInstances?.());

    // 5. Car meshes: rebuild materials/lights bound to the old GL context.
    step('player-mesh', () => this._buildPlayerMesh());
    step('rival-meshes', () => {
      for (const r of this.rivalMeshes) {
        disposeCarMesh(r.mesh);
        const mesh = createCarMesh(r.ai.car, { color: r.ai.car.color });
        mesh.rotation.order = 'YXZ';
        r.mesh = mesh;
        r.ai.mesh = mesh;
        const hl = mesh.userData?.parts?.headlights;
        if (hl) hl.visible = this._headlightsOn;
        const v = r.ai.vehicle;
        mesh.position.set(v.pos.x, v.pos.y, v.pos.z);
        const att = this.track ? this.track.attitude(v) : { pitch: 0, roll: 0 };
        mesh.rotation.set(att.pitch, v.heading, att.roll);
        this.scene.add(mesh);
      }
    });
    step('traffic-fleet', () => {
      this.trafficFleet?.reuploadInstances?.();
      this.trafficFleet?.sync(this.modeName === 'endless' && this.mode?.getTraffic ? this.mode.getTraffic() : []);
    });

    // 6. Audio graph: close the stale context, rebuild nodes and re-unlock on gesture.
    step('audio', () => this.audio?.reinitAfterContextRestore?.());

    // 7. Input loops: drop any keys held across the loss and re-arm listeners.
    step('input', () => {
      this.input?.clear?.();
      this.input?.rebind?.();
    });

    // 8. Overlays / results panel reflect the live state, then resume gameplay.
    step('ui-overlay', () => {
      this.ui?.setContextLost?.(false);
      this.ui?.showResults?.(this.state === 'results' ? this.lastResult : null, this.rewardMeta);
    });
    step('resume', () => {
      this._fixedAcc = 0;
      this.resume('context-lost');
    });
  }

  // ------------------------------------------------------------------- HUD
  _buildHudModel() {
    const v = this.playerVehicle;
    const top = getTopSpeed(v.stats);
    const kmh = Math.round(Math.abs(v.speed) * 3.6);
    const speedFrac = clamp(Math.abs(v.speed) / (top * 1.22), 0, 1);
    // Gear comes from the drivetrain state machine: N → 1 on launch, R when reversing.
    const gear = v.gearLabel || 'N';
    const rpmNorm = clamp(v.rpmNorm || 0, 0, 1.12);
    const modeHud = this.mode?.getHud ? this.mode.getHud() : null;
    const radar = this.mode?.getRadar ? this.mode.getRadar() : [];
    const fps = this.quality.fpsReady ? Math.round(this.quality.fps || 0) : null;
    return {
      state: this.state,
      paused: this.paused,
      mode: this.modeName,
      speed: kmh,
      speedFrac,
      gear,
      gearCount: GEAR_COUNT,
      rpm: Math.round(v.rpm || 0),
      maxRpm: REDLINE_RPM,
      rpmNorm,
      redline: rpmNorm > 0.94,
      slip: clamp(Math.max(v.rearSlip || 0, v.frontSlip || 0), 0, 1),
      surface: v.surface || 'dry',
      nitro: clamp(v.nitro / (v.nitroCap || 1), 0, 1),
      boosting: !!(v.boostActive || (v.boostTimer || 0) > 0.05),
      drifting: !!v.drifting,
      driftCharge: clamp(v.driftCharge || 0, 0, 1.25),
      carName: this.playerCar?.model || '',
      modeHud,
      radar,
      radarX: Number.isFinite(v.trackU) ? v.trackU : 0,
      radarZ: Number.isFinite(v.trackS) ? v.trackS : 0,
      radarProgress: this.playerProgress,
      trackLength: this.mode?.trackLength || 0,
      banner: this.banner,
      qualityLabel: this.quality.statusLabel,
      fps,
      qualityAuto: this.quality.auto,
      qualityLevel: this.qualityLevel,
      multiplayer: this.modeName === 'race' && this.multiplayer ? this.multiplayer.statusLabel : '',
      muted: this.isEffectivelyMuted(),
      results: this.state === 'results' ? this.lastResult : null,
      reward: this.state === 'results' ? this.rewardMeta : null,
      totalLaps: this.mode?.laps || 0,
    };
  }

  // ---------------------------------------------------------------- render
  render() {
    if (!this.renderer || !this.scene || !this.camera) return;
    if (this._contextLost) return;
    try {
      // Depth pre-pass feeding soft-particle fading to every volumetric cone
      // (MED/HIGH only; LOW has volumetrics off and skips the pass entirely).
      renderVolumetricDepth(this.renderer, this.scene, this.camera, !!(this.preset && this.preset.volumetric > 0));
      if (this.postFX) this.postFX.render(this.time);
      else this.renderer.render(this.scene, this.camera);
    } catch (err) {
      // A broken post pipeline must never black-screen the game: fall back to
      // direct rendering once and report the failure.
      console.warn('[Engine] render failed, disabling PostFX:', err?.message || err);
      try {
        this.postFX?.dispose?.();
      } catch {
        /* ignore */
      }
      this.postFX = null;
      this.renderer.render(this.scene, this.camera);
    }
  }

  dispose() {
    this._disposed = true;
    window.removeEventListener('resize', this._onWindowResize);
    window.removeEventListener('orientationchange', this._onWindowResize);
    window.removeEventListener('blur', this._onWindowBlur);
    window.removeEventListener('focus', this._onWindowFocus);
    document.removeEventListener('visibilitychange', this._onVisibility);
    this.renderer?.domElement?.removeEventListener('webglcontextlost', this._onContextLost);
    this.renderer?.domElement?.removeEventListener('webglcontextrestored', this._onContextRestored);
    this._endMode();
    this.input?.dispose?.();
    this.audio?.dispose?.();
    this.postFX?.dispose?.();
    this.city?.dispose?.();
    this.trafficFleet?.dispose?.();
    this.sky?.dispose?.();
    this.track?.dispose?.();
    this.particles?.dispose?.();
    disposeVolumetricDepth();
    this.envRT?.dispose?.();
    this.renderer?.dispose?.();
  }
}

// Re-export a couple of helpers used by tooling / tests.
export { damp };
