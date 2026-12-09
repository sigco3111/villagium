import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { makeRng } from './rng';
import { Terrain, VILLAGE_R } from './gfx/terrain';
import { Sky } from './gfx/sky';
import { ROLES, rollLook } from './gfx/people';
import { WPerson as Person } from './gfx/wperson';
import { initWFPeople, beginWF, endWF } from './gfx/wfpeople';
import { detailMaterial } from './gfx/detail';
import { sharedMat } from './gfx/bake';
import { cue, setSound, soundOn } from './audio';
import { Fx } from './gfx/fx';
import { loadWF } from './gfx/wf';
import { FOOTPRINT, KINDS, makeBuilding } from './gfx/buildings';
import { Sim, SaveData, DAY_SECONDS, Bld, Focus, INF_CAP } from './sim/sim';
import { dashHTML, drawChart, buildingHTML, residentExtra, Hist } from './dash';
import { Lang, NAMES, ROLE_LABEL, t } from './i18n';

const qs0 = new URLSearchParams(location.search);
const SAVE_KEY = 'villagium-save-v1', LANG_KEY = 'villagium-lang';
const qs = new URLSearchParams(location.search);
let lang: Lang = (qs0.get('lang') as Lang) || (localStorage.getItem(LANG_KEY) as Lang) || (navigator.language.startsWith('ko') ? 'ko' : 'en');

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
controls.enableRotate = true; controls.mouseButtons = { LEFT: THREE.MOUSE.ROTATE, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.PAN }; canvas.addEventListener('contextmenu', (e) => e.preventDefault()); controls.enablePan = true; controls.screenSpacePanning = false;

// ---- world ----
function loadSave(): SaveData | null {
  try { const s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); return s && s.v === 2 ? s : null; } catch { return null; }
}
let save = loadSave();
const seed = qs.has('seed') ? Number(qs.get('seed')) : (save?.seed ?? Math.floor(Math.random() * 1e9));
const terrain = new Terrain(seed);
scene.add(terrain.group);
const sky = new Sky(scene);
const sim = new Sim(terrain, seed, save?.name ?? t(lang).defaultName);
if (save) sim.load(save);

// buildings: rendered from sim state (residents build them on their own)
const catalogMat = detailMaterial(sharedMat);
const useCatalog = new URLSearchParams(location.search).get('look') !== 'code';
const village = new THREE.Group();
scene.add(village);
const bmesh = new Map<number, THREE.Mesh>();
const siteMatWood = new THREE.MeshStandardMaterial({ color: 0x9a7448, roughness: 0.9 }), siteMatStone = new THREE.MeshStandardMaterial({ color: 0x8f8c84, roughness: 0.95 }), siteMatPlank = new THREE.MeshStandardMaterial({ color: 0xc29a62, roughness: 0.9 });
const boxG = new THREE.BoxGeometry(1, 1, 1);
function bx(mat: THREE.Material, w: number, h: number, d: number, x: number, y: number, z: number, ry = 0, rz = 0) { const m = new THREE.Mesh(boxG, mat); m.scale.set(w, h, d); m.position.set(x, y, z); m.rotation.set(0, ry, rz); m.castShadow = true; return m; }
/** construction site: a pile of materials, then a timber frame */
function makeSite(w: number, h: number, d: number) {
  const g = new THREE.Group(); const pile = new THREE.Group(), frame = new THREE.Group();
  for (let i = 0; i < 5; i++) pile.add(bx(siteMatWood, 0.18, 0.18, 1.5, w * 0.62 + (i % 3) * 0.2, 0.09 + Math.floor(i / 3) * 0.18, 0.1 + (i % 3) * 0.05, 0.1));
  for (let i = 0; i < 4; i++) pile.add(bx(siteMatPlank, 0.9, 0.06, 0.4, -w * 0.62, 0.05 + i * 0.07, d * 0.3));
  for (let i = 0; i < 3; i++) pile.add(bx(siteMatStone, 0.5, 0.35, 0.5, -w * 0.2 + i * 0.5, 0.18, d * 0.62, i));
  const hw = w / 2, hd = d / 2, wh = h * 0.62;
  for (const [x, z] of [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]]) frame.add(bx(siteMatWood, 0.2, wh, 0.2, x, wh / 2, z));
  for (const y of [0.15, wh]) { frame.add(bx(siteMatWood, w, 0.16, 0.16, 0, y, -hd)); frame.add(bx(siteMatWood, w, 0.16, 0.16, 0, y, hd)); frame.add(bx(siteMatWood, 0.16, 0.16, d, -hw, y, 0)); frame.add(bx(siteMatWood, 0.16, 0.16, d, hw, y, 0)); }
  frame.add(bx(siteMatWood, 0.14, 0.14, w * 1.15, 0, wh, -hd, Math.PI / 2 + 0.6, 0.0));
  frame.add(bx(siteMatWood, w * 0.9, 0.14, 0.14, 0, wh + h * 0.28, 0)); frame.add(bx(siteMatWood, 0.14, h * 0.4, 0.14, -hw * 0.9, wh + h * 0.12, 0, 0, 0.0));
  g.add(pile, frame); g.userData = { pile, frame }; return g;
}
const siteOf = new Map<number, THREE.Group>();
function syncBuildings() {
  for (const b of sim.buildings) {
    let m = bmesh.get(b.id);
    if (!m) {
      m = makeBuilding(b.kind, makeRng(seed ^ (b.id * 7919)));
      if (useCatalog) m.material = catalogMat;
      m.position.set(b.x, terrain.heightAt(b.x, b.z), b.z); m.rotation.y = b.ry;
      village.add(m); bmesh.set(b.id, m);
    }
    if (b.progress >= 1) {
      m.visible = true; if (m.scale.y !== 1) m.scale.y = 1;
      const st = siteOf.get(b.id); if (st) { village.remove(st); siteOf.delete(b.id); }
      continue;
    }
    let st = siteOf.get(b.id);
    if (!st) {
      m.geometry.computeBoundingBox(); const bb = m.geometry.boundingBox!; const sz = bb.getSize(new THREE.Vector3());
      st = makeSite(Math.max(1.6, sz.x * 0.85), Math.max(1.8, sz.y), Math.max(1.6, sz.z * 0.85));
      st.position.copy(m.position); st.rotation.y = b.ry; village.add(st); siteOf.set(b.id, st);
    }
    const stage = b.progress < 0.3 ? 0 : b.progress < 0.78 ? 1 : 2; // materials, frame, nearly done
    m.visible = stage === 2;
    if (stage === 2) m.scale.y = 0.94 + 0.06 * ((b.progress - 0.78) / 0.22);
    st.userData.frame.visible = stage === 1; st.userData.pile.visible = stage < 2;
    st.userData.frame.scale.y = stage === 1 ? 0.35 + 0.65 * Math.min(1, (b.progress - 0.3) / 0.35) : 1;
  }
}
syncBuildings();
if (qs.has('fest')) sim.festival = 60;
if (qs.has('raid')) { sim.raid.stage = 'warn'; sim.raid.t = 1; sim.raid.size = 4; }
if (qs.has('day')) sim.time += (Number(qs.get('day')) - 1) * 240;
if (qs.has('warp')) { for (let i = 0; i < Number(qs.get('warp')) * 10; i++) sim.advance(0.1, 1); }

