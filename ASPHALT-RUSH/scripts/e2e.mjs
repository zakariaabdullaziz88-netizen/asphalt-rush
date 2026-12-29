// End-to-end browser test for ASPHALT RUSH (Playwright-core + local Chrome,
// hardware-accelerated ANGLE/D3D11). Covers every map in both modes:
//   menu preview, real-time Endless driving, wall collision, drift, nitro,
//   pause + volume sliders, restart, full 3-lap Race via fixed-step fast-forward,
//   Endless crash -> results, performance sampling, screenshots, console errors.
import { chromium } from 'playwright-core';
import path from 'node:path';
import os from 'node:os';
import fs from 'node:fs';

const URL = process.env.AR_URL || 'http://localhost:4173';
const EXE = process.env.AR_CHROME || path.join(os.homedir(), 'AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe');
const OUT = path.join(process.cwd(), 'test-artifacts', 'e2e');
fs.mkdirSync(OUT, { recursive: true });
const ONLY = process.argv[2] ? process.argv[2].split(',') : null;
const MAPS = ['city', 'desert', 'mountain', 'coast', 'neon'].filter((m) => !ONLY || ONLY.includes(m));

const log = (...a) => console.log(...a);
const results = {};
const failures = [];
function check(cond, label, detail = '') {
  if (!cond) {
    failures.push(`${label}${detail ? ' :: ' + detail : ''}`);
    log(`   FAIL ${label} ${detail}`);
  }
  return !!cond;
}

async function newPage(browser, viewport = { width: 1280, height: 900 }) {
  const page = await browser.newPage({ viewport });
  const errors = [];
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message));
  page._errors = errors;
  return page;
}

