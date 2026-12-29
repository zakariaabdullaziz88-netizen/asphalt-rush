# Asphalt Rush

A dusk-to-midnight arcade street racer for the browser, built with **Vite + Three.js r169 (WebGL2)** and wrapped with the **@playgama/bridge** SDK. Every texture, mesh, light and sound is generated procedurally at runtime — the game ships **zero image, model or audio files**, only code, so there is nothing to 404 and the whole build is ~1.1 MB uncompressed (~0.2 MB gzipped, plus the 413 KB Playgama runtime).

## Gameplay

| Mode | What you do |
| --- | --- |
| **Endless Traffic** | Weave through escalating civilian traffic. Near-misses and takedowns (lane-swipe crashes) charge nitro and build a combo multiplier. Ends when you wreck; rewards go to credits. |
| **Circuit Race** | 3 laps of a 2,000 m neon boulevard against 7 AI rivals, 8-car grid, 3-2-1-GO countdown, boost pads, slipstream, live standings, lap/best-lap timing and a full results table. |

Both modes start from the **Garage** menu, can be paused (`Esc`/`P` or the pause button) with restart/quit, and finish on a results screen with earned credits and Retry / Garage buttons.

### Controls

| Action | Keyboard | Touch |
| --- | --- | --- |
| Throttle | `W` / `↑` | GAS |
| Brake / Reverse | `S` / `↓` / `Space` | BRAKE |
| Steer | `A` `D` / `←` `→` | ◀ ▶ |
| Nitro | `Left Shift` / `Right Shift` | NITRO |
| Drift (drift-bank nitro) | `Q` / `E` | DRIFT |
| Pause | `Esc` / `P` | Pause button |
| Mute / Fullscreen | topbar buttons | topbar buttons |

Touch pads only appear on true touch-first devices (`pointer: coarse` + `hover: none`) and toggle with the active input method, so they stay hidden on desktop.

### Cars, garage & persistence

Six distinct silhouette classes (see `src/data/cars.js`): **Compact Tuner**, **Street Muscle**, **Drift Coupe**, **GT Track**, **Hyper Interceptor**, **Heavy SUV** — each with its own lofted body, wing/spoiler/bullbar/scoop kit, proportions and stats (top speed / acceleration / handling / nitro capacity). Cars are unlocked with credits; Engine / Nitro / Handling upgrades raise effective stats and persist along with credits, records and settings.

Progress, credits, unlocks, upgrades, records and settings persist through `@playgama/bridge` storage when available, falling back to `localStorage`, and finally to in-memory defaults if storage is blocked.

## Rendering stack

The render pipeline lives in `src/render/`:

- **`materialsPBR.js`** — procedural PBR texture library: paired albedo / roughness / metalness / normal (Sobel from generated height fields) for wet asphalt, concrete, building facades with emissive lit windows, clearcoat car paint with metallic flakes and micro-scratches, and worn/rusty metal, plus billboard, chevron, hazard, curb, glow, shadow-blob and god-ray canvases. Tileable smooth value-noise fields drive asphalt marbling and puddle wetness so the road tiles seamlessly.
- **`wetReflector.js` + `planarRoad.js`** — throttled planar reflection (`WetReflector`, HDR half-float target, oblique near-plane clip) blended over the PBR asphalt by a world-anchored wetness mask, Fresnel and micro-jitter, with dynamic resolution / frame-interval driven by quality and an automatic disable fallback. Lane dashes, edge lines and red/white curbs are `InstancedMesh` batches snapped every 60 m to follow the player.
- **`instancedCity.js`** — chunked, recycled city blocks built almost entirely from `InstancedMesh` batches: buildings with emissive window facades, guardrails, streetlights + additive lamp cones, sidewalks, trees, gantries, neon billboards, tunnel segments with light shafts and distance-based chunk culling.
- **`postFX.js`** — `EffectComposer` chain: `RenderPass` (linear HDR) → selective `UnrealBloomPass` (threshold sits just above lit facades so only emissive lights, brake lights, flames, billboards and windows glow) → `OutputPass` (ACES Filmic tone mapping + sRGB) → custom `AsphaltGradeShader` (S-curve contrast, split-toning cool shadows / warm highlights, saturation, vignette, chromatic aberration, grain) → FXAA (patched to drop the out-of-range LOD bias). The HUD is DOM, so bloom can never wash it out.
- **`volumetrics.js` + `sky.js`** — additive cone volumes on layer 2 (headlight beams, street-lamp cones, tunnel shafts) plus dusk sky shader with sun glow/disc, stars and additive god-ray planes, scaled by the active preset. Volumetric objects are masked out of the planar reflection pass.
- **`carFactory.js`** — procedural car builder: lofted body + glass greenhouse, painted roof, trim, silhouette kits, wheels with spin/steer groups, suspension pitch/roll, per-car emissive head/tail lights, nitro flames, underglow, contact shadow, additive headlight cones and halos.
- **`trafficFleet.js`** — instanced civilian traffic (body / cabin / lights) synced from the mode's traffic list.

