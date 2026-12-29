// DOM HUD, garage menu, pause / results overlays, radar, toasts and banners.
// All DOM lives in index.html; this class only binds and updates it.
import {
  CARS, UPGRADE_TRACKS, MAX_UPGRADE_LEVEL, getCar, topSpeedKmh, upgradeCost,
  PAINT_COLORS, getPaintColor,
} from '../data/cars.js';
import { MAPS, getMap } from '../data/maps.js';
import { clamp } from '../game/constants.js';
import { createShowroom } from '../render/showroom.js';

const $ = (id) => document.getElementById(id);

const fmtInt = (n) => Math.round(Number(n) || 0).toLocaleString('en-US');
const fmtTime = (t) => {
  if (t == null || !Number.isFinite(t)) return '-:--.--';
  const m = Math.floor(t / 60);
  const s = t - m * 60;
  return `${m}:${s < 10 ? '0' : ''}${s.toFixed(2)}`;
};
const COMBO_WINDOW = 3.6;
const COMBO_LABELS = ['', '', 'COMBO', 'NICE RUN', 'HOT STREAK', 'UNSTOPPABLE', 'LEGENDARY'];

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text != null) node.textContent = text;
  return node;
}

export class UI {
  constructor(engine) {
    this.engine = engine;
    this.viewCarId = engine.garage.selectedCarId;
    this.viewMapId = engine.garage.settings.selectedMapId || 'city';
    this._bannerRef = null;
    this._standingsSig = '';
    this._bodyState = '';
    this._speedArcLen = 0;
    this._lastBannerShown = false;
    this._lastRewardKey = '';
    this._fpsText = '-- FPS';
    this._fpsTimer = 0;
    this._fpsNextAt = 0;

    this.el = {
      hud: $('hud'),
      hudLeft: $('hudLeft'),
      raceInfo: $('raceInfo'),
      endlessInfo: $('endlessInfo'),
      riPos: $('riPos'),
      riTotal: $('riTotal'),
      riLap: $('riLap'),
      riTime: $('riTime'),
      riLast: $('riLast'),
      riBest: $('riBest'),
      riMp: $('riMp'),
      enScore: $('enScore'),
      enDist: $('enDist'),
      enTd: $('enTd'),
      enNm: $('enNm'),
      standings: $('standings'),
      standingsList: $('standingsList'),
      banner: $('banner'),
      bannerText: $('bannerText'),
      bannerSub: $('bannerSub'),
      combo: $('combo'),
      comboLabel: $('comboLabel'),
      comboMult: $('comboMult'),
      comboBarFill: $('comboBarFill'),
      minimap: $('minimap'),
      speedo: $('speedo'),
      speedArc: $('speedArc'),
      speedVal: $('speedVal'),
      gearVal: $('gearVal'),
      gearBox: $('gearBox'),
      nitroWrap: $('nitroWrap'),
      nitroFill: $('nitroFill'),
      nitroLbl: $('nitroLbl'),
      touch: $('touch'),

      topbar: $('topbar'),
      chipQuality: $('chipQuality'),
      chipFps: $('chipFps'),
      btnMute: $('btnMute'),
      btnFullscreen: $('btnFullscreen'),
      btnQuality: $('btnQuality'),
      btnPause: $('btnPause'),

      menu: $('menu'),
      btnEndless: $('btnEndless'),
      btnRace: $('btnRace'),
      records: $('records'),
      mapList: $('mapList'),
      platformNote: $('platformNote'),
      credits: $('credits'),
      carName: $('carName'),
      carClass: $('carClass'),
      carList: $('carList'),
      carTagline: $('carTagline'),
      carStats: $('carStats'),
      carUpgrades: $('carUpgrades'),
      btnCarAction: $('btnCarAction'),

      pause: $('pause'),
      btnResume: $('btnResume'),
      btnRestart: $('btnRestart'),
      btnQuit: $('btnQuit'),
      qualitySeg: $('qualitySeg'),
      musicVol: $('musicVol'),
      sfxVol: $('sfxVol'),
      musicVolMenu: $('musicVolMenu'),
      sfxVolMenu: $('sfxVolMenu'),

      results: $('results'),
      resKicker: $('resKicker'),
      resTitle: $('resTitle'),
      resSub: $('resSub'),
      resStats: $('resStats'),
      resStandings: $('resStandings'),
      resReward: $('resReward'),
      resBonusRow: $('resBonusRow'),
      resBonus: $('resBonus'),
      btnRewardAd: $('btnRewardAd'),
      btnRetry: $('btnRetry'),
      btnToGarage: $('btnToGarage'),

      context: $('context'),
      loading: $('loading'),
      loadingSpinner: $('loadingSpinner'),
      loadingText: $('loadingText'),
      btnReload: $('btnReload'),
      toasts: $('toasts'),

      // showroom
      showroom: $('showroom'),
      showroomContainer: $('showroomContainer'),
      btnShowroomClose: $('btnShowroomClose'),
      btnShowroomRotate: $('btnShowroomRotate'),
      btnShowroomFront: $('btnShowroomFront'),
      btnShowroomRear: $('btnShowroomRear'),
      showroomCarName: $('showroomCarName'),
      showroomCarManufacturer: $('showroomCarManufacturer'),
      showroomCarStatus: $('showroomCarStatus'),

      // purchase confirm
      purchaseConfirm: $('purchaseConfirm'),
      pcTitle: $('pcTitle'),
      pcCarName: $('pcCarName'),
      pcCarPrice: $('pcCarPrice'),
      pcCarCredits: $('pcCarCredits'),
      pcBtnCancel: $('pcBtnCancel'),
      pcBtnConfirm: $('pcBtnConfirm'),
      pcError: $('pcError'),
    };

    this._showroom = null;
    this._pendingPurchase = null; // { carId, car }
    this._showroomDrag = { active: false, lastX: 0 };

    this._initSpeedo();
    this._initMinimap();
    this._initTouch();
    this._bind();
    this._buildCarCards();
    this._buildMapCards();
    this._initShowroom();
    this.refreshGarage();
  }

  // ------------------------------------------------------------------ setup
  _initSpeedo() {
    const arc = this.el.speedArc;
    if (!arc) return;
    let len = 245; // π * 78 (r = 78 top semicircle)
    try {
      const l = arc.getTotalLength();
      if (Number.isFinite(l) && l > 10) len = l;
    } catch {
      /* keep analytic fallback */
    }
    this._speedArcLen = len;
    arc.style.strokeDasharray = `${len} ${len}`;
    arc.style.strokeDashoffset = String(len);
  }

