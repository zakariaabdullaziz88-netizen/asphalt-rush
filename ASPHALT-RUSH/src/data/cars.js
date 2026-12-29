// Vehicle database for Asphalt Rush.
// All vehicles are original fictional designs (no licensed trademarks used).
// Each vehicle has a unique ID, manufacturer, category, stats, and silhouette reference.
// The system is data-driven: new vehicles can be added here without touching
// the garage, shop, showroom, or vehicle controller code.
import { clamp } from './../game/constants.js';

// ---------------------------------------------------------------------------
// Silhouette → physics dimensions + visual shape.
// These map to the procedural car builder in src/render/carFactory.js.
// New silhouettes can be added to carFactory.js SHAPES as needed.
const SILHOUETTES = {
  compact: { width: 1.72, length: 3.55, wheelbase: 2.35, wheelR: 0.32, mass: 1100, cgHeight: 0.42 },
  muscle:  { width: 1.96, length: 4.55, wheelbase: 2.85, wheelR: 0.36, mass: 1550, cgHeight: 0.44 },
  coupe:   { width: 1.86, length: 4.30, wheelbase: 2.65, wheelR: 0.34, mass: 1350, cgHeight: 0.40 },
  gt:      { width: 1.94, length: 4.65, wheelbase: 2.85, wheelR: 0.35, mass: 1420, cgHeight: 0.38 },
  hyper:   { width: 2.04, length: 4.75, wheelbase: 2.92, wheelR: 0.36, mass: 1380, cgHeight: 0.34 },
  suv:     { width: 2.02, length: 4.50, wheelbase: 2.80, wheelR: 0.44, mass: 2100, cgHeight: 0.55 },
};

// Category → default physics tuning (applied on top of base stats)
const CATEGORY_TUNING = {
  SPORTS:   { handlingBonus: 0.08, brakeBonus: 0.05, driftPenalty: 0.0 },
  SUPERCAR: { handlingBonus: 0.10, brakeBonus: 0.08, driftPenalty: 0.0 },
  HYPERCAR: { handlingBonus: 0.12, brakeBonus: 0.10, driftPenalty: 0.0 },
  MUSCLE:   { handlingBonus: -0.06, brakeBonus: -0.02, driftPenalty: 0.05 },
  CLASSIC:  { handlingBonus: -0.08, brakeBonus: -0.05, driftPenalty: 0.08 },
  LUXURY:   { handlingBonus: 0.02, brakeBonus: 0.0, driftPenalty: 0.02 },
  RACING:   { handlingBonus: 0.15, brakeBonus: 0.12, driftPenalty: -0.05 },
};

