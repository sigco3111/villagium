import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { makeRng } from './rng';
import { Terrain, VILLAGE_R } from './gfx/terrain';
import { Sky } from './gfx/sky';
import { Person, ROLES, rollLook } from './gfx/people';
import { BuildingKind, FOOTPRINT, KINDS, makeBuilding } from './gfx/buildings';
import { Sim, SaveData, DAY_SECONDS } from './sim/sim';
import { Lang, NAMES, ROLE_LABEL, t } from './i18n';

const SAVE_KEY = 'villagium-save-v1', LANG_KEY = 'villagium-lang';
const qs = new URLSearchParams(location.search);
let lang: Lang = (localStorage.getItem(LANG_KEY) as Lang) || (navigator.language.startsWith('ko') ? 'ko' : 'en');

const canvas = document.getElementById('c') as HTMLCanvasElement;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(48, 1, 0.5, 600);
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true; controls.dampingFactor = 0.08;
controls.maxPolarAngle = Math.PI * 0.46; controls.minDistance = 8; controls.maxDistance = 90;
controls.enablePan = true; controls.screenSpacePanning = false;

// ---- world ----
function loadSave(): SaveData | null {
  try { const s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); return s && s.v === 1 ? s : null; } catch { return null; }
}
let save = loadSave();
const seed = save?.seed ?? Math.floor(Math.random() * 1e9);
const terrain = new Terrain(seed);
scene.add(terrain.group);
const sky = new Sky(scene);
const sim = new Sim(terrain, seed, save?.name ?? t(lang).defaultName, save?.simTime ?? 0);

// buildings in the village (placed once; M2 will turn this into resident-driven construction)
const brng = makeRng(seed ^ 0xb11d);
const village = new THREE.Group();
scene.add(village);
const layout: { kind: BuildingKind; ang: number; r: number }[] = [
  { kind: 'well', ang: 0, r: 0 },
  { kind: 'house', ang: 0.2, r: 8.5 }, { kind: 'house', ang: 1.3, r: 9.5 }, { kind: 'house', ang: 2.4, r: 8.2 }, { kind: 'house', ang: 5.2, r: 9.0 },
  { kind: 'farm', ang: 3.4, r: 11 }, { kind: 'store', ang: 4.4, r: 8.6 }, { kind: 'smithy', ang: 5.9, r: 10.5 }, { kind: 'tower', ang: 3.0, r: 14.5 },
];
for (const L of layout) {
  const x = Math.cos(L.ang + brng.range(-0.05, 0.05)) * L.r, z = Math.sin(L.ang) * L.r;
  const b = makeBuilding(L.kind, brng);
  b.position.set(x, terrain.heightAt(x, z), z);
  b.rotation.y = L.r === 0 ? 0 : Math.atan2(-x, -z) + brng.range(-0.15, 0.15);
  village.add(b);
}

// residents
const persons: Person[] = [];
const prng = makeRng(seed ^ 0x9e0b);
for (const r of sim.residents) {
  const p = new Person(rollLook(prng, r.role));
  scene.add(p.root); persons.push(p);
}

// ---- showcase (look sample) ----
const showcase = new THREE.Group();
showcase.position.set(400, 0, 0);
scene.add(showcase);
{
  const ground = new THREE.Mesh(new THREE.CircleGeometry(60, 48).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x86b35e, roughness: 0.95 }));
  ground.receiveShadow = true; showcase.add(ground);
  const plaza = new THREE.Mesh(new THREE.CircleGeometry(14, 40).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xbfae88, roughness: 1 }));
  plaza.position.set(0, 0.02, 2); showcase.add(plaza);
  const srng = makeRng(777);
  KINDS.forEach((k, i) => {
    const b = makeBuilding(k, srng);
    const half = FOOTPRINT[k] / 2;
    void half;
    b.position.set((i - 2.5) * 8.4, 0, -10);
    showcase.add(b);
  });
}
const lineup: Person[] = [];
{
  const srng = makeRng(4242);
  for (let i = 0; i < 20; i++) {
    const role = i < 14 ? ROLES[i % ROLES.length] : ROLES[(i * 3) % ROLES.length];
    const p = new Person(rollLook(srng, role));
    const row = Math.floor(i / 10), col = i % 10;
    p.root.position.set((col - 4.5) * 2.1, 0, 1 + row * 3.2);
    p.root.rotation.y = (srng.next() - 0.5) * 0.5;
    showcase.add(p.root); lineup.push(p);
  }
}