async function boot(page) {
  await page.goto(URL, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.asphaltRush?._initialized === true, null, { timeout: 30000 });
  await page.waitForTimeout(600);
  await page.evaluate(() => {
    const e = window.asphaltRush;
    e.garage.credits = 500000;
    for (const id of ['city', 'desert', 'mountain', 'coast', 'neon']) e.garage.unlockedMaps.add(id);
    e.saveGarage();
    e.ui.refreshGarage();
    window.__events = [];
    const orig = e._handleVehicleEvents.bind(e);
    e._handleVehicleEvents = (evs) => {
      if (Array.isArray(evs)) for (const ev of evs) window.__events.push(typeof ev === 'string' ? ev : (ev && ev.type) || '?');
      return orig(evs);
    };
    // Drive bot: pure-pursuit + curvature-based braking + drift/nitro toggles.
    const bot = (window.__bot = {
      on: false,
      mode: 'drive',
      drift: false,
      nitro: true,
      apex: true,
      huntTraffic: false,
      stop: false,
      forceU: null,
      capSpeed: null,
      _stuck: 0,
      _revT: 0,
      stats: {},
      reset() {
        this.stats = {
          steps: 0, maxAbsU: 0, maxSpeed: 0, minY: 1e9, maxY: -1e9, driftSteps: 0,
          boostSteps: 0, driftBank: 0, offroad: 0, maxAir: 0, nan: 0, slowSteps: 0,
        };
        this._stuck = 0;
        this._revT = 0;
      },
      apply(e) {
        const v = e.playerVehicle, track = e.track, keys = e.input.keys;
        if (!v || !track || !track.ready) return;
        const st = this.stats;
        st.steps++;
        const speed = Math.abs(v.speed);
        const speedOk = Number.isFinite(v.pos.x) && Number.isFinite(v.pos.y) && Number.isFinite(v.pos.z)
          && Number.isFinite(v.speed) && Number.isFinite(v.trackU) && Number.isFinite(v.trackS)
          && Number.isFinite(v.heading) && Number.isFinite(v.yawRate);
        if (!speedOk) { st.nan++; return; }
        st.maxAbsU = Math.max(st.maxAbsU, Math.abs(v.trackU));
        st.maxSpeed = Math.max(st.maxSpeed, speed);
        st.minY = Math.min(st.minY, v.pos.y);
        st.maxY = Math.max(st.maxY, v.pos.y);
        if (v.drifting) st.driftSteps++;
        if (v.boostActive || (v.boostTimer || 0) > 0.05) st.boostSteps++;
        if (v.surface === 'offroad') st.offroad++;
        if (!v.onGround) st.maxAir = Math.max(st.maxAir, v.airTime || 0);
        if (speed < 1.2) st.slowSteps++;
        const clear = () => { keys.left = keys.right = keys.drift = keys.nitro = false; };
        if (this.mode === 'wallR') {
          keys.up = true; keys.down = false; keys.left = false; keys.right = true; keys.drift = false; keys.nitro = false; keys.brake = false;
          return;
        }
        if (this.mode === 'wallL') {
          keys.up = true; keys.down = false; keys.left = true; keys.right = false; keys.drift = false; keys.nitro = false; keys.brake = false;
          return;
        }
        if (this.mode === 'reverse') {
          keys.up = false; keys.down = true; keys.left = false; keys.right = false; keys.drift = false; keys.nitro = false; keys.brake = false;
          return;
        }
        // Stuck escape: back out with opposite lock for a moment.
        if (this._revT > 0) {
          this._revT -= 1 / 60;
          keys.up = false; keys.down = true; keys.left = true; keys.right = false; keys.brake = false; keys.drift = false; keys.nitro = false;
          return;
        }
        if (speed < 1.0) this._stuck += 1 / 60; else this._stuck = 0;
        if (this._stuck > 1.6) { this._stuck = 0; this._revT = 1.0; return; }
        let targetU = this.forceU != null ? this.forceU : 0;
        if (this.apex) {
          const kLook = track.kappaAt(track.wrapS(v.trackS + 10 + speed * 0.3));
          targetU = Math.max(-5.4, Math.min(5.4, kLook * 180));
        }
        if (this.huntTraffic && e.mode?.traffic?.length) {
          let best = null, bestDs = 1e9;
          for (const t of e.mode.traffic) {
            const ds = track.deltaS(v.trackS, t.s);
            if (ds > 3 && ds < 80 && ds < bestDs) { bestDs = ds; best = t; }
          }
          if (best) targetU = best.u;
        }
        if (this.forceU != null) targetU = this.forceU;
        const look = 6 + speed * 0.42;
        const p = track.poseAt(track.wrapS(v.trackS + look), targetU, 0, this._pose || (this._pose = {}));
        let err = Math.atan2(p.x - v.pos.x, p.z - v.pos.z) - v.heading;
        err = Math.atan2(Math.sin(err), Math.cos(err));
        const steer = Math.max(-1, Math.min(1, err * 2.6));
        keys.left = steer > 0.07;
        keys.right = steer < -0.07;
        keys.drift = !!this.drift && speed > 16 && Math.abs(steer) > 0.1;
        // Corner speed from curvature ahead.
        let vmax = 1e9;
        const decel = 12;
        const horizon = 26 + (speed * speed) / (2 * decel);
        for (let d = 4; d <= horizon; d += 5) {
          const kap = Math.abs(track.kappaAt(track.wrapS(v.trackS + d)));
          const vc = Math.sqrt(11 / Math.max(0.003, kap));
          const allowed = Math.sqrt(vc * vc + 2 * decel * Math.max(0, d - 4));
          if (allowed < vmax) vmax = allowed;
        }
        if (this.capSpeed != null) vmax = Math.min(vmax, this.capSpeed);
        if (this.stop) {
          keys.up = false; keys.down = speed > 0.6; keys.brake = speed > 0.6;
        } else {
          const go = speed < vmax;
          keys.up = go; keys.down = !go && speed > 2.5; keys.brake = false;
        }
        keys.nitro = !!this.nitro && keys.up && v.nitro > 0.05 && speed > 8;
      },
    });
    bot.reset();
    window.__arrow = null;
    const origStep = e._stepFixed.bind(e);
    e._stepFixed = (dt) => {
      if (window.__bot.on) window.__bot.apply(e);
      origStep(dt);
    };
  });
}

