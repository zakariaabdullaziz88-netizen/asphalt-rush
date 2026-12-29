// Procedural Web Audio engine + SFX. Zero audio assets: everything is
// synthesized with oscillators, filtered noise and envelopes.
// AudioContext is created lazily on the first user gesture and cleanly
// suspended on pause / hidden tab / ad playback.
import { clamp } from '../game/constants.js';

const MASTER_LEVEL = 0.62;

// Four-bar Am–F–C–G progression: sub-bass roots (Hz) + chord voicings.
const MUSIC_PROGRESSION = [
  { root: 55.0, chord: [220.0, 261.63, 329.63] }, // Am
  { root: 43.65, chord: [174.61, 220.0, 261.63] }, // F
  { root: 65.41, chord: [261.63, 329.63, 392.0] }, // C
  { root: 49.0, chord: [196.0, 246.94, 293.66] }, // G
];
const MUSIC_ARP = [0, 2, 1, 2, 0, 1, 2, 1, 0, 2, 1, 2, 0, 1, 2, 1];

export class AudioManager {
  constructor() {
    this.ctx = null;
    this.ready = false;
    this.muted = false;
    this.paused = false;
    this.platformMuted = false; // from Playgama audio_state_changed
    this.failed = false;

    // nodes
    this.master = null;
    this.comp = null;
    this.sfxBus = null;
    this.musicBus = null;
    this.noiseBuffer = null;

    // engine chain
    this.engOscA = null;
    this.engOscB = null;
    this.engOscSub = null;
    this.engGain = null;
    this.engFilter = null;
    this.windGain = null;
    this.windFilter = null;
    this.nitroGain = null;
    this.driftGain = null;
    this.nitroOsc = null;
    this.nitroOscGain = null;

    // smoothed params
    this._speed = 0;
    this._throttle = 0;
    this._boost = 0;
    this._drift = 0;
    this._tunnel = 0;
    this._musicNextAt = 0;
    this._musicStep = 0;

    // User-facing bus levels (0..1), persisted by the garage settings.
    this.musicVolume = 0.55;
    this.sfxVolume = 0.85;

    this._lastNearMissAt = 0;
  }

