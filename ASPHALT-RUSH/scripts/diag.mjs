import { chromium } from 'playwright-core';
import path from 'node:path';
import os from 'node:os';

const exe = path.join(os.homedir(), 'AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe');
const browser = await chromium.launch({
  executablePath: exe,
  headless: true,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required', '--mute-audio'],
});
const page = await browser.newPage({ viewport: { width: 800, height: 500 } });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message));
await page.goto('http://localhost:4173', { waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => window.asphaltRush?._initialized === true, null, { timeout: 30000 });
await page.waitForTimeout(1000);
await page.click('#btnEndless');
await page.waitForFunction(() => window.asphaltRush?.state === 'playing');
await page.keyboard.down('KeyW');
for (let i = 0; i < 8; i++) {
  await page.waitForTimeout(700);
  const s = await page.evaluate(() => {
    const e = window.asphaltRush;
    const v = e.playerVehicle;
    return {
      t: +e.time.toFixed(2),
      state: e.state, ended: e.mode?.resultSent,
      speed: +v.speed.toFixed(2), dist: +v.trackDist.toFixed(2), S: +v.trackS.toFixed(2), U: +v.trackU.toFixed(2),
      y: +v.pos.y.toFixed(2),
      inp: e.lastInput, acc: +e._fixedAcc.toFixed(3),
      gear: v.gear, rpm: Math.round(v.rpm || 0),
      onGround: v.onGround, surf: v.surface, alive: e.mode?.alive,
      q: e.qualityLevel, fps: +e.quality.fps.toFixed(1),
      music: e.audio?._musicStep,
    };
  });
  console.log(JSON.stringify(s));
}
console.log('ERR', errors.slice(0, 5));
await browser.close();