// ---------------------------------------------------------------------------
// Vehicle roster. Stats are normalized 0..1 unless noted.
// unlockCost: credits required to purchase (0 = free starter).
// category: one of SPORTS, SUPERCAR, HYPERCAR, MUSCLE, CLASSIC, LUXURY, RACING.
export const CARS = [
  // ------------------------------------------------- SPORTS CARS
  {
    id: 'compact', manufacturer: 'Asphalt Motors', model: 'Compact Tuner', category: 'SPORTS',
    color: '#22d3ee', accent: '#f8fafc',
    silhouette: 'compact',
    topSpeed: 0.55, accel: 0.60, handling: 0.75, braking: 0.70,
    weight: 1100, enginePower: 180, torque: 220, driftPerformance: 0.65,
    nitro: 0.50, unlockCost: 0,
    tagline: 'Nimble hatch. Point-and-shoot cornering and forgiving drifts.',
  },
  {
    id: 'sports_coupe', manufacturer: 'Velocity Motors', model: 'VX-7 Coupe', category: 'SPORTS',
    color: '#ff4438', accent: '#f8fafc',
    silhouette: 'coupe',
    topSpeed: 0.62, accel: 0.58, handling: 0.80, braking: 0.72,
    weight: 1350, enginePower: 260, torque: 310, driftPerformance: 0.70,
    nitro: 0.55, unlockCost: 3000,
    tagline: 'Balanced sports coupe with sharp turn-in and confident grip.',
  },
  {
    id: 'sports_gt', manufacturer: 'Apex Dynamics', model: 'GT-S Roadster', category: 'SPORTS',
    color: '#22c55e', accent: '#f8fafc',
    silhouette: 'gt',
    topSpeed: 0.70, accel: 0.62, handling: 0.72, braking: 0.75,
    weight: 1420, enginePower: 340, torque: 410, driftPerformance: 0.60,
    nitro: 0.60, unlockCost: 7500,
    tagline: 'Grand tourer built for high-speed stability and long-distance sprints.',
  },

  // ------------------------------------------------- SUPERCARS
  {
    id: 'super_italian', manufacturer: 'Velocità', model: 'S9 Spider', category: 'SUPERCAR',
    color: '#ff0000', accent: '#fff5f5',
    silhouette: 'gt',
    topSpeed: 0.78, accel: 0.72, handling: 0.78, braking: 0.80,
    weight: 1450, enginePower: 480, torque: 520, driftPerformance: 0.55,
    nitro: 0.65, unlockCost: 18000,
    tagline: 'Mid-engine supercar with razor-sharp response and a screaming top end.',
  },
  {
    id: 'super_german', manufacturer: 'Sturmwagen', model: 'R8X Turbo', category: 'SUPERCAR',
    color: '#0ea5e9', accent: '#f8fafc',
    silhouette: 'coupe',
    topSpeed: 0.75, accel: 0.68, handling: 0.82, braking: 0.82,
    weight: 1520, enginePower: 440, torque: 550, driftPerformance: 0.58,
    nitro: 0.62, unlockCost: 22000,
    tagline: 'All-weather supercar with quattro grip and devastating acceleration.',
  },
  {
    id: 'super_british', manufacturer: 'Knightbridge', model: 'DB-V12', category: 'SUPERCAR',
    color: '#059669', accent: '#f8fafc',
    silhouette: 'coupe',
    topSpeed: 0.72, accel: 0.65, handling: 0.80, braking: 0.78,
    weight: 1480, enginePower: 420, torque: 510, driftPerformance: 0.62,
    nitro: 0.58, unlockCost: 25000,
    tagline: 'Grand touring supercar blending luxury with track capability.',
  },

  // ------------------------------------------------- HYPERCARS
  {
    id: 'hyper_1', manufacturer: 'Phoenix Automotive', model: 'X-1 Hyper', category: 'HYPERCAR',
    color: '#39ff9c', accent: '#0f172a',
    silhouette: 'hyper',
    topSpeed: 0.96, accel: 0.86, handling: 0.58, braking: 0.85,
    weight: 1380, enginePower: 950, torque: 780, driftPerformance: 0.45,
    nitro: 0.86, unlockCost: 40000,
    tagline: 'Concept hypercar. Blistering top speed and the widest nitro tank.',
  },
  {
    id: 'hyper_2', manufacturer: 'Nova Motors', model: 'N-9R', category: 'HYPERCAR',
    color: '#f59e0b', accent: '#0f172a',
    silhouette: 'hyper',
    topSpeed: 0.92, accel: 0.82, handling: 0.65, braking: 0.88,
    weight: 1410, enginePower: 920, torque: 740, driftPerformance: 0.48,
    nitro: 0.82, unlockCost: 55000,
    tagline: 'Limited-production hypercar with active aero and hybrid boost.',
  },
  {
    id: 'hyper_3', manufacturer: 'Apex Dynamics', model: 'ZX-12', category: 'HYPERCAR',
    color: '#c084fc', accent: '#0f172a',
    silhouette: 'hyper',
    topSpeed: 0.98, accel: 0.90, handling: 0.60, braking: 0.82,
    weight: 1350, enginePower: 1050, torque: 820, driftPerformance: 0.42,
    nitro: 0.90, unlockCost: 75000,
    tagline: 'Track-focused hypercar with over 1000 hp and extreme top speed.',
  },

  // ------------------------------------------------- MUSCLE CARS
  {
    id: 'muscle', manufacturer: 'IronHorse', model: 'Street Muscle', category: 'MUSCLE',
    color: '#ff4438', accent: '#f8fafc',
    silhouette: 'muscle',
    topSpeed: 0.72, accel: 0.56, handling: 0.46, braking: 0.60,
    weight: 1550, enginePower: 420, torque: 620, driftPerformance: 0.75,
    nitro: 0.55, unlockCost: 5000,
    tagline: 'Long hood, wide hips. Straight-line brute with a roaring top end.',
  },
  {
    id: 'muscle_2', manufacturer: 'IronHorse', model: 'SS-454', category: 'MUSCLE',
    color: '#ef4444', accent: '#f8fafc',
    silhouette: 'muscle',
    topSpeed: 0.78, accel: 0.60, handling: 0.42, braking: 0.58,
    weight: 1700, enginePower: 520, torque: 720, driftPerformance: 0.78,
    nitro: 0.52, unlockCost: 15000,
    tagline: 'Big-block V8 monster. Massive torque, heavy momentum, raw power.',
  },
  {
    id: 'muscle_3', manufacturer: 'IronHorse', model: 'Charger R/T', category: 'MUSCLE',
    color: '#f97316', accent: '#f8fafc',
    silhouette: 'muscle',
    topSpeed: 0.80, accel: 0.58, handling: 0.44, braking: 0.62,
    weight: 1650, enginePower: 480, torque: 680, driftPerformance: 0.72,
    nitro: 0.56, unlockCost: 28000,
    tagline: 'Classic American muscle with modern supercharger and aggressive stance.',
  },

  // ------------------------------------------------- CLASSIC CARS
  {
    id: 'classic_1', manufacturer: 'Heritage Auto', model: 'GT-67', category: 'CLASSIC',
    color: '#d97706', accent: '#f8fafc',
    silhouette: 'muscle',
    topSpeed: 0.58, accel: 0.48, handling: 0.50, braking: 0.52,
    weight: 1450, enginePower: 300, torque: 420, driftPerformance: 0.68,
    nitro: 0.45, unlockCost: 8000,
    tagline: '1960s icon. Raw mechanical feel with vintage charm.',
  },
  {
    id: 'classic_2', manufacturer: 'Heritage Auto', model: '250GTO', category: 'CLASSIC',
    color: '#dc2626', accent: '#fff5f5',
    silhouette: 'coupe',
    topSpeed: 0.62, accel: 0.52, handling: 0.62, braking: 0.58,
    weight: 1250, enginePower: 280, torque: 340, driftPerformance: 0.60,
    nitro: 0.48, unlockCost: 18000,
    tagline: 'Legendary Italian classic. Beautiful proportions, timeless performance.',
  },

  // ------------------------------------------------- LUXURY CARS
  {
    id: 'luxury_1', manufacturer: 'Luxor', model: 'S-Class Sedan', category: 'LUXURY',
    color: '#cbd5e1', accent: '#1e293b',
    silhouette: 'suv',
    topSpeed: 0.55, accel: 0.50, handling: 0.60, braking: 0.65,
    weight: 1950, enginePower: 320, torque: 480, driftPerformance: 0.40,
    nitro: 0.42, unlockCost: 12000,
    tagline: 'Executive luxury with refined ride and effortless cruising.',
  },
  {
    id: 'luxury_2', manufacturer: 'Luxor', model: 'Maybach Coupe', category: 'LUXURY',
    color: '#1e293b', accent: '#f8fafc',
    silhouette: 'coupe',
    topSpeed: 0.65, accel: 0.55, handling: 0.65, braking: 0.70,
    weight: 2100, enginePower: 420, torque: 620, driftPerformance: 0.38,
    nitro: 0.45, unlockCost: 35000,
    tagline: 'Ultra-luxury grand tourer with handcrafted interior and silent power.',
  },

  // ------------------------------------------------- RACING CARS
  {
    id: 'race_1', manufacturer: 'Apex Racing', model: 'GT3-R', category: 'RACING',
    color: '#22d3ee', accent: '#ffffff',
    silhouette: 'gt',
    topSpeed: 0.82, accel: 0.70, handling: 0.90, braking: 0.92,
    weight: 1250, enginePower: 520, torque: 480, driftPerformance: 0.50,
    nitro: 0.70, unlockCost: 45000,
    tagline: 'Track weapon. Aerodynamic downforce, race brakes, competition suspension.',
  },
  {
    id: 'race_2', manufacturer: 'Apex Racing', model: 'Prototype LMP', category: 'RACING',
    color: '#ffb703', accent: '#000000',
    silhouette: 'hyper',
    topSpeed: 0.94, accel: 0.80, handling: 0.88, braking: 0.90,
    weight: 1150, enginePower: 680, torque: 520, driftPerformance: 0.35,
    nitro: 0.75, unlockCost: 85000,
    tagline: 'Le Mans prototype. Extreme downforce, hybrid energy recovery, alien pace.',
  },
];

