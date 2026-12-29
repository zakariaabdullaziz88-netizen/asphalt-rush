import { chromium } from 'playwright-core';
import path from 'node:path';
import os from 'node:os';

const exe = path.join(os.homedir(), 'AppData/Local/ms-playwright/chromium-1255/chrome-win64/chrome.exe');
const variants = [
  { name: 'd3d11', args: ['--ignore-gpu-blocklist', '--enable-gpu', '--use-angle=d3d11'] },
  { name: 'default', args: ['--ignore-gpu-blocklist', '--enable-gpu'] },
  { name: 'd3d11-headful', headless: false, args: ['--ignore-gpu-blocklist', '--enable-gpu', '--use-angle=d3d11', '--window-position=-2400,-2400'] },
];
for (const v of variants) {
  try {
    const browser = await chromium.launch({ executablePath: exe, headless: v.headless !== false, args: [...v.args, '--autoplay-policy=no-user-gesture-required', '--mute-audio'] });
    const page = await browser.newPage({ viewport: { width: 800, height: 500 } });
    await page.goto('http://localhost:4173', { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.asphaltRush?._initialized === true, null, { timeout: 30000 }).catch(() => {});
    const info = await page.evaluate(() => {
      const e = window.asphaltRush;
      if (!e) return { boot: false };
      const gl = e.renderer.getContext();
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      return {
        renderer: ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : 'n/a',
        vendor: ext ? gl.getParameter(ext.UNMASKED_VENDOR_WEBGL) : 'n/a',
        q: e.qualityLevel,
      };
    });
    // measure real frame time in menu
    const frames = await page.evaluate(() => new Promise((res) => {
      const times = [];
      let last = performance.now();
      const tick = () => {
        const now = performance.now();
        times.push(now - last);
        last = now;
        if (times.length < 30) requestAnimationFrame(tick);
        else res(times.map((x) => Math.round(x)));
      };
      requestAnimationFrame(tick);
      setTimeout(() => res(times.map((x) => Math.round(x))), 8000);
    }));
    console.log(v.name, JSON.stringify(info), 'frame ms:', frames.slice(0, 15).join(','), 'avg', Math.round(frames.slice(2).reduce((a, b) => a + b, 0) / Math.max(1, frames.length - 2)));
    await browser.close();
  } catch (err) {
    console.log(v.name, 'FAILED', String(err).slice(0, 300));
  }
}
