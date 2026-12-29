// Keyboard + touch input. Normalizes to { throttle, brake, steer, drift, nitro }.
// steer: +1 = left, -1 = right (world +X is screen-left when chasing toward +Z).
const KEY_MAP = {
  KeyW: 'up',
  ArrowUp: 'up',
  KeyS: 'down',
  ArrowDown: 'down',
  KeyA: 'left',
  ArrowLeft: 'left',
  KeyD: 'right',
  ArrowRight: 'right',
  Space: 'brake',
  ShiftLeft: 'nitro',
  ShiftRight: 'nitro',
  KeyQ: 'drift',
  KeyE: 'drift',
};

export class InputManager {
  constructor() {
    this.keys = { up: false, down: false, left: false, right: false, brake: false, nitro: false, drift: false };
    this.touch = { gas: false, brake: false, left: false, right: false, nitro: false, drift: false };
    this.onPauseToggle = null;
    this.onAnyKey = null;
    this.enabled = true;
    this._boundTouch = [];
    this._onKeyDown = this._onKeyDown.bind(this);
    this._onKeyUp = this._onKeyUp.bind(this);
    this._onBlur = this._onBlur.bind(this);
    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
    window.addEventListener('blur', this._onBlur);
    this._bindTouch();
  }

  _onKeyDown(e) {
    const target = e.target;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'SELECT' || target.tagName === 'TEXTAREA')) return;
    if (this.onAnyKey) this.onAnyKey();
    if (e.code === 'Escape' || e.code === 'KeyP') {
      if (!e.repeat && this.onPauseToggle) this.onPauseToggle();
      return;
    }
    const action = KEY_MAP[e.code];
    if (!action) return;
    if (e.code === 'Space' || e.code.startsWith('Arrow')) e.preventDefault();
    if (e.repeat) return;
    this.keys[action] = true;
  }

  _onKeyUp(e) {
    const action = KEY_MAP[e.code];
    if (action) this.keys[action] = false;
  }

  _onBlur() {
    this.clear();
  }

  _bindTouch() {
    const bind = (id, action, prop) => {
      const el = document.getElementById(id);
      if (!el) return;
      const down = (e) => {
        e.preventDefault();
        this.touch[prop] = true;
        el.classList.add('pressed');
        try { el.setPointerCapture?.(e.pointerId); } catch { /* ignore */ }
      };
      const up = (e) => {
        if (e) e.preventDefault();
        this.touch[prop] = false;
        el.classList.remove('pressed');
      };
      const opts = { passive: false };
      el.addEventListener('pointerdown', down, opts);
      el.addEventListener('pointerup', up, opts);
      el.addEventListener('pointercancel', up, opts);
      el.addEventListener('lostpointercapture', up, opts);
      el.addEventListener('contextmenu', (e) => e.preventDefault());
      this._boundTouch.push({ el, action, prop });
    };
    bind('gas', 'up', 'gas');
    bind('brake', 'down', 'brake');
    bind('left', 'left', 'left');
    bind('right', 'right', 'right');
    bind('nitro', 'nitro', 'nitro');
    bind('drift', 'drift', 'drift');
  }

  clear() {
    for (const k of Object.keys(this.keys)) this.keys[k] = false;
    for (const k of Object.keys(this.touch)) this.touch[k] = false;
    for (const b of this._boundTouch) b.el.classList.remove('pressed');
  }

  /** Re-arm keyboard listeners and drop stuck touch state (used after WebGL context restore). */
  rebind() {
    this.clear();
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
    window.removeEventListener('blur', this._onBlur);
    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
    window.addEventListener('blur', this._onBlur);
  }

  getVehicleInput() {
    if (!this.enabled) return { throttle: 0, brake: 0, steer: 0, drift: false, nitro: false, slipstream: false };
    const up = this.keys.up || this.touch.gas;
    const down = this.keys.down || this.touch.brake;
    const brake = this.keys.brake || this.touch.brake;
    let steer = 0;
    if (this.keys.left || this.touch.left) steer += 1;
    if (this.keys.right || this.touch.right) steer -= 1;
    return {
      throttle: up && !down ? 1 : 0,
      brake: down || brake ? 1 : 0,
      steer,
      drift: this.keys.drift || this.touch.drift,
      nitro: this.keys.nitro || this.touch.nitro,
      slipstream: false,
    };
  }

  dispose() {
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
    window.removeEventListener('blur', this._onBlur);
    this._boundTouch = [];
  }
}
