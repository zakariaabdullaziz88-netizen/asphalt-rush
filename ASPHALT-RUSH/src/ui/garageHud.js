// Persistent garage state: selected car, unlocks, per-car upgrades, records, settings.
// Storage goes through the Playgama Bridge adapter (with localStorage fallback).
import { CARS, MAX_UPGRADE_LEVEL, getCar, upgradeCost, getEffectiveStats, PAINT_COLORS } from '../data/cars.js';
import { MAPS, MAP_IDS } from '../data/maps.js';
import { MAX_CREDITS, clamp } from '../game/constants.js';

const STORAGE_KEY = 'garage_v2';
const STARTING_CREDITS = 2500;

export class GarageHud {
  constructor() {
    this.selectedCarId = 'compact';
    this.unlocked = new Set(['compact']);
    this.unlockedMaps = new Set(['city']);
    this.upgrades = {}; // { [carId]: { engine, nitro, handling, braking } }
    this.records = {
      bestDistance: 0,
      bestEndlessScore: 0,
      bestRaceTime: null,
      bestLap: null,
      racesWon: 0,
      takedowns: 0,
      runs: 0,
    };
    this.settings = {
      quality: 'medium',
      autoQuality: true,
      muted: false,
      lastMode: 'endless',
      selectedMapId: 'city',
      musicVolume: 0.55,
      sfxVolume: 0.85,
    };
    this.credits = STARTING_CREDITS;
    this.loaded = false;
    this.paints = {}; // { [carId]: hexString }
    for (const car of CARS) {
      this._ensureUpgrades(car.id);
      if (!this.paints[car.id]) {
        this.paints[car.id] = car.color;
      }
    }
  }

  _ensureUpgrades(carId) {
    if (!this.upgrades[carId]) this.upgrades[carId] = { engine: 0, nitro: 0, handling: 0, braking: 0 };
    return this.upgrades[carId];
  }

  getUpgrades(carId) {
    return this._ensureUpgrades(carId);
  }

  /** Base stats + purchased upgrades for the selected car. */
  getEffectiveStats(carId) {
    return getEffectiveStats(carId, this.getUpgrades(carId));
  }

  isUnlocked(carId) {
    return this.unlocked.has(carId);
  }

  async load(bridge) {
    let d = null;
    try {
      d = await bridge.load(STORAGE_KEY);
    } catch {
      d = null;
    }
    this.loaded = true;
    if (!d || typeof d !== 'object') return;
    if (typeof d.selectedCarId === 'string') this.selectedCarId = d.selectedCarId;
    if (Array.isArray(d.unlocked)) {
      this.unlocked = new Set(d.unlocked.filter((id) => CARS.some((c) => c.id === id)));
      this.unlocked.add('compact');
    }
    if (Array.isArray(d.unlockedMaps)) {
      this.unlockedMaps = new Set(d.unlockedMaps.filter((id) => MAP_IDS.includes(id)));
      this.unlockedMaps.add('city');
    }
    if (d.paints && typeof d.paints === 'object') {
      for (const car of CARS) {
        const value = String(d.paints[car.id] || '').trim();
        const normalized = value.startsWith('#') ? value : `#${value}`;
        if (PAINT_COLORS.some((p) => p.hex.toLowerCase() === normalized.toLowerCase())) {
          this.paints[car.id] = normalized.toLowerCase();
        }
      }
    }
    if (this.settings && typeof this.settings === 'object' && typeof this.settings.selectedMapId !== 'string') this.settings.selectedMapId = 'city';
    if (!this.unlocked.has(this.selectedCarId)) this.selectedCarId = 'compact';
    if (d.upgrades && typeof d.upgrades === 'object') {
      for (const car of CARS) {
        const src = d.upgrades[car.id];
        const dst = this._ensureUpgrades(car.id);
        if (src) {
          for (const k of ['engine', 'nitro', 'handling', 'braking']) {
            dst[k] = clamp(Math.round(Number(src[k]) || 0), 0, MAX_UPGRADE_LEVEL);
          }
        }
      }
    }
    if (d.records && typeof d.records === 'object') {
      this.records = { ...this.records, ...d.records };
    }
    if (d.settings && typeof d.settings === 'object') {
      this.settings = { ...this.settings, ...d.settings };
    }
    this.settings.musicVolume = clamp(Number.isFinite(Number(this.settings.musicVolume)) ? Number(this.settings.musicVolume) : 0.55, 0, 1);
    this.settings.sfxVolume = clamp(Number.isFinite(Number(this.settings.sfxVolume)) ? Number(this.settings.sfxVolume) : 0.85, 0, 1);
    if (!MAP_IDS.includes(this.settings.selectedMapId) || !this.unlockedMaps.has(this.settings.selectedMapId)) this.settings.selectedMapId = 'city';
    if (Number.isFinite(d.credits)) this.credits = clamp(Math.floor(d.credits), 0, MAX_CREDITS);
    if (Number.isFinite(d.version) && d.version !== 2) {
      // Future migrations go here; unknown legacy blobs are ignored safely.
    }
  }