// ---- state ----
let inSample = qs.get('view') === 'sample' || qs.get('view') === 'people';
let speed = qs.has('speed') ? Number(qs.get('speed')) : 1;
let fixedHour: number | null = qs.has('t') ? Number(qs.get('t')) : null;
const home = { pos: new THREE.Vector3(26, 20, 28), tgt: new THREE.Vector3(0, 1.5, 0) };
const sampleCam = qs.get('view') === 'people'
  ? { pos: new THREE.Vector3(400, 2.6, 15), tgt: new THREE.Vector3(400, 1.2, 1) }
  : { pos: new THREE.Vector3(400, 7.5, 19), tgt: new THREE.Vector3(400, 1.5, -3) };
function setView(sample: boolean) {
  inSample = sample;
  const c = sample ? sampleCam : home;
  camera.position.copy(c.pos); controls.target.copy(c.tgt); controls.update();
  refreshUI();
}
if (qs.has('cam')) {
  const v = qs.get('cam')!.split(',').map(Number);
  camera.position.set(v[0], v[1], v[2]); controls.target.set(v[3], v[4], v[5]);
}

// ---- UI ----
const $ = (id: string) => document.getElementById(id)!;
const speeds = [0, 1, 2, 4];
function refreshUI() {
  const d = t(lang);
  document.documentElement.lang = lang;
  $('btn-view').textContent = inSample ? d.viewBack : d.view;
  $('btn-lang').textContent = d.lang;
  $('btn-new').textContent = d.newVillage;
  $('note').textContent = inSample ? d.sampleNote : d.note;
  $('vname').textContent = sim.name;
  const sp = $('speed'); sp.innerHTML = '';
  for (const s of speeds) {
    const b = document.createElement('button');
    b.textContent = s === 0 ? d.pause : `${s}x`;
    b.setAttribute('aria-pressed', String(s === speed));
    b.onclick = () => { speed = s; refreshUI(); };
    sp.appendChild(b);
  }
}
$('btn-view').onclick = () => setView(!inSample);
$('btn-lang').onclick = () => { lang = lang === 'ko' ? 'en' : 'ko'; localStorage.setItem(LANG_KEY, lang); if (!save?.name || sim.name === t('ko').defaultName || sim.name === t('en').defaultName) sim.name = t(lang).defaultName; refreshUI(); };
$('btn-new').onclick = () => { if (confirm(t(lang).confirmNew)) { localStorage.removeItem(SAVE_KEY); location.reload(); } };
setView(inSample);
if (qs.has('cam')) { const v = qs.get('cam')!.split(',').map(Number); camera.position.set(v[0], v[1], v[2]); controls.target.set(v[3], v[4], v[5]); controls.update(); }

function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  // portrait: widen the field of view so the scene is not cropped
  camera.fov = w / h < 0.8 ? 62 : 48;
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize); resize();

// ---- loop ----
const clock = new THREE.Clock();
let lastSave = 0, elapsed = 0;
const yaw = new Map<Person, number>();
function frame() {
  const dt = Math.min(clock.getDelta(), 0.1);
  elapsed += dt;
  const alpha = sim.advance(dt, fixedHour !== null ? 0 : speed);
  const hour = fixedHour ?? sim.hour;
  const focus = controls.target;
  sky.update(hour, focus);
  const dayN = sim.gameDay;
  const hh = Math.floor(hour), mm = Math.floor((hour - hh) * 60);
  $('time').textContent = `${dayN}${t(lang).day} ${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
  terrain.water.position.y = Math.sin(elapsed * 0.6) * 0.03;
  const anim = Math.max(speed, 0.0001);
  sim.residents.forEach((r, i) => {
    const p = persons[i];
    const x = r.px + (r.x - r.px) * alpha, z = r.pz + (r.z - r.pz) * alpha;
    p.root.position.set(x, terrain.heightAt(x, z), z);
    const cur = yaw.get(p) ?? r.heading;
    let d = r.heading - cur; while (d > Math.PI) d -= 6.283; while (d < -Math.PI) d += 6.283;
    const ny = cur + d * Math.min(1, dt * 8); yaw.set(p, ny); p.root.rotation.y = ny;
    p.animate(dt * Math.min(anim, 3), r.moving * (speed > 0 ? 1 : 0), elapsed);
  });
  lineup.forEach((p, i) => p.animate(dt, i % 2 === 0 ? 1 : 0, elapsed));
  controls.update();
  renderer.render(scene, camera);
  if (elapsed - lastSave > 10) { lastSave = elapsed; localStorage.setItem(SAVE_KEY, JSON.stringify(sim.save())); }
  requestAnimationFrame(frame);
}
frame();
addEventListener('visibilitychange', () => { if (document.hidden) localStorage.setItem(SAVE_KEY, JSON.stringify(sim.save())); });

// debug hook for automated checks
(window as unknown as Record<string, unknown>).__villagium = { sim, terrain, version: '0.1.0-m1', dayLength: DAY_SECONDS, names: NAMES, roleLabel: ROLE_LABEL, VILLAGE_R };
