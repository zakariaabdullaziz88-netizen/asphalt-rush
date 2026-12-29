// Wet neon road: PBR asphalt, instanced lane dashes + red/white curbs,
// and a throttled planar reflection pass blended into the asphalt.
import * as THREE from 'three';
import { ROAD } from '../game/constants.js';
import { createAsphaltTextures, createCurbTexture } from './materialsPBR.js';
import { WetReflector } from './wetReflector.js';

const ROAD_LENGTH = 840; // 60m-quantised so every texture / instanced pattern tiles seamlessly
const SNAP = 60;
const DASH_PERIOD = 12;
const DASH_COUNT_PER_LANE = ROAD_LENGTH / DASH_PERIOD;
const CURB_PERIOD = 4;
const CURB_COUNT_SIDE = ROAD_LENGTH / CURB_PERIOD;
const TEX_REPEAT_X = 4;
const TEX_REPEAT_Y = 100;
const WET_REPEAT_Y = 28;

export function createRoad(scene, camera, preset) {
  const asphalt = createAsphaltTextures(true);
  const roadMat = new THREE.MeshStandardMaterial({
    map: asphalt.map,
    roughnessMap: asphalt.roughnessMap,
    metalnessMap: asphalt.metalnessMap,
    normalMap: asphalt.normalMap,
    normalScale: new THREE.Vector2(0.7, 0.7),
    metalness: 1.0,
    roughness: 1.0,
    color: 0xb4bfd2,
    envMapIntensity: 0.5,
  });
  for (const t of [asphalt.map, asphalt.roughnessMap, asphalt.metalnessMap, asphalt.normalMap]) {
    t.repeat.set(TEX_REPEAT_X, TEX_REPEAT_Y);
  }

  const group = new THREE.Group();
  group.name = 'road-group';
  scene.add(group);

  const roadGeo = new THREE.PlaneGeometry(24, ROAD_LENGTH, 1, 1);
  const road = new THREE.Mesh(roadGeo, roadMat);
  road.rotation.x = -Math.PI / 2;
  road.position.set(0, 0, ROAD_LENGTH / 2);
  road.receiveShadow = false;
  road.renderOrder = 0;
  group.add(road);

  // Dark ground beneath everything (moves with the road group).
  const groundMat = new THREE.MeshStandardMaterial({ color: 0x070b16, roughness: 0.95, metalness: 0.0 });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(420, ROAD_LENGTH), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(0, -0.14, ROAD_LENGTH / 2);
  group.add(ground);

  // ---- lane markings (instanced) ----
  const paintMat = new THREE.MeshStandardMaterial({
    color: 0xe9f0ff, roughness: 0.45, metalness: 0.0,
    emissive: 0x5f7fb8, emissiveIntensity: 0.22,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  });
  const dashGeo = new THREE.PlaneGeometry(0.22, 4.2);
  const dashCount = ROAD.DASH_X.length * DASH_COUNT_PER_LANE;
  const dashes = new THREE.InstancedMesh(dashGeo, paintMat, dashCount);
  dashes.frustumCulled = false;
  dashes.renderOrder = 1;
  group.add(dashes);

  // solid edge lines
  const edgeGeo = new THREE.PlaneGeometry(0.2, ROAD_LENGTH - 2);
  for (const side of [-1, 1]) {
    const edge = new THREE.Mesh(edgeGeo, paintMat);
    edge.rotation.x = -Math.PI / 2;
    edge.position.set(side * ROAD.EDGE_X, 0.022, ROAD_LENGTH / 2);
    edge.renderOrder = 1;
    group.add(edge);
  }

  // ---- curbs (instanced, red/white) ----
  const curbTex = createCurbTexture();
  curbTex.repeat.set(1, 1);
  const curbMat = new THREE.MeshStandardMaterial({
    map: curbTex, roughness: 0.62, metalness: 0.05,
    roughnessMap: asphalt.roughnessMap, // reuses subtle roughness variation (tiled separately)
  });
  // roughnessMap repeat is overridden by material's map transforms only if same uv channel; avoid
  // mismatched repeats by not using roughnessMap here.
  curbMat.roughnessMap = null;
  const curbGeo = new THREE.BoxGeometry(0.6, 0.2, 3.84);
  const curbCount = CURB_COUNT_SIDE * 2;
  const curbs = new THREE.InstancedMesh(curbGeo, curbMat, curbCount);
  curbs.frustumCulled = false;
  const red = new THREE.Color(0xd92b3a);
  const white = new THREE.Color(0xf2f5fa);
  for (let side = 0; side < 2; side++) {
    for (let i = 0; i < CURB_COUNT_SIDE; i++) {
      curbs.setColorAt(side * CURB_COUNT_SIDE + i, i % 2 === 0 ? red : white);
    }
  }
  if (curbs.instanceColor) curbs.instanceColor.needsUpdate = true;
  group.add(curbs);

  // ---- planar reflection overlay ----
  const reflector = new WetReflector(new THREE.PlaneGeometry(24, ROAD_LENGTH), {
    color: 0x9db4de,
    textureWidth: preset.reflectionSize || 320,
    textureHeight: preset.reflectionSize || 320,
    frameInterval: preset.reflectionInterval || 2,
    clipBias: 0.004,
    wetMap: asphalt.wetMask,
    opacity: 0.56,
    wetRepeat: new THREE.Vector2(2, WET_REPEAT_Y),
  });
  reflector.rotation.x = -Math.PI / 2;
  reflector.position.set(0, 0.016, ROAD_LENGTH / 2);
  group.add(reflector);
  reflector.setEnabled(!!preset.reflection);

  // ---- LOW / reflection-off fallback: env-map wet sheen ----
  // When the planar mirror is disabled we still want wet asphalt to pick up
  // the sky/neon environment. A masked metallic standard overlay samples the
  // scene environment map directly (no extra render pass), driven by the very
  // same procedural wet-patch mask as the planar reflector.
  const sheenMask = asphalt.wetMask.clone();
  sheenMask.repeat.set(2, WET_REPEAT_Y);
  sheenMask.needsUpdate = true;
  const sheenMat = new THREE.MeshStandardMaterial({
    color: 0x9db8e6,
    roughness: 0.08,
    metalness: 1.0,
    envMapIntensity: 1.55,
    alphaMap: sheenMask,
    transparent: true,
    opacity: 0.62,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const sheen = new THREE.Mesh(new THREE.PlaneGeometry(24, ROAD_LENGTH), sheenMat);
  sheen.name = 'road-env-sheen';
  sheen.rotation.x = -Math.PI / 2;
  sheen.position.set(0, 0.015, ROAD_LENGTH / 2);
  sheen.renderOrder = 2;
  sheen.visible = !preset.reflection;
  group.add(sheen);

  const dummy = new THREE.Object3D();
  let baseZ = null;

  function rebuildMarkings() {
    let idx = 0;
    for (let lane = 0; lane < ROAD.DASH_X.length; lane++) {
      for (let i = 0; i < DASH_COUNT_PER_LANE; i++) {
        dummy.position.set(ROAD.DASH_X[lane], 0.021, 2 + i * DASH_PERIOD + 4);
        dummy.rotation.set(-Math.PI / 2, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        dashes.setMatrixAt(idx++, dummy.matrix);
      }
    }
    dashes.instanceMatrix.needsUpdate = true;

    let c = 0;
    for (let side = 0; side < 2; side++) {
      const x = (side === 0 ? -1 : 1) * ROAD.CURB_X;
      for (let i = 0; i < CURB_COUNT_SIDE; i++) {
        dummy.position.set(x, 0.11, 2 + i * CURB_PERIOD);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        curbs.setMatrixAt(c++, dummy.matrix);
      }
    }
    curbs.instanceMatrix.needsUpdate = true;
  }
  rebuildMarkings();

  function update(playerZ, _time) {
    const newBase = Math.floor((playerZ - 30) / SNAP) * SNAP;
    if (newBase !== baseZ) {
      baseZ = newBase;
      group.position.z = baseZ;
      rebuildMarkings();
    }
  }

  function setQuality(p) {
    const planar = !!p.reflection;
    reflector.setSize(p.reflectionSize || 256, p.reflectionSize || 256);
    reflector.setInterval(p.reflectionInterval || 1);
    reflector.setEnabled(planar);
    // Planar reflection ON (MED/HIGH) → mirror overlay; OFF (LOW) → env-map sheen.
    sheen.visible = !planar;
    if (planar) sheenMat.envMapIntensity = 0;
    else sheenMat.envMapIntensity = 1.55;
  }

  /** Re-upload instanced lane dashes/curbs after a WebGL context restore. */
  function reuploadInstances() {
    rebuildMarkings();
    dashes.instanceMatrix.needsUpdate = true;
    curbs.instanceMatrix.needsUpdate = true;
    if (curbs.instanceColor) curbs.instanceColor.needsUpdate = true;
  }

  /** Recreate GPU-only render targets (planar mirror) after context loss. */
  function recreateTargets() {
    reflector.recreateTargets?.();
  }

  return { group, road, reflector, sheen, update, setQuality, reuploadInstances, recreateTargets };
}