// ---------------------------------------------------------------------------
// Upgrade system
export const UPGRADE_TRACKS = [
  { id: 'engine', label: 'ENGINE', desc: '+ Top speed & acceleration', baseCost: 240, color: '#ff7a1a' },
  { id: 'nitro', label: 'NITRO', desc: '+ Nitro tank capacity', baseCost: 210, color: '#22d3ee' },
  { id: 'handling', label: 'HANDLING', desc: '+ Steering response & grip', baseCost: 230, color: '#a855f7' },
  { id: 'braking', label: 'BRAKING', desc: '+ Stopping power & stability', baseCost: 260, color: '#ef4444' },
];

export const MAX_UPGRADE_LEVEL = 5;
export const upgradeCost = (trackId, level) => {
  const track = UPGRADE_TRACKS.find((t) => t.id === trackId);
  if (!track || level >= MAX_UPGRADE_LEVEL) return Infinity;
  return Math.round(track.baseCost * Math.pow(level + 1, 1.35));
};

export const getCar = (id) => CARS.find((c) => c.id === id) || CARS[0];

export const topSpeedKmh = (stats) => Math.round((52 + (stats?.topSpeed ?? 0.5) * 55) * 3.6);

// Apply category tuning to stats
export const getEffectiveStats = (carId, upgrades = { engine: 0, nitro: 0, handling: 0, braking: 0 }) => {
  const car = getCar(carId);
  const tuning = CATEGORY_TUNING[car.category] || CATEGORY_TUNING.SPORTS;
  return {
    ...car,
    topSpeed: clamp(car.topSpeed + upgrades.engine * 0.028, 0, 1),
    accel: clamp(car.accel + upgrades.engine * 0.03, 0, 1),
    handling: clamp(car.handling + upgrades.handling * 0.036 + tuning.handlingBonus, 0, 1),
    braking: clamp(car.braking + upgrades.braking * 0.032 + tuning.brakeBonus, 0, 1),
    nitro: clamp(car.nitro + upgrades.nitro * 0.05, 0, 1),
    weight: car.weight,
    enginePower: car.enginePower,
    torque: car.torque,
    driftPerformance: clamp(car.driftPerformance + tuning.driftPenalty, 0, 1),
    category: car.category,
    manufacturer: car.manufacturer,
  };
};

