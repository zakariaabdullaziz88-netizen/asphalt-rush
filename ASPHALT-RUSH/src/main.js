// Entry point: WebGL2 guard, boot engine + UI, fixed-clamped requestAnimationFrame loop.
import './style.css';
import { GameEngine } from './game/engine.js';
import { UI } from './ui/ui.js';

function hasWebGL2() {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return false;
    try {
      gl.getExtension('WEBGL_lose_context')?.loseContext?.();
    } catch {
      /* ignore */
    }
    return true;
  } catch {
    return false;
  }
}

function showFatal(message) {
  const loading = document.getElementById('loading');
  const text = document.getElementById('loadingText');
  const spinner = document.getElementById('loadingSpinner');
  const reload = document.getElementById('btnReload');
  loading?.classList.remove('hidden');
  loading?.classList.add('error');
  spinner?.classList.add('hidden');
  if (text) text.textContent = message;
  if (reload) {
    reload.classList.remove('hidden');
    reload.onclick = () => window.location.reload();
  }
}

async function boot() {
  const container = document.getElementById('app');
  if (!container) {
    showFatal('Missing #app container.');
    return;
  }

  if (!hasWebGL2()) {
    showFatal(
      'WebGL 2 is not available in this browser.\nEnable hardware acceleration or try a recent Chrome, Edge, Firefox or Safari.'
    );
    return;
  }

  window.addEventListener('unhandledrejection', (e) => {
    console.error('[AsphaltRush] unhandled rejection', e?.reason || e);
  });

  let engine = null;
  let ui = null;
  try {
    engine = new GameEngine(container);
    ui = new UI(engine);
    engine.ui = ui;
    window.asphaltRush = engine; // debugging / automation hook
    await engine.init();
    ui.hideLoading();
    ui.onQualityChanged();
  } catch (err) {
    console.error('[AsphaltRush] boot failed', err);
    let msg = String(err?.message || err || 'Unknown error');
    if (/webgl|context/i.test(msg)) msg = `WebGL initialisation failed.\n${msg}`;
    showFatal(`Could not start Asphalt Rush.\n${msg}`);
    try {
      engine?.dispose?.();
    } catch {
      /* ignore */
    }
    return;
  }

  // ---- main loop -----------------------------------------------------------
  let last = performance.now();
  let running = true;
  let renderFails = 0;

  const frame = (now) => {
    if (!running) return;
    requestAnimationFrame(frame);

    // Clamp delta so tab switches / GC pauses never teleport the car.
    let dt = (now - last) / 1000;
    last = now;
    if (!(dt > 0)) dt = 0;
    else if (dt > 0.1) dt = 0.1;

    try {
      engine.update(dt);
      engine.render();
      renderFails = 0;
    } catch (err) {
      renderFails++;
      console.error('[AsphaltRush] frame error', err);
      if (renderFails === 1) ui.toast('GRAPHICS GLITCH · RECOVERING', 'warn');
      if (renderFails > 8) {
        running = false;
        showFatal(`Rendering stopped after repeated errors.\n${err?.message || err}`);
      }
    }
  };

  last = performance.now();
  requestAnimationFrame(frame);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => { void boot(); }, { once: true });
} else {
  void boot();
}
