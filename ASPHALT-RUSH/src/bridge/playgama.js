// Playgama Bridge SDK v2 adapter with a safe standalone/localStorage fallback.
//
// The Playgama runtime is injected as a classic script (window.bridge) by the
// Vite plugin. We read it lazily at runtime instead of importing the npm proxy:
// importing the npm module outside a platform throws on every property access,
// which breaks local preview and Playgama QA on desktop.
//
// Event semantics (verified against @playgama/bridge@2.5.3 runtime):
//   pause_state_changed        (isPaused: boolean — aggregated from ads/visibility/platform)
//   audio_state_changed        (isAudioEnabled: boolean)
//   visibility_state_changed   ("visible" | "hidden")
//   interstitial_state_changed ("loading" | "opened" | "closed" | "failed")
//   rewarded_state_changed     ("loading" | "opened" | "closed" | "failed" | "rewarded")

const STORAGE_PREFIX = 'asphaltRush:';
const LOCAL_PREFIX = 'asphalt_rush_v2_';
const INIT_TIMEOUT_MS = 5000;
const AD_TIMEOUT_MS = 60000;

const listeners = {
  pause: [],
  resume: [],
  mute: [],
  adStart: [],
  adEnd: [],
  storageAvailable: [],
};

let sdk = null;
let ready = false;
let initPromise = null;
let platformId = 'standalone';
let lastPauseState = false;
let pendingAd = null; // { type, resolve, timer, rewarded, settled }

function emit(name, ...args) {
  for (const cb of listeners[name] || []) {
    try {
      cb(...args);
    } catch (err) {
      console.warn(`[Playgama] listener "${name}" failed`, err);
    }
  }
}

function withTimeout(promise, ms, fallback) {
  let timer;
  return Promise.race([
    Promise.resolve(promise).catch(() => fallback),
    new Promise((resolve) => {
      timer = setTimeout(() => resolve(fallback), ms);
    }),
  ]).finally(() => clearTimeout(timer));
}