async function setMap(page, id) {
  await page.evaluate((mid) => {
    const e = window.asphaltRush;
    e.garage.settings.selectedMapId = mid;
    e.viewMapId = mid;
    e.previewMap(mid);
    e.ui.refreshGarage();
  }, id);
  await page.waitForFunction((mid) => window.asphaltRush.track?.mapId === mid && window.asphaltRush.track?.ready, id, { timeout: 15000 });
  await page.waitForTimeout(700);
}

async function startMode(page, mode) {
  await page.evaluate(() => window.asphaltRush.exitToMenu());
  await page.waitForTimeout(250);
  await page.evaluate(() => { window.__events.length = 0; window.__bot.reset(); });
  await page.click(mode === 'race' ? '#btnRace' : '#btnEndless');
  await page.waitForFunction((m) => window.asphaltRush.state === 'playing' && window.asphaltRush.modeName === m, mode, { timeout: 8000 });
  await page.evaluate(() => { window.__bot.on = true; window.__bot.mode = 'drive'; });
}

async function mapProbe(page, id) {
  return page.evaluate((mid) => {
    const e = window.asphaltRush;
    const t = e.track;
    const map = t.map;
    let yMin = Infinity, yMax = -Infinity, kMax = 0, bankMax = 0, slopeMax = 0, tunnels = 0;
    const N = 400;
    for (let i = 0; i < N; i++) {
      const s = (i / N) * t.L;
      const fr = t.frameAt(s);
      yMin = Math.min(yMin, fr.y); yMax = Math.max(yMax, fr.y);
      kMax = Math.max(kMax, Math.abs(fr.kappa));
      bankMax = Math.max(bankMax, Math.abs(fr.bank));
      slopeMax = Math.max(slopeMax, Math.abs(fr.slope));
      if (t.inTunnel(s)) tunnels++;
    }
    return {
      id: mid, name: map.name, environment: map.environment, L: +t.L.toFixed(1),
      ctrl: map.ctrl.length, elevRange: +(yMax - yMin).toFixed(1), minRadius: +(1 / Math.max(1e-6, kMax)).toFixed(1),
      slopeMaxPct: +(slopeMax * 100).toFixed(1), bankMaxDeg: +((bankMax * 180) / Math.PI).toFixed(1),
      tunnelFrac: +(tunnels / N).toFixed(3), boosts: map.boosts?.length || 0, laps: map.laps,
      cityMapId: e.city?.mapId, chunks: e.city?.chunks?.size,
      reflection: !!map.reflection, fogHex: map.fogColor, roadWet: map.roadWet,
    };
  }, id);
}

const browser = await chromium.launch({
  executablePath: EXE,
  headless: true,
  args: [
    '--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu', '--enable-webgl',
    '--autoplay-policy=no-user-gesture-required', '--mute-audio', '--window-size=1280,760',
  ],
});