### Camera & feel

`src/game/cameraRig.js` implements the chase rig: damped lag and banking roll, velocity-based FOV kick, ramp/air height shift, nitro pull-back, drift yaw follow and directional impact shake. `src/game/engine.js` adds hit-stop on heavy bumps, slow-mo on takedowns, fixed-timestep simulation (1/60 s, max 5 substeps per frame) and clamped frame delta.

### Quality presets

`src/game/quality.js` defines **LOW / MEDIUM / HIGH** presets (pixel ratio, reflection size/interval, bloom, FXAA, volumetrics, city draw chunks, particle budget, exposure). **AUTO** monitors frame time with hysteresis and cooldowns and steps quality up or down while playing. The topbar chip shows `AUTO · <LEVEL>` or `MANUAL · <LEVEL>`; the pause overlay also offers LOW / MED / HIGH / AUTO. LOW turns the planar reflection off, and reflection/bloom failures degrade gracefully.

## Playgama Bridge

- Runtime: `@playgama/bridge/vite` (`mode: 'local'`) injects `./playgama-bridge.js`; a small middleware in `vite.config.js` serves it from `node_modules/@playgama/bridge/dist/` during `npm run dev`, and the build emits `dist/playgama-bridge.js`.
- Config: `public/playgama-bridge-config.json` (`{ "loadingScreenType": "none" }`) hides the bridge loading overlay; the game ships its own loading screen and favicon as inline data URIs.
- `src/bridge/playgama.js` lazily resolves `window.bridge || window.playgamaBridge`, guards every call, subscribes to `audio_state_changed` / `pause` / `resume` and falls back cleanly to standalone mode when the bridge is missing or fails to initialise.
- `src/bridge/multiplayerStub.js` exposes a room/state stub that uses bridge multiplayer when available and stays local otherwise (Race Mode's "LOCAL AI GRID" label reflects this).
- In local dev without a real platform the bridge logs in as `mock`; `public/playgama-bridge-config.json` can be swapped when testing on the Playgama console.

## Project layout

```
index.html               shell, HUD/menu/pause/results markup, inline favicon
public/                  playgama-bridge-config.json
scripts/check.mjs        node --check over every src/**/*.js module
src/main.js              boot, WebGL2 guard, rAF loop, fatal fallback
src/style.css            HUD, menu, garage, pause, results, touch & toast styling
src/game/                constants, quality, input, physics, cameraRig, aiRacers, engine
src/game/modes/          endlessTraffic.js, raceGrid.js
src/render/              materialsPBR, wetReflector, planarRoad, postFX, volumetrics,
                         sky, carFactory, trafficFleet, instancedCity
src/ui/                  ui.js (HUD/menu/garage/results), garageHud.js (persistence/stats)
src/bridge/              playgama.js, multiplayerStub.js
src/audio/               audioManager.js (Web Audio procedural SFX/music, mute-safe)
src/data/cars.js         six car definitions + rival names
vite.config.js           Vite + Playgama bridge plugin + dev bridge-serve middleware
```

## Development

Requires Node 18+ (developed on Node 26). On Windows use `npm.cmd` if PowerShell blocks `npm.ps1`.

```bash
npm install
npm run dev       # Vite dev server with bridge + relative-path asset serving
npm run check     # syntax-check every module in src/ (node --check)
npm run build     # production build to dist/
npm run verify    # check + build
npm run preview   # serve dist/ locally
```

## Publishing to Playgama — checklist

1. `npm run verify` passes (25/25 modules parse, Vite build succeeds).
2. `dist/` contains `index.html`, `playgama-bridge.js`, `playgama-bridge-config.json` and hashed `assets/`; all references are relative (`./`).
3. Total build size is far below the 300 MB limit (~1.1 MB raw).
4. ZIP the **contents** of `dist/` (not the folder itself) and upload to the Playgama console.
5. In the console / on a test device, verify: bridge initialises (no longer `mock`), loading screen completes, audio mutes/unmutes with the platform, ads/pause hooks pause simulation and audio, storage save/load round-trips credits and unlocks, and multiplayer stub reports the platform capability.
6. Test both modes on a desktop browser (keyboard) and a touch device (on-screen pads, pause/resume, fullscreen, mute), and cycle LOW / MEDIUM / HIGH / AUTO for frame rate.