  async save(bridge) {
    if (!bridge) return;
    try {
      await bridge.save(STORAGE_KEY, {
        version: 2,
        selectedCarId: this.selectedCarId,
        unlocked: [...this.unlocked],
        unlockedMaps: [...this.unlockedMaps],
        upgrades: this.upgrades,
        paints: this.paints,
        records: this.records,
        settings: this.settings,
        credits: this.credits,
      });
    } catch (err) {
      console.warn('[Garage] save failed', err);
    }
  }

  selectCar(carId) {
    if (!this.unlocked.has(carId)) return false;
    this.selectedCarId = carId;
    return true;
  }

  unlockCar(carId) {
    const car = getCar(carId);
    if (this.unlocked.has(car.id)) return true;
    if (this.credits < car.unlockCost) return false;
    this.credits -= car.unlockCost;
    this.unlocked.add(car.id);
    return true;
  }

  /** Unlock a circuit map with credits; returns true when owned/just purchased. */
  unlockMap(mapId) {
    const map = MAPS.find((m) => m.id === mapId);
    if (!map) return false;
    if (this.unlockedMaps.has(map.id)) return true;
    const cost = Math.max(0, Number(map.unlockCost) || 0);
    if (this.credits < cost) return false;
    this.credits -= cost;
    this.unlockedMaps.add(map.id);
    return true;
  }

  buyUpgrade(carId, trackId) {
    const car = getCar(carId);
    if (!this.unlocked.has(car.id)) return false;
    const u = this.getUpgrades(car.id);
    if (!(trackId in u)) return false;
    const level = u[trackId];
    if (level >= MAX_UPGRADE_LEVEL) return false;
    const cost = upgradeCost(trackId, level);
    if (this.credits < cost) return false;
    this.credits -= cost;
    u[trackId] = level + 1;
    return true;
  }

  addCredits(amount) {
    this.credits = clamp(Math.round(this.credits + (Number(amount) || 0)), 0, MAX_CREDITS);
    return this.credits;
  }

  setPaint(carId, hex) {
    const value = String(hex || '').trim();
    const normalized = value.startsWith('#') ? value : `#${value}`;
    if (PAINT_COLORS.some((paint) => paint.hex.toLowerCase() === normalized.toLowerCase())) {
      this.paints[carId] = normalized.toLowerCase();
    }
  }

  getPaint(carId) {
    return this.paints[carId] || getCar(carId).color;
  }

  /** Record a finished run and return the credit reward. */
  recordRun(result) {
    this.records.runs = (this.records.runs || 0) + 1;
    let reward = 0;
    if (result.mode === 'endless') {
      const score = Math.max(0, Math.floor(result.score || 0));
      const takedowns = Math.max(0, Math.floor(result.takedowns || 0));
      reward = Math.max(25, Math.floor(score / 28) + takedowns * 60);
      this.records.bestEndlessScore = Math.max(this.records.bestEndlessScore || 0, score);
      this.records.bestDistance = Math.max(this.records.bestDistance || 0, Math.floor(result.distance || 0));
      this.records.takedowns = (this.records.takedowns || 0) + takedowns;
    } else {
      const place = clamp(Math.floor(result.position || 8), 1, 8);
      const table = [4000, 3000, 2200, 1600, 1200, 900, 700, 500];
      reward = table[place - 1] + Math.min(600, Math.floor((result.takedowns || 0) * 50));
      if (place === 1) this.records.racesWon = (this.records.racesWon || 0) + 1;
      if (result.time && Number.isFinite(result.time) && result.time > 5) {
        if (!this.records.bestRaceTime || result.time < this.records.bestRaceTime) this.records.bestRaceTime = result.time;
      }
      if (result.bestLap && Number.isFinite(result.bestLap) && result.bestLap > 2) {
        if (!this.records.bestLap || result.bestLap < this.records.bestLap) this.records.bestLap = result.bestLap;
      }
    }
    this.records.bestRaceTime = this.records.bestRaceTime || null;
    this.records.bestLap = this.records.bestLap || null;
    this.addCredits(reward);
    return reward;
  }
}
