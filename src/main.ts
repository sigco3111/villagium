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
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { Atmosphere } from './gfx/atmosphere';
import { Fx } from './gfx/fx';
import { loadWF } from './gfx/wf';
import { FOOTPRINT, KINDS, makeBuilding } from './gfx/buildings';
import { Sim, SaveData, DAY_SECONDS, Bld, Focus, INF_CAP, NB_INFO } from './sim/sim';
import { dashHTML, buildingHTML, residentExtra } from './dash';
import { CATEGORIES, categoryNames, chronCategory, chronLine, chronMatches, type Category } from './chronicle';
import { TABS, TREND_RANGES, tabBar, dashTab, drawDashCharts, trendControls, trendCsv, type Tab, type TrendRange } from './dashx';
import { Life } from './gfx/life';
import { Lang, NAMES, ROLE_LABEL, t } from './i18n';

const SAVE_KEY = 'villagium-save-v1', SAVE_TS = 'villagium-save-ts', LANG_KEY = 'villagium-lang';
const qs = new URLSearchParams(location.search);
const langPref = qs.get('lang') ?? localStorage.getItem(LANG_KEY);
let lang: Lang = langPref === 'en' ? 'en' : 'ko';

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
const atmosphere = new Atmosphere(seed); scene.add(atmosphere.group);
let reflector: Reflector | null = null;
function ensureReflector() {
  if (reflector) return reflector;
  reflector = new Reflector(new THREE.CircleGeometry(260, 48).rotateX(-Math.PI / 2), { clipBias: 0.003, textureWidth: 512, textureHeight: 512, color: 0x8ea8b8 });
  reflector.position.y = -0.06;
  scene.add(reflector);
  return reflector;
}
type Quality = 'high' | 'low';
let quality: Quality = (qs.get('q') as Quality) || (localStorage.getItem('vg-quality') as Quality) || 'high';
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
// dirt roads from the well to each finished building, and lantern glow at night
let benchFrames = 0; let benchSecs = 0;
const cloudTint = new THREE.Color(0xffffff);
const roadMat = new THREE.MeshBasicMaterial({ color: 0x9c8760, transparent: true, opacity: 0.85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
const roads = new Map<number, THREE.Mesh>(); let roadHour = -1;
const lampPos: THREE.Vector3[] = []; let lamps: THREE.Points | null = null; const lampMat = new THREE.PointsMaterial({ size: 2.6, color: 0xffb85e, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true });
{ const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d')!; const g = x.createRadialGradient(16, 16, 1, 16, 16, 15); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); lampMat.map = new THREE.CanvasTexture(c); }
function syncRoads() {
  let missing = false;
  for (const b of sim.buildings) { if (b.progress >= 1 && b.id !== 1 && Math.hypot(b.x, b.z) >= 3 && !roads.has(b.id)) { missing = true; break; } }
  if (!missing) return;
  for (const m of roads.values()) village.remove(m); roads.clear(); lampPos.length = 0;
  // one connected road graph: every new road ends exactly ON the existing network (a point on a segment, or the well), so roads join as T-junctions
  const segs: [number, number, number, number][] = [];
  const nearestOn = (x: number, z: number) => {
    const out: { x: number; z: number; d: number }[] = [{ x: 0, z: 0, d: Math.hypot(x, z) }];
    for (const s of segs) { const dx = s[2] - s[0], dz = s[3] - s[1], l2 = dx * dx + dz * dz || 1; const f = Math.max(0, Math.min(1, ((x - s[0]) * dx + (z - s[1]) * dz) / l2)); const px = s[0] + dx * f, pz = s[1] + dz * f; out.push({ x: px, z: pz, d: Math.hypot(x - px, z - pz) }); }
    return out.sort((p, q) => p.d - q.d);
  };
  // does the straight line a->b pass through another building?
  const blocked = (ax: number, az: number, bx: number, bz: number, self: number) => {
    const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1;
    for (const o of sim.buildings) { if (o.id === self || o.kind === 'well') continue; const f = Math.max(0, Math.min(1, ((o.x - ax) * dx + (o.z - az) * dz) / l2)); if (Math.hypot(o.x - (ax + dx * f), o.z - (az + dz * f)) < 2.1) return true; }
    return false;
  };
  const roadMesh = (pts: [number, number][], key: number) => {
    const M = pts.length, pos: number[] = [], idx: number[] = [];
    for (let i = 0; i < M; i++) {
      const p = pts[i], q = pts[Math.min(M - 1, i + 1)], o = pts[Math.max(0, i - 1)];
      let dx = q[0] - o[0], dz = q[1] - o[1]; const dd = Math.hypot(dx, dz) || 1; dx /= dd; dz /= dd;
      const hw = (key === 0 ? 0.75 : 0.5) * (0.8 + 0.2 * Math.sin((i / (M - 1)) * 9));
      for (const sd of [-1, 1]) { const px = p[0] - dz * hw * sd, pz = p[1] + dx * hw * sd; pos.push(px, terrain.heightAt(px, pz) + 0.06, pz); }
      if (i) { const a = (i - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
    const m = new THREE.Mesh(g, roadMat); m.renderOrder = 1; village.add(m); roads.set(key, m);
  };
  // main road along the growth axis (key 0): straight, so side streets meet it at right angles
  {
    let pmax = 0, pmin = 0; for (const o of sim.buildings) { if (o.progress < 1) continue; const q = o.x * sim.axisX + o.z * sim.axisZ; if (q > pmax) pmax = q; if (q < pmin) pmin = q; }
    const e1 = Math.min(VILLAGE_R + 6, pmax + 1.5), e0 = Math.max(-VILLAGE_R - 6, pmin - 1.5);
    if (e1 - e0 > 8) {
      const pts: [number, number][] = []; const N = Math.max(4, Math.round((e1 - e0) / 1.4));
      for (let i = 0; i <= N; i++) { const q = e0 + (e1 - e0) * i / N; pts.push([sim.axisX * q, sim.axisZ * q]); }
      for (let i = 1; i < pts.length; i++) segs.push([pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1]]);
      roadMesh(pts, 0);
    }
  }
  for (const b of [...sim.buildings].sort((a, c) => a.id - c.id)) {
    if (b.progress < 1 || b.id === 1 || roads.has(b.id)) continue;
    const L = Math.hypot(b.x, b.z); if (L < 3) continue;
    const cands = nearestOn(b.x, b.z).slice(0, 8);
    let P = cands[0];
    for (const c of cands) { const gl0 = Math.hypot(c.x - b.x, c.z - b.z) || 1, ex0 = b.x + (c.x - b.x) / gl0 * 1.9, ez0 = b.z + (c.z - b.z) / gl0 * 1.9; if (!blocked(ex0, ez0, c.x, c.z, b.id)) { P = c; break; } }
    const gl = Math.hypot(P.x - b.x, P.z - b.z) || 1, ux = (P.x - b.x) / gl, uz = (P.z - b.z) / gl, ex = b.x + ux * 1.9, ez = b.z + uz * 1.9;
    const bm = bmesh.get(b.id); if (bm) bm.rotation.y = Math.atan2(ux, uz); // the door faces the road
    const pts: [number, number][] = []; const len = Math.max(0.5, Math.hypot(P.x - ex, P.z - ez)), N0 = Math.max(3, Math.round(len / 1.1));
    for (let i = 0; i <= N0; i++) { const f = i / N0, wob = Math.sin(f * 5 + b.id) * 0.22 * Math.sin(f * Math.PI); pts.push([ex + (P.x - ex) * f - uz * wob, ez + (P.z - ez) * f + ux * wob]); }
    for (let i = 1; i < pts.length; i++) segs.push([pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1]]);
    roadMesh(pts, b.id);
    if (b.kind === 'house' || b.kind === 'tavern' || b.kind === 'chapel') { lampPos.push(new THREE.Vector3(ex, terrain.heightAt(ex, ez) + 1.0, ez)); }
  }
  if (lamps) village.remove(lamps); const g = new THREE.BufferGeometry().setFromPoints(lampPos); lamps = new THREE.Points(g, lampMat); lamps.frustumCulled = false; village.add(lamps);
}
// street lamps along the main road: one more pair per finished village works
const workPosts: THREE.Object3D[] = []; let workPostsN = -1;
const postMat = new THREE.MeshLambertMaterial({ color: 0x4a3b2c }), bulbMat = new THREE.MeshBasicMaterial({ color: 0xffd27a });
function syncWorks() {
  if (workPostsN === sim.works) return; workPostsN = sim.works;
  for (const o of workPosts) village.remove(o); workPosts.length = 0;
  for (let i = 0; i < sim.works * 2; i++) {
    const side = i % 2 ? 1 : -1, q = (i >> 1 < 4 ? 1 : -1) * (5 + 3.2 * ((i >> 1) % 4)) * (i % 4 < 2 ? 1 : 1);
    const x = sim.axisX * q - sim.axisZ * 1.5 * side, z = sim.axisZ * q + sim.axisX * 1.5 * side;
    if (!terrain.isLand(x, z)) continue;
    const g = new THREE.Group(); const y = terrain.heightAt(x, z);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 1.7, 6), postMat); pole.position.y = 0.85; pole.castShadow = true;
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 6), bulbMat); bulb.position.y = 1.8;
    g.add(pole, bulb); g.position.set(x, y, z); village.add(g); workPosts.push(g);
  }
}
// memorial stones for residents who fell
const graveMat = new THREE.MeshLambertMaterial({ color: 0xb9b6ad }); const graveGeo = new THREE.BoxGeometry(0.5, 0.9, 0.18);
const graveMeshes: THREE.Mesh[] = [];
const life = new Life(); village.add(life.group);
function syncFlags() {
  for (const b of sim.buildings) { if (b.progress < 1) continue; const top = b.kind === 'tower' ? 5.6 : b.kind === 'chapel' ? 4.6 : b.kind === 'tavern' ? 3.6 : b.kind === 'market' ? 3.2 : 0; if (top) life.addFlag(b.id, b.x, terrain.heightAt(b.x, b.z) + top, b.z, b.kind === 'tower' ? 0xc8403a : b.kind === 'chapel' ? 0xf2efe6 : b.kind === 'tavern' ? 0xe0a030 : 0x3a8f5a); }
}
let overEl: HTMLDivElement | null = null;
let reviewingEndedVillage = false, endOverlayLang: Lang | null = null;
function syncOver() {
  if (!sim.over) { if (overEl) { overEl.remove(); overEl = null; } return; }
  if (overEl && endOverlayLang === lang) return;
  if (!overEl) { overEl = document.createElement('div'); overEl.id = 'village-ending'; document.body.appendChild(overEl); }
  endOverlayLang = lang;
  const d = t(lang), ko = lang === 'ko';
  overEl.classList.toggle('reviewing', reviewingEndedVillage);
  overEl.setAttribute('aria-label', d.overTitle);
  $('hud').inert = !reviewingEndedVillage;
  if (reviewingEndedVillage) { overEl.removeAttribute('role'); overEl.removeAttribute('aria-modal'); }
  else { overEl.setAttribute('role', 'dialog'); overEl.setAttribute('aria-modal', 'true'); }
  if (reviewingEndedVillage) {
    overEl.innerHTML = `<button type="button" data-ending="show">${ko ? '마을 결말 보기' : 'View village ending'}</button>`;
  } else {
    overEl.innerHTML = `<div class="village-end-card"><h2>${d.overTitle}</h2><p>${d.overBody.replace('{d}', String(sim.gameDay))}</p><button type="button" data-ending="review">${ko ? '마을 기록 돌아보기' : 'Review village records'}</button><button type="button" data-ending="new">${d.overBtn}</button></div>`;
    overEl.querySelector<HTMLButtonElement>('[data-ending=review]')?.focus({ preventScroll: true });
  }
  overEl.onclick = (event) => {
    const action = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-ending]')?.dataset.ending;
    if (action === 'new') {
      if (!confirm(ko ? '새 마을을 시작하면 이 마을의 저장 기록이 지워집니다. 계속할까요?' : 'Starting over erases this village’s saved records. Continue?')) return;
      noSave = true; localStorage.removeItem(SAVE_KEY); localStorage.removeItem(SAVE_TS); location.reload();
    }
    if (action === 'review' || action === 'show') {
      reviewingEndedVillage = action === 'review'; endOverlayLang = null; syncOver();
      if (reviewingEndedVillage) {
        chronOpen = false; ivOpen = false; dashOpen = true; dashTabId = 'stat';
        renderIv(true); renderChron(true); renderDash(true);
        $('dash').querySelector<HTMLButtonElement>('[data-tab=stat]')?.focus({ preventScroll: true });
      } else overEl?.querySelector<HTMLButtonElement>('[data-ending=review]')?.focus({ preventScroll: true });
    }
  };
}
function syncGraves() {
  if (graveMeshes.length === sim.graves.length) return;
  for (const g of graveMeshes) village.remove(g); graveMeshes.length = 0;
  for (const g of sim.graves) { const mm = new THREE.Mesh(graveGeo, graveMat); mm.position.set(g.x, terrain.heightAt(g.x, g.z) + 0.42, g.z); mm.rotation.y = (g.n % 7) * 0.2 - 0.5; mm.castShadow = true; village.add(mm); graveMeshes.push(mm); }
}
syncBuildings(); syncRoads(); syncWorks(); syncGraves();
if (qs.has('fest')) sim.festival = 60;
if (qs.has('over')) sim.over = true; // debug: preview the game-over screen
if (qs.has('gravetest')) { sim.graves.push({ n: 3, d: 2, x: 4, z: 4 }, { n: 5, d: 3, x: 5.2, z: 4.6 }, { n: 8, d: 4, x: 3.1, z: 5.4 }); } // debug: preview gravestones
if (qs.has('raid')) { sim.raid.stage = 'warn'; sim.raid.t = 1; sim.raid.size = 4; }
if (qs.has('day')) sim.time += (Number(qs.get('day')) - 1) * 240;
if (qs.has('warp')) { for (let i = 0; i < Number(qs.get('warp')) * 10; i++) sim.advance(0.1, 1); }

