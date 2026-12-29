// Playgama multiplayer stub (relay rooms) with graceful local fallback.
// The race itself always runs locally against AI rivals; when a Playgama
// relay room is available we also advertise the room and exchange lightweight
// progress/position snapshots so the race can be played head-to-head.
import { PlaygamaBridge } from './playgama.js';

export class MultiplayerStub {
  constructor() {
    this.sdk = null;
    this.available = false;
    this.state = 'idle'; // idle | connecting | in-room | error
    this.roomId = null;
    this.isHost = false;
    this.players = [];
    this.peers = new Map(); // id -> { id, name, progress, lap, speed, updatedAt }
    this.error = null;
    this._bound = false;
    this._onMessage = null;
    this._onRoomEvent = null;
  }

  refresh() {
    this.sdk = PlaygamaBridge.getMultiplayerSdk();
    this.available = !!this.sdk;
    if (this.available && !this._bound) this._bind();
    return this.available;
  }

  _bind() {
    if (!this.sdk || this._bound) return;
    this._bound = true;
    const safeOn = (target, evt, cb) => {
      try {
        target?.on?.(evt, cb);
      } catch {
        /* optional event */
      }
    };
    // Multiplayer events are documented on the root bridge; bind the
    // multiplayer module too in case a platform only emits them there.
    const root = PlaygamaBridge.getRawSdk?.();
    for (const target of [root, this.sdk]) {
      if (!target) continue;
      safeOn(target, 'multiplayer_message_received', (msg) => this._handleMessage(msg));
      safeOn(target, 'multiplayer_room_updated', () => this._syncPlayers());
      safeOn(target, 'multiplayer_player_joined', () => this._syncPlayers());
      safeOn(target, 'multiplayer_player_left', (p) => {
        const id = p?.id || p;
        if (id) this.peers.delete(id);
        this._syncPlayers();
      });
      safeOn(target, 'multiplayer_room_left', () => this._handleRoomLeft());
    }
  }

  _syncPlayers() {
    try {
      this.players = (this.sdk?.players || []).map((p) => ({ id: p.id, name: p.name, isHost: !!p.isHost }));
      this.isHost = !!this.sdk?.isHost;
    } catch {
      this.players = [];
    }
  }

  _handleRoomLeft() {
    this.state = 'idle';
    this.roomId = null;
    this.isHost = false;
    this.players = [];
    this.peers.clear();
  }

  _handleMessage(msg) {
    if (!msg || msg.type !== 'ar_state') return;
    const d = msg.data || {};
    const from = msg.from;
    if (!from) return;
    this.peers.set(from, {
      id: from,
      name: d.name || 'RIVAL',
      progress: Number(d.p) || 0,
      lap: Number(d.l) || 0,
      speed: Number(d.s) || 0,
      finished: !!d.f,
      updatedAt: performance.now(),
    });
    if (this._onMessage) {
      try {
        this._onMessage(this.peers.get(from));
      } catch {
        /* ignore */
      }
    }
  }

  /** Quick match: join an open room or create one. */
  async quickMatch() {
    if (!this.refresh()) {
      this.error = 'Multiplayer relay is not available on this platform.';
      return { ok: false, local: true, error: this.error };
    }
    if (this.state === 'connecting') return { ok: false, busy: true };
    this.state = 'connecting';
    this.error = null;
    try {
      const roomId = await this.sdk.joinOrCreateRoom({ maxPlayers: 8, properties: { game: 'asphalt-rush' } });
      this.roomId = roomId || this.sdk.roomId || 'room';
      this.state = 'in-room';
      this._syncPlayers();
      if (this._onRoomEvent) this._onRoomEvent();
      return { ok: true, roomId: this.roomId };
    } catch (err) {
      this.state = 'error';
      this.error = err?.message || 'Could not join a multiplayer room.';
      return { ok: false, local: true, error: this.error };
    }
  }

  leave() {
    try {
      this.sdk?.leaveRoom?.();
    } catch {
      /* ignore */
    }
    this._handleRoomLeft();
  }

  /** Broadcast this player's race snapshot (cheap: a few numbers). */
  broadcast(progress, lap, speed, finished, name) {
    if (this.state !== 'in-room' || !this.sdk) return;
    try {
      this.sdk.send('ar_state', {
        p: Math.round(progress),
        l: lap | 0,
        s: Math.round(speed),
        f: finished ? 1 : 0,
        name: name || 'PLAYER',
      });
    } catch {
      /* ignore transient send errors */
    }
  }

  onRoomEvent(cb) {
    this._onRoomEvent = cb;
  }

  onPeerUpdate(cb) {
    this._onMessage = cb;
  }

  /** Remote peers trimmed to recent updates. */
  getPeers() {
    const now = performance.now();
    const out = [];
    for (const p of this.peers.values()) {
      if (now - p.updatedAt < 5000) out.push(p);
    }
    return out;
  }

  get statusLabel() {
    if (this.state === 'in-room') return `ROOM ${String(this.roomId).slice(0, 10)} · ${Math.max(1, this.players.length)}/${Math.max(this.players.length, 8)}`;
    if (this.state === 'connecting') return 'CONNECTING…';
    if (this.state === 'error') return 'RELAY OFFLINE — RACING AI';
    return this.available ? 'RELAY READY' : 'LOCAL AI GRID';
  }
}
