// Quality presets + FPS monitor / automatic quality scaler.
// Every visual upgrade in the project reads from these presets.
export const QUALITY_ORDER = ['low', 'medium', 'high'];

export const QUALITY_PRESETS = {
  low: {
    label: 'LOW',
    maxPixelRatio: 0.8,
    bloom: false,
    bloomStrength: 0,
    bloomRadius: 0.3,
    bloomThreshold: 0.9,
    fxaa: false,
    reflection: false,
    reflectionSize: 192,
    reflectionInterval: 0,
    volumetric: 0, // 0 = off, 1 = headlights + tunnel, 2 = + lamp cones + god rays
    godRays: false,
    lampCones: false,
    drawDistance: 175,
    fogNear: 28,
    trafficMax: 12,
    chunksAhead: 3,
    bloomEveryFrame: false,
  },
  medium: {
    label: 'MED',
    maxPixelRatio: 1.2,
    bloom: true,
    // Perceptual calibration: bloom should make lamps / neon / brake lights
    // flare, never veil the whole frame. Threshold sits just above the lit
    // window facades (~1.0–1.1 HDR) and below lamp/neon strips (2.5–4 HDR).
    bloomStrength: 0.34,
    bloomRadius: 0.42,
    bloomThreshold: 1.12,
    fxaa: true,
    reflection: true,
    reflectionSize: 256, // half of HIGH's 512 (half-res mirror), throttled below
    reflectionInterval: 2, // render planar reflection every 2nd frame
    volumetric: 1,
    godRays: false,
    lampCones: true,
    drawDistance: 265,
    fogNear: 42,
    trafficMax: 19,
    chunksAhead: 4,
    bloomEveryFrame: true,
  },
  high: {
    label: 'HIGH',
    maxPixelRatio: 1.75,
    bloom: true,
    bloomStrength: 0.42,
    bloomRadius: 0.46,
    bloomThreshold: 1.15,
    fxaa: true,
    reflection: true,
    reflectionSize: 512,
    reflectionInterval: 1,
    volumetric: 2,
    godRays: true,
    lampCones: true,
    drawDistance: 390,
    fogNear: 55,
    trafficMax: 27,
    chunksAhead: 6,
    bloomEveryFrame: true,
  },
};

export class QualityManager {
  constructor(engine) {
    this.engine = engine;
    this.level = 'medium';
    this.auto = true;
    this.fps = 0; // smoothed FPS (0 until the first real sampling window completes)
    this.rawFps = 0;
    this.fpsReady = false; // true once at least one 0.5 s sample window has been measured
    this.reason = 'boot';
    this._frames = 0;
    this._time = 0;
    this._lowStreak = 0;
    this._highStreak = 0;
    this._cooldown = 3; // seconds before auto-scaler may change preset
    this.upgradesAllowed = true;
  }

  get preset() {
    return QUALITY_PRESETS[this.level];
  }

  /** Apply a preset on boot from saved settings without forcing manual mode. */
  boot(savedLevel, savedAuto) {
    this.level = QUALITY_PRESETS[savedLevel] ? savedLevel : 'medium';
    this.auto = savedAuto !== false;
    this.engine.applyQuality(this.level, this.auto ? 'auto-boot' : 'saved');
    this._cooldown = 4;
  }

  /** Manual selection locks the preset. */
  setManual(level) {
    if (!QUALITY_PRESETS[level]) return;
    this.level = level;
    this.auto = false;
    this._cooldown = 6;
    this._lowStreak = 0;
    this._highStreak = 0;
    this.engine.applyQuality(level, 'manual');
    this.engine.garage.settings.quality = level;
    this.engine.garage.settings.autoQuality = false;
    this.engine.garage.save(this.engine.bridge);
    this.engine.ui?.onQualityChanged();
  }

  setAuto(enabled = true) {
    this.auto = !!enabled;
    this._cooldown = 4;
    this._lowStreak = 0;
    this._highStreak = 0;
    this.engine.garage.settings.autoQuality = this.auto;
    this.engine.garage.save(this.engine.bridge);
    this.engine.ui?.onQualityChanged();
  }

  /** Cycles LOW → MED → HIGH → AUTO (auto keeps current level, unlocked). */
  cycle() {
    if (this.auto) {
      this.setManual('low');
    } else if (this.level === 'low') {
      this.setManual('medium');
    } else if (this.level === 'medium') {
      this.setManual('high');
    } else {
      this.setAuto(true);
    }
  }

  _applyAuto(level, reason) {
    this.level = level;
    this._cooldown = 8; // hysteresis window after automatic change
    this._lowStreak = 0;
    this._highStreak = 0;
    this.reason = reason;
    this.engine.garage.settings.quality = level;
    this.engine.applyQuality(level, reason);
    this.engine.ui?.onQualityChanged();
  }

  /** Called once per rendered frame with real elapsed time. */
  sample(realDt) {
    if (!(realDt > 0) || realDt > 1.0) return; // ignore tab-switch spikes (>= 1 s)
    this._frames++;
    this._time += realDt;
    if (this._time < 0.5) return;
    this.rawFps = this._frames / this._time;
    // First window seeds the average so the readout never invents a fake 60.
    this.fps = this.fpsReady ? this.fps * 0.55 + this.rawFps * 0.45 : this.rawFps;
    this.fpsReady = true;
    this._frames = 0;
    this._time = 0;
    if (!this.auto) return;
    this._cooldown -= 0.5;
    if (this._cooldown > 0) return;

    const fps = this.rawFps;
    if (fps < 29) {
      this._lowStreak++;
      this._highStreak = 0;
    } else if (fps > 52) {
      this._highStreak++;
      this._lowStreak = 0;
    } else {
      this._lowStreak = 0;
      this._highStreak = 0;
    }

    if (this._lowStreak >= 2) {
      if (this.level === 'high') this._applyAuto('medium', 'auto-down');
      else if (this.level === 'medium') this._applyAuto('low', 'auto-down');
      else this._lowStreak = 0;
    } else if (this._highStreak >= 10) {
      if (this.level === 'low') this._applyAuto('medium', 'auto-up');
      else if (this.level === 'medium') this._applyAuto('high', 'auto-up');
      else this._highStreak = 0;
    }
  }

  get statusLabel() {
    return `${this.auto ? 'AUTO' : 'MANUAL'} · ${this.preset.label}`;
  }
}