function readLocal(key) {
  try {
    const raw = localStorage.getItem(LOCAL_PREFIX + key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeLocal(key, value) {
  try {
    localStorage.setItem(LOCAL_PREFIX + key, JSON.stringify(value));
  } catch {
    /* private mode / quota — ignore */
  }
}

function removeLocal(key) {
  try {
    localStorage.removeItem(LOCAL_PREFIX + key);
  } catch {
    /* ignore */
  }
}

function finishPendingAd(state) {
  if (!pendingAd) return;
  const ad = pendingAd;
  if (ad.type === 'rewarded') {
    if (state === 'rewarded') {
      ad.rewarded = true;
      return; // wait for "closed" to settle
    }
    if (state === 'closed' || state === 'failed') {
      clearTimeout(ad.timer);
      pendingAd = null;
      emit('adEnd', { type: ad.type, rewarded: ad.rewarded });
      ad.resolve({ shown: true, rewarded: ad.rewarded, failed: state === 'failed' });
    }
  } else {
    if (state === 'closed' || state === 'failed') {
      clearTimeout(ad.timer);
      pendingAd = null;
      emit('adEnd', { type: ad.type });
      ad.resolve({ shown: true, completed: state === 'closed' });
    }
  }
}

function bindSdkEvents(b) {
  const on = (event, cb) => {
    try {
      b.on(event, cb);
    } catch (err) {
      console.warn(`[Playgama] failed to bind ${event}`, err);
    }
  };

  on('pause_state_changed', (isPaused) => {
    const paused = !!isPaused;
    if (paused === lastPauseState) return;
    lastPauseState = paused;
    if (paused) emit('pause', 'platform');
    else emit('resume', 'platform');
  });

  on('visibility_state_changed', (state) => {
    if (state === 'hidden') emit('pause', 'visibility');
    else emit('resume', 'visibility');
  });

  on('audio_state_changed', (isAudioEnabled) => {
    emit('mute', !isAudioEnabled);
  });

  on('interstitial_state_changed', (state) => {
    if (state === 'opened') emit('adStart', { type: 'interstitial' });
    finishPendingAd(state);
  });

  on('rewarded_state_changed', (state) => {
    if (state === 'opened') emit('adStart', { type: 'rewarded' });
    finishPendingAd(state);
  });

  on('platform_storage_availability_changed', (available) => {
    emit('storageAvailable', !!available);
  });
}

function startAd(type) {
  if (pendingAd) return null;
  return new Promise((resolve) => {
    const ad = { type, resolve, rewarded: false, timer: 0 };
    ad.timer = setTimeout(() => {
      if (pendingAd === ad) {
        pendingAd = null;
        emit('adEnd', { type });
        resolve({ shown: true, rewarded: false, completed: false, timedOut: true });
      }
    }, AD_TIMEOUT_MS);
    // Register the pending ad BEFORE announcing adStart so listeners (pause
    // bookkeeping, reward guards) already observe isAdPending() === true.
    pendingAd = ad;
    emit('adStart', { type });
  });
}

export const PlaygamaBridge = {
  /** True when the Playgama SDK initialized successfully. */
  isReady() {
    return ready;
  },

  isLocal() {
    return !ready;
  },

  getPlatformId() {
    return platformId;
  },

  async init() {
    if (initPromise) return initPromise;
    initPromise = (async () => {
      const runtime = (typeof window !== 'undefined' && (window.bridge || window.playgamaBridge)) || null;
      if (!runtime || typeof runtime.initialize !== 'function') {
        console.info('[Playgama] SDK runtime not found — running in standalone mode with localStorage saves.');
        ready = false;
        platformId = 'standalone';
        return false;
      }
      try {
        bindSdkEvents(runtime);
        await withTimeout(runtime.initialize(), INIT_TIMEOUT_MS, null);
        sdk = runtime;
        ready = true;
        let id = null;
        try {
          id = runtime.platform?.id || null;
        } catch {
          id = null;
        }
        platformId = id || 'playgama';
        console.info(`[Playgama] Bridge ready (platform: ${platformId})`);
        return true;
      } catch (err) {
        console.warn('[Playgama] initialize failed — using standalone fallback:', err?.message || err);
        sdk = null;
        ready = false;
        platformId = 'standalone';
        return false;
      }
    })();
    return initPromise;
  },

  // ---- lifecycle events ---------------------------------------------------
  onPause(cb) {
    listeners.pause.push(cb);
  },
  onResume(cb) {
    listeners.resume.push(cb);
  },
  onMute(cb) {
    listeners.mute.push(cb);
  },
  onAdStart(cb) {
    listeners.adStart.push(cb);
  },
  onAdEnd(cb) {
    listeners.adEnd.push(cb);
  },

  /** Tell the platform the game is interactive/loading finished. */
  sendMessage(message) {
    try {
      sdk?.platform?.sendMessage?.(message);
    } catch {
      /* non-critical */
    }
  },

  gameReady() {
    this.sendMessage('game_ready');
  },

  gameplayStarted() {
    this.sendMessage('gameplay_started');
  },

  gameplayStopped() {
    this.sendMessage('gameplay_stopped');
  },

  // ---- analytics ----------------------------------------------------------
  analytics(eventName, data) {
    try {
      sdk?.analytics?.send?.(eventName, data || {});
    } catch {
      /* analytics must never break gameplay */
    }
  },

  // ---- persistent storage -------------------------------------------------
  async load(key) {
    if (ready && sdk?.storage?.get) {
      try {
        const raw = await withTimeout(sdk.storage.get(STORAGE_PREFIX + key), 3000, undefined);
        if (raw === undefined) return readLocal(key); // timed out → local safety net
        if (raw == null) return null;
        if (typeof raw === 'string') {
          try {
            return JSON.parse(raw);
          } catch {
            return null;
          }
        }
        return raw;
      } catch (err) {
        console.warn('[Playgama] storage.get failed, using localStorage fallback', err?.message || err);
      }
    }
    return readLocal(key);
  },

  async save(key, value) {
    const snapshot = JSON.parse(JSON.stringify(value));
    writeLocal(key, snapshot);
    if (ready && sdk?.storage?.set) {
      try {
        await withTimeout(sdk.storage.set(STORAGE_PREFIX + key, JSON.stringify(snapshot)), 3000, null);
      } catch (err) {
        console.warn('[Playgama] storage.set failed (saved locally only)', err?.message || err);
      }
    }
  },

  async remove(key) {
    removeLocal(key);
    if (ready && sdk?.storage?.delete) {
      try {
        await withTimeout(sdk.storage.delete(STORAGE_PREFIX + key), 3000, null);
      } catch {
        /* ignore */
      }
    }
  },

  // ---- ads ----------------------------------------------------------------
  isInterstitialSupported() {
    try {
      return !!(ready && sdk?.advertisement?.isInterstitialSupported);
    } catch {
      return false;
    }
  },

  isRewardedSupported() {
    try {
      return !!(ready && sdk?.advertisement?.isRewardedSupported);
    } catch {
      return false;
    }
  },

  /** True while a rewarded or interstitial ad is in flight (pending SDK close/fail). */
  isAdPending() {
    return !!pendingAd;
  },

  /**
   * Shows an interstitial. Resolves { shown, completed }.
   * `onAdStart` / `onAdEnd` listeners pause/resume simulation + audio.
   */
  async showInterstitial() {
    if (!this.isInterstitialSupported()) return { shown: false, completed: false };
    if (pendingAd) return { shown: false, completed: false };
    const resultPromise = startAd('interstitial');
    try {
      sdk.advertisement.showInterstitial();
    } catch (err) {
      console.warn('[Playgama] showInterstitial failed', err?.message || err);
      if (pendingAd) finishPendingAd('failed');
      return { shown: false, completed: false };
    }
    return resultPromise;
  },

  /**
   * Shows a rewarded ad. Resolves { shown, rewarded, failed }.
   * Reward counts only when the SDK emits the "rewarded" state.
   */
  async showRewarded() {
    if (!this.isRewardedSupported()) return { shown: false, rewarded: false, failed: false };
    if (pendingAd) return { shown: false, rewarded: false, failed: false };
    const resultPromise = startAd('rewarded');
    try {
      sdk.advertisement.showRewarded();
    } catch (err) {
      console.warn('[Playgama] showRewarded failed', err?.message || err);
      if (pendingAd) finishPendingAd('failed');
      return { shown: false, rewarded: false, failed: true };
    }
    return resultPromise;
  },

  // ---- multiplayer runtime (used by multiplayerStub.js) -------------------
  getMultiplayerSdk() {
    if (!ready || !sdk?.multiplayer) return null;
    try {
      return sdk.multiplayer.isSupported ? sdk.multiplayer : null;
    } catch {
      return null;
    }
  },

  /** Raw SDK instance (null in standalone) for optional module events. */
  getRawSdk() {
    return ready ? sdk : null;
  },

  /** Read-only status for HUD (always safe). */
  getStatus() {
    return {
      mode: ready ? 'playgama' : 'standalone',
      platform: platformId,
      interstitial: this.isInterstitialSupported(),
      rewarded: this.isRewardedSupported(),
      adPending: !!pendingAd,
      multiplayer: !!this.getMultiplayerSdk(),
    };
  },
};