  _initMinimap() {
    const cvs = this.el.minimap;
    if (!cvs) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cvs.width = Math.round(132 * dpr);
    cvs.height = Math.round(180 * dpr);
    const ctx = cvs.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this._mm = ctx;
    this._mmDpr = dpr;

    // Heavy blur backdrop on the minimap cost nothing in CSS; keep crisp lines.
  }

  _initTouch() {
    // Start with touch pads only on true touch-first devices (coarse pointer,
    // no hover). On hybrid laptops / desktop browsers the pads stay hidden and
    // follow the last input method: a real touch reveals them, any key or mouse
    // press hides them again.
    let coarse = false;
    let noHover = false;
    try {
      coarse = window.matchMedia('(pointer: coarse)').matches;
      noHover = window.matchMedia('(hover: none)').matches;
    } catch {
      coarse = false;
      noHover = false;
    }
    const setTouch = (on) => document.body.classList.toggle('is-touch', !!on);
    if (coarse && noHover) setTouch(true);
    window.addEventListener('touchstart', () => setTouch(true), { passive: true });
    window.addEventListener('keydown', () => setTouch(false), { passive: true });
    window.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' || e.pointerType === 'pen') setTouch(false);
    }, { passive: true });
  }

  _initShowroom() {
    const container = this.el.showroomContainer;
    if (!container) return;
    this._showroom = createShowroom(container);
  }

  showShowroom(carId) {
    const car = getCar(carId);
    if (!car || !this.el.showroom) return;
    this.viewCarId = carId;
    if (this._showroom) this._showroom.loadCar(car, this.engine.garage.getPaint(car.id));
    if (this.el.showroomCarName) this.el.showroomCarName.textContent = car.model;
    if (this.el.showroomCarManufacturer) this.el.showroomCarManufacturer.textContent = `ASPHALT RUSH · ${car.category}`;
    const unlocked = this.engine.garage.isUnlocked(car.id);
    if (this.el.showroomCarStatus) {
      this.el.showroomCarStatus.textContent = unlocked ? 'SELECT TO RACE' : '🔒 UNLOCK TO RACE';
      this.el.showroomCarStatus.style.color = unlocked ? '#22d3ee' : '#ffd166';
    }
    this.el.showroom.classList.remove('hidden');
    if (this._showroom) this._showroom.setAutoRotate(true);
    document.body.style.overflow = 'hidden';
  }

  hideShowroom() {
    if (this.el.showroom) this.el.showroom.classList.add('hidden');
    document.body.style.overflow = '';
    if (this._showroom) this._showroom.setAutoRotate(false);
  }

  // ----------------------------------------------------------- purchase confirm
  showPurchaseConfirm(carId) {
    const car = getCar(carId);
    if (!car) return;
    const garage = this.engine.garage;
    const cost = car.unlockCost;
    const canAfford = garage.credits >= cost;
    this._pendingPurchase = { carId, car };
    if (this.el.pcTitle) this.el.pcTitle.textContent = cost === 0 ? 'UNLOCK VEHICLE' : 'PURCHASE VEHICLE';
    if (this.el.pcCarName) this.el.pcCarName.textContent = `${car.manufacturer} ${car.model}`;
    if (this.el.pcCarPrice) this.el.pcCarPrice.textContent = cost > 0 ? `Price: ${cost.toLocaleString()} CR` : 'Free';
    if (this.el.pcCarCredits) this.el.pcCarCredits.textContent = `Your credits: ${garage.credits.toLocaleString()} CR`;
    if (this.el.pcError) {
      this.el.pcError.style.display = 'none';
      this.el.pcError.textContent = '';
    }
    const confirmBtn = this.el.pcBtnConfirm;
    if (confirmBtn) {
      confirmBtn.disabled = !canAfford;
      confirmBtn.textContent = canAfford ? 'PURCHASE' : 'NOT ENOUGH CREDITS';
    }
    this.el.purchaseConfirm?.classList.remove('hidden');
  }

  hidePurchaseConfirm() {
    this.el.purchaseConfirm?.classList.add('hidden');
    this._pendingPurchase = null;
  }

  confirmPurchase() {
    if (!this._pendingPurchase) return;
    const { carId, car } = this._pendingPurchase;
    const garage = this.engine.garage;
    if (garage.credits < car.unlockCost) {
      if (this.el.pcError) {
        this.el.pcError.textContent = 'Not enough credits to purchase this vehicle.';
        this.el.pcError.style.display = 'block';
      }
      return;
    }
    this.hidePurchaseConfirm();
    this.engine.audio?.sfx('buy');
    const ok = this.engine.tryUnlockCar(carId);
    if (ok) {
      this.engine.ui?.toast?.(`${car.model.toUpperCase()} UNLOCKED`, 'good');
      // Select the newly purchased car
      this.engine.selectCar(carId);
    }
  }

  _bind() {
    const engine = this.engine;
    const on = (node, fn) => node?.addEventListener('click', (e) => {
      e.preventDefault();
      engine.unlockAudio();
      fn(e);
    });

    on(this.el.btnEndless, () => engine.startMode('endless'));
    on(this.el.btnRace, () => engine.startMode('race'));
    on(this.el.btnMute, () => engine.toggleMute());
    on(this.el.btnFullscreen, () => engine.toggleFullscreen());
    on(this.el.btnQuality, () => engine.cycleQuality());
    on(this.el.btnPause, () => engine.toggleUserPause());

    on(this.el.btnResume, () => {
      engine.resume('user');
      engine.audio?.sfx('click');
    });
    on(this.el.btnRestart, () => engine.restart());
    on(this.el.btnQuit, () => engine.exitToMenu());
    on(this.el.btnRetry, () => engine.restart());
    on(this.el.btnToGarage, () => engine.exitToMenu());
    on(this.el.btnRewardAd, () => engine.claimRewardedBonus());
    on(this.el.btnReload, () => window.location.reload());

    on(this.el.btnCarAction, () => {
      const id = this.viewCarId;
      const garage = this.engine.garage;
      if (garage.isUnlocked(id)) {
        this.engine.selectCar(id);
      } else {
        this.showPurchaseConfirm(id);
      }
    });

    // Map selection is rendered in _buildMapCards; clicks are bound there.

    for (const btn of this.el.qualitySeg?.querySelectorAll('button') || []) {
      on(btn, () => {
        const q = btn.dataset.q;
        if (q === 'auto') engine.setAutoQuality(true);
        else engine.setQualityLevel(q, false);
      });
    }

    // Music / SFX bus sliders (pause panel + garage menu).
    const bindVol = (node, fn) => {
      if (!node) return;
      node.addEventListener('input', () => {
        engine.unlockAudio();
        fn(Number(node.value) / 100);
      });
    };
    bindVol(this.el.musicVol, (v) => engine.setMusicVolume(v));
    bindVol(this.el.sfxVol, (v) => engine.setSfxVolume(v));
    bindVol(this.el.musicVolMenu, (v) => engine.setMusicVolume(v));
    bindVol(this.el.sfxVolMenu, (v) => engine.setSfxVolume(v));

    // Purchase confirm bindings
    on(this.el.pcBtnCancel, () => this.hidePurchaseConfirm());
    on(this.el.pcBtnConfirm, () => this.confirmPurchase());

    // Showroom bindings
    on(this.el.btnShowroomClose, () => this.hideShowroom());
    on(this.el.btnShowroomRotate, () => {
      if (this._showroom) {
        this._showroom.setAutoRotate(!this._showroom.autoRotate);
        this.el.btnShowroomRotate.textContent = this._showroom.autoRotate ? '↻' : '↺';
      }
    });
    on(this.el.btnShowroomFront, () => {
      if (this._showroom) this._showroom.setOrbitAngle(0);
    });
    on(this.el.btnShowroomRear, () => {
      if (this._showroom) this._showroom.setOrbitAngle(Math.PI);
    });

    // Showroom drag-to-rotate + scroll-to-zoom
    const sc = this.el.showroomContainer;
    if (sc) {
      sc.addEventListener('pointerdown', (e) => {
        this._showroomDrag.active = true;
        this._showroomDrag.lastX = e.clientX;
        sc.setPointerCapture?.(e.pointerId);
      }, { passive: false });
      sc.addEventListener('pointermove', (e) => {
        if (!this._showroomDrag.active || !this._showroom) return;
        const dx = e.clientX - this._showroomDrag.lastX;
        this._showroomDrag.lastX = e.clientX;
        this._showroom.orbitBy(dx);
      }, { passive: false });
      sc.addEventListener('pointerup', () => { this._showroomDrag.active = false; }, { passive: false });
      sc.addEventListener('pointercancel', () => { this._showroomDrag.active = false; }, { passive: false });
      sc.addEventListener('wheel', (e) => {
        e.preventDefault();
        if (!this._showroom) return;
        this._showroom.zoomBy(e.deltaY * 0.01);
      }, { passive: false });
    }

    this._onKey = (e) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
      if (e.code === 'KeyM') engine.toggleMute();
      else if (e.code === 'KeyF') engine.toggleFullscreen();
      else if (e.code === 'KeyG') engine.cycleQuality();
    };
    window.addEventListener('keydown', this._onKey);
  }

  dispose() {
    window.removeEventListener('keydown', this._onKey);
    this._showroom?.dispose?.();
  }

  // -------------------------------------------------------------- lifecycle
  hideLoading() {
    this.el.loading?.classList.add('hidden');
    document.body.dataset.state = 'menu';
  }

  showFatal(message) {
    const box = this.el.loading;
    if (!box) return;
    box.classList.remove('hidden');
    box.classList.add('error');
    this.el.loadingSpinner?.classList.add('hidden');
    if (this.el.loadingText) this.el.loadingText.textContent = message;
    this.el.btnReload?.classList.remove('hidden');
  }

  setLoadingText(text) {
    if (this.el.loadingText) this.el.loadingText.textContent = text;
  }

  showMenu(show) {
    this.el.menu?.classList.toggle('hidden', !show);
    if (!show) this.hideShowroom();
    if (show) {
      this.viewCarId = this.engine.garage.selectedCarId;
      this._bannerRef = null;
      this._lastBannerShown = false;
      this.el.banner?.classList.remove('show');
      this._resetRunHud();
      this.refreshGarage();
    } else {
      this.viewCarId = this.engine.garage.selectedCarId;
    }
  }

  /** Clear every run-scoped HUD field so a restart / mode switch / menu return never shows stale numbers. */
  _resetRunHud() {
    const set = (node, text) => {
      if (node) node.textContent = text;
    };
    set(this.el.riPos, '1');
    set(this.el.riLap, '1/3');
    set(this.el.riTime, '-:--.--');
    set(this.el.riLast, '-:--.--');
    set(this.el.riBest, '-:--.--');
    set(this.el.riMp, '');
    this.el.riMp?.classList.add('hidden');
    set(this.el.enScore, '0');
    set(this.el.enDist, '0 m');
    set(this.el.enTd, '0');
    set(this.el.enNm, '0');
    set(this.el.comboMult, '×1');
    set(this.el.comboLabel, 'COMBO');
    this.el.combo?.classList.add('hidden');
    this.el.standingsList && (this.el.standingsList.innerHTML = '');
    this._standingsSig = '';
  }

  showPause(show) {
    this.el.pause?.classList.toggle('hidden', !show);
    if (show) {
      this.onQualityChanged();
      this.onVolumeChanged();
    }
  }

  setContextLost(lost) {
    this.el.context?.classList.toggle('hidden', !lost);
    if (lost) {
      this.el.pause?.classList.add('hidden');
    } else if (this.engine.state === 'playing' && this.engine.paused) {
      this.el.pause?.classList.remove('hidden');
    }
  }

  onModeStart(modeKey) {
    this.viewCarId = this.engine.garage.selectedCarId;
    this._bannerRef = null;
    this._lastBannerShown = false;
    this.el.banner?.classList.remove('show');
    // Full reset: position, lap, timers, score, distance, takedowns, near misses, combo.
    this._resetRunHud();
    void modeKey;
  }

  // ------------------------------------------------------------ notifications
  toast(text, kind = 'info') {
    const wrap = this.el.toasts;
    if (!wrap) return;
    const cls = kind === 'good' ? 'good' : kind === 'warn' ? 'warn' : '';
    const node = el('div', `toast ${cls}`.trim(), text);
    wrap.appendChild(node);
    while (wrap.children.length > 3) wrap.firstChild?.remove();
    setTimeout(() => {
      node.classList.add('out');
      setTimeout(() => node.remove(), 340);
    }, 1900);
  }

  // -------------------------------------------------------------- button state
  onMuteChanged(muted) {
    const btn = this.el.btnMute;
    if (!btn) return;
    const m = !!muted;
    btn.textContent = m ? '🔇' : '🔊';
    btn.classList.toggle('muted', m);
    btn.setAttribute('aria-pressed', m ? 'true' : 'false');
    btn.title = m ? 'Unmute (M)' : 'Mute (M)';
  }

  onQualityChanged() {
    const q = this.engine.quality;
    const level = this.engine.qualityLevel || q.level;
    if (this.el.chipQuality) this.el.chipQuality.textContent = q.statusLabel;
    for (const btn of this.el.qualitySeg?.querySelectorAll('button') || []) {
      const k = btn.dataset.q;
      const active = k === 'auto' ? q.auto : (!q.auto && k === level);
      btn.classList.toggle('active', active);
    }
  }

  /** Sync both slider pairs (pause panel + menu) with the saved audio settings. */
  onVolumeChanged() {
    const s = this.engine.garage.settings || {};
    const music = String(Math.round(clamp(Number(s.musicVolume ?? 0.55), 0, 1) * 100));
    const sfx = String(Math.round(clamp(Number(s.sfxVolume ?? 0.85), 0, 1) * 100));
    for (const node of [this.el.musicVol, this.el.musicVolMenu]) if (node) node.value = music;
    for (const node of [this.el.sfxVol, this.el.sfxVolMenu]) if (node) node.value = sfx;
  }

  // ------------------------------------------------------------------ garage
  onGarageChanged() {
    this.refreshGarage();
  }

  refreshGarage() {
    if (!this.el.menu) {
      console.warn('[UI] garage refresh: menu element not found');
      return;
    }
    const garage = this.engine.garage;
    if (this.el.credits) this.el.credits.textContent = `${fmtInt(garage.credits)} CR`;

    // platform note
    if (this.el.platformNote) {
      let note = 'Standalone preview · saves stored locally in this browser';
      try {
        const st = this.engine.bridge?.getStatus?.();
        if (st && st.mode === 'playgama') {
          const feats = [];
          if (st.interstitial) feats.push('interstitial ads');
          if (st.rewarded) feats.push('rewarded ads');
          if (st.multiplayer) feats.push('multiplayer');
          note = `Playgama Bridge · ${st.platform}${feats.length ? ' · ' + feats.join(' · ') : ''}`;
        }
      } catch {
        /* keep standalone note */
      }
      this.el.platformNote.textContent = note;
    }

    this._renderRecords();
    this._renderCarCards();
    this._renderCarDetail();
    this._buildMapCards();
    this.onVolumeChanged();
  }

  _renderRecords() {
    const wrap = this.el.records;
    if (!wrap) return;
    const r = this.engine.garage.records || {};
    const rows = [
      ['BEST ENDLESS', r.bestEndlessScore ? `${fmtInt(r.bestEndlessScore)} PTS` : '—'],
      ['FARTHEST RUN', r.bestDistance ? `${fmtInt(r.bestDistance)} M` : '—'],
      ['BEST RACE', r.bestRaceTime ? fmtTime(r.bestRaceTime) : '—'],
      ['BEST LAP', r.bestLap ? fmtTime(r.bestLap) : '—'],
      ['RACES WON', String(r.racesWon || 0)],
      ['RUNS', String(r.runs || 0)],
    ];
    wrap.textContent = '';
    for (const [label, value] of rows) {
      const row = el('div', 'rec');
      row.append(el('span', 'rec-lbl', label), el('b', 'rec-val', value));
      wrap.appendChild(row);
    }
  }

  _buildCarCards() {
    const wrap = this.el.carList;
    if (!wrap) return;
    wrap.textContent = '';
    for (const car of CARS) {
      const card = el('button', 'car-card');
      card.type = 'button';
      card.dataset.car = car.id;
      card.style.setProperty('--c', car.color);
      const name = el('div', 'cc-name', car.model);
      const meta = el('div', 'cc-meta');
      meta.append(el('span', 'cc-category', car.category), el('span', 'cc-lock'));
      card.append(name, meta);
      card.addEventListener('click', () => {
        this.engine.unlockAudio();
        this.showShowroom(car.id);
        this._renderCarDetail();
      });
      wrap.appendChild(card);
    }
  }

  _renderCarCards() {
    const wrap = this.el.carList;
    if (!wrap) return;
    const garage = this.engine.garage;
    for (const card of wrap.children) {
      const id = card.dataset.car;
      const car = getCar(id);
      const unlocked = garage.isUnlocked(id);
      const selected = garage.selectedCarId === id;
      card.classList.toggle('locked', !unlocked);
      card.classList.toggle('sel', this.viewCarId === id);
      card.classList.toggle('equipped', selected);
      card.setAttribute('aria-pressed', selected ? 'true' : 'false');
      const lock = card.querySelector('.cc-lock');
      if (lock) lock.textContent = unlocked ? (selected ? 'EQUIPPED' : 'OWNED') : `🔒 ${fmtInt(car.unlockCost)} CR`;
    }
  }

  _buildMapCards() {
    const wrap = this.el.mapList;
    if (!wrap) return;
    wrap.textContent = '';
    const garage = this.engine.garage;
    const selectedMapId = garage.settings.selectedMapId || 'city';
    for (const map of MAPS) {
      const mapUnlocked = garage.unlockedMaps.has(map.id);
      const isSelected = selectedMapId === map.id;
      const card = el('button', `map-card${isSelected ? ' sel' : ''}${!mapUnlocked ? ' locked' : ''}`);
      card.type = 'button';
      card.dataset.map = map.id;
      const accent = typeof map.accentColor === 'number' ? `#${map.accentColor.toString(16).padStart(6, '0')}` : '#22d3ee';
      card.style.setProperty('--c', accent);
      card.title = map.name;

      const preview = el('div', 'map-preview');
      // Mini circuit diagram drawn from the map's real control polygon.
      if (Array.isArray(map.ctrl) && map.ctrl.length > 2) {
        const NS = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(NS, 'svg');
        svg.setAttribute('viewBox', '0 0 160 74');
        svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
        svg.setAttribute('aria-hidden', 'true');
        const xs = map.ctrl.map((p) => p[0]);
        const zs = map.ctrl.map((p) => p[1]);
        const minX = Math.min(...xs);
        const maxX = Math.max(...xs);
        const minZ = Math.min(...zs);
        const maxZ = Math.max(...zs);
        const span = Math.max(maxX - minX, maxZ - minZ) || 1;
        const pad = 11;
        const scale = (Math.min(160, 74) - pad * 2) / span;
        const ox = (160 - (maxX - minX) * scale) / 2;
        const oy = (74 - (maxZ - minZ) * scale) / 2;
        const pts = map.ctrl.map((p) => [ox + (p[0] - minX) * scale, oy + (p[1] - minZ) * scale]);
        const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ') + ' Z';
        const glow = document.createElementNS(NS, 'path');
        glow.setAttribute('d', d);
        glow.setAttribute('fill', 'none');
        glow.setAttribute('stroke', 'rgba(120,170,255,0.25)');
        glow.setAttribute('stroke-width', '6');
        glow.setAttribute('stroke-linejoin', 'round');
        const line = document.createElementNS(NS, 'path');
        line.setAttribute('d', d);
        line.setAttribute('fill', 'none');
        line.setAttribute('stroke', accent);
        line.setAttribute('stroke-width', '2.2');
        line.setAttribute('stroke-linejoin', 'round');
        line.setAttribute('stroke-linecap', 'round');
        const start = document.createElementNS(NS, 'circle');
        start.setAttribute('cx', pts[0][0].toFixed(1));
        start.setAttribute('cy', pts[0][1].toFixed(1));
        start.setAttribute('r', '3');
        start.setAttribute('fill', '#ffffff');
        svg.append(glow, line, start);
        preview.appendChild(svg);
        preview.classList.add('has-map');
      }
      const name = el('div', 'map-name', map.name);
      const desc = el('div', 'map-desc', map.description);
      const meta = el('div', 'map-meta');
      const costText = !mapUnlocked
        ? `🔒 ${map.unlockCost.toLocaleString()} CR`
        : map.unlockCost > 0 ? 'OWNED' : 'FREE';
      meta.append(el('span', 'map-env', map.environment.toUpperCase()), el('span', 'map-cost', costText));

      card.append(preview, name, desc, meta);
      card.addEventListener('click', () => {
        this.engine.unlockAudio();
        const g = this.engine.garage;
        if (!g.unlockedMaps.has(map.id)) {
          if (g.unlockMap(map.id)) {
            this.engine.audio?.sfx('buy');
            this.engine.ui?.toast?.(`${map.name.toUpperCase()} UNLOCKED`, 'good');
          } else {
            this.engine.audio?.sfx('error');
            this.engine.ui?.toast?.('NOT ENOUGH CREDITS', 'warn');
            return;
          }
        }
        this.viewMapId = map.id;
        this.engine.previewMap?.(map.id);
        this.engine.audio?.sfx('click');
        this.refreshGarage();
      });
      wrap.appendChild(card);
    }
  }

  _renderCarDetail() {
    const garage = this.engine.garage;
    const car = getCar(this.viewCarId);
    this.viewCarId = car.id;
    const unlocked = garage.isUnlocked(car.id);
    const stats = garage.getEffectiveStats(car.id);

    if (this.el.carName) this.el.carName.textContent = car.model;
    if (this.el.carClass) this.el.carClass.textContent = car.manufacturer;
    if (this.el.carTagline) this.el.carTagline.textContent = car.tagline;

    // ---- stats ----
    const statsWrap = this.el.carStats;
    if (statsWrap) {
      statsWrap.textContent = '';
      const list = [
        ['TOP SPEED', `${topSpeedKmh(stats)} KM/H`, clamp(stats.topSpeed, 0, 1), '#22d3ee'],
        ['ACCELERATION', `${Math.round(clamp(stats.accel, 0, 1) * 100)}`, clamp(stats.accel, 0, 1), '#ffb703'],
        ['HANDLING', `${Math.round(clamp(stats.handling, 0, 1) * 100)}`, clamp(stats.handling, 0, 1), '#a855f7'],
        ['BRAKING', `${Math.round(clamp(stats.braking, 0, 1) * 100)}`, clamp(stats.braking, 0, 1), '#ef4444'],
        ['NITRO', `${Math.round(clamp(stats.nitro, 0, 1) * 100)}`, clamp(stats.nitro, 0, 1), '#39ff9c'],
      ];
      for (const [label, val, frac, color] of list) {
        const row = el('div', 'stat');
        const top = el('div', 'stat-top');
        top.append(el('span', 'lbl', label), el('b', null, val));
        const bar = el('div', 'stat-bar');
        const fill = el('i');
        fill.style.width = `${Math.round(frac * 100)}%`;
        fill.style.background = color;
        bar.appendChild(fill);
        row.append(top, bar);
        statsWrap.appendChild(row);
      }
    }

    // ---- upgrades ----
    const upgWrap = this.el.carUpgrades;
    if (upgWrap) {
      upgWrap.textContent = '';
      const ups = garage.getUpgrades(car.id);
      // Show category + manufacturer in tagline area
      if (this.el.carTagline) {
        const catTag = `${stats.category} · ${stats.manufacturer}`;
        this.el.carTagline.textContent = `${car.tagline}  |  ${catTag}`;
      }

      for (const track of UPGRADE_TRACKS) {
        const level = ups[track.id] | 0;
        const maxed = level >= MAX_UPGRADE_LEVEL;
        const cost = maxed ? Infinity : upgradeCost(track.id, level);
        const row = el('div', 'upg');
        row.style.setProperty('--c', track.color);

        const info = el('div', 'upg-info');
        info.append(el('span', 'upg-name', track.label));
        const pips = el('span', 'pips');
        for (let i = 0; i < MAX_UPGRADE_LEVEL; i++) pips.appendChild(el('i', i < level ? 'on' : ''));
        info.append(pips, el('span', 'upg-desc', track.desc));

        const btn = el('button', 'upg-buy');
        btn.type = 'button';
        if (!unlocked) {
          btn.textContent = 'LOCKED';
          btn.disabled = true;
        } else if (maxed) {
          btn.textContent = 'MAX';
          btn.disabled = true;
        } else {
          btn.textContent = `${fmtInt(cost)} CR`;
          btn.disabled = garage.credits < cost;
          if (btn.disabled) btn.title = 'Not enough credits';
        }
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          this.engine.unlockAudio();
          this.engine.tryBuyUpgrade(car.id, track.id);
        });

        row.append(info, btn);
        upgWrap.appendChild(row);
      }
    }

    // ---- paint customization ----
    const paintWrap = this.el.carStats?.parentNode?.querySelector('.car-paints');
    if (this.el.carUpgrades) {
      // Remove existing paint section if any
      const existing = this.el.carUpgrades.parentNode?.querySelector('.car-paints');
      if (existing) existing.remove();
      const paintSection = el('div', 'car-paints upg');
      paintSection.style.setProperty('--c', '#22d3ee');
      const info = el('div', 'upg-info');
      info.append(el('span', 'upg-name', 'PAINT COLOR'));
      const swatches = el('div', 'paint-swatches');
      swatches.style.display = 'flex';
      swatches.style.gap = '6px';
      swatches.style.flexWrap = 'wrap';
      swatches.style.alignItems = 'center';
      for (const swatch of PAINT_COLORS) {
        const currentPaint = this.engine.garage.getPaint(car.id).replace('#', '').toLowerCase();
        const btn = el('button', `paint-swatch${swatch.id === currentPaint ? ' active' : ''}`);
        btn.type = 'button';
        btn.style.width = '24px';
        btn.style.height = '24px';
        btn.style.borderRadius = '50%';
        btn.style.border = '2px solid rgba(255,255,255,0.4)';
        btn.style.background = swatch.hex;
        btn.style.cursor = 'pointer';
        btn.style.padding = '0';
        btn.title = swatch.label;
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          this.engine.unlockAudio();
          this.engine.garage.setPaint(car.id, swatch.hex);
          // Rebuild the showroom car with new color
          if (this._showroom) this._showroom.loadCar(car, this.engine.garage.getPaint(car.id));
          this.engine.selectCar(car.id);
          this.refreshGarage();
          this.engine.saveGarage();
          this.engine.audio?.sfx('click');
        });
        swatches.appendChild(btn);
      }
      info.append(swatches);
      paintSection.append(info);
      this.el.carUpgrades.parentNode.insertBefore(paintSection, this.el.carUpgrades.nextSibling);
    }

    // ---- main action ----
    const action = this.el.btnCarAction;
    if (action) {
      action.classList.remove('unlock', 'equipped', 'select');
      if (!unlocked) {
        action.textContent = `UNLOCK · ${fmtInt(car.unlockCost)} CR`;
        action.classList.add('unlock');
        action.disabled = false;
      } else if (garage.selectedCarId === car.id) {
        action.textContent = 'EQUIPPED';
        action.classList.add('equipped');
        action.disabled = true;
      } else {
        action.textContent = 'SELECT CAR';
        action.classList.add('select');
        action.disabled = false;
      }
    }
  }

  // ------------------------------------------------------------------ results
  showResults(result, meta) {
    const box = this.el.results;
    if (!box) return;
    if (!result) {
      box.classList.add('hidden');
      this._lastRewardKey = '';
      return;
    }
    box.classList.remove('hidden');

    const garage = this.engine.garage;
    const r = garage.records || {};
    this.el.resStats.textContent = '';
    this.el.resStandings.textContent = '';
    this.el.resStandings.classList.add('hidden');

    if (result.mode === 'endless') {
      this.el.resKicker.textContent = 'ENDLESS TRAFFIC · RUN OVER';
      this.el.resTitle.textContent = 'WRECKED';
      const best = Math.max(0, Math.floor(r.bestEndlessScore || 0));
      const isBest = (result.score || 0) >= best && (result.score || 0) > 0;
      this.el.resSub.textContent = isBest
        ? `★ NEW BEST · ${fmtInt(result.score)} PTS`
        : `BEST · ${fmtInt(best)} PTS`;
      const items = [
        ['SCORE', fmtInt(result.score)],
        ['DISTANCE', `${fmtInt(result.distance)} m`],
        ['TAKEDOWNS', String(result.takedowns || 0)],
        ['NEAR MISSES', String(result.nearMisses || 0)],
        ['MAX COMBO', `×${result.maxCombo || 1}`],
        ['TIME', fmtTime(result.duration)],
      ];
      for (const [label, value] of items) {
        const cell = el('div', 'rs');
        cell.append(el('span', 'lbl', label), el('b', null, value));
        this.el.resStats.appendChild(cell);
      }
    } else {
      const place = clamp(Math.floor(result.position || 8), 1, 8);
      this.el.resKicker.textContent = `CIRCUIT RACE · ${result.laps || 3} LAPS · ${result.totalRacers || 8} CARS`;
      this.el.resTitle.textContent = place === 1 ? 'VICTORY' : place <= 3 ? 'PODIUM' : 'RACE COMPLETE';
      this.el.resSub.textContent = `FINISHED P${place} · ${fmtTime(result.time)}`;
      const items = [
        ['POSITION', `P${place}/${result.totalRacers || 8}`],
        ['TOTAL TIME', fmtTime(result.time)],
        ['BEST LAP', fmtTime(result.bestLap)],
        ['LAST LAP', fmtTime(result.lastLap)],
      ];
      for (const [label, value] of items) {
        const cell = el('div', 'rs');
        cell.append(el('span', 'lbl', label), el('b', null, value));
        this.el.resStats.appendChild(cell);
      }
      const standings = Array.isArray(result.standings) ? result.standings : [];
      if (standings.length) {
        this.el.resStandings.classList.remove('hidden');
        for (const row of standings) {
          const line = el('div', `rst-row${row.isPlayer ? ' me' : ''}`);
          const pos = el('span', 'rst-pos', String(row.position));
          const name = el('span', 'rst-name', row.name || 'RIVAL');
          if (row.color) name.style.color = row.color;
          const time = el('span', 'rst-time', row.finished ? row.timeLabel || fmtTime(row.time) : `LAP ${Math.min(result.laps || 3, (row.lap || 0) + 1)}`);
          line.append(pos, name, time);
          this.el.resStandings.appendChild(line);
        }
      }
    }

    this._lastRewardKey = '';
    this.onResultsReward(meta || { base: result.reward || 0, bonus: 0, claimed: false, canReward: false, pending: false });
  }

  onResultsReward(meta) {
    if (!this.el.results || this.el.results.classList.contains('hidden')) return;
    const m = meta || {};
    const base = Math.max(0, Math.floor(m.base || 0));
    const bonus = Math.max(0, Math.floor(m.bonus || 0));
    const key = `${base}|${bonus}|${m.claimed ? 1 : 0}|${m.canReward ? 1 : 0}|${m.pending ? 1 : 0}`;
    if (key === this._lastRewardKey) return;
    this._lastRewardKey = key;

    const rewardEl = this.el.resReward;
    if (rewardEl) rewardEl.textContent = `+${fmtInt(base + bonus)} CR`;
    const btn = this.el.btnRewardAd;
    const bonusRow = this.el.resBonusRow;
    if (!btn || !bonusRow) return;

    if (m.claimed) {
      bonusRow.classList.remove('hidden');
      this.el.resBonus.textContent = `+${fmtInt(bonus)} CR`;
      btn.classList.add('hidden');
      btn.disabled = true;
    } else if (m.canReward) {
      bonusRow.classList.add('hidden');
      btn.classList.remove('hidden');
      btn.disabled = !!m.pending;
      btn.textContent = m.pending ? 'LOADING AD…' : `▶ WATCH AD · +${fmtInt(base)} CR BONUS`;
    } else {
      bonusRow.classList.add('hidden');
      btn.classList.add('hidden');
      btn.disabled = true;
    }
  }

  // -------------------------------------------------------------------- HUD
  update(model, realDt) {
    if (!model) return;

    // Showroom render (when visible)
    if (this._showroom && !this.el.showroom.classList.contains('hidden')) {
      this._showroom.update(realDt);
      this._showroom.render();
    }


    // body state for CSS (menu / playing / results / paused)
    const bodyState = `${model.state}${model.paused ? ':paused' : ''}`;
    if (bodyState !== this._bodyState) {
      this._bodyState = bodyState;
      document.body.dataset.state = bodyState;
    }

    const playing = model.state === 'playing';
    const showHud = model.state === 'playing' || model.state === 'results';
    this.el.hud?.classList.toggle('hidden', !showHud);
    this.el.btnPause?.classList.toggle('hidden', !playing);

    // ---- top chips ----
    // FPS chip is throttled to ~4 Hz (never rewritten every frame) and shows
    // "-- FPS" until the first real 0.5 s sampling window has completed.
    if (this.el.chipFps) {
      const dt = Number.isFinite(realDt) && realDt > 0 ? Math.min(realDt, 0.25) : 0;
      this._fpsTimer += dt;
      if (this._fpsTimer >= this._fpsNextAt) {
        this._fpsNextAt = 0.25;
        this._fpsTimer = 0;
        const txt = model.fps == null ? '-- FPS' : `${Math.max(0, Math.round(model.fps))} FPS`;
        if (txt !== this._fpsText || this.el.chipFps.textContent !== txt) {
          this._fpsText = txt;
          this.el.chipFps.textContent = txt;
        }
      }
    }
    if (this.el.chipQuality && this.el.chipQuality.textContent !== model.qualityLabel) {
      this.el.chipQuality.textContent = model.qualityLabel;
    }
    if (this.el.chipQuality) {
      this.el.chipQuality.dataset.level = model.qualityLevel || 'medium';
      this.el.chipQuality.dataset.auto = model.qualityAuto ? '1' : '0';
    }

    // ---- banner ----
    this._updateBanner(model.banner);

    if (!showHud) return;

    const mh = model.modeHud;

    // ---- speedometer ----
    if (this.el.speedVal) {
      const s = String(model.speed);
      if (this.el.speedVal.textContent !== s) this.el.speedVal.textContent = s;
    }
    if (this.el.gearVal) {
      const g = model.gear || 'N';
      if (this.el.gearVal.textContent !== g) this.el.gearVal.textContent = g;
    }
    if (this.el.gearBox) {
      const red = !!model.redline && model.state === 'playing';
      if (this.el.gearBox.classList.contains('redline') !== red) this.el.gearBox.classList.toggle('redline', red);
      if (this.el.gearBox.dataset.surface !== (model.surface || 'dry')) this.el.gearBox.dataset.surface = model.surface || 'dry';
    }
    if (this.el.speedArc) {
      const len = this._speedArcLen;
      const frac = clamp(model.speedFrac || 0, 0, 1);
      this.el.speedArc.style.strokeDashoffset = String(len * (1 - frac));
    }
    if (this.el.nitroFill) {
      this.el.nitroFill.style.width = `${Math.round(clamp(model.nitro || 0, 0, 1) * 100)}%`;
    }
    if (this.el.nitroWrap) {
      this.el.nitroWrap.classList.toggle('boosting', !!model.boosting);
      this.el.nitroWrap.classList.toggle('drifting', !!model.drifting && !model.boosting);
    }
    if (this.el.nitroLbl) {
      const lbl = model.boosting ? 'BOOST!' : model.drifting ? 'DRIFT BANK' : model.nitro >= 0.995 ? 'NITRO FULL' : 'NITRO';
      if (this.el.nitroLbl.textContent !== lbl) this.el.nitroLbl.textContent = lbl;
    }

    // ---- mode panels ----
    const isRace = mh && mh.kind === 'race';
    const isEndless = mh && mh.kind === 'endless';
    this.el.raceInfo?.classList.toggle('hidden', !isRace);
    this.el.endlessInfo?.classList.toggle('hidden', !isEndless);
    this.el.standings?.classList.toggle('hidden', !isRace);

    if (isEndless) {
      const score = fmtInt(mh.score);
      if (this.el.enScore.textContent !== score) this.el.enScore.textContent = score;
      if (this.el.enDist) this.el.enDist.textContent = `${fmtInt(mh.distance)} m`;
      if (this.el.enTd) this.el.enTd.textContent = String(mh.takedowns || 0);
      if (this.el.enNm) this.el.enNm.textContent = String(mh.nearMisses || 0);
    }

    if (isRace) {
      if (this.el.riPos) this.el.riPos.textContent = String(mh.position || 1);
      if (this.el.riTotal) this.el.riTotal.textContent = String(mh.total || 8);
      if (this.el.riLap) this.el.riLap.textContent = `${mh.lap || 1}/${mh.totalLaps || 3}`;
      if (this.el.riTime) this.el.riTime.textContent = fmtTime(mh.raceTime);
      if (this.el.riLast) this.el.riLast.textContent = fmtTime(mh.lastLap);
      if (this.el.riBest) this.el.riBest.textContent = fmtTime(mh.bestLap);
      if (this.el.riMp) {
        let mp = model.multiplayer || '';
        if (!mh.started && mh.countdown > 0) mp = mp ? `${mp} · lights out in ${Math.ceil(mh.countdown)}` : `lights out in ${Math.ceil(mh.countdown)}`;
        else if (mh.playerFinished) mp = mp ? `${mp} · finished` : 'finished';
        this.el.riMp.textContent = mp;
        this.el.riMp.classList.toggle('hidden', !mp);
      }
      this._updateStandings(mh.standings, mh.started, mh.countdown, mh.playerFinished);
    }

    // ---- combo ----
    if (this.el.combo) {
      const showCombo = isEndless && mh.combo > 1 && mh.comboTimer > 0 && model.state === 'playing';
      this.el.combo.classList.toggle('hidden', !showCombo);
      if (showCombo) {
        if (this.el.comboMult) this.el.comboMult.textContent = `×${mh.combo}`;
        if (this.el.comboLabel) {
          const lbl = COMBO_LABELS[Math.min(COMBO_LABELS.length - 1, mh.combo)] || 'COMBO';
          if (this.el.comboLabel.textContent !== lbl) this.el.comboLabel.textContent = lbl;
        }
        if (this.el.comboBarFill) this.el.comboBarFill.style.width = `${Math.round(clamp(mh.comboTimer / COMBO_WINDOW, 0, 1) * 100)}%`;
      }
    }

    // ---- radar ----
    if (model.state === 'playing') this._drawRadar(model);
  }

  _updateBanner(banner) {
    const node = this.el.banner;
    if (!node) return;
    const active = !!(banner && banner.t <= banner.dur);
    if (active) {
      if (this._bannerRef !== banner) {
        this._bannerRef = banner;
        if (this.el.bannerText) this.el.bannerText.textContent = banner.text || '';
        if (this.el.bannerSub) this.el.bannerSub.textContent = banner.sub || '';
        node.dataset.kind = banner.kind || 'info';
        node.classList.remove('show');
        // restart the pop animation on consecutive banners
        void node.offsetWidth;
        node.classList.add('show');
      }
      this._lastBannerShown = true;
    } else if (this._lastBannerShown) {
      this._bannerRef = null;
      this._lastBannerShown = false;
      node.classList.remove('show');
    }
  }

  _updateStandings(list, started, countdown, playerFinished) {
    const wrap = this.el.standingsList;
    if (!wrap || !Array.isArray(list)) return;
    let sig = `${started ? 1 : 0}|${playerFinished ? 1 : 0}|${Math.ceil(countdown || 0)}`;
    for (const e of list) sig += `|${e.position}:${e.name}:${e.isPlayer ? 1 : 0}:${e.finished ? 1 : 0}`;
    if (sig === this._standingsSig) return;
    this._standingsSig = sig;
    wrap.textContent = '';
    for (const e of list) {
      const li = el('li', e.isPlayer ? 'me' : '');
      li.append(el('span', 'st-pos', String(e.position)), el('span', 'st-name', e.isPlayer ? 'YOU' : e.name));
      const dot = el('i', 'st-dot');
      dot.style.background = e.color || '#22d3ee';
      li.appendChild(dot);
      wrap.appendChild(li);
    }
  }

  _drawRadar(model) {
    const ctx = this._mm;
    if (!ctx) return;
    const W = 132;
    const H = 180;
    const cx = W / 2;
    const sx = 4.0;
    const yOf = (dz) => 164 - ((dz + 24) / 148) * 156;

    ctx.clearRect(0, 0, W, H);

    // road bed
    ctx.fillStyle = 'rgba(130,160,215,0.10)';
    ctx.fillRect(cx - 10.9 * sx, 0, 21.8 * sx, H);

    // edges
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(34,211,238,0.55)';
    ctx.beginPath();
    ctx.moveTo(cx - 10.45 * sx, 0);
    ctx.lineTo(cx - 10.45 * sx, H);
    ctx.moveTo(cx + 10.45 * sx, 0);
    ctx.lineTo(cx + 10.45 * sx, H);
    ctx.stroke();

    // scrolling lane dashes
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(200,220,255,0.24)';
    ctx.setLineDash([7, 7]);
    ctx.lineDashOffset = -((model.radarZ || 0) * 5) % 14;
    for (const lx of [-5.5, 0, 5.5]) {
      ctx.beginPath();
      ctx.moveTo(cx + lx * sx, 0);
      ctx.lineTo(cx + lx * sx, H);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // blips: track-space { u: lateral offset from player (+ = left), ds: arc
    // distance ahead (+) / behind (-), color }
    const list = Array.isArray(model.radar) ? model.radar : [];
    for (const b of list) {
      let ds = b.ds;
      if (!Number.isFinite(ds)) {
        // Backwards compatibility with legacy z-space blips.
        ds = b.kind === 'traffic' ? (b.z ?? 0) - (model.radarX || 0) : (b.progress || 0) - (model.radarProgress || 0);
      }
      if (!(ds > -27) || ds > 126) continue;
      const u = Number.isFinite(b.u) ? b.u : (Number(b.x) || 0);
      const x = clamp(u, -13, 13);
      const px = cx + x * sx;
      const py = clamp(yOf(ds), 6, 174);
      const color = b.color || (b.kind === 'rival' ? '#ff8a5c' : '#ffb703');
      const fade = clamp(1 - (ds - 70) / 70, 0.25, 1);
      ctx.globalAlpha = ds < -8 ? 0.55 : fade;
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 6;
      ctx.fillRect(px - 4, py - 6, 8, 12);
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
    }

    // player arrow (dz = 0)
    const py = yOf(0);
    ctx.fillStyle = '#22d3ee';
    ctx.shadowColor = '#22d3ee';
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.moveTo(cx, py - 9);
    ctx.lineTo(cx + 6.5, py + 7);
    ctx.lineTo(cx, py + 3.5);
    ctx.lineTo(cx - 6.5, py + 7);
    ctx.closePath();
    ctx.fill();
    ctx.shadowBlur = 0;
  }
}