// Pretty names for race standings / AI rivals.
export function rivalName(car, index) {
  const callsigns = ['VIPER', 'BLAZE', 'GHOST', 'NOVA', 'RIPTIDE', 'TITAN', 'ECHO', 'ONYX'];
  return `${callsigns[index % callsigns.length]} · ${car.model}`;
}

// Get cars by category
export const getCarsByCategory = (category) => CARS.filter((c) => c.category === category);

// Get all categories
export const getCategories = () => [...new Set(CARS.map((c) => c.category))];

// Get cars by manufacturer
export const getCarsByManufacturer = (manufacturer) => CARS.filter((c) => c.manufacturer === manufacturer);

// Get all manufacturers
export const getManufacturers = () => [...new Set(CARS.map((c) => c.manufacturer))];

// Available paint colors for customization
export const PAINT_COLORS = [
  { id: 'red', hex: '#ff3b30', label: 'RADIANT RED' },
  { id: 'blue', hex: '#22d3ee', label: 'CYAN BLUE' },
  { id: 'yellow', hex: '#ffd166', label: 'AMBER YELLOW' },
  { id: 'green', hex: '#39ff9c', label: 'NEON GREEN' },
  { id: 'purple', hex: '#c084fc', label: 'VIOLET PURPLE' },
  { id: 'white', hex: '#f8fafc', label: 'PEARL WHITE' },
  { id: 'black', hex: '#0f172a', label: 'MIDNIGHT BLACK' },
  { id: 'orange', hex: '#ff7a1a', label: 'SUNSET ORANGE' },
];

export const getPaintColor = (id) => PAINT_COLORS.find((c) => c.id === id) || PAINT_COLORS[0];

// Customization state keys (persisted per car)
export const CUSTOMIZATION_KEYS = ['paintColor', 'rimColor', 'spoiler'];