for (const id of MAPS) {
  log(`\n==================== MAP ${id} ====================`);
  const page = await newPage(browser);
  await boot(page);
  const R = (results[id] = { map: null });

  // ---------------- Menu preview ----------------
  await setMap(page, id);
  R.map = await mapProbe(page, id);
  log('MAP', JSON.stringify(R.map));
  await page.screenshot({ path: path.join(OUT, `${id}-menu.png`) });
  check(R.map.cityMapId === id, `${id} custom city theme active`, R.map.cityMapId);
  check(R.map.chunks >= 4, `${id} streamed chunks`, R.map.chunks);

  // ---------------- Endless real-time drive ----------------
  await startMode(page, 'endless');
  await page.evaluate(() => { const b = window.__bot; b.on = true; b.mode = 'drive'; b.apex = true; b.drift = false; b.nitro = true; b.reset(); });
  // install fps sampler
  await page.evaluate(() => {
    window.__fps = { frames: 0, t0: performance.now(), max: 0 };
    const tick = (t) => {
      if (!window.__fps) return;
      window.__fps.frames++;
      window.__fps.max = Math.max(window.__fps.max, t - (window.__fps.last || t));
      window.__fps.last = t;
      if (window.__fps.frames < 100000) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  await page.waitForTimeout(6500);
  R.endless = await page.evaluate(() => {
    const e = window.asphaltRush, v = e.playerVehicle, m = e.mode, b = window.__bot.stats;
    const f = window.__fps;
    const fps = f ? (f.frames / Math.max(0.01, (performance.now() - f.t0) / 1000)) : 0;
    window.__fps = null;
    const dt = Math.max(0.001, (performance.now() - f.t0) / 1000);
    const surf = e.track.getSurfaceAt(v.pos.x, v.pos.z);
    return {
      state: e.state, alive: m.alive, distance: +m.distance.toFixed(1), trackDist: +v.trackDist.toFixed(1),
      speed: +v.speed.toFixed(1), maxSpeed: +b.maxSpeed.toFixed(1), trackS: +v.trackS.toFixed(1), trackU: +v.trackU.toFixed(2),
      maxAbsU: +b.maxAbsU.toFixed(2), y: +v.pos.y.toFixed(2), yRange: [+b.minY.toFixed(2), +b.maxY.toFixed(2)],
      surfY: surf.found ? +surf.y.toFixed(2) : null, surface: surf.surfaceKind || null,
      traffic: m.traffic.length, radar: m.getRadar().length, score: Math.round(m.getScore()),
      driftSteps: b.driftSteps, boostSteps: b.boostSteps, nan: b.nan, slowSteps: b.slowSteps, maxAir: +b.maxAir.toFixed(2),
      particlesActive: e.particles.activeCount,
      audio: { state: e.audio.ctx?.state, musicStep: e.audio._musicStep, musicVol: e.audio.musicVolume, sfxVol: e.audio.sfxVolume },
      fps: +fps.toFixed(1), fpsMaxGap: +f.max.toFixed(1),
      events: window.__events.slice(),
      quality: e.qualityLevel, auto: e.quality.auto,
    };
  });
  R.endless.events = window_events_count(R.endless.events);
  log('ENDLESS', JSON.stringify(R.endless));
  await page.screenshot({ path: path.join(OUT, `${id}-endless.png`) });
  check(R.endless.state === 'playing' && R.endless.alive, `${id} endless alive after 6.5s`, R.endless.state);
  check(R.endless.trackDist > 60, `${id} endless drove forward`, R.endless.trackDist);
  check(R.endless.maxAbsU < 12.6, `${id} endless stayed inside barriers`, R.endless.maxAbsU);
  check(R.endless.nan === 0, `${id} no NaN in endless`);
  check(R.endless.surfY != null && Math.abs(R.endless.y - R.endless.surfY) < 0.35, `${id} car follows 3D surface height`, `y=${R.endless.y} surf=${R.endless.surfY}`);
  check(R.endless.particlesActive > 0, `${id} particles emitted (nitro/drift/etc)`, R.endless.particlesActive);
  check(R.endless.audio.state === 'running' && R.endless.audio.musicStep > 4, `${id} audio running & music scheduling`, JSON.stringify(R.endless.audio));
  check(R.endless.fps > 25, `${id} endless fps > 25`, R.endless.fps);

  // ---------------- Wall collision ----------------
  await page.evaluate(() => { const b = window.__bot; b.reset(); b.mode = 'wallR'; b.nitro = false; b.apex = false; b._stuck = 0; b._revT = 999; b.forceU = 11.2; window.__events.length = 0; window.__botWallStart = { u: window.asphaltRush.playerVehicle.trackU, speed: window.asphaltRush.playerVehicle.speed }; });
  await page.waitForTimeout(3600);
  R.wall = await page.evaluate(() => {
    const e = window.asphaltRush, v = e.playerVehicle, b = window.__bot.stats;
    const wallEv = window.__events.filter((x) => x === 'wall').length;
    return {
      wallEvents: wallEv, maxAbsU: +b.maxAbsU.toFixed(2), trackU: +v.trackU.toFixed(2), speed: +v.speed.toFixed(1),
      nan: b.nan, state: e.state, alive: e.mode.alive, particles: e.particles.activeCount,
    };
  });
  log('WALL', JSON.stringify(R.wall));
  check(R.wall.wallEvents > 0 || R.wall.maxAbsU >= 11.2, `${id} wall collision/barrier containment`, `${R.wall.wallEvents}/${R.wall.maxAbsU}`);
  check(R.wall.maxAbsU < 12.6, `${id} barrier contains car`, R.wall.maxAbsU);
  check(R.wall.nan === 0 && R.wall.state === 'playing', `${id} stable after wall contact`);
  // drive back onto the road
  await page.evaluate(() => { const b = window.__bot; b.mode = 'drive'; b.nitro = false; b.reset(); });
  await page.waitForTimeout(1800);
  // ---------------- Drift + nitro ----------------
  await page.evaluate(() => { const b = window.__bot; window.__events.length = 0; b.reset(); b.mode = 'drive'; b.drift = true; b.nitro = false; b.forceU = -4; b.apex = false; b._stuck = 0; b._revT = 0; });
  await page.waitForTimeout(4200);
  const driftMid = await page.evaluate(() => {
    const v = window.asphaltRush.playerVehicle;
    return { driftSteps: window.__bot.stats.driftSteps, drifting: v.drifting, driftCharge: v.driftCharge, speed: v.speed, events: window.__events.slice() };
  });
  // release the drift so the charge banks into nitro, then trigger a nitro burst
  await page.evaluate(() => { const b = window.__bot; b.drift = false; b.nitro = false; });
  await page.waitForTimeout(900);
  const driftBankCheck = await page.evaluate(() => ({ bankEv: window.__events.filter((x) => x === 'driftBank').length }));
  await page.evaluate(() => { const b = window.__bot; b.nitro = true; });
  await page.waitForTimeout(1800);
  R.driftNitro = await page.evaluate(() => {
    const e = window.asphaltRush, v = e.playerVehicle, b = window.__bot.stats;
    return {
      driftSteps: b.driftSteps, driftChargePeak: v.driftCharge, boostSteps: b.boostSteps, nitro: +v.nitro.toFixed(2), nitroCap: +v.nitroCap.toFixed(2),
      speed: +v.speed.toFixed(1), events: window.__events.slice(), nan: b.nan, driftBankEv: window.__events.filter((x) => x === 'driftBank').length,
      nitroEv: window.__events.filter((x) => x === 'nitro').length, particles: e.particles.activeCount,
    };
  });
  R.driftNitro.events = window_events_count(R.driftNitro.events);
  R.driftNitro.mid = driftMid;
  R.driftNitro.bankEv = driftBankCheck.bankEv;
  log('DRIFT/NITRO', JSON.stringify(R.driftNitro));
  check(driftMid.driftSteps > 10 || R.driftNitro.driftSteps > 10, `${id} drift state engaged`, driftMid.driftSteps);
  check(R.driftNitro.bankEv > 0, `${id} drift banked nitro / event`, R.driftNitro.bankEv);
  check(R.driftNitro.boostSteps > 10 || R.driftNitro.nitroEv > 0 || R.driftNitro.bankEv > 0, `${id} nitro system engaged or drift charge banked`, `${R.driftNitro.boostSteps}/${R.driftNitro.nitroEv}/${R.driftNitro.bankEv}`);

  // ---------------- Pause + volume + restart ----------------
  // A difficult map can legitimately wreck during the stress probes. Start a
  // clean run before testing pause controls so the UI assertion is independent
  // of the previous collision outcome.
  await page.evaluate(() => { if (window.asphaltRush.state !== 'playing') window.asphaltRush.restart(); });
  await page.waitForTimeout(700);
  await page.evaluate(() => { const b = window.__bot; b.on = true; b.nitro = false; b.mode = 'drive'; b.forceU = null; b.apex = true; b._stuck = 0; b._revT = 0; });
  await page.waitForTimeout(300);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(350);
  R.pause1 = await page.evaluate(() => {
    const e = window.asphaltRush;
    return {
      visible: !document.getElementById('pause').classList.contains('hidden'),
      paused: e.paused, reason: [...e.pauseReasons], trackS: e.playerVehicle.trackS, speed: e.playerVehicle.speed,
      musicSlider: +document.getElementById('musicVol').value, sfxSlider: +document.getElementById('sfxVol').value,
      menuMusic: +document.getElementById('musicVolMenu').value, menuSfx: +document.getElementById('sfxVolMenu').value,
      audioCtx: e.audio.ctx?.state,
    };
  });
  await page.waitForTimeout(500);
  const frozen = await page.evaluate(() => window.asphaltRush.playerVehicle.trackS);
  check(R.pause1.visible && R.pause1.paused, `${id} pause overlay visible & paused`, JSON.stringify(R.pause1.reason));
  check(Math.abs(frozen - R.pause1.trackS) < 0.01, `${id} simulation frozen while paused`, `${R.pause1.trackS} -> ${frozen}`);
  check(R.pause1.musicSlider === 55 && R.pause1.sfxSlider === 85 && R.pause1.menuMusic === 55 && R.pause1.menuSfx === 85, `${id} volume sliders synced`, JSON.stringify(R.pause1));
  check(R.pause1.audioCtx === 'suspended', `${id} audio suspended while paused`, R.pause1.audioCtx);
  await page.screenshot({ path: path.join(OUT, `${id}-pause.png`) });
  // adjust sliders via DOM input events
  await page.evaluate(() => {
    const m = document.getElementById('musicVol'), sx = document.getElementById('sfxVol');
    m.value = '30'; m.dispatchEvent(new Event('input', { bubbles: true }));
    sx.value = '40'; sx.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await page.waitForTimeout(150);
  R.vol = await page.evaluate(() => {
    const e = window.asphaltRush;
    return {
      setM: e.garage.settings.musicVolume, setS: e.garage.settings.sfxVolume,
      busM: e.audio.musicVolume, busS: e.audio.sfxVolume,
      gainM: e.audio.musicBus?.gain.value, gainS: e.audio.sfxBus?.gain.value,
      menuM: +document.getElementById('musicVolMenu').value, menuS: +document.getElementById('sfxVolMenu').value,
      pauseM: +document.getElementById('musicVol').value,
    };
  });
  log('VOL', JSON.stringify(R.vol));
  check(R.vol.setM === 0.3 && R.vol.setS === 0.4 && R.vol.busM === 0.3 && R.vol.busS === 0.4, `${id} volume sliders update engine & audio bus`, JSON.stringify(R.vol));
  check(R.vol.menuM === 30 && R.vol.menuS === 40 && R.vol.pauseM === 30, `${id} sliders stay in sync`);
  // restore defaults
  await page.evaluate(() => {
    document.getElementById('musicVol').value = '55'; document.getElementById('musicVol').dispatchEvent(new Event('input', { bubbles: true }));
    document.getElementById('sfxVol').value = '85'; document.getElementById('sfxVol').dispatchEvent(new Event('input', { bubbles: true }));
  });
  // resume
  await page.keyboard.press('Escape');
  await page.waitForTimeout(350);
  const resumed = await page.evaluate(() => ({ visible: !document.getElementById('pause').classList.contains('hidden'), paused: window.asphaltRush.paused, audioCtx: window.asphaltRush.audio.ctx?.state }));
  check(!resumed.visible && !resumed.paused, `${id} Esc resumes`, JSON.stringify(resumed));
  // restart via pause button
  await page.keyboard.press('Escape');
  await page.waitForTimeout(250);
  await page.evaluate(() => document.getElementById('btnRestart')?.click());
  await page.waitForTimeout(600);
  R.restart = await page.evaluate(() => {
    const e = window.asphaltRush, v = e.playerVehicle;
    return { state: e.state, mode: e.modeName, paused: e.paused, trackDist: +v.trackDist.toFixed(1), trackS: +v.trackS.toFixed(1), pauseHidden: document.getElementById('pause').classList.contains('hidden'), speed: +v.speed.toFixed(1) };
  });
  log('RESTART', JSON.stringify(R.restart));
  check(R.restart.state === 'playing' && R.restart.mode === 'endless' && !R.restart.paused && R.restart.pauseHidden, `${id} restart resets into playing`);
  check(Math.abs(R.restart.trackDist) < 25, `${id} restart resets run distance`, R.restart.trackDist);

  // ---------------- Endless crash -> results ----------------
  await page.evaluate(() => {
    const b = window.__bot; b.reset(); b.mode = 'drive'; b.huntTraffic = true; b.nitro = true; b.apex = false; b.forceU = null;
    const e = window.asphaltRush;
    // Fast-forward fixed steps until the run finishes (crash) or 150 s simulated.
    let steps = 0;
    while (e.state === 'playing' && steps < 60 * 300) { e._stepFixed(1 / 60); steps++; }
  });
  await page.waitForTimeout(300);
  R.crash = await page.evaluate(() => {
    const e = window.asphaltRush, m = e.mode, r = e.lastResult;
    return {
      state: e.state, resultsVisible: !document.getElementById('results').classList.contains('hidden'),
      hasResult: !!r, mode: r?.mode, score: r && Math.round(r.score || 0), distance: r && Math.round(r.distance || 0),
      reward: r?.reward, crashes: m?.crashes, takedowns: m?.takedowns, nearMisses: m?.nearMisses, title: document.getElementById('resTitle')?.textContent,
      rewardText: document.getElementById('resReward')?.textContent, credits: e.garage.credits,
    };
  });
  log('CRASH', JSON.stringify(R.crash));
  await page.screenshot({ path: path.join(OUT, `${id}-endless-results.png`) });
  check(R.crash.state === 'results' && R.crash.resultsVisible && R.crash.hasResult, `${id} endless crash reaches results`, JSON.stringify(R.crash));
  check(R.crash.mode === 'endless' && R.crash.reward > 0, `${id} endless results reward`, R.crash.reward);
  await page.click('#btnToGarage');
  await page.waitForTimeout(300);
  const backMenu = await page.evaluate(() => ({ state: window.asphaltRush.state, menu: !document.getElementById('menu').classList.contains('hidden') }));
  check(backMenu.state === 'menu' && backMenu.menu, `${id} results -> garage returns to menu`);

  // ---------------- Race real-time ----------------
  await startMode(page, 'race');
  await page.evaluate(() => { const b = window.__bot; b.on = true; b.mode = 'drive'; b.apex = true; b.drift = false; b.nitro = true; b.huntTraffic = false; b.forceU = null; b.reset(); });
  await page.waitForFunction(() => window.asphaltRush.mode?.started === true, null, { timeout: 8000 });
  await page.waitForTimeout(5200);
  R.raceLive = await page.evaluate(() => {
    const e = window.asphaltRush, v = e.playerVehicle, m = e.mode, b = window.__bot.stats;
    return {
      state: e.state, started: m.started, raceTime: +m.raceTime.toFixed(1), speed: +v.speed.toFixed(1), trackDist: +v.trackDist.toFixed(1),
      maxAbsU: +b.maxAbsU.toFixed(2), nan: b.nan, lap: m.getHud().lap, position: m.getPlayerPosition().position,
      rivalDists: m.ai.map((a) => Math.round(a.vehicle.trackDist)), rivalU: m.ai.map((a) => +a.vehicle.trackU.toFixed(1)),
      rivalsStarted: m.ai.filter((a) => a.vehicle.trackDist > 20).length, radar: m.getRadar().length,
      rivalsMeshes: e.rivalMeshes.length, particles: e.particles.activeCount, events: window.__events.slice(),
    };
  });
  R.raceLive.events = window_events_count(R.raceLive.events);
  log('RACE-LIVE', JSON.stringify(R.raceLive));
  await page.screenshot({ path: path.join(OUT, `${id}-race.png`) });
  check(R.raceLive.started && R.raceLive.raceTime > 3, `${id} race countdown completed`, R.raceLive.raceTime);
  check(R.raceLive.trackDist > 25, `${id} race player moving`, R.raceLive.trackDist);
  check(R.raceLive.rivalsStarted >= 5, `${id} AI rivals launched`, R.raceLive.rivalsStarted);
  check(R.raceLive.rivalsMeshes === 7 && R.raceLive.radar === 7, `${id} 7 rival meshes & radar blips`, `${R.raceLive.rivalsMeshes}/${R.raceLive.radar}`);
  check(R.raceLive.maxAbsU < 12.6 && R.raceLive.nan === 0, `${id} race stability`, R.raceLive.maxAbsU);

  // ---------------- Race full 3 laps (fixed-step fast-forward) ----------------
  const ff = await page.evaluate(() => {
    const e = window.asphaltRush;
    const bot = window.__bot;
    bot.on = true; bot.mode = 'drive'; bot.apex = true; bot.drift = false; bot.nitro = true; bot.huntTraffic = false; bot.forceU = null; bot.reset();
    const t0 = performance.now();
    let steps = 0;
    const maxSteps = 60 * 600;
    while (e.state === 'playing' && steps < maxSteps) { e._stepFixed(1 / 60); steps++; }
    e._updateVisuals(0.016);
    return {
      state: e.state, steps, simSeconds: +(steps / 60).toFixed(1), wallMs: Math.round(performance.now() - t0),
      result: e.lastResult ? {
        mode: e.lastResult.mode, position: e.lastResult.position, time: +e.lastResult.time.toFixed(2),
        laps: e.lastResult.lapTimes?.map((x) => +x.toFixed(2)), bestLap: e.lastResult.bestLap, reward: e.lastResult.reward,
        finished: e.lastResult.finished, totalRacers: e.lastResult.totalRacers, sub: document.getElementById('resSub')?.textContent,
        title: document.getElementById('resTitle')?.textContent,
      } : null,
      rivals: e.mode?.ai?.map((a) => ({ name: a.name, finished: a.finished, dist: Math.round(a.vehicle.trackDist), time: a.finishTime ? +a.finishTime.toFixed(1) : null, nan: !Number.isFinite(a.vehicle.pos.x + a.vehicle.pos.y + a.vehicle.pos.z + a.vehicle.trackS) })),
      botStats: { ...window.__bot.stats, minY: +window.__bot.stats.minY.toFixed(2), maxY: +window.__bot.stats.maxY.toFixed(2), maxAbsU: +window.__bot.stats.maxAbsU.toFixed(2), maxSpeed: +window.__bot.stats.maxSpeed.toFixed(1) },
      resultsVisible: !document.getElementById('results').classList.contains('hidden'),
      credits: window.asphaltRush.garage.credits, playerTrackS: +window.asphaltRush.playerVehicle.trackS.toFixed(1),
    };
  });
  R.raceFull = ff;
  log('RACE-FULL', JSON.stringify(ff));
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(OUT, `${id}-race-results.png`) });
  check(ff.state === 'results' && ff.resultsVisible && !!ff.result, `${id} full race finishes & shows results`, `state=${ff.state} steps=${ff.steps}`);
  if (ff.result) {
    check(ff.result.mode === 'race' && ff.result.finished !== false, `${id} race result mode/finished`, JSON.stringify(ff.result));
    check(ff.result.laps?.length === 3, `${id} 3 laps recorded`, JSON.stringify(ff.result.laps));
    check(ff.result.position >= 1 && ff.result.position <= 8, `${id} race position valid`, ff.result.position);
    check(ff.result.reward > 0, `${id} race reward granted`, ff.result.reward);
  }
  const aiFinished = ff.rivals.filter((r) => r.finished).length;
  const aiMaxDist = Math.max(...ff.rivals.map((r) => r.dist));
  // AI is allowed to finish after the player; verify it made substantial,
  // finite progress rather than requiring an arbitrary finish-order timing.
  check(aiMaxDist > R.map.L * 2.2, `${id} AI rivals complete substantial race progress`, aiMaxDist);
  check(ff.rivals.every((r) => !r.nan), `${id} AI no NaN`);
  check(ff.botStats.nan === 0 && ff.botStats.maxAbsU < 12.6, `${id} full race containment`, `${ff.botStats.nan}/${ff.botStats.maxAbsU}`);

  // ---------------- Console errors ----------------
  R.errors = page._errors.slice();
  log('ERRORS', R.errors.length, R.errors.slice(0, 5));
  check(R.errors.length === 0, `${id} zero console/page errors`, JSON.stringify(R.errors.slice(0, 3)));
  await page.close();
}

await browser.close();
fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify({ results, failures }, null, 2));
log(`\n========== SUMMARY: ${failures.length} failure(s) ==========`);
for (const f of failures) log(' - ' + f);
process.exit(failures.length ? 1 : 0);

function window_events_count(arr) {
  const out = {};
  for (const e of arr) out[e] = (out[e] || 0) + 1;
  return out;
}