// residents
initWFPeople(scene, 80);
const persons: Person[] = [];
let selected = qs.has('sel') ? Number(qs.get('sel')) : -1; let selB = qs.has('selb') ? Number(qs.get('selb')) : -1;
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
    const c = makeBuilding(k, makeRng(777 + i)); c.material = catalogMat; c.position.set((i - 2.5) * 8.4, 0, -22); showcase.add(c);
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

const fx = new Fx(scene);
const wfx = new Fx(scene, 0.28, false);
const sfx = new Fx(scene, 0.7, false);
const raiderP = new Map<number, Person>();
function syncRaiders(alpha: number, elapsed: number, dt: number) {
  const live = new Set<number>();
  for (const rd of sim.raid.raiders) {
    live.add(rd.id);
    let p = raiderP.get(rd.id);
    if (!p) { p = new Person(rollLook(makeRng(rd.id * 31 + 7), 'raider')); scene.add(p.root); raiderP.set(rd.id, p); }
    const x = rd.px + (rd.x - rd.px) * alpha, z = rd.pz + (rd.z - rd.pz) * alpha;
    p.root.position.set(x, terrain.heightAt(x, z), z); p.root.rotation.y = rd.heading - Math.PI / 2 * 0 ;
    p.act = 'wander'; p.animate(dt, 1, elapsed); p.draw(elapsed);
  }
  for (const [id, p] of raiderP) if (!live.has(id)) { scene.remove(p.root); raiderP.delete(id); }
}
// ---- scanned props (CC0 Poly Haven via wild-fields-1648-ko, MIT), lazy ----
const propsDone = new Set<number>();
let wf: Awaited<ReturnType<typeof loadWF>> = null;
const propGroup = new THREE.Group(); scene.add(propGroup);
function place(g: THREE.Object3D | null, x: number, z: number, ry: number, parent: THREE.Object3D = propGroup) {
  if (!g) return;
  g.position.set(x, parent === propGroup ? terrain.heightAt(x, z) : 0, z); g.rotation.y = ry; parent.add(g);
}
function addBuildingProps() {
  if (!wf) return;
  const r = makeRng(seed ^ 0x51ed);
  for (const b of sim.buildings) {
    if (propsDone.has(b.id) || b.progress < 1) continue;
    propsDone.add(b.id);
    const c = Math.cos(b.ry), sn = Math.sin(b.ry);
    const at = (dx: number, dz: number) => [b.x + dx * c + dz * sn, b.z - dx * sn + dz * c] as const;
    const put = (n: string, h: number, dx: number, dz: number) => { const [x, z] = at(dx, dz); place(wf!.make(n, h), x, z, r.range(0, 6.28)); };
    if (b.kind === 'store') { put('wooden_barrels_01_barrel01', 0.9, 2.6, 1.2); put('wooden_crate_01', 0.7, 2.9, -0.2); put('wooden_crate_02', 0.6, 2.5, -1.2); }
    else if (b.kind === 'farm') { put('wicker_basket_01', 0.5, 2.8, 1.5); put('wooden_bucket_01', 0.45, 3.2, 0.7); }
    else if (b.kind === 'house') { put('wine_barrel_01', 0.8, 2.2, 1.6); }
    else if (b.kind === 'smithy') { put('wooden_crate_01', 0.7, 2.6, 0.8); put('wooden_bucket_01', 0.45, 2.3, -0.6); }
    else if (b.kind === 'tower') { put('cannon_01', 0.9, 2.4, 1.5); }
    else if (b.kind === 'tavern') { put('wooden_barrels_01_barrel01', 0.9, -2.3, 0.8); put('wine_barrel_01', 0.8, 2.4, 1.2); }
    else if (b.kind === 'market') { put('wicker_basket_01', 0.5, 2.3, 0.9); put('wooden_crate_02', 0.6, -2.4, 0.6); }
    else if (b.kind === 'well') { put('wooden_bucket_01', 0.45, 1.5, 0.8); }
  }
}
function addScatter() {
  if (!wf) return;
  const r = makeRng(seed ^ 0xa11);
  const rocks = ['boulder_01', 'boulder_02', 'rock_07', 'stone_01', 'rock_moss_set_01_rock01', 'rock_moss_set_02_rock08'];
  for (let i = 0; i < 46; i++) {
    const ang = r.range(0, 6.28), d = r.range(24, VILLAGE_R + 18), x = Math.cos(ang) * d, z = Math.sin(ang) * d;
    if (Math.hypot(x - 26, z - 28) < 20) continue;
    const roll = r.next();
    const g = roll < 0.55 ? wf.make(rocks[r.int(0, rocks.length - 1)], r.range(0.5, 1.2)) : roll < 0.75 ? wf.make(r.next() < 0.5 ? 'tree_stump_01' : 'tree_stump_02', r.range(0.5, 0.9))
      : roll < 0.9 ? wf.make('shrub_02_' + 'abcd'[r.int(0, 3)], r.range(0.7, 1.3)) : wf.make('fern_02_' + 'abcd'[r.int(0, 3)], r.range(0.4, 0.7));
    place(g, x, z, r.range(0, 6.28));
  }
  place(wf.make('dead_tree_trunk', 1.4), 20, -26, 0.7);
  // catalog row in the look sample
  const row = ['wooden_barrels_01_barrel01', 'wine_barrel_01', 'wooden_crate_01', 'wicker_basket_01', 'wooden_bucket_01', 'spinning_wheel_01', 'wooden_ladder', 'cannon_01', 'boulder_01', 'tree_stump_01'];
  row.forEach((n, i) => place(wf!.make(n, n === 'wooden_ladder' ? 1.6 : n === 'boulder_01' ? 1.3 : 0.9), (i - 4.5) * 2.1, -4.2, 0.4, showcase));
}
setTimeout(() => { loadWF('./').then((lib) => { wf = lib; addScatter(); addBuildingProps(); }); }, 300);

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
  renderPanel(); $('btn-iv').style.display = inSample ? 'none' : ''; $('btn-chr').style.display = inSample ? 'none' : ''; renderChron(true); renderIv(true);
  const d = t(lang);
  document.documentElement.lang = lang;
  $('btn-view').textContent = inSample ? d.viewBack : d.view;
  $('btn-lang').textContent = d.lang;
  $('btn-new').textContent = d.newVillage;
  $('note').textContent = inSample ? d.sampleNote : d.note;
  $('vname').textContent = sim.name + ' · ' + t(lang).tiers[sim.tier];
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
$('btn-lang').onclick = () => { lang = lang === 'ko' ? 'en' : 'ko'; localStorage.setItem(LANG_KEY, lang); if (!save?.name || sim.name === t('ko').defaultName || sim.name === t('en').defaultName) sim.name = t(lang).defaultName; refreshUI(); sndLabel(); };
let noSave = false;
$('btn-new').onclick = () => { if (confirm(t(lang).confirmNew)) { noSave = true; localStorage.removeItem(SAVE_KEY); location.reload(); } };