  /** Call from a user gesture (keydown / pointerdown). Idempotent. */
  unlock() {
    if (this.failed) return;
    try {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) {
          this.failed = true;
          return;
        }
        this.ctx = new AC({ latencyHint: 'interactive' });
        this._build();
        this.ready = true;
      }
      if (this.ctx.state === 'suspended' && !this.paused) {
        this.ctx.resume().catch(() => {});
      }
    } catch (err) {
      this.failed = true;
      console.warn('[Audio] unavailable:', err?.message || err);
    }
  }

  _build() {
    const ctx = this.ctx;
    this.master = ctx.createGain();
    this.master.gain.value = this._effectiveVolume();
    this.comp = ctx.createDynamicsCompressor();
    this.comp.threshold.value = -14;
    this.comp.knee.value = 22;
    this.comp.ratio.value = 6;
    this.comp.attack.value = 0.004;
    this.comp.release.value = 0.18;
    this.master.connect(this.comp);
    this.comp.connect(ctx.destination);

    this.sfxBus = ctx.createGain();
    this.sfxBus.gain.value = this.sfxVolume;
    this.sfxBus.connect(this.master);

    // One original procedural racing track on its own music bus. There is only
    // ever a single musicBus + one scheduler (driven from update()).
    this.musicBus = ctx.createGain();
    this.musicBus.gain.value = this.musicVolume * 0.5;
    this.musicBus.connect(this.master);
    this._musicNextAt = ctx.currentTime + 0.08;
    this._musicStep = 0;

    // 2s mono noise buffer reused by wind / nitro / drift / impacts
    const len = Math.floor(ctx.sampleRate * 2);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.04 * white) / 1.04; // brownish noise
      data[i] = white * 0.55 + last * 1.7;
    }
    this.noiseBuffer = buf;

    // ---- engine: three detuned oscillators through a low-pass ----
    this.engFilter = ctx.createBiquadFilter();
    this.engFilter.type = 'lowpass';
    this.engFilter.frequency.value = 420;
    this.engFilter.Q.value = 2.2;
    this.engGain = ctx.createGain();
    this.engGain.gain.value = 0.0;
    this.engFilter.connect(this.engGain);
    this.engGain.connect(this.master);

    const mkOsc = (type, gain, detune) => {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.value = 60;
      o.detune.value = detune;
      const g = ctx.createGain();
      g.gain.value = gain;
      o.connect(g);
      g.connect(this.engFilter);
      o.start();
      return o;
    };
    this.engOscA = mkOsc('sawtooth', 0.5, -7);
    this.engOscB = mkOsc('square', 0.3, 9);
    this.engOscSub = mkOsc('triangle', 0.55, 0);

    // exhaust rumble noise under the engine
    const rumble = this._noiseSource();
    const rumbleFilter = ctx.createBiquadFilter();
    rumbleFilter.type = 'lowpass';
    rumbleFilter.frequency.value = 170;
    const rumbleGain = ctx.createGain();
    rumbleGain.gain.value = 0.16;
    rumble.connect(rumbleFilter);
    rumbleFilter.connect(rumbleGain);
    rumbleGain.connect(this.engGain);

    // ---- wind rush ----
    const wind = this._noiseSource();
    this.windFilter = ctx.createBiquadFilter();
    this.windFilter.type = 'bandpass';
    this.windFilter.frequency.value = 700;
    this.windFilter.Q.value = 0.7;
    this.windGain = ctx.createGain();
    this.windGain.gain.value = 0;
    wind.connect(this.windFilter);
    this.windFilter.connect(this.windGain);
    this.windGain.connect(this.master);

    // ---- nitro jet ----
    const nitro = this._noiseSource();
    const nitroFilter = ctx.createBiquadFilter();
    nitroFilter.type = 'highpass';
    nitroFilter.frequency.value = 900;
    this.nitroGain = ctx.createGain();
    this.nitroGain.gain.value = 0;
    nitro.connect(nitroFilter);
    nitroFilter.connect(this.nitroGain);
    this.nitroGain.connect(this.master);

    this.nitroOsc = ctx.createOscillator();
    this.nitroOsc.type = 'sawtooth';
    this.nitroOsc.frequency.value = 180;
    const nOscFilter = ctx.createBiquadFilter();
    nOscFilter.type = 'bandpass';
    nOscFilter.frequency.value = 760;
    nOscFilter.Q.value = 2.6;
    this.nitroOscGain = ctx.createGain();
    this.nitroOscGain.gain.value = 0;
    this.nitroOsc.connect(nOscFilter);
    nOscFilter.connect(this.nitroOscGain);
    this.nitroOscGain.connect(this.master);
    this.nitroOsc.start();

    // ---- drift tire screech ----
    const drift = this._noiseSource();
    const driftFilter = ctx.createBiquadFilter();
    driftFilter.type = 'bandpass';
    driftFilter.frequency.value = 1750;
    driftFilter.Q.value = 5.5;
    this.driftGain = ctx.createGain();
    this.driftGain.gain.value = 0;
    drift.connect(driftFilter);
    driftFilter.connect(this.driftGain);
    this.driftGain.connect(this.master);
  }

  _noiseSource() {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    src.loopStart = Math.random();
    src.start(0, Math.random() * 1.5);
    return src;
  }

  _effectiveVolume() {
    return (this.muted || this.platformMuted) ? 0 : MASTER_LEVEL;
  }

  _applyVolume() {
    if (!this.ready || !this.master) return;
    try {
      const t = this.ctx.currentTime;
      this.master.gain.setTargetAtTime(this._effectiveVolume(), t, 0.04);
      this.sfxBus?.gain.setTargetAtTime(this.sfxVolume, t, 0.04);
      this.musicBus?.gain.setTargetAtTime(this.musicVolume * 0.5, t, 0.04);
    } catch {
      /* ignore */
    }
  }

  setMuted(muted) {
    this.muted = !!muted;
    this._applyVolume();
  }

  /** Platform-level audio mute (`audio_state_changed`). */
  setPlatformMuted(muted) {
    this.platformMuted = !!muted;
    this._applyVolume();
  }

  /** Music bus volume 0..1 (persisted by the engine's garage settings). */
  setMusicVolume(v) {
    const level = clamp(Number(v), 0, 1);
    if (!Number.isFinite(level)) return;
    this.musicVolume = level;
    this._applyVolume();
  }

  /** SFX bus volume 0..1 (engine, impacts, UI, nitro...). */
  setSfxVolume(v) {
    const level = clamp(Number(v), 0, 1);
    if (!Number.isFinite(level)) return;
    this.sfxVolume = level;
    this._applyVolume();
  }

  /** Pause/resume WebAudio with game state, hidden tab and ads. */
  setPaused(paused) {
    this.paused = !!paused;
    if (!this.ctx) return;
    try {
      if (this.paused) {
        if (this.ctx.state === 'running') this.ctx.suspend().catch(() => {});
      } else if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    } catch {
      /* ignore */
    }
  }

  /**
   * Per-frame engine mix update.
   * @param {{speedNorm:number, rpm?:number, gear?:number, throttle:number, boosting:boolean, drifting:boolean, tunnel:boolean}} p
   */
  update(p) {
    if (!this.ready || !this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    this._scheduleMusic(now);
    const k = 0.06; // smoothing time constant
    const speed = clamp(p.speedNorm || 0, 0, 1.3);
    const throttle = clamp(p.throttle || 0, 0, 1);
    const boost = p.boosting ? 1 : 0;
    const drift = p.drifting ? 1 : 0;
    const tunnel = p.tunnel ? 1 : 0;
    // Real engine RPM (redline-normalised) drives pitch + gear-shift sawtooth;
    // the speed-only fallback stays for callers that do not provide rpm.
    const hasRpm = Number.isFinite(p.rpm) && p.rpm > 0;
    this._speed = speed;
    this._throttle = throttle;
    this._boost = boost;
    try {
      const rpm = hasRpm ? clamp(p.rpm, 0.05, 1.18) : 0.12 + speed * 0.88;
      let baseFreq = 46 + rpm * 195 + boost * 46 + throttle * 12;
      if (hasRpm) {
        // rpm climbs within each gear and snaps back on upshift → audible shifts.
        baseFreq = 40 + rpm * 236 + boost * 34 + throttle * 10;
        this.engOscA.frequency.setTargetAtTime(baseFreq, now, 0.045);
        this.engOscB.frequency.setTargetAtTime(baseFreq * 1.007, now, 0.045);
        this.engOscSub.frequency.setTargetAtTime(baseFreq * 0.5, now, 0.05);
      } else {
        this.engOscA.frequency.setTargetAtTime(baseFreq, now, k);
        this.engOscB.frequency.setTargetAtTime(baseFreq * 1.005, now, k);
        this.engOscSub.frequency.setTargetAtTime(baseFreq * 0.5, now, k);
        // fake gear shifts: sawtooth RPM sweep as speed climbs
        const gearPhase = (rpm * 5.2) % 1;
        const gearFreq = baseFreq * (0.82 + gearPhase * 0.32);
        this.engOscA.frequency.setTargetAtTime(gearFreq, now, 0.035);
        this.engOscB.frequency.setTargetAtTime(gearFreq * 1.006, now, 0.035);
      }
      this.engFilter.frequency.setTargetAtTime((tunnel ? 360 : 480) + rpm * 1500 + boost * 900, now, k);
      this.engGain.gain.setTargetAtTime(0.07 + throttle * 0.062 + speed * 0.045 + (hasRpm ? rpm * 0.02 : 0), now, k);
      this.windGain.gain.setTargetAtTime(speed * speed * (tunnel ? 0.42 : 0.3), now, 0.12);
      this.windFilter.frequency.setTargetAtTime(520 + speed * 1500, now, 0.12);
      this.nitroGain.gain.setTargetAtTime(boost * 0.24, now, 0.05);
      this.nitroOsc.frequency.setTargetAtTime(170 + speed * 140, now, 0.1);
      this.nitroOscGain.gain.setTargetAtTime(boost * 0.07, now, 0.06);
      this.driftGain.gain.setTargetAtTime(drift * (0.05 + speed * 0.06), now, 0.06);
    } catch {
      /* transient param errors must never break the frame */
    }
  }

  // ------------------------------------------------------------- music loop
  // One original, energetic synth-racetrack loop: four-on-the-floor kick, clap,
  // 16th hats, octave bass, plucked arpeggio and a filtered chord pad over a
  // four-bar Am–F–C–G progression. Driven purely by `_musicNextAt` step
  // scheduling, so it never restarts or spawns a second bus.
  _scheduleMusic(now) {
    if (!this.musicBus || !Number.isFinite(now)) return;
    const STEP = 60 / 132 / 4; // 132 BPM, 16th notes
    let scheduled = 0;
    while (this._musicNextAt <= now + 0.12 && scheduled < 8) {
      const at = this._musicNextAt;
      const step = this._musicStep;
      const bar = Math.floor(step / 16);
      const b = step % 16;
      const prog = MUSIC_PROGRESSION[bar % MUSIC_PROGRESSION.length];
      // kick: four on the floor + pickup on alternate bars
      if (b === 0 || b === 4 || b === 8 || b === 12 || (bar % 2 === 1 && b === 14)) {
        this._musicKick(at, b === 0 ? 1 : 0.82);
      }
      // clap / snare on beats 2 and 4
      if (b === 4 || b === 12) this._musicSnare(at, 0.9);
      // hats: accented 8ths, quiet offbeat 16ths
      if (b % 2 === 0) this._musicHat(at, b % 4 === 2 ? 0.95 : 0.55, b % 4 === 2 ? 0.05 : 0.032);
      else this._musicHat(at, 0.35, 0.018);
      // octave-jumping bass on 8ths
      if (b % 2 === 0) {
        const oct = b === 6 || b === 14 ? 2 : 1;
        this._musicBass(prog.root * oct, at, STEP * 1.85, b === 0 ? 0.075 : 0.06);
      }
      // plucked arpeggio
      if (b % 2 === 0 || b === 3 || b === 7 || b === 11 || b === 15) {
        const note = prog.chord[MUSIC_ARP[b % MUSIC_ARP.length] % prog.chord.length] * (b >= 8 ? 2 : 1);
        this._musicPluck(note, at, 0.05);
      }
      // pad swell at each bar start
      if (b === 0) this._musicPad(prog.chord, at, STEP * 16);
      this._musicStep++;
      this._musicNextAt += STEP;
      scheduled++;
    }
    if (this._musicNextAt < now - 0.25) this._musicNextAt = now + 0.05;
  }

  _musicEnvGain(startAt, peak, attack, decayEnd, dest) {
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, startAt);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), startAt + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, decayEnd);
    g.connect(dest);
    return g;
  }

  _musicKick(at, vel = 1) {
    const ctx = this.ctx;
    try {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(155, at);
      osc.frequency.exponentialRampToValueAtTime(44, at + 0.13);
      const g = this._musicEnvGain(at, 0.55 * vel, 0.004, at + 0.24, this.musicBus);
      osc.connect(g);
      osc.start(at);
      osc.stop(at + 0.27);
      // short click transient
      this._musicNoise(at, 0.012, 2600, 0.6, 0.07 * vel, 'bandpass', 0.9);
    } catch {
      /* ignore */
    }
  }

  _musicSnare(at, vel = 1) {
    this._musicNoise(at, 0.16, 1900, 0.8, 0.13 * vel, 'bandpass', 1.1, 520);
    const ctx = this.ctx;
    try {
      const o = ctx.createOscillator();
      o.type = 'triangle';
      o.frequency.setValueAtTime(190, at);
      o.frequency.exponentialRampToValueAtTime(120, at + 0.09);
      const g = this._musicEnvGain(at, 0.09 * vel, 0.003, at + 0.11, this.musicBus);
      o.connect(g);
      o.start(at);
      o.stop(at + 0.13);
    } catch {
      /* ignore */
    }
  }

  _musicHat(at, accent = 1, vol = 0.035) {
    this._musicNoise(at, 0.035, 8200, 1.6, vol * accent, 'highpass', 1.0);
  }

  _musicNoise(at, dur, freq, q, vol, type = 'bandpass', attackMul = 1, endFreq = 0) {
    const ctx = this.ctx;
    if (!ctx || !this.noiseBuffer) return;
    try {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const f = ctx.createBiquadFilter();
      f.type = type;
      f.Q.value = q;
      f.frequency.setValueAtTime(freq, at);
      if (endFreq > 0) f.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), at + dur);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), at + Math.max(0.002, dur * 0.2 * attackMul));
      g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      src.connect(f);
      f.connect(g);
      g.connect(this.musicBus);
      src.start(at, Math.random() * 1.4);
      src.stop(at + dur + 0.02);
    } catch {
      /* ignore */
    }
  }

  _musicBass(freq, at, dur, vol) {
    const ctx = this.ctx;
    if (!(freq > 0)) return;
    try {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, at);
      const sub = ctx.createOscillator();
      sub.type = 'square';
      sub.frequency.setValueAtTime(freq * 0.5, at);
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.Q.value = 5.5;
      f.frequency.setValueAtTime(720, at);
      f.frequency.exponentialRampToValueAtTime(140, at + dur);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(vol, at + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      const subGain = ctx.createGain();
      subGain.gain.value = 0.5;
      osc.connect(f);
      sub.connect(subGain);
      subGain.connect(f);
      f.connect(g);
      g.connect(this.musicBus);
      osc.start(at);
      sub.start(at);
      osc.stop(at + dur + 0.03);
      sub.stop(at + dur + 0.03);
    } catch {
      /* ignore */
    }
  }

  _musicPluck(freq, at, vol) {
    const ctx = this.ctx;
    if (!(freq > 0)) return;
    try {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, at);
      const osc2 = ctx.createOscillator();
      osc2.type = 'sawtooth';
      osc2.frequency.setValueAtTime(freq * 2.003, at);
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.Q.value = 2.2;
      f.frequency.setValueAtTime(3400, at);
      f.frequency.exponentialRampToValueAtTime(900, at + 0.16);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(vol, at + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, at + 0.19);
      const g2 = ctx.createGain();
      g2.gain.value = 0.35;
      osc.connect(f);
      osc2.connect(g2);
      g2.connect(f);
      f.connect(g);
      g.connect(this.musicBus);
      osc.start(at);
      osc2.start(at);
      osc.stop(at + 0.22);
      osc2.stop(at + 0.22);
    } catch {
      /* ignore */
    }
  }

  _musicPad(chord, at, dur) {
    const ctx = this.ctx;
    if (!Array.isArray(chord)) return;
    try {
      const f = ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.Q.value = 0.9;
      f.frequency.setValueAtTime(520, at);
      f.frequency.linearRampToValueAtTime(1150, at + dur * 0.5);
      f.frequency.linearRampToValueAtTime(620, at + dur);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, at);
      g.gain.linearRampToValueAtTime(0.026, at + 0.22);
      g.gain.setValueAtTime(0.026, at + dur - 0.2);
      g.gain.linearRampToValueAtTime(0.0001, at + dur);
      f.connect(g);
      g.connect(this.musicBus);
      for (const note of chord) {
        for (const det of [-5, 6]) {
          const o = ctx.createOscillator();
          o.type = 'sawtooth';
          o.frequency.setValueAtTime(note * 0.5, at);
          o.detune.value = det;
          o.connect(f);
          o.start(at);
          o.stop(at + dur + 0.05);
        }
      }
    } catch {
      /* ignore */
    }
  }

  /** One-shot synthesized sound effects. */
  sfx(name, opts = {}) {
    if (!this.ready || !this.ctx || this.ctx.state !== 'running' || this._effectiveVolume() <= 0) return;
    try {
      const ctx = this.ctx;
      const now = ctx.currentTime + 0.005;
      const out = this.sfxBus;
      switch (name) {
        case 'click': {
          this._tone('triangle', 620, 0.055, 0.11, out, now, 880);
          break;
        }
        case 'buy': {
          this._tone('triangle', 660, 0.08, 0.14, out, now, 660);
          this._tone('triangle', 990, 0.16, 0.13, out, now + 0.075, 990);
          break;
        }
        case 'error': {
          this._tone('sawtooth', 180, 0.16, 0.1, out, now, 120);
          break;
        }
        case 'wall':
        case 'bump': {
          const v = clamp(opts.strength ?? 0.6, 0.15, 1);
          this._noiseBurst(0.09, 420, 0.9, 0.22 * v, out, now);
          this._tone('sine', 95, 0.12, 0.24 * v, out, now, 48);
          break;
        }
        case 'land': {
          const s = clamp(opts.strength ?? 5, 1, 12) / 12;
          this._noiseBurst(0.12, 280, 0.8, 0.3 * s + 0.08, out, now);
          this._tone('sine', 86, 0.16, 0.3 * s + 0.08, out, now, 42);
          break;
        }
        case 'nearmiss': {
          this._noiseBurst(0.3, 1300, 2.0, 0.16, out, now, 3400, true);
          this._tone('triangle', 1320, 0.1, 0.07, out, now + 0.07, 1760);
          break;
        }
        case 'takedown': {
          this._noiseBurst(0.36, 900, 0.9, 0.34, out, now, 220);
          this._tone('square', 190, 0.22, 0.16, out, now, 70);
          this._tone('sawtooth', 300, 0.26, 0.11, out, now + 0.03, 900);
          break;
        }
        case 'crash': {
          this._noiseBurst(0.8, 520, 0.6, 0.5, out, now, 130);
          this._tone('sine', 110, 0.55, 0.42, out, now, 32);
          this._tone('sawtooth', 140, 0.4, 0.16, out, now, 46);
          break;
        }
        case 'nitro':
        case 'boostpad': {
          this._noiseBurst(0.5, 700, 1.4, 0.2, out, now, 3600, true);
          this._tone('sawtooth', 180, 0.45, 0.13, out, now, 760);
          this._tone('triangle', 520, 0.28, 0.09, out, now + 0.05, 1180);
          break;
        }
        case 'driftBank': {
          this._tone('triangle', 520, 0.14, 0.1, out, now, 880);
          break;
        }
        case 'shift': {
          const up = opts.up !== false;
          this._noiseBurst(0.055, up ? 1500 : 1150, 1.5, 0.075, out, now, up ? 520 : 760);
          this._tone('triangle', up ? 250 : 195, 0.06, 0.045, out, now, up ? 160 : 150);
          break;
        }
        case 'gear': {
          this._noiseBurst(0.065, 620, 1.6, 0.11, out, now, 240);
          this._tone('square', 120, 0.07, 0.055, out, now, 88);
          break;
        }
        case 'countdown': {
          this._tone('square', 440, 0.16, 0.13, out, now, 440);
          break;
        }
        case 'go': {
          this._tone('square', 880, 0.5, 0.15, out, now, 880);
          this._tone('triangle', 1320, 0.5, 0.08, out, now, 1320);
          break;
        }
        case 'lap': {
          this._tone('triangle', 784, 0.14, 0.12, out, now, 784);
          this._tone('triangle', 1175, 0.24, 0.12, out, now + 0.12, 1175);
          break;
        }
        case 'finish': {
          const notes = [523, 659, 784, 1047, 1319];
          notes.forEach((f, i) => this._tone('triangle', f, 0.32, 0.12, out, now + i * 0.11, f));
          this._tone('sawtooth', 262, 0.6, 0.06, out, now, 262);
          break;
        }
        default:
          break;
      }
    } catch {
      /* ignore */
    }
  }

  _tone(type, freq, dur, vol, dest, startAt, endFreq) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startAt);
    if (endFreq && endFreq !== freq) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), startAt + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, startAt);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), startAt + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, startAt + dur);
    osc.connect(g);
    g.connect(dest);
    osc.start(startAt);
    osc.stop(startAt + dur + 0.03);
  }

  _noiseBurst(dur, filterFreq, q, vol, dest, startAt, endFreq, rising = false) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.Q.value = q;
    f.frequency.setValueAtTime(filterFreq, startAt);
    if (endFreq) f.frequency.exponentialRampToValueAtTime(Math.max(30, endFreq), startAt + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, startAt);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), startAt + (rising ? dur * 0.25 : 0.01));
    g.gain.exponentialRampToValueAtTime(0.0001, startAt + dur);
    src.connect(f);
    f.connect(g);
    g.connect(dest);
    src.start(startAt, Math.random() * 1.2);
    src.stop(startAt + dur + 0.05);
  }

  /**
   * Rebuild the Web Audio graph after a WebGL context restore (or an audio
   * graph interruption). The old context is closed, every node reference is
   * dropped and a fresh graph is created; the next user gesture re-unlocks it
   * if the browser's autoplay policy parked it in "suspended".
   */
  reinitAfterContextRestore() {
    const had = !!this.ctx;
    try {
      this.ctx?.close?.();
    } catch {
      /* ignore */
    }
    this.ctx = null;
    this.ready = false;
    this.master = null;
    this.comp = null;
    this.sfxBus = null;
    this.musicBus = null;
    this.noiseBuffer = null;
    this.engOscA = null;
    this.engOscB = null;
    this.engOscSub = null;
    this.engGain = null;
    this.engFilter = null;
    this.windGain = null;
    this.windFilter = null;
    this.nitroGain = null;
    this.driftGain = null;
    this.nitroOsc = null;
    this.nitroOscGain = null;
    this._speed = 0;
    this._throttle = 0;
    this._boost = 0;
    this._drift = 0;
    this._tunnel = 0;
    this._musicNextAt = 0;
    this._musicStep = 0;
    if (!had || this.failed) return;
    this.failed = false;
    this.unlock();
    // Keep the freshly built graph aligned with the pause state (the engine
    // resumes right after this call, which lifts the suspend).
    this.setPaused(this.paused);
  }

  dispose() {
    try {
      this.ctx?.close?.();
    } catch {
      /* ignore */
    }
    this.ctx = null;
    this.ready = false;
    this.master = null;
    this.comp = null;
    this.sfxBus = null;
    this.musicBus = null;
    this.noiseBuffer = null;
  }
}
