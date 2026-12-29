// Quick browser smoke test (Playwright-core + locally cached Chromium).
import { chromium } from 'playwright-core';
import path from 'node:path';
import os from 'node:os';

const URL = process.env.AR_URL || 'http://localhost:4173';
const exe = path.join(os.homedir(), 'AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe');

const browser = await chromium.launch({
  executablePath: process.env.AR_CHROME || exe,
  headless: true,
  args: [
    '--use-angle=d3d11',
    '--ignore-gpu-blocklist',
    '--enable-gpu',
    '--enable-webgl',
    '--autoplay-policy=no-user-gesture-required',
    '--mute-audio',
  ],
});
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const errors = [];
const warns = [];
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(m.text());
  else if (m.type() === 'warning') warns.push(m.text());
});
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message));

await page.goto(URL, { waitUntil: 'domcontentloaded' });
try {
  await page.waitForFunction(() => window.asphaltRush?._initialized === true, null, { timeout: 30000 });
} catch (e) {
  console.log('BOOT FAILED');
  console.log('errors:', errors.slice(0, 20));
  console.log('loading text:', await page.locator('#loadingText').textContent().catch(() => ''));
  await page.screenshot({ path: 'test-artifacts/smoke-boot-fail.png' });
  await browser.close();
  process.exit(1);
}
await page.waitForTimeout(1500);
const boot = await page.evaluate(() => {
  const e = window.asphaltRush;
  const gl = e.renderer?.getContext?.();
  return {
    state: e.state,
    map: e.track?.mapId,
    L: e.track?.L,
    quality: e.qualityLevel,
    preset: e.preset?.label,
    postFX: !!e.postFX,
    chunks: e.city?.chunks?.size,
    renderer: gl ? gl.getParameter(gl.RENDERER) : null,
    fps: e.quality?.fps,
    audioReady: e.audio?.ready,
    carPos: e.playerVehicle?.pos,
    trackS: e.playerVehicle?.trackS,
    trackU: e.playerVehicle?.trackU,
  };
});
console.log('BOOT', JSON.stringify(boot));
await page.screenshot({ path: 'test-artifacts/smoke-menu.png' });

// Start Endless on city
await page.click('#btnEndless');
await page.waitForFunction(() => window.asphaltRush?.state === 'playing' && window.asphaltRush?.modeName === 'endless');
await page.keyboard.down('KeyW');
await page.waitForTimeout(4000);
const endless = await page.evaluate(() => {
  const e = window.asphaltRush;
  const v = e.playerVehicle;
  const m = e.mode;
  return {
    speed: v.speed, trackS: v.trackS, trackU: v.trackU, trackDist: v.trackDist,
    y: v.pos.y, traffic: m?.traffic?.length, alive: m?.alive, score: m?.getScore?.(),
    fps: e.quality?.fps, state: e.state, radar: m?.getRadar?.().length,
    audioRunning: e.audio?.ctx?.state, musicStep: e.audio?._musicStep,
  };
});
console.log('ENDLESS', JSON.stringify(endless));
await page.screenshot({ path: 'test-artifacts/smoke-endless.png' });
await page.keyboard.up('KeyW');
await page.evaluate(() => window.asphaltRush.exitToMenu());
await page.waitForTimeout(500);

// Race on city
await page.click('#btnRace');
await page.waitForFunction(() => window.asphaltRush?.state === 'playing' && window.asphaltRush?.modeName === 'race');
await page.waitForTimeout(3800);
await page.keyboard.down('KeyW');
await page.waitForTimeout(4000);
const race1 = await page.evaluate(() => {
  const e = window.asphaltRush;
  const v = e.playerVehicle;
  const m = e.mode;
  return {
    started: m?.started, raceTime: m?.raceTime, speed: v.speed, trackDist: v.trackDist, trackS: v.trackS, trackU: v.trackU,
    rivals: m?.ai?.length, rivalDists: m?.ai?.map((a) => Math.round(a.vehicle.trackDist)),
    rivalU: m?.ai?.map((a) => +a.vehicle.trackU.toFixed(1)),
    pos: m?.getPlayerPosition?.(), fps: e.quality?.fps, state: e.state,
  };
});
console.log('RACE', JSON.stringify(race1));
await page.screenshot({ path: 'test-artifacts/smoke-race.png' });
await page.keyboard.press('Escape');
await page.waitForTimeout(400);
const pauseVisible = await page.evaluate(() => !document.getElementById('pause').classList.contains('hidden'));
console.log('PAUSE', pauseVisible);
await page.screenshot({ path: 'test-artifacts/smoke-pause.png' });

console.log('ERRORS', errors.length, errors.slice(0, 15));
console.log('WARNS', warns.length, warns.slice(0, 8));
await browser.close();