// residents
initWFPeople(scene, 80);
const persons: Person[] = []; const personRole = new Map<Person, string>();
let follow = false;
const iconTex = (ch: string) => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d')!; g.font = '48px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ch, 32, 36); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const ICONS = { sick: iconTex('🤢'), hurt: iconTex('🩹') };
const statusIcons = new Map<number, THREE.Sprite>();
function statusIcon(i: number, kind: 'sick' | 'hurt' | null, pos: THREE.Vector3, t: number) {
  let sp = statusIcons.get(i);
  if (!kind) { if (sp) sp.visible = false; return; }
  if (!sp) { sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: ICONS[kind], transparent: true, depthWrite: false })); sp.scale.set(0.7, 0.7, 1); scene.add(sp); statusIcons.set(i, sp); }
  (sp.material as THREE.SpriteMaterial).map = ICONS[kind]; sp.visible = true; sp.position.set(pos.x, pos.y + 2.2 + Math.sin(t * 3 + i) * 0.08, pos.z);
}
let selected = qs.has('sel') ? Number(qs.get('sel')) : -1; let selB = qs.has('selb') ? Number(qs.get('selb')) : -1;
const residentLook = (r: {id: number; role: Parameters<typeof rollLook>[1]}) => rollLook(makeRng(seed ^ 0x9e0b ^ Math.imul(r.id, 2654435761)), r.role);
for (const r of sim.residents) {
  const p = new Person(residentLook(r));
  scene.add(p.root); persons.push(p);
}
if (qs.has('snaptest')) setTimeout(() => { beginSnap(); catchUp(Number(qs.get('snaptest')) || 300, Math.max(speed, 1)); snapStart = elapsed; }, 900);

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
  const LU: import('./gfx/people').Role[] = ['villager', 'farmer', 'builder', 'guard', 'merchant', 'elder', 'hunter', 'woodcutter', 'miner', 'fisher', 'herder', 'smith', 'priest', 'healer', 'brewer', 'bard', 'weaver', 'scout', 'teacher', 'child'];
  for (let i = 0; i < 20; i++) {
    const role = LU[i];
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
  renderPanel(); $('btn-iv').style.display = inSample ? 'none' : ''; $('btn-chr').style.display = inSample ? 'none' : ''; renderChron(true); renderIv(true); renderDash(true);
  const d = t(lang);
  document.documentElement.lang = lang;
  $('speed').setAttribute('aria-label', lang === 'ko' ? '게임 속도' : 'Game speed');
  $('btn-lang').setAttribute('aria-label', lang === 'ko' ? '영어로 바꾸기' : 'Switch to Korean');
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
$('btn-lang').onclick = () => { lang = lang === 'ko' ? 'en' : 'ko'; localStorage.setItem(LANG_KEY, lang); if (!save?.name || sim.name === t('ko').defaultName || sim.name === t('en').defaultName) sim.name = t(lang).defaultName; refreshUI(); sndLabel(); qLabel(); syncOver(); renderSaveStatus(); };
let noSave = false;
$('btn-new').onclick = () => { if (confirm(t(lang).confirmNew)) { noSave = true; localStorage.removeItem(SAVE_KEY); localStorage.removeItem(SAVE_TS); location.reload(); } };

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
  persons.forEach((p, i) => { if (!visibleResident(i)) return; const hit = ray.intersectObject(p.root, true)[0]; if (hit && hit.distance < bd) { bd = hit.distance; best = i; } });
  if (best < 0) { // forgiving tap: nearest resident within a screen radius
    const v = new THREE.Vector3();
    persons.forEach((p, i) => { if (!visibleResident(i)) return; v.copy(p.root.position); v.y += 1; v.project(camera); const dx = (v.x - ptr.x) * innerWidth / 2, dy = (v.y - ptr.y) * innerHeight / 2; const d = Math.hypot(dx, dy); if (d < 34 && d < bd) { bd = d; best = i; } });
  }
  let bb = -1;
  if (best < 0) { let bd2 = 1e9; bmesh.forEach((m, id) => { const sg = siteOf.get(id); const o = m.visible ? m : sg; if (!o) return; const hit = ray.intersectObject(o, true)[0]; if (hit && hit.distance < bd2) { bd2 = hit.distance; bb = id; } }); }
  follow = false; selected = best; selB = bb; renderPanel();
});
function bar(label: string, v: number, invert = false) { const pct = Math.round(invert ? 100 - v : v); return `<div class="bar"><span>${label}</span><i><u style="width:${pct}%"></u></i></div>`; }
const visibleResident = (i: number) => { const r = sim.residents[i]; return r && !r.gone && !(r.act === 'sleep' && r.arrived && r.home > 0); };
const residentPanel = $('panel');
let panelKey = '', panelMarkup = '';
function renderPanel() {
  const el = residentPanel, ko = lang === 'ko';
  const b = !inSample && selB >= 0 && selected < 0 ? sim.bld(selB) : undefined;
  const r = !inSample && selected >= 0 ? sim.residents[selected] : undefined;
  if (selected >= 0 && r?.gone) { selected = -1; follow = false; }
  if (!b && (!r || r.gone)) { if (!inSample) follow = false; el.hidden = true; ring.visible = false; panelKey = ''; return; }
  const d = t(lang), key = `${b ? 'b' + b.id : 'r' + r!.id}:${lang}`;
  if (!r || b) ring.visible = false;
  if (panelKey !== key) {
    el.innerHTML = `<div class="panel-controls"><button type="button" data-close="1">${ko ? '닫기' : 'Close'}</button>${r ? '<button type="button" data-follow="1"></button>' : ''}</div><div class="panel-content"></div>`;
    panelKey = key; panelMarkup = ''; el.scrollTop = 0;
  }
  const followButton = el.querySelector<HTMLButtonElement>('[data-follow]');
  if (followButton) {
    const label = follow ? (ko ? '추적 중 (끄기)' : 'Following (stop)') : (ko ? '카메라로 따라가기' : 'Follow with camera');
    if (followButton.textContent !== label) followButton.textContent = label;
    followButton.setAttribute('aria-pressed', String(follow));
  }
  const html = b ? buildingHTML(sim, b, lang) : r ? `<h3>${NAMES[lang][r.nameIdx]}</h3><div class="sub">${ROLE_LABEL[lang][r.role]}${r.home === 0 ? ' · ' + d.homeless : ''}</div><div class="sub">${d.traits[(r.id * 5 + r.nameIdx) % 6]} · ${ko ? `${r.since ?? 1}${d.since}` : `${d.since} ${r.since ?? 1}`}</div>` +
    bar(d.needs.hunger, r.hunger, true) + bar(d.needs.energy, r.energy) + bar(d.needs.mood, r.mood) + bar(d.needs.disc + ' · ' + d.stages[r.discontent < 15 ? 0 : r.discontent < 50 ? 1 : r.discontent < 80 ? 2 : 3], r.discontent) +
    `<div class="why">${d.acts[r.act]} · ${d.why[r.why]}</div>` + residentExtra(sim, r, lang) : '';
  if (panelMarkup !== html) { const content = el.querySelector('.panel-content')!; if (!content.contains(document.activeElement)) { content.innerHTML = html; panelMarkup = html; } }
  el.hidden = false;
}
residentPanel.onclick = (event) => {
  const link = (event.target as HTMLElement).closest<HTMLButtonElement>('button'); if (!link) return;
  if (link.dataset.close) { selected = -1; selB = -1; follow = false; }
  if (link.dataset.follow) follow = !follow;
  if (link.dataset.res !== undefined) { const id = Number(link.dataset.res); if (sim.residents[id] && !sim.residents[id].gone) { selected = id; selB = -1; follow = false; } }
  if (link.dataset.bld !== undefined) { selB = Number(link.dataset.bld); selected = -1; follow = false; }
  renderPanel();
};
let dashOpen = qs.has('dash'), dashSig = '', dashTabId: Tab = 'ov', dashRange: TrendRange = 30, allRaids = false;
let dashPressed = false;
$('dash').addEventListener('pointerdown', (event) => { if ((event.target as HTMLElement).closest('.dash-body button')) dashPressed = true; });
const endDashPress = () => { if (dashPressed) window.setTimeout(() => { dashPressed = false; }, 0); };
window.addEventListener('pointerup', endDashPress);
window.addEventListener('pointercancel', endDashPress);
const trendTabs: readonly Tab[] = ['pop', 'res', 'dip', 'eco', 'stat'];
$('dash').onclick = (ev) => {
  const el = ev.target as HTMLElement;
  if (el.closest('button[data-export=csv]') && sim.hist.length) {
    downloadFile(trendCsv(sim.hist, lang), 'text/csv;charset=utf-8', `villagium-daily-stats-day${sim.gameDay}.csv`);
    return;
  }
  if (el.closest('button[data-raid-log]')) {
    allRaids = !allRaids;
    renderDash(true);
    $('dash').querySelector<HTMLButtonElement>('button[data-raid-log]')?.focus({preventScroll: true});
    return;
  }
  const tab = el.closest<HTMLButtonElement>('button[data-tab]')?.dataset.tab as Tab | undefined;
  if (tab && TABS.includes(tab)) {
    const overviewLink = !!el.closest('.dash-over-link');
    dashTabId = tab; $('dash').querySelector('.dash-body')?.scrollTo(0, 0); renderDash(true);
    if (overviewLink) $('dash').querySelector<HTMLButtonElement>(`.tabs [data-tab="${tab}"]`)?.focus({preventScroll: true});
  }
  const range = Number(el.closest<HTMLButtonElement>('button[data-range]')?.dataset.range) as TrendRange;
  if (TREND_RANGES.includes(range)) { dashRange = range; renderDash(true); }
  const bld = sim.bld(Number(el.closest<HTMLButtonElement>('button[data-bld]')?.dataset.bld));
  if (bld) {
    selB = bld.id; selected = -1; follow = false;
    if (!wide()) { dashOpen = false; renderDash(true); }
    renderPanel();
    return;
  }
  const id = Number(el.closest<HTMLButtonElement>('button[data-res]')?.dataset.res);
  if (Number.isInteger(id) && sim.residents[id] && !sim.residents[id].gone) {
    selected = id; selB = -1; follow = false;
    if (!wide()) { dashOpen = false; renderDash(true); }
    renderPanel();
  }
};
// Inline vector icons keep compact controls readable without emoji fonts.
const icon = (path: string) => `<span class="ic" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="${path}"/></svg></span>`;
// Set a toggle button's label only when it changed (rewriting it every tick swallowed clicks) and mark its open state.
function setBtn(id: string, html: string, open: boolean) {
  const b = $(id); if (b.dataset.h !== html) { b.dataset.h = html; b.innerHTML = html; }
  b.classList.toggle('on', open); b.setAttribute('aria-pressed', open ? 'true' : 'false');
  const panel = id === 'btn-dash' ? 'dash' : id === 'btn-chr' ? 'chron' : id === 'btn-iv' ? 'iv' : undefined;
  if (panel) {
    b.setAttribute('aria-controls', panel); b.setAttribute('aria-expanded', String(open));
    b.setAttribute('aria-label', b.querySelector('.bt')?.textContent?.trim() ?? b.textContent?.trim() ?? '');
  }
}
function renderDash(force = false) {
  const el = $('dash'); el.hidden = !dashOpen || inSample; document.body.classList.toggle('dash-open', dashOpen && !inSample);
  setBtn('btn-dash', `${icon("M4 20h16M6 16v-4m6 4V6m6 10v-7")}<span class="bt">${lang === 'ko' ? '현황' : 'Overview'}</span>`, dashOpen && !inSample);
  if (el.hidden) { dashSig = ''; return; }
  const sig = `${lang}:${dashTabId}:${sim.gameDay}:${Math.floor(sim.time / 4)}`; if (!force && sig === dashSig) return; dashSig = sig;
  if (!el.querySelector('.dash-body') || el.dataset.lang !== lang) {
    el.innerHTML = `${tabBar(dashTabId, lang)}${trendControls(lang, dashRange)}<div class="dash-body"></div>`; el.dataset.lang = lang;
  }
  el.querySelectorAll<HTMLButtonElement>('button[data-tab]').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.tab === dashTabId)); });
  const ranges = el.querySelector<HTMLElement>('.trend-ranges')!;
  ranges.hidden = !trendTabs.includes(dashTabId);
  el.classList.toggle('has-trend', !ranges.hidden);
  ranges.querySelectorAll<HTMLButtonElement>('[data-range]').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.range) === dashRange)));
  const panel = el.querySelector<HTMLElement>('.dash-body')!;
  if (!force && (panel.querySelector(':focus-visible') || dashPressed)) { dashSig = ''; return; }
  const scroll = panel.scrollTop;
  panel.innerHTML = (dashTabId === 'ov' ? dashHTML(sim, lang) : dashTab(sim, lang, dashTabId, { fem: (id) => persons[id]?.look.female, allRaids }));
  panel.scrollTop = scroll;
  drawDashCharts(panel, sim, lang, dashRange);
}
const panelLayout = window.matchMedia('(min-width: 900px)');
const wide = () => panelLayout.matches;
panelLayout.addEventListener('change', () => {
  if (wide()) return;
  if (dashOpen) { chronOpen = false; ivOpen = false; }
  else if (chronOpen) ivOpen = false;
  renderDash(true); renderChron(true); renderIv(true);
}); // PC: status and chronicle panels can both be open
$('btn-dash').onclick = () => { dashOpen = !dashOpen; if (dashOpen) { if (!wide()) { chronOpen = false; ivOpen = false; } renderIv(true); renderChron(true); } renderDash(true); };
let ivTab: 'peace' | 'def' | 'auto' = 'peace';
const TABN = { ko: { peace: '평시', def: '방어', auto: '자동' }, en: { peace: 'Calm', def: 'Defense', auto: 'Auto' } } as Record<string, Record<string, string>>;
let ivOpen = qs.has('iv'), ivSig = '', markMode: 'home' | 'work' | 'rest' | null = null;
const markMeshes: THREE.Mesh[] = [];
const MARK_COL = { home: 0x7ab36a, work: 0xc8a050, rest: 0x6a9ac8 };
function syncMarks() {
  while (markMeshes.length < sim.marks.length) { const m = new THREE.Mesh(new THREE.RingGeometry(3.4, 4, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.8, depthWrite: false })); scene.add(m); markMeshes.push(m); }
  markMeshes.forEach((m, i) => { const k = sim.marks[i]; m.visible = !!k && !inSample; if (k) { m.position.set(k.x, terrain.heightAt(k.x, k.z) + 0.15, k.z); (m.material as THREE.MeshBasicMaterial).color.setHex(MARK_COL[k.kind]); } });
}
const IVT = {
  ko: { title: '마을 운영 (간접 조정)', note: '직접 명령은 없고, 방향만 정하면 주민이 알아서 움직입니다. 가운데(50)가 기본값.', jobs: '직업 배분', res: '자원 배분', bld: '건물 비율', farm: '농사', gather: '채집·벌목', guard: '경비', food: '식량', wood: '목재', stone: '석재', house: '주거', prod: '생산', defense: '방어', leisure: '여가', presets: '위기 프리셋', calm: '평시', defp: '방어 우선', rec: '복구 우선', deleg: '자동 운영(위임)', delegOn: '켜짐: 마을이 상황에 맞춰 슬라이더를 스스로 조정', delegOff: '꺼짐: 직접 조정' },
  en: { title: 'Village direction (indirect)', note: 'No direct orders. Set a direction and residents act on their own. Middle (50) is the default.', jobs: 'Jobs', res: 'Resources', bld: 'Building mix', farm: 'Farming', gather: 'Gathering', guard: 'Guard', food: 'Food', wood: 'Wood', stone: 'Stone', house: 'Housing', prod: 'Production', defense: 'Defense', leisure: 'Leisure', presets: 'Crisis presets', calm: 'Calm', defp: 'Defense first', rec: 'Recovery first', deleg: 'Auto operation (delegate)', delegOn: 'On: the village tunes the sliders itself', delegOff: 'Off: manual' },
} as const;
function renderIv(force = false) {
  const el = $('iv'), d = t(lang).iv, T = IVT[lang];
  setBtn('btn-iv', d.open, ivOpen && !inSample);
  el.hidden = !ivOpen || inSample; document.body.classList.toggle('iv-open', ivOpen && !inSample);
  if (el.hidden) return;
  const pol = sim.policy;
  const sig = [lang, Math.floor(sim.coin / 50), sim.nb.map((v) => Math.round(v / 5)).join('.'), sim.merc, sim.quest ? sim.quest.k + sim.quest.end : '', sim.raid.stage, sim.drill, sim.fort, pol.delegate, ...Object.values(pol.jobs), ...Object.values(pol.res), ...Object.values(pol.build)].join();
  if (!force && sig === ivSig) return;
  if (!force && el.contains(document.activeElement) && document.activeElement instanceof HTMLInputElement && !pol.delegate) return; // never rebuild under the user's finger
  ivSig = sig;
  const grp = (title: string, g: 'jobs' | 'res' | 'build', keys: readonly string[]) => `<h4>${title}</h4>` + keys.map((k) => `<label class="sl"><span>${(T as Record<string, string>)[k]}</span><input type="range" min="0" max="100" step="5" value="${(pol[g] as Record<string, number>)[k]}" data-g="${g}" data-k="${k}" ${pol.delegate ? 'disabled' : ''}><b>${(pol[g] as Record<string, number>)[k]}</b></label>`).join('');
  el.innerHTML = `<h3>${T.title}</h3><div class="hint">${T.note}</div>
  <button class="act" data-dg="1" aria-pressed="${pol.delegate}">${T.deleg}<small>${pol.delegate ? T.delegOn : T.delegOff}</small></button>
  ${grp(T.jobs, 'jobs', ['farm', 'gather', 'guard'])}${grp(T.res, 'res', ['food', 'wood', 'stone'])}${grp(T.bld, 'build', ['house', 'prod', 'defense', 'leisure'])}
  <h4>${T.presets}</h4><div class="row"><button data-pre="calm">${T.calm}</button><button data-pre="defense">${T.defp}</button><button data-pre="recover">${T.rec}</button></div>
  ${sim.quest ? `<div class="hint">${lang === 'ko' ? '마을 목표' : 'Village goal'}: ${({ stock: lang === 'ko' ? `식량 ${sim.quest.goal} 모으기` : `Stock ${sim.quest.goal} food`, market: lang === 'ko' ? '장터 짓기' : 'Build a market', pop: lang === 'ko' ? `주민 ${sim.quest.goal}명 달성` : `Reach ${sim.quest.goal} residents` } as Record<string, string>)[sim.quest.k]} (~${sim.quest.end}${lang === 'ko' ? '일까지' : ' day'})</div>` : ''}<h4>${lang === 'ko' ? '방어 강화 (영향력 20 + 자원)' : 'Defence upgrades (20 influence + resources)'}</h4><div class="row"><button data-up="drill">${lang === 'ko' ? `경비대 훈련 ${sim.drill}/5` : `Guard drill ${sim.drill}/5`}<small>${lang === 'ko' ? `석재 ${40 * (sim.drill + 1)} 목재 ${20 * (sim.drill + 1)}` : `stone ${40 * (sim.drill + 1)} wood ${20 * (sim.drill + 1)}`}</small></button><button data-up="fort">${lang === 'ko' ? `방책 보강 ${sim.fort}/5` : `Palisade ${sim.fort}/5`}<small>${lang === 'ko' ? `목재 ${60 * (sim.fort + 1)} 석재 ${30 * (sim.fort + 1)}` : `wood ${60 * (sim.fort + 1)} stone ${30 * (sim.fort + 1)}`}</small></button></div><div class="row"><button data-up="merc">${lang === 'ko' ? `용병 고용 (습격 중, 금화 200) ${sim.merc ? '· 고용됨' : ''}` : `Hire sellswords (during a raid, 200 coin) ${sim.merc ? '· hired' : ''}`}<small>${lang === 'ko' ? `금화 ${Math.round(sim.coin)}` : `coin ${Math.round(sim.coin)}`}</small></button></div><div class="row">${NB_INFO.map((n, i) => `<button data-gift="${i}">${lang === 'ko' ? n.ko + ' (' + n.tko + ')' : n.en + ' (' + n.ten + ')'} ${Math.round(sim.nb[i])}<small>${lang === 'ko' ? '선물 금화 120' : 'gift 120 coin'}</small></button>`).join('')}</div><div class="hint">${lang === 'ko' ? '이웃 5개 마을: 우호도가 높으면 교역(금화)·식량 지원·약초 치료 등 혜택, 철산 55+ 또는 우호 이웃 3곳(60+)이면 습격 때 용병 지원(12일에 한 번). 붉은벼랑은 우호도 20 미만이면 약탈하고 습격이 커집니다. 우호도는 시간이 지나면 식습니다.' : 'Five neighbours: good goodwill brings trade coin, food aid or healing. Ironhold 55+ (or three neighbours at 60+) sends sellswords at a raid (once per 12 days). Redcliff raids you and enlarges raids below 20. Goodwill fades over time.'}</div>`;
  el.querySelectorAll<HTMLInputElement>('input[type=range]').forEach((inp) => {
    inp.oninput = () => { (pol[inp.dataset.g as 'jobs'] as Record<string, number>)[inp.dataset.k!] = Number(inp.value); (inp.nextElementSibling as HTMLElement).textContent = inp.value; };
  });
  el.querySelectorAll<HTMLButtonElement>('button').forEach((b) => b.onclick = () => {
    if (b.dataset.dg) sim.setDelegate(!pol.delegate);
    if (b.dataset.pre) sim.applyPreset(b.dataset.pre as 'calm');
    if (b.dataset.up === 'drill') sim.trainGuard(); if (b.dataset.up === 'fort') sim.buildFort(); if (b.dataset.up === 'merc') sim.hireMercs();
    if (b.dataset.gift) sim.gift(Number(b.dataset.gift));
    renderIv(true);
  });
}
const keys = new Set<string>(); let rotBtn = 0;
function rotateView(a: number) { const o = camera.position.clone().sub(controls.target); const c = Math.cos(a), sn = Math.sin(a); camera.position.set(controls.target.x + o.x * c - o.z * sn, camera.position.y, controls.target.z + o.x * sn + o.z * c); }
addEventListener('keydown', (e) => {
  if (e.code === 'Escape' && (!sim.over || reviewingEndedVillage)) {
    if (!residentPanel.hidden && !(e.target instanceof HTMLElement && e.target.closest('#dash, #chron, #iv'))) { selected = -1; selB = -1; follow = false; renderPanel(); return; }
    const id = chronOpen ? 'btn-chr' : ivOpen ? 'btn-iv' : dashOpen ? 'btn-dash' : undefined;
    if (id) { e.preventDefault(); $(id).click(); $(id).focus(); }
    return;
  }
  if (!(e.target instanceof HTMLElement && e.target.closest('input,button'))) keys.add(e.code);
});
addEventListener('keyup', (e) => keys.delete(e.code)); addEventListener('blur', () => keys.clear());
for (const [id, v] of [['rot-l', -1], ['rot-r', 1]] as const) { const b = $(id); b.onpointerdown = () => { rotBtn = v; }; b.onpointerup = b.onpointerleave = b.onpointercancel = () => { if (rotBtn === v) rotBtn = 0; }; }
const sndLabel = () => {
  const b = $('btn-snd'), label = soundOn ? (lang === 'ko' ? '소리 켜짐' : 'Sound on') : (lang === 'ko' ? '소리 꺼짐' : 'Sound off');
  b.innerHTML = `${icon(`M4 9h4l5-4v14l-5-4H4z${soundOn ? 'M16 9a4 4 0 010 6m2-9a8 8 0 010 12' : 'M16 9l4 6m0-6-4 6'}`)}<span class="bt"> ${label}</span>`;
  b.setAttribute('aria-pressed', String(soundOn)); b.setAttribute('aria-label', label);
};
$('btn-snd').onclick = () => { setSound(!soundOn); sndLabel(); };
sndLabel();
const qLabel = () => {
  const b = $('btn-q'), hi = quality === 'high', label = hi ? (lang === 'ko' ? '화질 높음' : 'High quality') : (lang === 'ko' ? '화질 낮음' : 'Low quality');
  b.innerHTML = `${icon(hi ? 'M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z' : 'M13 2L5 14h6l-1 8 9-12h-7z')}<span class="bt"> ${label}</span>`;
  b.setAttribute('aria-pressed', String(hi)); b.setAttribute('aria-label', label);
};
function applyQuality(q: Quality) {
  quality = q; localStorage.setItem('vg-quality', q);
  renderer.setPixelRatio(q === 'high' ? Math.min(devicePixelRatio, 2) : 1);
  sky.sun.castShadow = q === 'high';
  atmosphere.setVisible(q === 'high');
  terrain.covers.forEach((m) => { m.visible = q === 'high'; });
  if (q === 'high') ensureReflector().visible = true; else if (reflector) reflector.visible = false;
  qLabel();
}
$('btn-q').onclick = () => { applyQuality(quality === 'high' ? 'low' : 'high'); };
applyQuality(quality);
$('btn-iv').onclick = () => { ivOpen = !ivOpen; if (ivOpen && !wide()) { chronOpen = false; dashOpen = false; renderDash(true); } renderChron(true); renderIv(true); };
let chronOpen = qs.has('chron'), chronSig = '', chronFilter: Category = 'all', chronQuery = '';
if (!wide() && Number(dashOpen) + Number(ivOpen) + Number(chronOpen) > 1) {
  if (chronOpen) { dashOpen = false; ivOpen = false; }
  else if (dashOpen) ivOpen = false;
}
const chronRoot = $('chron');
chronRoot.onclick = (e) => {
  const target = e.target as HTMLElement;
  const filter = target.closest<HTMLButtonElement>('button[data-filter]')?.dataset.filter as Category | undefined;
  if (filter && CATEGORIES.includes(filter)) { chronFilter = filter; chronRoot.querySelector('.chron-list')?.scrollTo(0, 0); renderChron(true); }
  if (target.closest('[data-book]')) exportBook();
  const rid = target.closest<HTMLButtonElement>('button[data-go]')?.dataset.go;
  if (rid !== undefined && sim.residents[Number(rid)] && !sim.residents[Number(rid)].gone) { selected = Number(rid); selB = -1; follow = true; if (!wide()) { chronOpen = false; renderChron(true); } renderPanel(); }
};
chronRoot.addEventListener('input', (e) => {
  const input = (e.target as HTMLElement).closest<HTMLInputElement>('input[data-q]');
  if (input) {
    chronQuery = input.value;
    chronRoot.querySelector('.chron-list')?.scrollTo(0, 0);
    renderChron(true);
  }
});
function exportBook() {
  const k = lang === 'ko', al = sim.alive.filter((r) => r.visitUntil === undefined), roles: Record<string, number> = {}; al.forEach((r) => { roles[r.role] = (roles[r.role] ?? 0) + 1; });
  const head = k ? [`${sim.name} 연대기`, `${sim.gameDay}일째 · 인구 ${al.length} · 평판 ${Math.round(sim.rep)} · 금화 ${Math.round(sim.coin)}`, `직업: ${Object.entries(roles).map(([r, n]) => `${(ROLE_LABEL.ko as Record<string, string>)[r] ?? r} ${n}`).join(', ')}`, `이웃: ${NB_INFO.map((n, i) => `${n.ko}(${n.tko}) ${Math.round(sim.nb[i])}`).join(', ')}`]
    : [`${sim.name} Chronicle`, `Day ${sim.gameDay} · pop ${al.length} · rep ${Math.round(sim.rep)} · coin ${Math.round(sim.coin)}`, `Jobs: ${Object.entries(roles).map(([r, n]) => `${(ROLE_LABEL.en as Record<string, string>)[r] ?? r} ${n}`).join(', ')}`, `Neighbours: ${NB_INFO.map((n, i) => `${n.en} (${n.ten}) ${Math.round(sim.nb[i])}`).join(', ')}`];
  const body = sim.chron.map((c) => `${k ? c.d + '일' : 'Day ' + c.d}  ${chronLine(c, lang)}`);
  downloadFile(head.join('\n') + '\n\n' + body.join('\n') + '\n', 'text/plain;charset=utf-8', `villagium-chronicle-day${sim.gameDay}.txt`);
}
function downloadFile(data: string, type: string, filename: string) {
  const a = document.createElement('a');
  const url = URL.createObjectURL(new Blob([data], { type }));
  a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
function renderChron(force = false) {
  const el = $('chron'), d = t(lang);
  setBtn('btn-chr', `${icon("M5 5h14v14H5zM8 9h8m-8 4h8m-8 3h5")}<span class="bt">${d.chronBtn}</span>`, chronOpen && !inSample);
  el.hidden = !chronOpen || inSample; document.body.classList.toggle('chron-open', !el.hidden); if (el.hidden) { chronSig = ''; return; }
  const latest = sim.chron[sim.chron.length - 1];
  const sig = `${lang}:${chronFilter}:${chronQuery}:${sim.chron.length}:${latest?.d}:${latest?.k}:${latest?.a}:${latest?.b}:${latest?.rid}`;
  if (!force && sig === chronSig) return; chronSig = sig;
  const ko = lang === 'ko';
  if (!el.querySelector('.chron-list') || el.dataset.lang !== lang) {
    el.innerHTML = `<div class="chron-head"><h3>${d.chronTitle}</h3><button class="chron-export" data-book="1">${ko ? '연대기 TXT 내보내기' : 'Export chronicle TXT'}</button><input type="search" class="chron-search" data-q="1" autocomplete="off" spellcheck="false" placeholder="${ko ? '기록 검색' : 'Search entries'}" aria-label="${ko ? '기록 검색' : 'Search entries'}"><nav class="chron-filters" aria-label="${ko ? '연대기 분류' : 'Chronicle filters'}">${CATEGORIES.map((c) => `<button data-filter="${c}">${categoryNames[lang][c]}</button>`).join('')}</nav></div><div class="chron-list"></div>`;
    el.dataset.lang = lang;
    el.querySelector<HTMLInputElement>('input[data-q]')!.value = chronQuery;
  }
  el.querySelectorAll<HTMLButtonElement>('button[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === chronFilter)));
  el.querySelector<HTMLButtonElement>('button[data-book]')!.disabled = !sim.chron.length;
  const q = chronQuery.trim().toLowerCase();
  const base = chronFilter === 'all' ? sim.chron : sim.chron.filter((c) => chronCategory(c.k) === chronFilter);
  const available = q ? base.filter((c) => chronMatches(c, lang, q)) : base;
  const rows = available.slice().reverse().map((c) => {
    const legacy = c.rid === undefined && c.a !== undefined && c.k !== 'season' ? sim.residents.filter((r) => r.nameIdx === c.a) : [];
    const person = c.rid !== undefined ? sim.residents[c.rid] : legacy.length === 1 ? legacy[0] : undefined;
    const label = chronLine(c, lang), category = chronCategory(c.k);
    const body = `<b>${c.d}${ko ? '일' : 'd'}</b><span><small class="ce-tag ${category}">${categoryNames[lang][category]}</small>${label}</span>`;
    return person && !person.gone ? `<button class="ce" type="button" data-go="${person.id}" title="${ko ? '이 주민 따라가기' : 'Follow this resident'}">${body}<i aria-hidden="true">⌖</i></button>` : `<div class="ce">${body}</div>`;
  }).join('');
  const list = el.querySelector<HTMLElement>('.chron-list')!, pos = list.scrollTop;
  list.innerHTML = rows || `<div class="sub">${sim.chron.length ? (q ? (ko ? '검색과 맞는 기록이 없습니다.' : 'No entries match the search.') : (ko ? '이 분류에는 기록이 없습니다.' : 'No entries in this category.')) : d.chronEmpty}</div>`;
  list.scrollTop = pos;
}
$('btn-chr').onclick = () => { chronOpen = !chronOpen; if (chronOpen) { if (!wide()) { ivOpen = false; dashOpen = false; } renderDash(true); renderIv(true); } renderChron(true); };
let lastEv = 0, toastT = 0;
function updateHud() {
  const d = t(lang), rs = sim.res;
  $('resbar').innerHTML = (['food', 'wood', 'stone', 'tools'] as const).map((k) => `<span>${d.res[k]}<b>${Math.floor(rs[k])}</b></span>`).join('');
  renderIv(); renderChron(); renderDash(); if (selected >= 0 && sim.residents[selected]?.gone) renderPanel();
  { const vn = sim.name + ' · ' + d.tiers[sim.tier]; if ($('vname').textContent !== vn) $('vname').textContent = vn; }
  { const R = sim.raid, al = $('alarm'); const msg = !inSample && !sim.over && R.stage === 'warn' ? d.alarmWarn.replace('{n}', String(R.size)).replace('{s}', String(Math.max(0, Math.ceil(R.t)))) : !inSample && !sim.over && R.stage === 'attack' ? d.alarmAttack.replace('{n}', String(R.raiders.length)) : '';
    if (al.textContent !== msg) al.textContent = msg; document.body.classList.toggle('raid-warn', !inSample && !sim.over && R.stage === 'warn'); document.body.classList.toggle('raid-atk', !inSample && !sim.over && R.stage === 'attack'); document.body.dataset.raid = inSample || sim.over ? 'none' : R.stage; }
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
let lastSave = performance.now(), elapsed = 0;
let snapStart = -1, snapDur = 1.6, snapOff: { x: number; z: number }[] | null = null;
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
  { const duskK = Math.max(0, 1 - Math.abs(hour - 18.2) / 2.2); cloudTint.setHex(0xffffff).lerp(new THREE.Color(0xf2b58c), duskK); atmosphere.update(dt, cloudTint, sky.night); }
  roadMat.color.setHex(0x8a7650).multiplyScalar(1 - Math.min(0.72, sky.night * 1.1)); lampMat.opacity = Math.max(0, Math.min(1, (sky.night - 0.12) * 1.8));
  { const fg = scene.fog as THREE.Fog, tf = sim.weather === 'rain' ? 175 : sim.weather === 'snow' ? 150 : 260; fg.far += (tf - fg.far) * Math.min(1, dt * 0.8); }
  life.update(elapsed, focus.x, focus.z, sky.night, sim.weather !== 'clear', sim.weather === 'rain' ? 1 : sim.weather === 'snow' ? 0.5 : 0);
  life.setHerd(sim.herd, sim.buildings.filter((b) => b.kind === 'farm' && b.progress >= 1), elapsed, (x, z) => terrain.heightAt(x, z), inSample);
  life.setWolves(sim.wolves, elapsed, (x, z) => terrain.heightAt(x, z), (x, z) => terrain.isLand(x, z), inSample);
  life.setDeer(sim.game, elapsed, (x, z) => terrain.heightAt(x, z), (x, z) => terrain.isLand(x, z), inSample);
  applySeason(sim.season, sim.weather);
  const dayN = sim.gameDay;
  const hh = Math.floor(hour), mm = Math.floor((hour - hh) * 60);
  $('time').textContent = `${dayN}${t(lang).day} ${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')} · ${t(lang).seasons[sim.season]}${sim.weather === 'clear' ? '' : ' ' + t(lang).weather[sim.weather]}`;
  terrain.water.position.y = Math.sin(elapsed * 0.6) * 0.03;
  const anim = Math.max(speed, 0.0001);
  while (persons.length < sim.residents.length) { const r = sim.residents[persons.length]; const np = new Person(residentLook(r)); scene.add(np.root); persons.push(np); }
  sim.residents.forEach((r, i) => {
    if (!r.gone && persons[i] && personRole.get(persons[i]) !== undefined && personRole.get(persons[i]) !== r.role) { const old = persons[i]; scene.remove(old.root); const np = new Person(residentLook(r)); np.root.position.copy(old.root.position); scene.add(np.root); persons[i] = np; personRole.set(np, r.role); }
    if (persons[i] && !personRole.has(persons[i])) personRole.set(persons[i], r.role);
    if (r.gone) { statusIcon(i, null, persons[i]?.root.position ?? new THREE.Vector3(), 0); return; }
    const p = persons[i];
    let x = r.px + (r.x - r.px) * alpha, z = r.pz + (r.z - r.pz) * alpha;
    if (snapOff && i < snapOff.length) { const k = Math.max(0, 1 - (elapsed - snapStart) / snapDur); if (k > 0) { x += (snapOff[i].x - x) * k; z += (snapOff[i].z - z) * k; } else snapOff = null; }
    p.root.position.set(x, terrain.heightAt(x, z), z);
    const cur = yaw.get(p) ?? r.heading;
    let d = r.heading - cur; while (d > Math.PI) d -= 6.283; while (d < -Math.PI) d += 6.283;
    const ny = cur + d * Math.min(1, dt * 8); yaw.set(p, ny); p.root.rotation.y = ny;
    p.act = r.act === 'fight' ? 'wood' : r.act;
    statusIcon(i, inSample ? null : r.sick ? 'sick' : (sim.raid.stage === 'attack' && r.hp !== undefined && r.hp < 50 ? 'hurt' : null), p.root.position, elapsed);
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
    if (speed > 0) {
      for (const f of sim.fires) { const y = terrain.heightAt(f.x, f.z); for (let k = 0; k < 3; k++) fx.emit(f.x, y + 1.2, f.z, 'fire'); if (Math.random() < 0.5) sfx.emit(f.x, y + 3, f.z, 'smoke'); }
      if (sim.drought > 0 && Math.random() < 0.5) fx.emit(focus.x, 0, focus.z, 'spark');
      if (sim.cold > 0) sim.alive.forEach((r, i) => { if (r.gone || Math.random() > dt * 1.5) return; const p = persons[i]; if (p) sfx.emit(p.root.position.x, p.root.position.y + 1.5, p.root.position.z, 'smoke'); });
    }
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
  { const rh = Math.floor(sim.time / (DAY_SECONDS / 24)); if (rh !== roadHour) { roadHour = rh; for (const m of roads.values()) village.remove(m); roads.clear(); lampPos.length = 0; } }
  syncBuildings(); syncRoads(); syncWorks(); syncMarks(); syncGraves(); syncOver(); syncFlags();
  if (wf && Math.floor(elapsed * 2) !== propTick) { propTick = Math.floor(elapsed * 2); addBuildingProps(); }
  propGroup.visible = !inSample;
  village.visible = !inSample;
  if (selected >= 0 && !sim.residents[selected]?.gone && persons[selected] && !inSample) { const pr = persons[selected].root.position; ring.position.set(pr.x, pr.y + 0.05, pr.z); ring.visible = true; if (follow) { const k = Math.min(1, dt * 4), dx = (pr.x - controls.target.x) * k, dz = (pr.z - controls.target.z) * k; controls.target.x += dx; controls.target.z += dz; camera.position.x += dx; camera.position.z += dz; } if (Math.floor(elapsed * 4) !== frameTick) { frameTick = Math.floor(elapsed * 4); renderPanel(); } }
  if (Math.floor(elapsed * 4) !== hudTick) { hudTick = Math.floor(elapsed * 4); updateHud(); }
  if (toastT > 0) { toastT -= dt; if (toastT <= 0) $('toast').classList.remove('on'); }
  { const k = (keys.has('KeyE') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyQ') || keys.has('ArrowLeft') ? 1 : 0) + rotBtn; if (k) rotateView(k * 1.4 * dt); }
  controls.update();
  renderer.render(scene, camera);
  benchFrames++; benchSecs += dt;
  { const now = performance.now(); if (!noSave && now - lastSave >= 10000) { lastSave = now; saveNow(); } }
  requestAnimationFrame(frame);
}
if (selected >= 0 || selB >= 0) renderPanel();
// background progress: while hidden, timers fire (throttled to ~1/min) and each wake catches up the elapsed gap; on return, catch up the remainder. Capped at 8h per absence; paused (speed 0) stays paused.
const BG_CAP_S = 8 * 3600;
let lastProgress = Date.now(), bgTimer = 0;
function catchUp(seconds: number, spd: number): number {
  if (fixedHour !== null || spd <= 0) return 0;
  const n = Math.round(Math.min(seconds, BG_CAP_S) * 10);
  for (let i = 0; i < n; i++) sim.advance(0.1, spd);
  return n;
}
function beginSnap() { snapOff = persons.map((p) => ({ x: p.root.position.x, z: p.root.position.z })); snapStart = elapsed; }
let saveFailed = false;
function renderSaveStatus() {
  const warning = $('save-warning'); warning.hidden = !saveFailed;
  const warningText = lang === 'ko' ? '이 브라우저에 마을을 저장하지 못했습니다.' : 'This browser could not save your village.';
  if (warning.textContent !== warningText) warning.textContent = warningText;
}
function saveNow() {
  if (noSave) return;
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(sim.save()));
    localStorage.setItem(SAVE_TS, String(Date.now()));
    saveFailed = false;
  } catch {
    saveFailed = true;
  }
  renderSaveStatus();
}
window.addEventListener('pagehide', saveNow);
addEventListener('visibilitychange', () => {
  if (document.hidden) {
    saveNow(); lastProgress = Date.now();
    if (!bgTimer) bgTimer = setInterval(() => {
      const now = Date.now(), gap = (now - lastProgress) / 1000; lastProgress = now;
      if (gap > 0.5) catchUp(gap, speed);
      saveNow();
    }, 5000);
  } else {
    clearInterval(bgTimer); bgTimer = 0;
    const gap = (Date.now() - lastProgress) / 1000; lastProgress = Date.now();
    if (gap > 0.5) { beginSnap(); if (catchUp(gap, speed) === 0) snapOff = null; }
    clock.getDelta();
  }
});
{ const ts = Number(localStorage.getItem(SAVE_TS) || 0); if (!noSave && save && ts > 0) { const gap = (Date.now() - ts) / 1000; if (gap > 60) catchUp(gap, 1); } }
frame();


// debug hook for automated checks
(window as unknown as Record<string, unknown>).__villagium = { sim, renderer, get bench() { return { frames: benchFrames, secs: benchSecs, calls: renderer.info.render.calls, tris: renderer.info.render.triangles, quality }; }, terrain, version: '0.3.0-m3', dayLength: DAY_SECONDS, names: NAMES, roleLabel: ROLE_LABEL, VILLAGE_R, persons, get snap() { return { start: snapStart, dur: snapDur, off: snapOff ? snapOff.length : -1 }; } };