const ring = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.72, 28).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xc8a050, transparent: true, opacity: 0.9, depthTest: false }));
ring.renderOrder = 10; ring.visible = false; scene.add(ring);
const ray = new THREE.Raycaster(); const ptr = new THREE.Vector2(); let down: [number, number] | null = null;
canvas.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; });
canvas.addEventListener('pointerup', (e) => {
  if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6 || inSample) { down = null; return; }
  down = null;
  if (markMode) {
    ptr.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(ptr, camera);
    const hit = new THREE.Vector3(); const pl = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.9);
    if (ray.ray.intersectPlane(pl, hit) && sim.addMark(markMode, hit.x, hit.z)) { markMode = null; renderIv(true); }
    return;
  }
  ptr.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  ray.setFromCamera(ptr, camera);
  let best = -1, bd = 1e9;
  persons.forEach((p, i) => { const hit = ray.intersectObject(p.root, true)[0]; if (hit && hit.distance < bd) { bd = hit.distance; best = i; } });
  if (best < 0) { // forgiving tap: nearest resident within a screen radius
    const v = new THREE.Vector3();
    persons.forEach((p, i) => { if (sim.residents[i].gone) return; v.copy(p.root.position); v.y += 1; v.project(camera); const dx = (v.x - ptr.x) * innerWidth / 2, dy = (v.y - ptr.y) * innerHeight / 2; const d = Math.hypot(dx, dy); if (d < 34 && d < bd) { bd = d; best = i; } });
  }
  let bb = -1;
  if (best < 0) { let bd2 = 1e9; bmesh.forEach((m, id) => { const sg = siteOf.get(id); const o = m.visible ? m : sg; if (!o) return; const hit = ray.intersectObject(o, true)[0]; if (hit && hit.distance < bd2) { bd2 = hit.distance; bb = id; } }); }
  selected = best; selB = bb; renderPanel();
});
function bar(label: string, v: number, invert = false) { const pct = Math.round(invert ? 100 - v : v); return `<div class="bar"><span>${label}</span><i><u style="width:${pct}%"></u></i></div>`; }
function renderPanel() {
  const el = $('panel');
  if (selB >= 0 && selected < 0 && !inSample) { const b = sim.bld(selB); if (b) { el.hidden = false; el.innerHTML = buildingHTML(sim, b, lang); ring.visible = false; panelHook(el); return; } selB = -1; }
  if (selected < 0 || inSample) { el.hidden = true; ring.visible = false; return; }
  const d = t(lang), r = sim.residents[selected];
  el.hidden = false;
  el.innerHTML = `<h3>${NAMES[lang][r.nameIdx]}</h3><div class="sub">${ROLE_LABEL[lang][r.role]}${r.home === 0 ? ' · ' + d.homeless : ''}</div><div class="sub">${(d as any).traits[(r.id * 5 + r.nameIdx) % 6]} · ${lang === 'ko' ? `${r.since ?? 1}${d.since}` : `${d.since} ${r.since ?? 1}`}</div>` +
    bar(d.needs.hunger, r.hunger, true) + bar(d.needs.energy, r.energy) + bar(d.needs.mood, r.mood) + bar(d.needs.disc + ' · ' + (d as any).stages[r.discontent < 15 ? 0 : r.discontent < 50 ? 1 : r.discontent < 80 ? 2 : 3], r.discontent) +
    `<div class="why">${d.acts[r.act]} · ${d.why[r.why]}</div>` + residentExtra(sim, r, lang);
  panelHook(el);
}
function panelHook(el: HTMLElement) {
  el.querySelectorAll<HTMLElement>('a[data-res]').forEach((a) => a.onclick = () => { selected = Number(a.dataset.res); selB = -1; renderPanel(); });
  el.querySelectorAll<HTMLElement>('a[data-bld]').forEach((a) => a.onclick = () => { selB = Number(a.dataset.bld); selected = -1; renderPanel(); });
}
// village dashboard + history (recorded per game hour during this session)
const hist: Hist = []; let lastHistH = -1, dashOpen = qs.has('dash'), dashSig = '';
function sampleHist() {
  if (qs.has('fakehist') && hist.length < 60) for (let i = 0; i < 60; i++) hist.push({ day: 1, pop: 4 + i / 3, food: 40 + 50 * Math.sin(i / 8) + i, wood: 30 + i * 2, stone: 10 + i, mood: 60 });
  const h = Math.floor(sim.time / (DAY_SECONDS / 24)); if (h === lastHistH) return; lastHistH = h;
  hist.push({ day: sim.gameDay, pop: sim.alive.filter((r) => r.visitUntil === undefined).length, food: sim.res.food, wood: sim.res.wood, stone: sim.res.stone, mood: sim.avgMood }); if (hist.length > 240) hist.shift();
}
function renderDash(force = false) {
  const el = $('dash'); el.hidden = !dashOpen || inSample; document.body.classList.toggle('dash-open', dashOpen && !inSample);
  $('btn-dash').innerHTML = `<span class="ic">📊</span><span class="bt">${lang === 'ko' ? '현황' : 'Overview'}</span>`;
  if (el.hidden) { dashSig = ''; return; }
  const sig = lang + hist.length + Math.floor(sim.time / 4); if (!force && sig === dashSig) return; dashSig = sig;
  el.innerHTML = dashHTML(sim, lang, hist); drawChart(el.querySelector('canvas') as HTMLCanvasElement, hist);
}
$('btn-dash').onclick = () => { dashOpen = !dashOpen; if (dashOpen) { chronOpen = false; ivOpen = false; renderIv(true); renderChron(true); } renderDash(true); };
let ivTab: 'peace' | 'def' | 'auto' = 'peace';
const TABN = { ko: { peace: '평시', def: '방어', auto: '자동' }, en: { peace: 'Calm', def: 'Defense', auto: 'Auto' } } as Record<string, Record<string, string>>;
let ivOpen = qs.has('iv'), ivSig = '', markMode: 'home' | 'work' | 'rest' | null = null;
const markMeshes: THREE.Mesh[] = [];
const MARK_COL = { home: 0x7ab36a, work: 0xc8a050, rest: 0x6a9ac8 };
function syncMarks() {
  while (markMeshes.length < sim.marks.length) { const m = new THREE.Mesh(new THREE.RingGeometry(3.4, 4, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.8, depthWrite: false })); scene.add(m); markMeshes.push(m); }
  markMeshes.forEach((m, i) => { const k = sim.marks[i]; m.visible = !!k && !inSample; if (k) { m.position.set(k.x, terrain.heightAt(k.x, k.z) + 0.15, k.z); (m.material as THREE.MeshBasicMaterial).color.setHex(MARK_COL[k.kind]); } });
}
function renderIv(force = false) {
  const el = $('iv'), d = t(lang).iv;
  $('btn-iv').textContent = d.open;
  el.hidden = !ivOpen || inSample; document.body.classList.toggle('iv-open', ivOpen && !inSample);
  if (el.hidden) return;
  const pol = sim.policy, a6 = sim.cooldownLeft('a6'), a8 = sim.cooldownLeft('a8');
  const sig = [lang, ivTab, markMode, sim.marks.length, Object.values(sim.auto).join(''), sim.raid.stage, sim.policy.alert, sim.policy.protect, sim.policy.evac, sim.damaged, sim.fear, Math.floor(sim.res.wood / 10), Math.floor(sim.influence), pol.focus, pol.foodTarget, pol.rest, Math.ceil(a6 * 10), Math.ceil(a8 * 10)].join();
  if (!force && sig === ivSig) return; ivSig = sig;
  const cd = (v: number) => (v > 0 ? ` · ${d.cd} ${v.toFixed(1)}` : '');
  el.innerHTML = `<div class="inf"><span>${d.influence}</span><i><u style="width:${sim.influence / INF_CAP * 100}%"></u></i><b>${Math.floor(sim.influence)}</b></div>
  <div class="row tabs">${(['peace', 'def', 'auto'] as const).map((k) => `<button data-tab="${k}" aria-pressed="${ivTab === k}">${TABN[lang][k]}</button>`).join('')}</div>
  ${ivTab === 'peace' ? `  <h4>${d.a2}</h4><div class="row">${(['home', 'work', 'rest'] as const).map((k) => `<button data-mk="${k}" aria-pressed="${markMode === k}">${d.marks[k]}</button>`).join('')}<button data-mk="clear">${d.marks.clear}</button></div>${markMode ? `<div class="hint">${d.a2hint}</div>` : ''}
  <h4>${d.a1}</h4><div class="row">${(['balanced', 'food', 'wood', 'stone'] as Focus[]).map((f) => `<button data-f="${f}" aria-pressed="${pol.focus === f}">${d.focus[f]}</button>`).join('')}</div>
  <h4>${d.a3}</h4><div class="stp"><button class="act" style="width:auto" data-ft="-20">-</button><b>${pol.foodTarget}</b><button class="act" style="width:auto" data-ft="20">+</button></div>
  <h4>${d.a4}</h4><div class="stp"><button class="act" style="width:auto" data-rs="-10">-</button><b>${pol.rest}</b><button class="act" style="width:auto" data-rs="10">+</button></div>
  <button class="act" data-a="6" ${a6 > 0 || sim.influence < 40 ? 'disabled' : ''}>${d.a6} (40)${cd(a6)}<small>${d.a6d}</small></button>
  <button class="act" data-a="8" ${a8 > 0 || sim.influence < 20 ? 'disabled' : ''}>${d.a8} (20)${cd(a8)}<small>${d.a8d}</small></button>` : ''}
  ${ivTab === 'def' ? `  <h4>${d.d1}</h4><div class="row">${[0, 1, 2].map((a) => `<button data-al="${a}" aria-pressed="${pol.alert === a}">${d.alert[a]}</button>`).join('')}</div>
  <h4>${d.d2}</h4><div class="row">${(['none', 'store', 'farm', 'house', 'tower'] as const).map((k) => `<button data-pr="${k}" aria-pressed="${(pol.protect ?? 'none') === k}">${d.protect[k]}</button>`).join('')}</div>
  <button class="act" data-a="4" ${sim.raid.stage === 'none' || pol.evac || sim.influence < 15 ? 'disabled' : ''}>${d.d4}<small>${d.d4d}</small></button>
  <button class="act" data-a="d8" ${(sim.damaged <= 0 && sim.fear <= 0) || sim.influence < 25 || sim.res.wood < 30 ? 'disabled' : ''}>${d.d8}<small>${d.d8d}</small></button>` : ''}
  ${ivTab === 'auto' ? `  <h4>${d.auto}</h4><div class="row">${(['a6', 'a8', 'd1', 'd8', 'd4'] as const).map((k) => `<button data-au="${k}" aria-pressed="${sim.auto[k]}">${k.toUpperCase()}</button>`).join('')}</div>
  <div class="hint">${d.autoNote}</div>` : ''}
  <div class="hint">${d.hint}</div>`;
  el.querySelectorAll<HTMLButtonElement>('button').forEach((b) => b.onclick = () => {
    const ds = b.dataset;
    if (ds.f) sim.setFocus(ds.f as Focus); if (ds.ft) sim.setFoodTarget(pol.foodTarget + Number(ds.ft)); if (ds.rs) sim.setRest(pol.rest + Number(ds.rs));
    if (ds.tab) ivTab = ds.tab as 'peace';
    if (ds.mk) { if (ds.mk === 'clear') { sim.clearMarks(); markMode = null; } else markMode = markMode === ds.mk ? null : (ds.mk as 'home'); }
    if (ds.au) sim.auto[ds.au as 'a6'] = !sim.auto[ds.au as 'a6']; if (ds.al) sim.setAlert(Number(ds.al) as 0 | 1 | 2); if (ds.pr) sim.protectPlace(ds.pr === 'none' ? null : (ds.pr as 'store')); if (ds.a === '4') sim.evacuate(); if (ds.a === 'd8') sim.recover();
    if (ds.a === '6') sim.relief(); if (ds.a === '8') sim.holdFestival();
    renderIv(true);
  });
}
const keys = new Set<string>(); let rotBtn = 0;
function rotateView(a: number) { const o = camera.position.clone().sub(controls.target); const c = Math.cos(a), sn = Math.sin(a); camera.position.set(controls.target.x + o.x * c - o.z * sn, camera.position.y, controls.target.z + o.x * sn + o.z * c); }
addEventListener('keydown', (e) => { if (!(e.target instanceof HTMLInputElement)) keys.add(e.code); });
addEventListener('keyup', (e) => keys.delete(e.code)); addEventListener('blur', () => keys.clear());
for (const [id, v] of [['rot-l', -1], ['rot-r', 1]] as const) { const b = $(id); b.onpointerdown = () => { rotBtn = v; }; b.onpointerup = b.onpointerleave = b.onpointercancel = () => { if (rotBtn === v) rotBtn = 0; }; }
const sndLabel = () => { const b = $('btn-snd'); b.innerHTML = `<span class="ic">${soundOn ? '🔊' : '🔇'}</span><span class="bt"> ${soundOn ? (lang === 'ko' ? '소리 켜짐' : 'Sound on') : (lang === 'ko' ? '소리 꺼짐' : 'Sound off')}</span>`; b.setAttribute('aria-pressed', String(soundOn)); b.setAttribute('aria-label', soundOn ? 'sound on' : 'sound off'); };
$('btn-snd').onclick = () => { setSound(!soundOn); sndLabel(); };
sndLabel();
$('btn-iv').onclick = () => { ivOpen = !ivOpen; if (ivOpen) { chronOpen = false; dashOpen = false; renderDash(true); } renderChron(true); renderIv(true); };
let chronOpen = qs.has('chron'), chronSig = '';
function chronLine(c: { d: number; k: string; a?: number; b?: number }): string {
  const d = t(lang), tpl = (d.chron as Record<string, string>)[c.k.startsWith('built_') ? 'built' : c.k] ?? c.k;
  const kind = c.k.startsWith('built_') ? d.kinds[c.k.slice(6) as keyof typeof d.kinds] : '';
  return tpl.replace('{n}', c.a !== undefined && c.k !== 'season' ? NAMES[lang][c.a] : '').replace('{b}', String(c.b ?? '')).replace('{t}', c.k === 'tierUp' ? d.tiers[c.b ?? 0] : '').replace('{s}', c.k === 'season' ? d.seasons[c.a ?? 0] : '').replace('{k}', kind);
}
function renderChron(force = false) {
  const el = $('chron'), d = t(lang);
  $('btn-chr').innerHTML = `<span class="ic">☰</span><span class="bt">${d.chronBtn}</span>`;
  el.hidden = !chronOpen || inSample; if (el.hidden) { chronSig = ''; return; }
  const sig = lang + sim.chron.length + (sim.chron[sim.chron.length - 1]?.k ?? ''); if (!force && sig === chronSig) return; chronSig = sig;
  const rows = sim.chron.slice().reverse().map((c) => `<div class="ce"><b>${c.d}${lang === 'ko' ? '일' : 'd'}</b><span>${chronLine(c)}</span></div>`).join('');
  el.innerHTML = `<h3>${d.chronTitle}</h3>${rows || `<div class="sub">${d.chronEmpty}</div>`}`;
}
$('btn-chr').onclick = () => { chronOpen = !chronOpen; if (chronOpen) { ivOpen = false; dashOpen = false; renderDash(true); renderIv(true); } renderChron(true); };
let lastEv = 0, toastT = 0;
function updateHud() {
  const d = t(lang), rs = sim.res;
  $('resbar').innerHTML = (['food', 'wood', 'stone', 'tools'] as const).map((k) => `<span>${d.res[k]}<b>${Math.floor(rs[k])}</b></span>`).join('');
  sampleHist(); renderIv(); renderChron(); renderDash();
  { const vn = sim.name + ' · ' + d.tiers[sim.tier]; if ($('vname').textContent !== vn) $('vname').textContent = vn; }
  { const R = sim.raid, al = $('alarm'); const msg = R.stage === 'warn' ? d.alarmWarn.replace('{n}', String(R.size)).replace('{s}', String(Math.max(0, Math.ceil(R.t)))) : R.stage === 'attack' ? d.alarmAttack.replace('{n}', String(R.raiders.length)) : '';
    if (al.textContent !== msg) al.textContent = msg; document.body.classList.toggle('raid-warn', R.stage === 'warn'); document.body.classList.toggle('raid-atk', R.stage === 'attack'); }
  const ev = sim.events[sim.events.length - 1];
  if (ev && ev.t !== lastEv) { lastEv = ev.t; cue(ev.key); $('toast').textContent = `${ev.kind ? d.kinds[ev.kind] + ' ' : ''}${d.ev[ev.key as keyof typeof d.ev] ?? ev.key}`; $('toast').classList.add('on'); toastT = 4; }
}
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
let propTick = 0, frameTick = 0, hudTick = 0;
const SEASON_TINT = [new THREE.Color(1, 1, 1), new THREE.Color(0.95, 1.06, 0.88), new THREE.Color(1.3, 0.95, 0.62), new THREE.Color(1.55, 1.65, 1.8)];
const SEASON_SKY = [new THREE.Color(1, 1, 1), new THREE.Color(1, 1, 1), new THREE.Color(1.05, 0.95, 0.88), new THREE.Color(0.95, 0.98, 1.05)];
const tintNow = new THREE.Color(1, 1, 1); let tintInit = false;
function applySeason(se: number, w: string) {
  if (!tintInit) { tintNow.copy(SEASON_TINT[se]); tintInit = true; } else tintNow.lerp(SEASON_TINT[se], 0.02);
  (terrain.ground.material as THREE.MeshStandardMaterial).color.copy(tintNow);
  const bg = scene.background as THREE.Color; bg.multiply(SEASON_SKY[se]);
  if (w !== 'clear') { const g = new THREE.Color(0x7d8791).multiplyScalar(0.4 + sky.night * -0.2 + 0.4); bg.lerp(g, 0.45); (scene.fog as THREE.Fog).color.lerp(g, 0.45); sky.sun.intensity *= 0.55; }
}
function frame() {
  const dt = Math.min(clock.getDelta(), 0.1);
  elapsed += dt;
  const alpha = sim.advance(dt, fixedHour !== null ? 0 : speed);
  const hour = fixedHour ?? sim.hour;
  const focus = controls.target;
  sky.update(hour, focus);
  applySeason(sim.season, sim.weather);
  const dayN = sim.gameDay;
  const hh = Math.floor(hour), mm = Math.floor((hour - hh) * 60);
  $('time').textContent = `${dayN}${t(lang).day} ${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')} · ${t(lang).seasons[sim.season]}${sim.weather === 'clear' ? '' : ' ' + t(lang).weather[sim.weather]}`;
  terrain.water.position.y = Math.sin(elapsed * 0.6) * 0.03;
  const anim = Math.max(speed, 0.0001);
  while (persons.length < sim.residents.length) { const r = sim.residents[persons.length]; const np = new Person(rollLook(prng, r.role)); scene.add(np.root); persons.push(np); }
  sim.residents.forEach((r, i) => {
    if (r.gone) return;
    const p = persons[i];
    const x = r.px + (r.x - r.px) * alpha, z = r.pz + (r.z - r.pz) * alpha;
    p.root.position.set(x, terrain.heightAt(x, z), z);
    const cur = yaw.get(p) ?? r.heading;
    let d = r.heading - cur; while (d > Math.PI) d -= 6.283; while (d < -Math.PI) d += 6.283;
    const ny = cur + d * Math.min(1, dt * 8); yaw.set(p, ny); p.root.rotation.y = ny;
    p.act = r.act === 'fight' ? 'wood' : r.act;
    p.animate(dt * Math.min(anim, 3), r.moving * (speed > 0 ? 1 : 0), elapsed);
  });
  lineup.forEach((p, i) => { p.act = i % 5 === 3 ? 'wood' : i % 5 === 4 ? 'build' : 'wander'; p.animate(dt, i % 2 === 0 && i % 5 < 3 ? 1 : 0, elapsed); });
  scene.updateMatrixWorld();
  beginWF();
  const visibleSet = inSample ? lineup : persons;
  visibleSet.forEach((p, i) => { if (!inSample && (sim.residents[i].gone || (sim.residents[i].act === 'sleep' && sim.residents[i].arrived && sim.residents[i].home > 0))) return; p.draw(elapsed); });
  if (!inSample) {
    syncRaiders(alpha, elapsed, dt);
    // burning buildings while damage is unrepaired; sparks over the plaza during a festival
    if (sim.damaged > 0 && speed > 0) { const bs = sim.buildings.filter((b) => b.progress >= 1 && b.kind !== 'well'); const b = bs[Math.floor(elapsed * 7) % Math.max(1, bs.length)]; if (b && Math.floor(elapsed * 7) % 3 === 0 && sim.raid.stage !== 'none') fx.emit(b.x, terrain.heightAt(b.x, b.z) + 1.5, b.z, 'fire'); }
    if (sim.weather !== 'clear' && speed > 0) { for (let k = 0; k < (sim.weather === 'rain' ? 5 : 2); k++) wfx.emit(focus.x, 0, focus.z, sim.weather); }
    if (speed > 0 && Math.random() < Math.min(1, dt * 6)) { const hs = sim.buildings.filter((b) => b.progress >= 1 && (b.kind === 'house' || b.kind === 'smithy' || b.kind === 'tavern')); const b = hs[Math.floor(Math.random() * hs.length)]; if (b) sfx.emit(b.x + 0.6, terrain.heightAt(b.x, b.z) + 2.6, b.z - 0.5, 'smoke'); }
    if (sim.festival > 0 && speed > 0 && Math.random() < 0.6) fx.emit(0, 0, 0, 'spark');
    for (const rd of sim.raid.raiders) if (rd.state === 'in' && sim.alive.some((r) => Math.hypot(r.x - rd.x, r.z - rd.z) < 2.2) && Math.random() < 0.7) { fx.emit(rd.x, terrain.heightAt(rd.x, rd.z) + 1.2, rd.z, 'clash'); fx.emit(rd.x, terrain.heightAt(rd.x, rd.z) + 1.2, rd.z, 'clash'); }
    for (const sh of sim.shots) { for (let k = 0; k < 9; k++) { const f = k / 8; fx.emit(sh.x + (sh.tx - sh.x) * f, terrain.heightAt(sh.x, sh.z) + 3.2 - 2 * f, sh.z + (sh.tz - sh.z) * f, 'clash'); } fx.emit(sh.tx, terrain.heightAt(sh.tx, sh.tz) + 1.1, sh.tz, 'clash'); }
    sim.shots.length = 0;
    for (const rd of sim.raid.raiders) if (rd.dw !== undefined && rd.dw > 0 && Math.random() < 0.5) fx.emit(rd.x, terrain.heightAt(rd.x, rd.z) + 1, rd.z, 'fire');
  }
  fx.update(dt * Math.max(speed, 0.3)); wfx.update(dt * Math.max(speed, 0.3)); sfx.update(dt * Math.max(speed, 0.3));
  endWF();
  syncBuildings(); syncMarks();
  if (wf && Math.floor(elapsed * 2) !== propTick) { propTick = Math.floor(elapsed * 2); addBuildingProps(); }
  propGroup.visible = !inSample;
  village.visible = !inSample;
  if (selected >= 0 && !inSample) { const pr = persons[selected].root.position; ring.position.set(pr.x, pr.y + 0.05, pr.z); ring.visible = true; if (Math.floor(elapsed * 4) !== frameTick) { frameTick = Math.floor(elapsed * 4); renderPanel(); } }
  if (Math.floor(elapsed * 4) !== hudTick) { hudTick = Math.floor(elapsed * 4); updateHud(); }
  if (toastT > 0) { toastT -= dt; if (toastT <= 0) $('toast').classList.remove('on'); }
  { const k = (keys.has('KeyE') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyQ') || keys.has('ArrowLeft') ? 1 : 0) + rotBtn; if (k) rotateView(k * 1.4 * dt); }
  controls.update();
  renderer.render(scene, camera);
  if (!noSave && elapsed - lastSave > 10) { lastSave = elapsed; localStorage.setItem(SAVE_KEY, JSON.stringify(sim.save())); }
  requestAnimationFrame(frame);
}
if (selected >= 0) renderPanel();
frame();
addEventListener('visibilitychange', () => { if (document.hidden && !noSave) localStorage.setItem(SAVE_KEY, JSON.stringify(sim.save())); });

// debug hook for automated checks
(window as unknown as Record<string, unknown>).__villagium = { sim, terrain, version: '0.3.0-m3', dayLength: DAY_SECONDS, names: NAMES, roleLabel: ROLE_LABEL, VILLAGE_R };
