import { makeRng, Rng } from '../rng';
import { Role } from '../gfx/people';
import { Terrain, VILLAGE_R, TNode } from '../gfx/terrain';
import { BuildingKind } from '../gfx/buildings';

export const TICK = 0.1;            // fixed sim step (seconds)
export const GROWTH = 4;           // village growth pace (newcomers, building speed). Day length, seasons, hunger, raids are NOT scaled.
export const GIFT_COST = 120;
/** five neighbour villages: trade, farming, war, hostile, scholar */
export const NB_INFO = [
  { ko: '솔뫼', en: 'Pinewood', tko: '교역', ten: 'Trade', start: 30 },
  { ko: '강나루', en: 'Riverford', tko: '농업', ten: 'Farming', start: 30 },
  { ko: '철산', en: 'Ironhold', tko: '무장', ten: 'Warlike', start: 22 },
  { ko: '붉은벼랑', en: 'Redcliff', tko: '적대', ten: 'Hostile', start: 8 },
  { ko: '달빛숲', en: 'Moonwood', tko: '학문', ten: 'Scholars', start: 28 },
] as const;
export const TUNE = { raidFirst: 12, gapMul: 0.6, sizeMul: 2, sizeCap: 24, capOff: true, raiderHp: 60, dmgMul: 2.5, fearGate: 2, minRaid: 0, overPop: 6, overDay: 12, over2Pop: 0, over2Day: 30, escRate: 0.12, escMax: 1.3, escDay: 18 };
export const DAY_SECONDS = 240;     // one game day at x1
export const START_HOUR = 7;
export const SEASON_DAYS = 8;
export type Weather = 'clear' | 'rain' | 'snow';
export const seasonOf = (day: number) => Math.floor((day - 1) / SEASON_DAYS) % 4; // 0 spring 1 summer 2 autumn 3 winter
export function weatherOf(seed: number, day: number): Weather {
  let h = (seed * 2654435761 + day * 40503) >>> 0; h ^= h >>> 13; h = Math.imul(h, 1274126177) >>> 0; const u = (h % 1000) / 1000;
  const se = seasonOf(day);
  if (se === 3) return u < 0.4 ? 'snow' : 'clear';
  return u < (se === 1 ? 0.18 : 0.28) ? 'rain' : 'clear';
}
export const FARM_SEASON = [1.0, 1.15, 0.95, 0.45];

export type Act = 'wander' | 'eat' | 'sleep' | 'farm' | 'build' | 'wood' | 'stone' | 'forage' | 'trade' | 'patrol' | 'play' | 'chat' | 'fight' | 'hide';
export type Why = 'hungry' | 'tired' | 'night' | 'job' | 'lowmood' | 'site' | 'nothing' | 'shortage' | 'defend' | 'danger';
export type Res = { food: number; wood: number; stone: number; tools: number };
export type Bld = { id: number; kind: BuildingKind; x: number; z: number; ry: number; progress: number; users: number[] };
export type Resident = {
  id: number; nameIdx: number; role: Role; x: number; z: number; px: number; pz: number; tx: number; tz: number; heading: number;
  wx?: number; wz?: number;
  speed: number; moving: number; hunger: number; energy: number; mood: number; discontent: number;
  sick?: number; imm?: number; act: Act; why: Why; since?: number; gone?: boolean; visitUntil?: number; node?: number; hp?: number; parents?: [number, number]; target: number; left: number; arrived: boolean; home: number;
};
export type Focus = 'balanced' | 'food' | 'wood' | 'stone';
export type Mix3 = { a: number; b: number; c: number };
export type Policy = { focus: Focus; foodTarget: number; rest: number; alert: 0 | 1 | 2; evac: boolean; protect: BuildingKind | null;
  /** indirect sliders, 0-100, 50 = current behaviour */
  jobs: { farm: number; gather: number; guard: number }; res: { food: number; wood: number; stone: number }; build: { house: number; prod: number; defense: number; leisure: number }; delegate: boolean };
export const DEFAULT_POLICY = (): Policy => ({ focus: 'balanced', foodTarget: 120, rest: 30, alert: 1, evac: false, protect: null, jobs: { farm: 50, gather: 50, guard: 50 }, res: { food: 50, wood: 50, stone: 50 }, build: { house: 50, prod: 50, defense: 50, leisure: 50 }, delegate: false });
export const PRESETS: Record<string, Pick<Policy, 'jobs' | 'res' | 'build'>> = {
  calm: { jobs: { farm: 50, gather: 50, guard: 50 }, res: { food: 50, wood: 50, stone: 50 }, build: { house: 50, prod: 50, defense: 50, leisure: 50 } },
  defense: { jobs: { farm: 45, gather: 40, guard: 85 }, res: { food: 50, wood: 55, stone: 75 }, build: { house: 45, prod: 40, defense: 85, leisure: 30 } },
  recover: { jobs: { farm: 60, gather: 70, guard: 40 }, res: { food: 65, wood: 75, stone: 50 }, build: { house: 60, prod: 60, defense: 40, leisure: 30 } },
};
export type Raider = { id: number; x: number; z: number; px: number; pz: number; hp: number; heading: number; moving: number; target: number; dw?: number; state: 'in' | 'flee'; tx: number; tz: number };
export type Raid = { stage: 'none' | 'warn' | 'attack'; t: number; raiders: Raider[]; size: number; kind?: 'raid' | 'thief' | 'arson' };
export type Auto = { a6: boolean; a8: boolean; d1: boolean; d8: boolean; d4: boolean };
export type MarkKind = 'home' | 'work' | 'rest';
export type Mark = { kind: MarkKind; x: number; z: number };
export const A2_COST = 5;
export const MERC_COST = 200;
export const DRILL_COST = 20, FORT_COST = 20;
export const D2_COST = 25, D4_COST = 15, D8_COST = 25;
export const INF_CAP = 100;
export const A6_COST = 40, A8_COST = 20, A6_CD = 3, A8_CD = 2;
export const TIER_POP = [0, 8, 14, 20, 32, 48];
export type ENode = { kind: 'tree' | 'rock' | 'bush'; x: number; z: number; v: number; ex: boolean; take: number; f: number; by: number; t: TNode };
export const ROCK_MAX = 18, BUSH_MAX = 4, TREE_WOOD = 8;
export type Grave = { n: number; d: number; x: number; z: number };
export type SaveData = { over?: boolean; bonds?: number[]; graves?: Grave[]; wdone?: number[]; chron?: Chron[]; cf?: string[]; game?: number; herd?: number; coin?: number; rep?: number; st?: DashboardStats; hs?: number[][]; pd?: number; nb?: number[]; nbAid?: number; nbDay?: number; nbPleaAt?: number; qTavern?: number; quest?: { k: string; end: number; goal: number } | null; qNext?: number; qN?: number; drill?: number; fort?: number; hunted?: number; nextPlague?: number; nextAid?: number; nextDis?: number; eco?: number[]; ecoX?: number[]; v: 2; tierMax?: number; nextVisit?: number; seed: number; simTime: number; name: string; res: Res; residents: Resident[]; buildings: Bld[]; nextB: number; influence?: number; policy?: Policy; cd?: { a6: number; a8: number }; marks?: Mark[]; auto?: Auto; festival?: number; raidNext?: number; damaged?: number; fear?: number; traffic?: number[]; works?: number; nextWork?: number; nextFeast?: number };
export type Chron = { d: number; k: string; a?: number; b?: number; rid?: number; rid2?: number };
export const COIN_KEYS = ['merchant', 'brew', 'weave', 'ally', 'sales', 'buy', 'gift', 'merc', 'feast'] as const;
type CoinKey = typeof COIN_KEYS[number];
type DashboardStats = Sim['stats'];
export type SimEvent = { t: number; key: string; kind?: BuildingKind };

export const AUTO_TRADE = { sellAt: 0.85, sellTo: 0.7, food: 20, wood: 15, minCoin: 8, maxBuy: 40 } as const;
export const STORAGE_CAP = { base: 80, store: 120, market: 50 } as const;
export const CAP: Record<BuildingKind, number> = { house: 2, farm: 3, store: 2, smithy: 2, well: 4, tower: 1, tavern: 0, market: 0, chapel: 0 };
export const COST: Record<BuildingKind, Partial<Res>> = {
  house: { wood: 20, stone: 5 }, farm: { wood: 25 }, store: { wood: 30, stone: 10 }, smithy: { wood: 15, stone: 25 }, well: { wood: 10, stone: 20 }, tower: { wood: 20, stone: 30 },
  tavern: { wood: 45, stone: 15 }, market: { wood: 35, stone: 10 }, chapel: { wood: 30, stone: 50 },
};
export const BUILD_WORK: Record<BuildingKind, number> = { house: 1, farm: 1.2, store: 1.4, smithy: 1.5, well: 1, tower: 1.8, tavern: 1.8, market: 1.4, chapel: 2.2 };

const START_LAYOUT: { kind: BuildingKind; ang: number; r: number }[] = [
  { kind: 'well', ang: 0, r: 0 },
  { kind: 'house', ang: 0.5, r: 7.5 }, { kind: 'house', ang: 2.2, r: 8.0 }, { kind: 'farm', ang: 3.6, r: 9.5 },
];

export class Sim {
  moodBoost = 0; raidDeaths = 0; shots: { x: number; z: number; tx: number; tz: number }[] = []; private shotT = 0;
  bonds = new Map<number, number>(); graves: Grave[] = []; wdone = new Set<number>(); private storyDay = 0;
  chron: Chron[] = []; private cflags = new Set<string>();
  seed: number; time = 0; residents: Resident[] = []; buildings: Bld[] = []; events: SimEvent[] = [];
  res: Res = { food: 45, wood: 55, stone: 18, tools: 4 };
  influence = 60; policy: Policy = DEFAULT_POLICY();
  auto: Auto = { a6: false, a8: false, d1: false, d8: false, d4: false }; private autoT = 0;
  marks: Mark[] = [];
  raid: Raid = { stage: 'none', t: 0, raiders: [], size: 0 }; nextRaid = TUNE.raidFirst * DAY_SECONDS; damaged = 0; fear = 0; repT = 0; nextRid = 1; nextMigrant = 1 * DAY_SECONDS; cd = { a6: -99, a8: -99 }; festival = 0; works = 0; nextWork = 0; nextFeast = 0; blight = 0; nextCrisis = 4 * DAY_SECONDS; tierMax = 0; nextVisit = 4 * DAY_SECONDS;
  /** raids ramp up the longer the story runs (saturating), so a village that holds on is pressed harder */
  esc() { return Math.min(TUNE.escMax, Math.max(0, this.gameDay - TUNE.escDay) * TUNE.escRate) * Math.max(0.35, 1 - 0.12 * (this.drill + this.fort)); }
  stats = { from: 1, coin: {} as Partial<Record<CoinKey, number>>, paidMercs: 0, ev: {} as Record<string, number>, born: 0, died: 0, left: 0, peakPop: 0, peakCoin: 0, peakFear: 0, raids: [] as { d: number; k: string; n: number; w: number; x: number; hit: number; food: number; wood: number }[], dis: [] as { d: number; k: string }[], quests: [] as { d: number; k: string; ok: number; goal: number }[], built: 0 };
  /** per-day history rows: day, pop, food, wood, stone, tools, coin, rep, mood, nb0..nb4, born, died, herd, game */
  hist: number[][] = [];
  get currentRaidImpact() { return this.raid.stage === 'attack' ? { ...this.raidImpact } : null; }
  private raidImpact = { hit: 0, food: 0, wood: 0 };
  private coinChange(key: CoinKey, amount: number) {
    this.coin += amount;
    this.stats.coin[key] = (this.stats.coin[key] ?? 0) + amount;
    this.stats.peakCoin = Math.max(this.stats.peakCoin, Math.round(this.coin));
  }
  nb: number[] = NB_INFO.map((n) => n.start); nbAid = 0; nbDay = 0; nbPleaAt = 0;
  /** I9: neighbour villages. Gifts of coin raise goodwill; friendly neighbours send help against raids, goodwill fades over time. */
  gift(i: number, auto = false): boolean {
    if (this.coin < GIFT_COST || i < 0 || i >= NB_INFO.length) return false;
    this.coinChange('gift', -GIFT_COST); this.nb[i] = Math.min(100, this.nb[i] + 18); this.rep = Math.min(100, this.rep + 1.5); this.log('gift'); this.story('gift' + i, undefined, Math.round(this.nb[i])); void auto; return true;
  }
  /** neighbour perks and a diplomatic event every ~9 days (no rng) */
  private neighbours(n: (k: Role) => number) {
    const nb = this.nb, R = this.res; void n;
    if (nb[0] >= 40) { this.coinChange('ally', 1); R.food += 0.5; }
    if (nb[1] >= 40) R.food += 1.2;
    if (nb[4] >= 40) { const sk = this.alive.find((r) => r.sick); if (sk) { const v = (sk.sick ?? 0) - 1; if (v <= 0) { sk.sick = undefined; sk.imm = this.gameDay + 50; } else sk.sick = v; } for (const r of this.alive) r.mood = Math.min(100, r.mood + 0.3); }
    if (this.gameDay < this.nbDay) return; this.nbDay = this.gameDay + 9;
    const k = Math.floor(this.gameDay / 9) % 5;
    if (k === 3) { if (nb[3] < 20) { R.food = Math.max(0, R.food - 30); this.fear += 0.4; this.log('raidHit'); this.story('nbRaid3'); } else { this.story('nbQuiet3'); } return; }
    if (k === 1 && R.food < 30 && nb[1] >= 55 && this.gameDay >= this.nbPleaAt) { this.nbPleaAt = this.gameDay + 15; R.food += 60; this.story('nbHelp1'); return; }
    if (k === 0 && nb[0] >= 30) { if (R.wood > 90) { R.wood -= 40; this.coinChange('ally', 60); this.story('nbTrade0'); } else if (R.stone > 70) { R.stone -= 30; this.coinChange('ally', 40); this.story('nbTrade0'); } return; }
    if (nb[k] >= 30 && R.food > 120) { R.food -= 40; nb[k] = Math.min(100, nb[k] + 12); this.rep = Math.min(100, this.rep + 1); this.story('nbPlea' + k); return; }
    if (nb[k] >= 30) { nb[k] = Math.max(0, nb[k] - 6); this.story('nbPleaNo' + k); }
  }
  smithN = 0; qTavern = 0;
  quest: { k: string; end: number; goal: number } | null = null; qNext = 10; qN = 0; private qDay = 0;
  fires: { x: number; z: number; t: number }[] = []; merc = 0; drill = 0; fort = 0; rep = 50; repHi = false; repLo = false; coin = 0; herd = 0; game = 8; hunted = 0; nextAid = 0; drought = 0; cold = 0; nextDisaster = 22 * DAY_SECONDS; nextPlague = 16 * DAY_SECONDS; plagueDeaths = 0; eco: ENode[] = []; private ecoT = 0; private ecoDay = 0; treeBase = 1; forestFrac = 1;
  rng: Rng; private acc = 0; name: string; private nextB = 1; private decideT = 0;
  /** path-grown roads: residents wear trails where they walk (44x44 grid, 1 unit cells, offset +22) */
  traffic = new Float32Array(44 * 44);
  /** seeded growth axis: the village elongates along this line through the well instead of growing as a disk. Derived from the seed, so no save change. */
  readonly axisX: number; readonly axisZ: number; private readonly axisA: number;
  constructor(public terrain: Terrain, seed: number, name: string) {
    this.seed = seed; this.rng = makeRng(seed ^ 0xa11ce); this.name = name;
    const axA = makeRng(seed ^ 0x4a15).range(0, Math.PI);
    this.axisX = Math.cos(axA); this.axisZ = Math.sin(axA); this.axisA = axA;
    for (const L of START_LAYOUT) {
      const x = Math.cos(L.ang) * L.r, z = Math.sin(L.ang) * L.r;
      this.buildings.push({ id: this.nextB++, kind: L.kind, x, z, ry: L.r === 0 ? 0 : Math.atan2(-x, -z) + this.rng.range(-0.15, 0.15), progress: 1, users: [] });
    }
    this.bootstrapTraffic();
    const roles: Role[] = ['farmer', 'builder', 'villager', 'villager'];
    roles.forEach((role, i) => {
      const a = this.rng.range(0, 6.28), r = this.rng.range(2.5, VILLAGE_R - 3);
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      this.residents.push({ id: i, nameIdx: this.rng.int(0, 29), role, x, z, px: x, pz: z, tx: x, tz: z, heading: this.rng.range(0, 6.28),
        speed: role === 'elder' ? 0.9 : role === 'child' ? 1.6 : 1.3, moving: 0, hunger: this.rng.range(10, 50), energy: this.rng.range(60, 100), mood: this.rng.range(55, 75), discontent: 0,
        act: 'wander', why: 'nothing', target: 0, left: 0, arrived: true, home: 0 });
    });
    this.assignHomes(); this.story('founded');
    for (const t of terrain.nodes) this.eco.push({ kind: t.kind, x: t.x, z: t.z, v: t.kind === 'tree' ? (t.dormant ? -1 : 1) : t.kind === 'rock' ? ROCK_MAX : BUSH_MAX, ex: false, take: 0, f: t.dormant ? 0 : 1, by: -1, t });
    this.treeBase = Math.max(1, this.eco.filter((n) => n.kind === 'tree' && n.v >= 1).length);
  }
  private ecoScale(n: ENode): number {
    if (n.kind === 'tree') return n.v < 0.28 ? 0 : Math.min(1, 0.3 + 0.7 * (n.v - 0.28) / 0.72);
    if (n.kind === 'rock') return n.ex ? 0 : 0.45 + 0.55 * n.v / ROCK_MAX;
    return n.ex ? 0.55 : 0.6 + 0.4 * n.v / BUSH_MAX;
  }
  private ecoShow(n: ENode, force = false) { const f = this.ecoScale(n); if (force || Math.abs(f - n.f) > 0.02 || (f === 0) !== (n.f === 0)) { n.f = f; this.terrain.setNodeScale(n.t, f); } }
  ready(n: ENode) { return n.kind === 'tree' ? n.v >= 1 : !n.ex && n.v > 0; }
  private pickNode(r: Resident, act: Act): ENode | null {
    const kind = act === 'wood' ? 'tree' : act === 'stone' ? 'rock' : 'bush';
    let best: ENode | null = null, bd = 1e9;
    for (const n of this.eco) {
      if (n.kind !== kind || !this.ready(n) || (n.by >= 0 && n.by !== r.id)) continue;
      const d = Math.hypot(n.x - r.x, n.z - r.z) + Math.hypot(n.x, n.z) * 0.5 + this.rng.range(0, 3);
      if (d < bd) { bd = d; best = n; }
    }
    return best;
  }
  private goGather(r: Resident, act: Act, why: Why, dur: number) {
    const n = act === 'wood' || act === 'stone' || act === 'forage' ? this.pickNode(r, act) : null;
    if (n) { this.go(r, act, why, n.x, n.z, 70); r.node = this.eco.indexOf(n); n.by = r.id; return; }
    const p = this.forestPoint(r.id); this.go(r, act, why, p[0], p[1], Math.min(dur, 6));
  }
  /** seasonal trials: summer drought (farms halve), winter cold snap (more food eaten, heating burns wood, mood drops, illness spreads), fire (spreads to neighbours, wells and rain hold it) */
  private stepDisaster() {
    if (this.cold > 0) { this.res.wood = Math.max(0, this.res.wood - 12); for (const r of this.alive) r.mood = Math.max(0, r.mood - 1); }
    if (this.time < this.nextDisaster || this.alive.length < 15) return;
    this.nextDisaster = this.time + this.rng.range(10, 16) * DAY_SECONDS;
    const se = this.season, roll = this.rng.next();
    if (se === 1 && roll < 0.55) { this.drought = 3 * DAY_SECONDS; this.log('drought'); this.story('drought'); return; }
    if (se === 3 && roll < 0.65) { this.cold = 2 * DAY_SECONDS; this.log('cold'); this.story('cold'); return; }
    if (this.weather === 'rain') return; // wet weather keeps fires from starting
    const burnable = this.buildings.filter((b) => b.progress >= 1 && (b.kind === 'house' || b.kind === 'farm' || b.kind === 'store' || b.kind === 'market'));
    if (!burnable.length) return;
    const b = burnable[Math.floor(this.rng.next() * burnable.length)];
    const wells = this.buildings.filter((w) => w.kind === 'well' && w.progress >= 1 && Math.hypot(w.x - b.x, w.z - b.z) < 9).length;
    let hit = 1;
    if (!wells) for (const o of burnable) if (o !== b && Math.hypot(o.x - b.x, o.z - b.z) < 7 && this.rng.next() < 0.3 * (se === 1 ? 1.4 : 1) && hit < 4) hit++;
    this.fires.push({ x: b.x, z: b.z, t: wells ? 6 : 16 }); for (const o of burnable) if (o !== b && hit > 1 && !wells && Math.hypot(o.x - b.x, o.z - b.z) < 7 && this.fires.length < hit) this.fires.push({ x: o.x, z: o.z, t: 16 });
    this.damaged += hit; this.res.wood *= 1 - 0.04 * hit; if (b.kind === 'store') this.res.food *= 0.9;
    this.log('fire', b.kind); this.story(wells ? 'fireOut' : 'fire', undefined, hit);
  }
  /** livestock: a small flock per farm. Breeds outside winter, gives a little food each day, thins out in a cold snap or when the stores run dry. Never touches the rng when there are no farms. */
  stepHerd() {
    const farms = this.buildings.filter((b) => b.kind === 'farm' && b.progress >= 1).length, cap = farms * 2, se = this.season;
    if (this.herd === 0 && farms >= 1 && this.gameDay >= 12) this.herd = 2;
    if (this.herd > cap) this.herd -= Math.min(this.herd - cap, Math.ceil((this.herd - cap) * 0.3));
    if (this.herd <= 0) return;
    if (se !== 3 && this.herd < cap && this.herd >= 2) { const b = this.herd * 0.07; this.herd += Math.floor(b) + (this.rng.next() < b % 1 ? 1 : 0); }
    this.res.food += 0.12 * this.herd;
    if (this.cold > 0 && this.rng.next() < 0.3) this.herd--;
    if (se === 3 && this.res.food < 10 && this.herd > 2) { this.herd--; this.res.food += 6; }
  }
  /** market prices drift on fixed waves (no rng); food gets dearer in winter */
  price(k: 'food' | 'wood' | 'stone'): number { const d = this.gameDay, o = this.seed; return k === 'food' ? 1 + 0.35 * Math.sin(d * 0.31 + o) + (this.season === 3 ? 0.3 : 0) : k === 'wood' ? 1 + 0.35 * Math.sin(d * 0.23 + 2 + o) : 1 + 0.35 * Math.sin(d * 0.17 + 4 + o); }
  sellPrice(k: 'food' | 'wood' | 'stone') { return this.price(k) * 0.6 * (0.8 + this.rep / 250); }
  buyPrice(k: 'food' | 'wood') { return this.price(k) * (1.2 + (50 - this.rep) / 500); }
  /** With a finished market, the village sells high stockpiles and buys low food or wood. Rates depend on reputation. */
  stepTrade() {
    if (this.count('market') < 1) return;
    this.coinChange('merchant', 0.8 * this.alive.filter((r) => r.role === 'merchant' && r.visitUntil === undefined).length);
    const cap = this.cap();
    for (const k of ['food', 'wood', 'stone'] as const) { if (this.res[k] > AUTO_TRADE.sellAt * cap) { const n = this.res[k] - AUTO_TRADE.sellTo * cap; this.res[k] -= n; this.coinChange('sales', n * this.price(k) * 0.6 * (0.8 + this.rep / 250)); } }
    if (this.coin >= 300 && this.festival <= 0 && this.time >= this.nextFeast) { this.coinChange('feast', -300); this.festival = 40; this.nextFeast = this.time + 12 * DAY_SECONDS; this.rep = Math.min(100, this.rep + 3); this.log('feast'); }
    for (const k of ['food', 'wood'] as const) { const low = AUTO_TRADE[k]; if (this.res[k] < low && this.coin >= AUTO_TRADE.minCoin) { const n = Math.min(AUTO_TRADE.maxBuy, this.coin / (this.price(k) * (1.2 + (50 - this.rep) / 500))); this.res[k] += n; this.coinChange('buy', -(n * this.price(k) * (1.2 + (50 - this.rep) / 500))); } }
  }
  /** reputation 0-100: what travellers say of the village. Good moods and wins lift it; hunger, sickness and raid deaths sink it. It sways trade prices. */
  stepRep() {
    let d = 0; if (this.avgMood >= 60) d += 0.4; if (this.res.food < 10) d -= 0.6; if (this.sickCount >= 4) d -= 0.5; if (this.fear >= 3) d -= 0.3;
    this.rep = Math.max(0, Math.min(100, this.rep + d));
    if (this.rep >= 75 && !this.repHi) { this.repHi = true; this.story('rumorGood'); } else if (this.rep < 65) this.repHi = false;
    if (this.rep <= 25 && !this.repLo) { this.repLo = true; this.story('rumorBad'); } else if (this.rep > 35) this.repLo = false;
  }
  /** winter wolf packs (2-4) in about 60% of winters after day 30; derived from the date, so nothing is saved and the rng is untouched */
  get wolves(): number { const d = this.gameDay; if (d < 30 || this.season !== 3) return 0; const w = Math.floor(d / 40), h = (w * 7 + this.seed * 3) % 10; return h < 6 ? 2 + (h % 3) : 0; }
  /** wolves cull the deer and sometimes take a sheep; two or more watchtowers keep them off the herd */
  stepWolves() {
    const n = this.wolves; if (!n) return;
    const towers = this.buildings.filter((b) => b.kind === 'tower' && b.progress >= 1).length;
    this.story('wolves', undefined, undefined, 'wolves' + Math.floor(this.gameDay / 40));
    this.game = Math.max(1, this.game - Math.min(this.game - 1, Math.ceil(n * 0.7)));
    if (this.herd > 0 && towers < 2 && this.rng.next() < 0.4) { this.herd--; this.log('wolfKill'); }
  }
  /** generations: bonded housemates sometimes have a child; children grow up after 40 days; adults become elders after 260 days; elders can die of old age */
  stepGen() {
    const al = this.alive.filter((r) => r.visitUntil === undefined);
    for (const r of al) {
      const age = this.gameDay - (r.since ?? 1);
      if (r.role === 'child' && age >= (this.alive.some((o) => o.role === 'teacher') ? 32 : 40)) { r.role = 'villager'; this.story('grown', r.nameIdx, undefined, undefined, r.id); }
      else if (r.role !== 'child' && r.role !== 'elder' && r.role !== 'merchant' && age >= 260) { r.role = 'elder'; this.release(r); this.story('elderNow', r.nameIdx, undefined, undefined, r.id); }
      else if (r.role === 'elder' && age >= 300 && this.rng.next() < 0.004 && al.length > 12) { r.gone = true; this.release(r); this.log('died'); this.story('oldAge', r.nameIdx, undefined, undefined, r.id); this.bury(r); this.assignHomes(); }
    }
    if (al.length >= this.popCap * 0.85 || this.res.food < 60 || this.raid.stage !== 'none' || this.rng.next() >= 0.06) return;
    const ad = al.filter((r) => r.home > 0 && r.role !== 'child' && r.role !== 'elder');
    for (const a of ad) { const b = ad.find((o) => o.id !== a.id && o.home === a.home && this.bond(o.id, a.id) >= 50); if (b) {
      const h = this.bld(a.home); if (!h) continue;
      this.residents.push({ id: this.residents.length, nameIdx: this.rng.int(0, 29), role: 'child', x: h.x, z: h.z, px: h.x, pz: h.z, tx: h.x, tz: h.z, heading: 0, speed: 1.6, moving: 0, hunger: 20, energy: 90, mood: 75, discontent: 0, act: 'wander', why: 'nothing', target: 0, left: 0, arrived: true, home: a.home, since: this.gameDay, parents: [a.id, b.id] });
      this.story('baby', a.nameIdx, b.nameIdx, undefined, a.id, b.id); this.log('migrant'); this.assignHomes(); return; } }
  }
  get sickCount() { return this.alive.filter((r) => r.sick).length; }
  /** once a day: the sick spread it to housemates and people nearby, then mend or die. Chapels (care) lower the odds. */
  private stepPlague() {
    const sick = this.alive.filter((r) => r.sick); if (!sick.length) return;
    const care = (1 - Math.min(0.5, this.count('chapel') * 0.25)) * (1 - Math.min(0.3, this.count('well') * 0.1)), crowd = this.alive;
    for (const r of sick) {
      const near = crowd.filter((o) => o !== r && !o.sick && !(o.imm && o.imm > this.gameDay) && o.visitUntil === undefined && ((r.home > 0 && o.home === r.home) || Math.hypot(o.x - r.x, o.z - r.z) < 6));
      for (let i = 0; i < 3 && near.length; i++) { const o = near.splice(Math.floor(this.rng.next() * near.length), 1)[0]; if (this.rng.next() < 0.17 * care * (this.cold > 0 ? 1.3 : 1)) { o.sick = 4 + Math.floor(this.rng.next() * 4); } }
      r.mood = Math.max(0, r.mood - 3);
      const frail = r.role === 'elder' ? 0.07 : r.role === 'child' ? 0.04 : 0.01;
      if (this.rng.next() < frail * care * ((r.hp ?? 100) < 50 ? 2 : 1) && this.alive.length > 8) { r.gone = true; this.release(r); this.log('died'); this.story('plagueDeath', r.nameIdx, undefined, undefined, r.id); this.bury(r); this.plagueDeaths++; this.assignHomes(); continue; }
      r.sick = (r.sick ?? 1) - 1; if (r.sick <= 0) { r.sick = undefined; r.imm = this.gameDay + 50; }
    }
    if (!this.alive.some((r) => r.sick)) this.story('plagueEnd', undefined, this.plagueDeaths);
  }
  private stepEco() {
    const dt = 1 / DAY_SECONDS, se = this.season, rain = this.weather === 'rain' ? 1.3 : 1;
    const mature = this.eco.filter((n) => n.kind === 'tree' && n.v >= 1).length; this.forestFrac = mature / this.treeBase;
    const gm = [2, 1, 1, 0][se] * rain * (this.forestFrac < 0.2 ? 2 : 1);
    for (const n of this.eco) {
      if (n.kind === 'tree') { if (n.v >= 0 && n.v < 1) n.v = Math.min(1, n.v + dt / 3.5 * gm); }
      else if (n.kind === 'rock') { if (n.v < ROCK_MAX) { n.v = Math.min(ROCK_MAX, n.v + dt * 1.0); if (n.ex && n.v >= 6) n.ex = false; } }
      else if (n.v < BUSH_MAX) { n.v = Math.min(BUSH_MAX, n.v + dt * 2 * (se === 3 ? 0.3 : 1)); if (n.ex && n.v >= 2) n.ex = false; }
    }
    if (this.gameDay !== this.ecoDay) {
      this.ecoDay = this.gameDay;
      this.stepPlague(); this.stepDisaster(); this.stepHerd(); this.stepTrade(); this.stepRep(); this.stepWolves(); this.stepGen();
      // relief caravan: a starving village (food near zero, 20+ people) is sometimes passed by travellers who sell grain, at most once per 10 days
      if (this.res.food < 8 && this.alive.length > 20 && this.time >= this.nextAid) { this.res.food += 80; this.nextAid = this.time + 10 * DAY_SECONDS; this.log('aid'); this.story('aid'); }
      // wildlife: logistic growth in the warm seasons, winter starvation when over capacity, hunting pressure comes from foragers
      const K = Math.max(3, (4 + 26 * this.forestFrac) * (se === 3 ? 0.45 : 1) * (this.alive.length > 60 ? 0.8 : 1));
      if (se !== 3 && this.game >= 2) { const b = this.game * 0.1 * Math.max(0, 1 - this.game / K) * (se === 0 ? 1.4 : 1); this.game += Math.floor(b) + (this.rng.next() < b % 1 ? 1 : 0); }
      if (this.game > K) this.game -= Math.min(this.game - 1, Math.ceil((this.game - K) * 0.25));
      if (this.game < 1 && this.rng.next() < 0.05) this.game = 2; // wanderers drift in from beyond the hills
      if (se !== 3) for (const n of this.eco) if (n.kind === 'tree' && n.v >= 1 && this.rng.next() < 0.05) {
        const slot = this.eco.find((m) => m.kind === 'tree' && m.v < 0 && Math.hypot(m.x - n.x, m.z - n.z) < 7);
        if (slot) slot.v = 0.28;
      }
    }
    for (const n of this.eco) this.ecoShow(n);
  }
  /** no fixed end: the population ceiling rises with the days survived, so the village can keep growing */
  get popCap() { return Math.min(100, 40 + 3 * Math.floor(Math.max(0, this.gameDay - 20) / 5) + 3 * this.works); }
  /** the only ending: nobody is left */
  over = false;
  get gameDay() { return Math.floor((this.time / DAY_SECONDS) + START_HOUR / 24) + 1; }
  /** village growth stage: 0 hamlet, 1 village, 2 large village, 3 town (by settled residents) */
  get tier() { const n = this.alive.filter((r) => r.visitUntil === undefined).length; let k = 0; for (let i = 1; i < TIER_POP.length; i++) if (n >= TIER_POP[i]) k = i; return Math.max(k, Math.min(this.tierMax, k + 0)); }
  get season() { return seasonOf(this.gameDay); }
  get weather(): Weather { return weatherOf(this.seed, this.gameDay); }
  get hour() { return ((this.time / DAY_SECONDS) * 24 + START_HOUR) % 24; }
  get isNight() { const h = this.hour; return h >= 21 || h < 5.5; }
  get alive() { return this.residents.filter((r) => !r.gone); }
  get avgMood() { const a = this.alive; return a.length ? a.reduce((t, r) => t + r.mood, 0) / a.length : 0; }
  cooldownLeft(k: 'a6' | 'a8') { return Math.max(0, this.cd[k] + (k === 'a6' ? A6_CD : A8_CD) - this.time / DAY_SECONDS); }
  setFocus(f: Focus) { this.policy.focus = f; }
  setFoodTarget(v: number) { this.policy.foodTarget = Math.max(40, Math.min(400, v)); }
  setRest(v: number) { this.policy.rest = Math.max(0, Math.min(100, v)); }
  /** A6 relief supplies */
  /** I5: guard drill (3 levels): guards hit harder, everyone takes less damage in a fight */
  trainGuard(auto = false): boolean {
    const L = this.drill + 1, cs = 40 * L, cw = 20 * L;
    if (this.drill >= 5 || (!auto && this.influence < DRILL_COST) || this.res.stone < cs || this.res.wood < cw) return false;
    if (!auto) this.influence -= DRILL_COST; this.res.stone -= cs; this.res.wood -= cw; this.drill++; this.log('drill'); this.story('drill', undefined, this.drill); return true;
  }
  /** I6: palisade (3 levels): raiders slow down, watchtower arrows hit harder, less damage taken */
  buildFort(auto = false): boolean {
    const L = this.fort + 1, cw = 60 * L, cs = 30 * L;
    if (this.fort >= 5 || (!auto && this.influence < FORT_COST) || this.res.stone < cs || this.res.wood < cw) return false;
    if (!auto) this.influence -= FORT_COST; this.res.stone -= cs; this.res.wood -= cw; this.fort++; this.log('fort'); this.story('fort', undefined, this.fort); return true;
  }
  /** hire sellswords with coin: for the current raid, guards and townsfolk hit raiders 50% harder */
  hireMercs(): boolean {
    if (this.merc > 0 || this.coin < MERC_COST || this.raid.stage === 'none') return false;
    this.coinChange('merc', -MERC_COST); this.stats.paidMercs++; this.merc = 1; this.log('merc'); this.story('merc'); return true;
  }
  relief(): boolean {
    if (this.influence < A6_COST || this.cooldownLeft('a6') > 0 || this.res.food < 20) return false;
    this.influence -= A6_COST; this.cd.a6 = this.time / DAY_SECONDS;
    this.res.food -= 20;
    for (const r of this.alive) { r.hunger = Math.max(0, r.hunger - 45); r.mood = Math.min(100, r.mood + 12); r.discontent = Math.max(0, r.discontent - 25); }
    this.log('relief'); return true;
  }
  /** A8 festival */
  holdFestival(): boolean {
    if (this.influence < A8_COST || this.cooldownLeft('a8') > 0 || this.res.food < 15) return false;
    this.influence -= A8_COST; this.cd.a8 = this.time / DAY_SECONDS; this.res.food -= 15; this.festival = 40;
    this.log('festival'); return true;
  }
  setAlert(a: 0 | 1 | 2) { this.policy.alert = a; }
  /** D2: tell residents which kind of place matters most (they gather and defend there) */
  protectPlace(k: BuildingKind | null): boolean {
    if (k === this.policy.protect) return true;
    if (k !== null) { if (this.influence < D2_COST) return false; this.influence -= D2_COST; }
    this.policy.protect = k; return true;
  }
  /** D4: advise non-combatants to shelter during a raid */
  evacuate(): boolean {
    if (this.raid.stage === 'none' || this.policy.evac || this.influence < D4_COST) return false;
    this.influence -= D4_COST; this.policy.evac = true; this.log('evac'); return true;
  }
  /** D8: recovery support after a raid */
  recover(): boolean {
    if ((this.damaged <= 0 && this.fear <= 0) || this.influence < D8_COST || this.res.wood < 30) return false;
    this.influence -= D8_COST; this.res.wood -= 30; this.damaged = 0; this.fear = 0;
    for (const r of this.alive) { r.discontent = Math.max(0, r.discontent - 30); r.mood = Math.min(100, r.mood + 10); }
    this.log('recovered'); return true;
  }
  /** personality: 0 hardworking 1 easygoing 2 shy 3 curious 4 brave 5 kind (same index the card shows) */
  trait(r: Resident) { return (r.id * 5 + r.nameIdx) % 6; }
  combatant(r: Resident) { return r.role === 'guard' || (r.role !== 'child' && r.role !== 'elder' && !this.policy.evac); }
  raidDeathCap() { return TUNE.capOff ? 999 : Math.min(3, 2 + Math.floor(this.gameDay / 100)); }
  private stepRaid() {
    const R = this.raid;
    if (R.stage === 'none') {
      if (this.time >= this.nextRaid && this.alive.length < TUNE.minRaid) this.nextRaid = this.time + DAY_SECONDS; // a tiny hamlet is not worth raiding yet
      else if (this.time >= this.nextRaid) {
        if (this.time >= this.nbAid && (this.nb[2] >= 55 || this.nb.filter((v) => v >= 60).length >= 3)) { this.nbAid = this.time + 12 * DAY_SECONDS; this.merc = 1; this.story('allyAid'); this.log('merc'); } R.stage = 'warn'; R.t = [30, 55, 85][this.policy.alert] + 10 * this.alive.filter((r) => r.role === 'scout').length; R.size = Math.max(1, Math.min(3 + Math.floor(this.gameDay / 4), 1 + Math.floor(this.alive.length / 3), 7 + Math.min(7, Math.floor(this.gameDay / 20)) + Math.floor(this.alive.length / 12))); if (this.gameDay >= 25 && this.rng.range(0, 1) < 0.2) R.size = Math.ceil(R.size * 1.5); R.size = Math.min(Math.ceil(R.size * TUNE.sizeMul * (1 + this.esc()) * (this.nb[3] < 20 ? 1.25 : 1)), TUNE.sizeCap); { const h = (this.gameDay * 7 + this.seed * 3) % 10; R.kind = this.gameDay >= 15 && h < 3 ? 'thief' : this.gameDay >= 40 && h < 5 ? 'arson' : 'raid'; if (R.kind === 'thief') R.size = Math.max(2, Math.ceil(R.size * 0.6)); } this.raidDeaths = 0; this.raidImpact = { hit: 0, food: 0, wood: 0 }; this.log('raidWarn'); this.story('raidFirst', undefined, R.size, 'raidFirst');
        for (const r of this.alive) r.left = 0;
      }
      return;
    }
    if (R.stage === 'warn') {
      R.t -= TICK;
      if (R.t <= 0) {
        R.stage = 'attack';
        for (let i = 0; i < R.size; i++) {
          const a = this.rng.range(0, 6.28), rad = VILLAGE_R + 14;
          const x = Math.cos(a) * rad + this.rng.range(-3, 3), z = Math.sin(a) * rad + this.rng.range(-3, 3);
          const pool = this.buildings.filter((b) => b.progress >= 1 && b.kind !== 'well');
          const pk = this.policy.protect ? pool.filter((b) => b.kind === this.policy.protect) : [];
          const tb = (pk.length ? pk : pool)[this.rng.int(0, Math.max(0, (pk.length ? pk : pool).length - 1))];
          R.raiders.push({ id: this.nextRid++, x, z, px: x, pz: z, hp: TUNE.raiderHp, heading: 0, moving: 1, target: tb?.id ?? 1, state: 'in', tx: tb?.x ?? 0, tz: tb?.z ?? 0 });
        }
        this.log(R.kind === 'thief' ? 'raidStartT' : R.kind === 'arson' ? 'raidStartA' : 'raidStart');
        for (const r of this.alive) r.left = 0;
      }
      return;
    }
    // attack
    let anyIn = false;
    for (const rd of R.raiders) {
      rd.px = rd.x; rd.pz = rd.z;
      if (rd.state === 'in') {
        anyIn = true;
        const dx = rd.tx - rd.x, dz = rd.tz - rd.z, d = Math.hypot(dx, dz);
        if (d < 2.2 && rd.dw === undefined) {
          const b = this.bld(rd.target), before = { food: this.res.food, wood: this.res.wood };
          if (b && R.kind === 'thief') { this.res.food *= 0.65; this.log('raidThief', b.kind); }
          else if (b && R.kind === 'arson') { this.damaged++; this.res.wood *= 0.9; if (!this.buildings.some((w) => w.kind === 'well' && w.progress >= 1 && Math.hypot(w.x - b.x, w.z - b.z) < 9)) { this.damaged++; this.res.wood *= 0.96; } this.log('raidArson', b.kind); }
          else if (b) { this.res.food *= 0.8; this.res.wood *= 0.85; this.damaged++; this.log('raidHit', b.kind); }
          if (b) { this.raidImpact.hit++; this.raidImpact.food += before.food - this.res.food; this.raidImpact.wood += before.wood - this.res.wood; }
          rd.dw = R.kind === 'thief' ? 4 : 7; rd.moving = 0;
        } else if (rd.dw !== undefined) {
          rd.dw -= TICK;
          if (rd.dw <= 0) { rd.moving = 1; rd.state = 'flee'; const a = Math.atan2(rd.z, rd.x); rd.tx = Math.cos(a) * (VILLAGE_R + 30); rd.tz = Math.sin(a) * (VILLAGE_R + 30); }
        } else { rd.x += (dx / d) * (R.kind === 'thief' ? 2.4 : 1.7) * (1 - 0.1 * this.fort) * TICK; rd.z += (dz / d) * (R.kind === 'thief' ? 2.4 : 1.7) * (1 - 0.1 * this.fort) * TICK; rd.heading = Math.atan2(dx, dz); }
      } else {
        const dx = rd.tx - rd.x, dz = rd.tz - rd.z, d = Math.hypot(dx, dz);
        if (d < 1) rd.hp = 0; else { rd.x += (dx / d) * 2 * TICK; rd.z += (dz / d) * 2 * TICK; rd.heading = Math.atan2(dx, dz); }
      }
      // fight nearby residents
      for (const r of this.alive) {
        if (r.hp === undefined) r.hp = 100;
        const dd = Math.hypot(r.x - rd.x, r.z - rd.z);
        if (dd < 1.9) {
          const dmg = (r.role === 'guard' ? 11 : this.combatant(r) ? 5 : 0) * (this.trait(r) === 4 ? 1.3 : 1);
          rd.hp -= dmg * (1 + this.policy.alert * 0.15) * (1 + 0.4 * this.drill) * (this.merc > 0 ? 1.5 : 1) * (this.smithN > 0 ? 1.1 : 1) * TICK;
          if (rd.state === 'in' || dmg > 0) { r.hp -= 5 * TUNE.dmgMul * Math.max(0.3, 1 - 0.25 * this.drill) * Math.max(0.3, 1 - 0.2 * this.fort) * TICK; if (r.hp <= 0 && this.raidDeaths >= this.raidDeathCap()) r.hp = 6; // damage cap: early raids claim at most two lives, later ones more
          if (r.hp <= 0) { this.raidDeaths++; this.rep = Math.max(0, this.rep - 3); r.gone = true; this.release(r); this.log('died'); this.story('raidDeath', r.nameIdx, undefined, undefined, r.id); this.bury(r); this.fear += 1; this.assignHomes(); } }
        }
      }
    }
    // watchtowers loose arrows at the nearest raider in range (shortens raids, cuts losses)
    this.shotT -= TICK;
    if (this.shotT <= 0) {
      this.shotT = 0.9;
      for (const tw of this.buildings) {
        if (tw.kind !== 'tower' || tw.progress < 1) continue;
        let best: Raider | undefined, bd = 15;
        for (const rd of R.raiders) { const dd = Math.hypot(rd.x - tw.x, rd.z - tw.z); if (dd < bd) { bd = dd; best = rd; } }
        if (best) { best.hp -= 5 * (1 + 0.3 * this.fort); if (this.shots.length > 40) this.shots.shift(); this.shots.push({ x: tw.x, z: tw.z, tx: best.x, tz: best.z }); }
      }
    }
    R.raiders = R.raiders.filter((rd) => rd.hp > 0);
    if (!anyIn || R.raiders.length === 0) {
      const lost = this.damaged > 0; const nRaid = Math.max(1, R.size);
      R.stage = 'none'; R.raiders = []; this.policy.evac = false; this.merc = 0;
      this.nextRaid = this.time + (this.gameDay >= 30 ? this.rng.range(5, 8) : this.rng.range(6, 9)) * TUNE.gapMul / (1 + 0.6 * this.esc()) * DAY_SECONDS;
      if (lost) { this.fear += 2; for (const r of this.alive) r.discontent = Math.min(99, r.discontent + 12 * Math.min(this.fear, 5) / 2); this.log('raidLoss'); this.story('raidLoss', undefined, nRaid); }
      else { for (const r of this.alive) r.mood = Math.min(100, r.mood + 12); this.log('raidWin'); this.rep = Math.min(100, this.rep + 4); this.story('raidWin', undefined, nRaid); const hurt = this.alive.filter((r) => r.hp !== undefined && r.hp < 100 && this.combatant(r)).sort((a, b) => (a.hp ?? 100) - (b.hp ?? 100))[0]; if (hurt) this.story('hero', hurt.nameIdx, undefined, undefined, hurt.id); }
      for (const r of this.alive) r.left = 0;
    }
  }
  /** Optional delegation: the player turns each item on; everything is off by default. */
  /** delegated operation: rule-based slider tuning (no outside AI). Returns to calm values when nothing is wrong. */
  private delegateTick() {
    const p = this.policy, al = this.alive; if (!p.delegate) return;
    const tgt = this.raid.stage !== 'none' || this.fear > 1 ? PRESETS.defense : (this.damaged > 0 ? PRESETS.recover : PRESETS.calm);
    const j = JSON.parse(JSON.stringify(tgt)) as Pick<Policy, 'jobs' | 'res' | 'build'>;
    if (this.res.food < 45) { j.res.food = Math.max(j.res.food, 75); j.jobs.farm = Math.max(j.jobs.farm, 75); }
    if (this.res.wood < 35) j.res.wood = Math.max(j.res.wood, 75);
    if (this.res.stone < 15) j.res.stone = Math.max(j.res.stone, 70);
    if (this.buildings.filter((b) => b.kind === 'house').length * CAP.house < al.length + 1) j.build.house = Math.max(j.build.house, 80);
    const mv = (a: number, b: number) => a + Math.sign(b - a) * Math.min(Math.abs(b - a), 5);
    for (const k of Object.keys(j.jobs) as (keyof Policy['jobs'])[]) p.jobs[k] = mv(p.jobs[k], j.jobs[k]);
    for (const k of Object.keys(j.res) as (keyof Policy['res'])[]) p.res[k] = mv(p.res[k], j.res[k]);
    for (const k of Object.keys(j.build) as (keyof Policy['build'])[]) p.build[k] = mv(p.build[k], j.build[k]);
  }
  setDelegate(v: boolean) { this.policy.delegate = v; for (const k of Object.keys(this.auto) as (keyof Auto)[]) this.auto[k] = v; }
  applyPreset(name: keyof typeof PRESETS) { const pr = PRESETS[name]; Object.assign(this.policy, JSON.parse(JSON.stringify(pr))); this.policy.delegate = false; if (name === 'defense') this.policy.alert = 2; else if (name === 'calm') this.policy.alert = 1; }
  private autoAct() {
    this.delegateTick();
    const a = this.auto, al = this.alive;
    if (a.a6 && al.length && (al.filter((r) => r.discontent > 40 || r.hunger > 75).length >= Math.ceil(al.length / 3))) this.relief();
    if (this.policy.delegate && this.raid.stage !== 'none') this.hireMercs();
    if (this.policy.delegate && this.raid.stage === 'none') { if (this.drill <= this.fort) this.trainGuard(true) || this.buildFort(true); else this.buildFort(true) || this.trainGuard(true); }
    if (a.a8 && this.avgMood < 55 && this.raid.stage === 'none') this.holdFestival();
    if (a.d8 && this.raid.stage === 'none' && (this.damaged > 0 || this.fear > 0)) this.recover();
    if (a.d1) this.policy.alert = this.raid.stage !== 'none' || this.fear > 0 || this.damaged > 0 ? 2 : (this.time > this.nextRaid - 1.5 * DAY_SECONDS ? 1 : 0);
    if (a.d4 && this.raid.stage === 'attack' && al.filter((r) => r.hp !== undefined && r.hp < 50).length >= 2) this.evacuate();
  }
  /** A2: paint a mood on a spot. Residents decide what to build there. Max 3 marks; the oldest fades. */
  addMark(kind: MarkKind, x: number, z: number): boolean {
    if (Math.hypot(x, z) > VILLAGE_R + 2 || this.influence < A2_COST) return false;
    this.influence -= A2_COST; this.marks.push({ kind, x, z }); if (this.marks.length > 3) this.marks.shift(); this.log('marked'); return true;
  }
  clearMarks() { this.marks = []; }
  private addMigrant() {
    const roles: Role[] = ['farmer', 'builder', 'villager', 'villager', 'merchant', 'guard'];
    const role = roles[this.rng.int(0, roles.length - 1)]; const a = this.rng.range(0, 6.28), rad = VILLAGE_R + 6;
    const x = Math.cos(a) * rad, z = Math.sin(a) * rad;
    this.residents.push({ id: this.residents.length, nameIdx: this.rng.int(0, 29), role, x, z, px: x, pz: z, tx: x, tz: z, heading: 0, speed: 1.3, moving: 0, hunger: 30, energy: 80, mood: 65, discontent: 0, act: 'wander', why: 'nothing', target: 0, left: 0, arrived: true, home: 0 });
    this.residents[this.residents.length - 1].since = this.gameDay; this.story('arrive', this.residents[this.residents.length - 1].nameIdx, undefined, 'arrive', this.residents.length - 1); this.assignHomes(); this.log('migrant');
  }
  /** trade / visitor event: a traveller stays for about a day, then leaves */
  private visit() {
    const a = this.rng.range(0, 6.28), rad = VILLAGE_R + 6, x = Math.cos(a) * rad, z = Math.sin(a) * rad;
    const kind = this.rng.next() < 0.6 ? 'trader' : 'bard';
    this.residents.push({ id: this.residents.length, nameIdx: this.rng.int(0, 29), role: 'merchant', x, z, px: x, pz: z, tx: 0, tz: 0, heading: 0, speed: 1.4, moving: 0, hunger: 20, energy: 90, mood: 80, discontent: 0, act: 'trade', why: 'job', target: 0, left: 0, arrived: false, home: 0, visitUntil: this.time + DAY_SECONDS });
    this.story(kind, this.residents[this.residents.length - 1].nameIdx);
    if (kind === 'trader') {
      if (this.res.wood > 70) { this.res.wood -= 30; this.res.food += 25; this.res.tools += 4; this.log('tradeWood'); }
      else if (this.res.stone > 50) { this.res.stone -= 25; this.res.food += 20; this.res.tools += 3; this.log('tradeStone'); }
      else { this.res.tools += 3; this.res.food += 10; this.log('tradeGift'); }
    } else { for (const r of this.alive) r.mood = Math.min(100, r.mood + 8); this.influence = Math.min(INF_CAP, this.influence + 5); this.log('bard'); }
  }
  houses() { return this.buildings.filter((b) => b.kind === 'house' && b.progress >= 1); }
  count(kind: BuildingKind, builtOnly = true) { return this.buildings.filter((b) => b.kind === kind && (!builtOnly || b.progress >= 1)).length; }
  cap(): number { return STORAGE_CAP.base + this.count('store') * STORAGE_CAP.store + this.count('market') * STORAGE_CAP.market; }
  /** global mood lift from tavern / chapel (small, capped) */
  boost(): number { return Math.min(4, this.count('tavern') * 3) + Math.min(3, this.count('chapel') * 3) + Math.min(3, this.works * 0.5); }

  private assignHomes() {
    const hs = this.houses(); const fill = new Map<number, number>();
    for (const r of this.alive) {
      const h = hs.find((b) => (fill.get(b.id) ?? 0) < CAP.house);
      if (h) { r.home = h.id; fill.set(h.id, (fill.get(h.id) ?? 0) + 1); } else r.home = 0;
    }
  }
  bld(id: number) { return this.buildings.find((b) => b.id === id); }
  /** Village chronicle: short lines that tell the story. Never touches the rng. */

  /** pair key for bonds, order independent */
  private bk(a: number, b: number) { return a < b ? a * 1000 + b : b * 1000 + a; }
  bond(a: number, b: number) { return this.bonds.get(this.bk(a, b)) ?? 0; }
  /** wish kind is fixed per resident: 0 home, 1 friend, 2 feast, 3 peace, 4 festival */
  wishOf(r: Resident) { return (r.id * 7 + r.nameIdx) % 5; }
  private bury(r: Resident) {
    this.graves.push({ n: r.nameIdx, d: this.gameDay, x: r.x, z: r.z }); if (this.graves.length > 40) this.graves.shift();
    this.story('memorial', r.nameIdx, Math.max(1, this.gameDay - (r.since ?? 1)), undefined, r.id);
    for (const o of this.alive) if (o.id !== r.id && this.bond(o.id, r.id) >= 40) { o.mood = Math.max(0, o.mood - 10); this.story('mourn', o.nameIdx, r.nameIdx, undefined, o.id, r.id); }
  }
  /** once a day: friendships grow between neighbours and workmates, wishes come true, residents write a diary line */
  private dailyStories() {
    const al = this.alive.filter((r) => r.visitUntil === undefined);
    for (let i = 0; i < al.length; i++) for (let j = i + 1; j < al.length; j++) {
      const a = al[i], b = al[j]; let dv = 0;
      if (a.home && a.home === b.home) dv += 6;
      if (Math.hypot(a.x - b.x, a.z - b.z) < 7) dv += 3;
      if (a.discontent > 60 && b.discontent > 60) dv -= 2;
      if (!dv) { const k = this.bk(a.id, b.id), v = this.bonds.get(k); if (v) this.bonds.set(k, v * 0.97); continue; }
      const k = this.bk(a.id, b.id), o = this.bonds.get(k) ?? 0, n = Math.max(-100, Math.min(100, o + dv));
      this.bonds.set(k, n);
      if (o < 40 && n >= 40 && (a.id + b.id) % 3 === 0) this.story('friend', a.nameIdx, b.nameIdx, 'fr' + a.id, a.id, b.id);
      if (o > -40 && n <= -40) this.story('rival', a.nameIdx, b.nameIdx, 'rv' + a.id, a.id, b.id);
    }
    for (const r of al) {
      const key = r.id * 8, w = this.wishOf(r);
      if (this.wdone.has(key + w)) continue;
      let ok = false;
      if (w === 0) ok = r.home !== 0;
      else if (w === 1) ok = al.some((o) => o.id !== r.id && this.bond(o.id, r.id) >= 40);
      else if (w === 2) ok = this.res.food >= 300;
      else if (w === 3) ok = this.gameDay >= 20 && this.raidDeaths === 0 && this.damaged === 0;
      else ok = this.festival > 0;
      if (ok) { this.wdone.add(key + w); r.mood = Math.min(100, r.mood + 15); this.story('wish' + w, r.nameIdx, undefined, undefined, r.id); }
    }
    if (al.length) {
      const r = al[this.rng.int(0, al.length - 1)], roll = this.rng.next();
      const season = this.season;
      const k = r.discontent > 50 ? 'diary_sad' : this.blight > 0 ? 'diary_blight' : this.fear > 2 ? 'diary_fear' : r.home === 0 ? 'diary_nohome' : roll < 0.5 ? 'diary_season' : 'diary_calm';
      if (roll < 0.45) this.chron.push({ d: this.gameDay, k, a: r.nameIdx, b: season, rid: r.id }), this.chron.length > 150 && this.chron.shift();
    }
  }
  private story(k: string, a?: number, b?: number, once?: string, rid?: number, rid2?: number) {
    if (once) { if (this.cflags.has(once)) return; this.cflags.add(once); }
    { const st = this.stats, d = this.gameDay; if (k === 'baby') st.born++; else if (['died', 'oldAge', 'plagueDeath', 'raidDeath'].includes(k)) st.died++; else if (k === 'left') st.left++;
      else if (k === 'raidWin' || k === 'raidLoss') { st.raids.push({ d, k: this.raid.kind ?? 'raid', n: b ?? 0, w: k === 'raidWin' ? 1 : 0, x: this.raidDeaths, ...this.raidImpact }); if (st.raids.length > 60) st.raids.shift(); }

      else if (k.startsWith('q_') && (k.endsWith('Ok') || k.endsWith('No'))) { st.quests.push({ d, k: k.slice(2, -2), ok: k.endsWith('Ok') ? 1 : 0, goal: b ?? 0 }); if (st.quests.length > 60) st.quests.shift(); } }
    this.chron.push({ d: this.gameDay, k, a, b, rid, rid2 }); if (this.chron.length > 150) this.chron.shift();
  }
  private log(key: string, kind?: BuildingKind) { if (key === 'built') this.stats.built++; this.stats.peakFear = Math.max(this.stats.peakFear, Math.round(this.fear * 10) / 10); this.stats.ev[key] = (this.stats.ev[key] ?? 0) + 1; if (['fire', 'drought', 'cold', 'plague', 'blight'].includes(key)) { this.stats.dis.push({ d: this.gameDay, k: key }); if (this.stats.dis.length > 60) this.stats.dis.shift(); } this.events.push({ t: this.time, key, kind }); if (this.events.length > 30) this.events.shift(); }

  advance(dt: number, speed: number): number {
    if (speed <= 0) return this.acc / TICK;
    this.acc += Math.min(dt, 0.25) * speed;
    let guard = 0;
    while (this.acc >= TICK && guard++ < 80) { this.step(); this.acc -= TICK; }
    if (this.acc > TICK) this.acc = 0;
    return this.acc / TICK;
  }

  /** I7: village goal quests: one at a time, a few days to meet it; success lifts reputation and mood, failure dents them */
  /** I8: specialist jobs. Idle villagers take a trade when the village has the need or the building for it; each trade has a small daily effect. No rng. */
  private specialize(pop: number) {
    const c = (k: BuildingKind) => this.count(k);
    const want: [Role, number][] = [['hunter', pop >= 20 ? 2 : pop >= 8 ? 1 : 0], ['woodcutter', pop >= 25 ? 2 : pop >= 10 ? 1 : 0], ['miner', pop >= 25 ? 2 : pop >= 10 ? 1 : 0], ['fisher', pop >= 12 ? 1 : 0], ['herder', c('farm') >= 2 ? 1 : 0], ['smith', Math.min(2, c('smithy'))], ['priest', Math.min(1, c('chapel'))], ['healer', c('well') >= 1 && pop >= 14 ? 1 : 0], ['brewer', Math.min(1, c('tavern'))], ['bard', c('tavern') >= 1 && pop >= 18 ? 1 : 0], ['weaver', Math.min(1, c('market'))], ['scout', Math.min(2, c('tower'))], ['teacher', c('house') >= 8 ? 1 : 0]];
    const pool = this.alive.filter((r) => r.role === 'villager' && r.visitUntil === undefined);
    for (const [k, n] of want) { const cur = this.alive.filter((r) => r.role === k).length; if (cur < n && pool.length > 3) { const r = pool.shift()!; r.role = k; this.release(r); this.story('spec_' + k, r.nameIdx, undefined, undefined, r.id); } else if (cur > n) { const r = this.alive.find((o) => o.role === k); if (r) r.role = 'villager'; } }
  }
  private specEffects() {
    const n = (k: Role) => this.alive.filter((r) => r.role === k && r.visitUntil === undefined).length;
    const R = this.res; this.smithN = n('smith');
    for (let i = 0; i < this.nb.length; i++) this.nb[i] = Math.max(0, this.nb[i] - 0.6);
    this.neighbours(n);
    if (this.policy.delegate && this.coin >= MERC_COST + GIFT_COST + 80) { let bi = 0; for (let i = 1; i < this.nb.length; i++) if (this.nb[i] < this.nb[bi]) bi = i; this.gift(bi, true); }
    if (n('bard') && n('brewer') && this.gameDay >= this.qTavern) { this.qTavern = this.gameDay + 10; for (const r of this.alive) r.mood = Math.min(100, r.mood + 8); this.story('tavernNight', undefined, undefined); this.log('festival'); }
    R.food += 0.6 * n('hunter') + 0.6 * n('fisher') + 0.4 * n('herder'); R.wood += 0.8 * n('woodcutter'); R.stone += 0.6 * n('miner'); R.tools += 0.4 * n('smith');
    { const brew = 0.5 * n('brewer'), weave = 0.6 * n('weaver'); this.coin += brew + weave; this.stats.coin.brew = (this.stats.coin.brew ?? 0) + brew; this.stats.coin.weave = (this.stats.coin.weave ?? 0) + weave; this.stats.peakCoin = Math.max(this.stats.peakCoin, Math.round(this.coin)); }
    const mood = 0.5 * n('bard') + 0.8 * Math.min(1, n('priest')) + 0.3 * n('teacher') + 0.4 * n('brewer');
    if (mood > 0) for (const r of this.alive) r.mood = Math.min(100, r.mood + mood);
    if (n('priest')) this.rep = Math.min(100, this.rep + 0.15);
    for (let i = 0; i < n('healer'); i++) { const sk = this.alive.find((r) => r.sick); if (sk) { const v = (sk.sick ?? 0) - 2; if (v <= 0) { sk.sick = undefined; sk.imm = this.gameDay + 50; } else sk.sick = v; } }
  }
  private questTick() {
    const d = this.gameDay; if (d === this.qDay) return; this.qDay = d;
    this.specialize(this.alive.filter((r) => r.visitUntil === undefined).length); this.specEffects();
    { const np = this.alive.filter((r) => r.visitUntil === undefined).length, st = this.stats; st.peakPop = Math.max(st.peakPop, np); st.peakCoin = Math.max(st.peakCoin, Math.round(this.coin)); st.peakFear = Math.max(st.peakFear, Math.round(this.fear * 10) / 10);
      if (this.hist[this.hist.length - 1]?.[0] === d) this.hist.pop();
      this.hist.push([d, np, Math.round(this.res.food), Math.round(this.res.wood), Math.round(this.res.stone), Math.round(this.res.tools), Math.round(this.coin), Math.round(this.rep), Math.round(this.avgMood), ...this.nb.map((v) => Math.round(v)), st.born, st.died, this.herd, Math.round(this.game)]); if (this.hist.length > 360) this.hist.shift(); }
    const pop = this.alive.filter((r) => r.visitUntil === undefined).length, q = this.quest;
    if (q) {
      const ok = q.k === 'stock' ? this.res.food >= q.goal : q.k === 'market' ? this.count('market') > 0 : pop >= q.goal;
      if (ok) { this.rep = Math.min(100, this.rep + 5); this.influence += 5; for (const r of this.alive) r.mood = Math.min(100, r.mood + 10); this.story('q_' + q.k + 'Ok', undefined, q.goal); this.log('questOk'); this.quest = null; this.qNext = d + 8; }
      else if (d > q.end) { this.rep = Math.max(0, this.rep - 2); for (const r of this.alive) r.mood = Math.max(0, r.mood - 4); this.story('q_' + q.k + 'No', undefined, q.goal); this.log('questNo'); this.quest = null; this.qNext = d + 8; }
      return;
    }
    if (d < this.qNext || pop < 6) return;
    let k = ['stock', 'market', 'pop'][this.qN % 3]; this.qN++;
    if (k === 'market' && (this.count('market') > 0 || pop < 10)) k = 'pop';
    const goal = k === 'stock' ? Math.round(60 + 3 * pop) : k === 'pop' ? pop + 3 : 1;
    this.quest = { k, end: d + (k === 'pop' ? 10 : 8), goal }; this.story('q_' + k, undefined, goal); this.log('quest');
  }

  private step() {
    if (this.over) return;
    this.questTick();
    if (this.gameDay > TUNE.overDay && (this.alive.filter((r) => r.visitUntil === undefined).length < TUNE.overPop || (this.gameDay > TUNE.over2Day && this.alive.filter((r) => r.visitUntil === undefined).length < TUNE.over2Pop))) { this.over = true; this.story('over', undefined, this.gameDay, 'over'); return; }
    this.time += TICK;
    for (const r of this.residents) if (!r.gone) this.stepResident(r);
    if (this.time >= this.nextCrisis) {
      this.nextCrisis = this.time + this.rng.range(5, 8) * DAY_SECONDS;
      this.blight = 2 * DAY_SECONDS; this.res.food *= 0.6; this.log('blight'); this.story('blight');
    }
    if (this.blight > 0) this.blight -= TICK; if (this.fires.length) { for (const f of this.fires) f.t -= TICK; this.fires = this.fires.filter((f) => f.t > 0); } if (this.drought > 0) this.drought -= TICK; if (this.cold > 0) this.cold -= TICK;
    if (this.time >= this.nextPlague) {
      this.nextPlague = this.time + this.rng.range(18, 30) * DAY_SECONDS;
      const pool = this.alive.filter((r) => r.visitUntil === undefined && !r.sick && !(r.imm && r.imm > this.gameDay));
      if (this.alive.length >= 12 && pool.length) for (let k = 0; k < (this.alive.length > 45 ? 2 : 1); k++) { const r = pool[Math.floor(this.rng.next() * pool.length)]; r.sick = 4 + Math.floor(this.rng.next() * 4); this.log('plague'); this.story('plague', r.nameIdx, undefined, undefined, r.id); }
    }
    this.stepRaid();
    this.ecoT -= TICK; if (this.ecoT <= 0) { this.ecoT = 1; this.stepEco(); }
    if (this.gameDay !== this.storyDay) { this.storyDay = this.gameDay; this.dailyStories(); }
    { const n = this.alive.filter((r) => r.visitUntil === undefined).length; let k = 0; for (let i = 1; i < TIER_POP.length; i++) if (n >= TIER_POP[i]) k = i; if (k > this.tierMax) { this.tierMax = k; this.log('tierUp'); this.story('tierUp', undefined, k); } for (const m of [8, 10, 15, 20, 25, 30, 40]) if (n >= m) this.story('pop', undefined, m, 'pop' + m); const sy = Math.floor((this.gameDay - 1) / 8), sk = 'ss' + sy; if (sy > 0) this.story('season', this.season, Math.floor(sy / 4) + 1, sk); }
    for (const r of this.residents) if (!r.gone && r.visitUntil !== undefined && this.time >= r.visitUntil) { r.gone = true; this.log('visitorBye'); }
    if (this.time >= this.nextVisit) {
      this.nextVisit = this.time + this.rng.range(3, 5) * DAY_SECONDS;
      if (this.tier >= 1 && this.raid.stage === 'none') this.visit();
    }
    if (this.time >= this.nextMigrant) {
      this.nextMigrant = this.time + (this.alive.length < 8 ? this.rng.range(1, 1.8) : this.rng.range(2.5, 4)) * DAY_SECONDS / GROWTH;
      const free = this.houses().length * CAP.house - this.alive.length;
      if (free > 0 && this.avgMood > 58 && this.res.food > (this.alive.length < 8 ? 30 : 55) && this.raid.stage === 'none' && this.alive.length < this.popCap && (TUNE.fearGate <= 0 || (this.fear < TUNE.fearGate && this.rep > 30))) this.addMigrant();
    }
    this.autoT -= TICK;
    if (this.autoT <= 0) { this.autoT = 6; this.autoAct(); }
    // late-game sinks: stockpiles that sit near the cap are spent on village works (more homes allowed, small mood lift) and a harvest feast
    if (this.gameDay >= 25 && this.alive.length >= 30 && this.raid.stage === 'none') {
      if (this.works < 8 && this.time >= this.nextWork) {
        const cw = 150 + 35 * this.works, cs = 100 + 30 * this.works;
        if (this.res.wood >= cw + 60 && this.res.stone >= cs + 40) { this.res.wood -= cw; this.res.stone -= cs; this.works++; this.nextWork = this.time + 4 * DAY_SECONDS; this.log('works'); }
      }
      // after the last works: periodic upkeep keeps full stockpiles flowing (wood and stone are spent, spirits lift)
      if (this.works >= 8 && this.time >= this.nextWork && this.res.wood >= this.cap() * 0.9 && this.res.stone >= this.cap() * 0.85) { this.res.wood -= 260; this.res.stone -= 220; this.nextWork = this.time + 6 * DAY_SECONDS; this.festival = Math.max(this.festival, 30); this.log('upkeep'); }
      if (this.time >= this.nextFeast && this.res.food > this.cap() * 0.85 && this.festival <= 0) { this.res.food -= 90; this.festival = 40; this.nextFeast = this.time + 8 * DAY_SECONDS; this.log('feast'); }
    }
    if (this.festival > 0) { this.festival -= TICK; for (const r of this.alive) r.mood = Math.min(100, r.mood + 0.5 * TICK); }
    // influence regenerates with mood and prosperity (8/day at neutral)
    const mult = 0.5 + (this.avgMood / 100) * 0.9 + (this.res.food > 80 ? 0.15 : 0);
    this.influence = Math.min(INF_CAP, this.influence + (8 / DAY_SECONDS) * TICK * mult);
    if (this.raid.stage === 'none') this.fear = Math.max(0, this.fear - TICK / (1.5 * DAY_SECONDS));
    if (this.damaged > 0) { this.repT += TICK; if (this.repT >= 0.6 * DAY_SECONDS && this.res.wood >= 8) { this.repT = 0; this.damaged--; this.res.wood -= 8; this.log('repaired'); } } else this.repT = 0;
    this.decideT -= TICK;
    if (this.decideT <= 0) { this.decideT = 15; this.planConstruction(); }
    const cap = this.cap();
    for (const k of ['food', 'wood', 'stone', 'tools'] as (keyof Res)[]) this.res[k] = Math.min(cap, Math.max(0, this.res[k]));
  }

  // ---- needs and utility AI ----
  private spot(b: Bld | undefined, spread = 1.2): [number, number] {
    if (!b) return [0, 0];
    return [b.x + Math.sin(b.ry) * 2.2 + this.rng.range(-spread, spread), b.z + Math.cos(b.ry) * 2.2 + this.rng.range(-spread, spread)];
  }
  private stepResident(r: Resident) {
    const asleep = r.act === 'sleep' && r.arrived;
    r.hunger = Math.min(100, r.hunger + 0.28 * TICK);
    r.energy = asleep ? Math.min(100, r.energy + 0.9 * TICK) : Math.max(0, r.energy - 0.22 * TICK);
    // mood drifts to a target that reflects needs
    let target = 72 - Math.max(0, r.hunger - 50) * 0.7 - Math.max(0, 55 - r.energy) * 0.35 - (r.home === 0 ? 12 : 0);
    if (r.act === 'chat' || r.act === 'play') target += 8;
    target += (this.marks.some((m) => m.kind === 'rest' && Math.hypot(r.x - m.x, r.z - m.z) < 8) ? 4 : 0) + (this.marks.some((m) => m.kind === 'home' && Math.hypot(r.x - m.x, r.z - m.z) < 8) ? 2 : 0) + (this.policy.rest - 30) * 0.12 + (this.festival > 0 ? 10 : 0) + this.moodBoost;
    r.mood += (target - r.mood) * 0.01 * TICK * 10 * 0.1;
    r.discontent = r.mood < 38 ? Math.min(100, r.discontent + (this.trait(r) === 1 ? 0.35 : 0.5) * TICK) : Math.max(0, r.discontent - 0.3 * TICK);
    if (r.discontent >= 100) { r.gone = true; this.release(r); this.log('left'); this.story('left', r.nameIdx, undefined, undefined, r.id); this.assignHomes(); return; }

    r.px = r.x; r.pz = r.z;
    // move toward target
    const dx = r.tx - r.x, dz = r.tz - r.z, d = Math.hypot(dx, dz);
    if (r.act === 'fight' && this.raid.stage === 'attack' && this.raid.raiders.length) {
      let best = this.raid.raiders[0], bd = 1e9;
      for (const rd of this.raid.raiders) { const dd = Math.hypot(rd.x - r.x, rd.z - r.z); if (dd < bd) { bd = dd; best = rd; } }
      r.tx = best.x; r.tz = best.z; r.wx = undefined; r.wz = undefined; if (bd > 1.2) r.arrived = false;
    }
    if (!r.arrived) {
      if (r.wx !== undefined && Math.hypot(r.wx - r.x, (r.wz ?? 0) - r.z) < 0.7) { r.wx = undefined; r.wz = undefined; }
      if (r.wx === undefined && d < 0.35) { r.arrived = true; r.moving = 0; this.onArrive(r); }
      else { const s = r.speed * (r.act === 'fight' ? 1.7 : 1) * TICK;
        const goalx = r.wx !== undefined ? r.wx : r.tx, goalz = r.wx !== undefined ? (r.wz ?? 0) : r.tz;
        let mx = goalx - r.x, mz = goalz - r.z; const md = Math.hypot(mx, mz) || 1; mx /= md; mz /= md;
        if (md > 2.5) {
          const lx = r.x + mx * 1.4, lz = r.z + mz * 1.4;
          let bt = 8, bx = 0, bz = 0;
          for (let oz = -2; oz <= 2; oz++) for (let ox = -2; ox <= 2; ox++) {
            const cx = Math.round(lx + ox + 22), cz = Math.round(lz + oz + 22);
            if (cx < 0 || cx >= 44 || cz < 0 || cz >= 44) continue;
            const t = this.traffic[cz * 44 + cx];
            if (t > bt) { bt = t; bx = cx - 22 - lx; bz = cz - 22 - lz; }
          }
          if (bt > 8) { const bl = Math.hypot(bx, bz) || 1; mx += (bx / bl) * 0.45; mz += (bz / bl) * 0.45; const ml = Math.hypot(mx, mz) || 1; mx /= ml; mz /= ml; }
        }
        r.x += mx * s; r.z += mz * s; r.heading = Math.atan2(mx, mz); r.moving = 1;
        const gx = Math.round(r.x + 22), gz = Math.round(r.z + 22);
        if (gx >= 0 && gx < 44 && gz >= 0 && gz < 44) this.traffic[gz * 44 + gx] = Math.min(255, this.traffic[gz * 44 + gx] + s); }
      return;
    }
    r.moving = 0;
    this.doWork(r);
    r.left -= TICK;
    if (r.left <= 0) this.decide(r);
  }

  private onArrive(r: Resident) {
    const b = this.bld(r.target);
    if (r.act === 'eat') { if (this.res.food >= 2) { this.res.food -= this.cold > 0 ? 2.5 : 2; r.hunger = Math.max(0, r.hunger - 55); } r.left = 2; }
    if (b && b.users.indexOf(r.id) < 0 && (r.act === 'farm' || r.act === 'build' || r.act === 'trade' || r.act === 'chat')) b.users.push(r.id);
  }
  private release(r: Resident) { if (r.node !== undefined) { const n = this.eco[r.node]; if (n && n.by === r.id) n.by = -1; r.node = undefined; } const b = this.bld(r.target); if (b) b.users = b.users.filter((u) => u !== r.id); }

  private doWork(r: Resident) {
    const q = TICK * (this.res.tools > 0 ? 1.15 : 0.9) * (1 - this.policy.alert * 0.05) * (1 - (this.policy.rest - 30) * 0.006) * (r.sick ? 0.5 : 1) * (this.trait(r) === 0 ? 1.12 : 1) * (this.trait(r) === 3 && r.act === 'forage' ? 1.2 : 1);
    switch (r.act) {
      case 'farm': this.res.food += 0.3 * q * (this.blight > 0 ? 0.35 : 1) * (this.drought > 0 ? 0.6 : 1) * FARM_SEASON[this.season] * (this.weather === 'rain' ? 1.1 : 1); break;
      case 'forage': case 'wood': case 'stone': {
        if (r.act === 'forage' && this.game > 3 && this.rng.next() < 0.0003 * Math.min(2, this.game / 8)) { this.game--; this.hunted++; this.res.food += 7; }
        const n = r.node !== undefined ? this.eco[r.node] : undefined;
        if (!n) { if (r.act === 'forage') this.res.food += 0.03 * q; else r.left = Math.min(r.left, 2); break; } // nothing left to gather here
        if (!this.ready(n)) { r.left = 0; break; }
        if (n.kind === 'tree') { const g = 0.22 * q; this.res.wood += g; n.take += g; if (n.take >= TREE_WOOD) { n.take = 0; n.v = 0; r.left = 0; this.ecoShow(n, true); } }
        else if (n.kind === 'rock') { const g = Math.min(n.v, 0.14 * q); this.res.stone += g; n.v -= g; if (n.v <= 0.001) { n.v = 0; n.ex = true; r.left = 0; } this.ecoShow(n); }
        else { const g = Math.min(n.v, 0.12 * q); this.res.food += g; n.v -= g; if (n.v <= 0.001) { n.v = 0; n.ex = true; r.left = 0; } this.ecoShow(n); }
        break;
      }
      case 'trade': this.res.tools += 0.03 * q; this.res.wood -= 0.012 * q; break;
      case 'build': {
        const b = this.bld(r.target);
        if (b && b.progress < 1) {
          b.progress = Math.min(1, b.progress + (0.012 * GROWTH * q) / BUILD_WORK[b.kind]);
          if (b.progress >= 1) { this.log('built', b.kind); this.story('built_' + b.kind, undefined, undefined, 'built_' + b.kind); const hc = this.count('house'); if (b.kind === 'house' && hc >= 5 && hc % 5 === 0) this.story('houses', undefined, hc, 'houses' + hc); this.assignHomes(); this.moodBoost = this.boost(); }
        }
        if (b && b.progress >= 1) r.left = 0;
        break;
      }
      case 'chat': case 'play': r.mood = Math.min(100, r.mood + (this.trait(r) === 5 ? 0.6 : this.trait(r) === 2 ? 0.3 : 0.4) * TICK); break;
      default: break;
    }
  }

  private go(r: Resident, act: Act, why: Why, x: number, z: number, dur: number, target = 0) {
    this.release(r);
    r.act = act; r.why = why; r.tx = x; r.tz = z; r.arrived = false; r.left = dur; r.target = target;
    const ddx = x - r.x, ddz = z - r.z, dd = Math.hypot(ddx, ddz);
    if (dd > 7) { const off = this.rng.range(-2.4, 2.4); r.wx = (r.x + x) / 2 - (ddz / dd) * off; r.wz = (r.z + z) / 2 + (ddx / dd) * off; }
    else { r.wx = undefined; r.wz = undefined; }
  }

  private decide(r: Resident) {
    const hour = this.hour, day = hour >= 6 && hour < 19, night = this.isNight;
    const store = this.buildings.find((b) => b.kind === 'store' && b.progress >= 1);
    const home = this.bld(r.home);
    type Opt = { s: number; run: () => void };
    const opts: Opt[] = [];
    if (this.raid.stage === 'attack' && this.raid.raiders.length) {
      let best = this.raid.raiders[0], bd = 1e9;
      for (const rd of this.raid.raiders) { const dd = Math.hypot(rd.x - r.x, rd.z - r.z); if (dd < bd) { bd = dd; best = rd; } }
      if (this.combatant(r) && !(this.trait(r) === 2 && r.role !== 'guard')) { r.left = 0; this.go(r, 'fight', 'defend', best.x, best.z, 1.2); return; }
      const wb = this.bld(1)!; const [x, z] = this.spot(wb, 2.5); this.go(r, 'hide', 'danger', x, z, 8, wb.id); return;
    }
    if (this.raid.stage === 'warn' && (this.policy.evac || !this.combatant(r))) {
      const wb = this.bld(1)!; const [x, z] = this.spot(wb, 2.5); this.go(r, 'hide', 'danger', x, z, 8, wb.id); return;
    }
    if (this.raid.stage === 'warn' && r.role === 'guard') {
      const pb = this.policy.protect ? this.buildings.find((b) => b.kind === this.policy.protect) : this.bld(1); const [x, z] = this.spot(pb, 2); this.go(r, 'patrol', 'defend', x, z, 8); return;
    }
    const noise = () => this.rng.range(0, 0.12);

    // eat
    if (r.hunger > 35 && this.res.food >= 2) {
      const [x, z] = this.spot(store ?? this.bld(1), 1.4);
      opts.push({ s: (r.hunger / 100) * 1.7 + noise(), run: () => this.go(r, 'eat', 'hungry', x, z, 3, store?.id ?? 1) });
    }
    // sleep
    {
      const s = ((100 - r.energy) / 100) * 1.2 + (night ? 0.9 : 0) + noise();
      if (r.energy < 40 || night) {
        const [x, z] = home ? this.spot(home, 0.6) : [r.x + this.rng.range(-2, 2), r.z + this.rng.range(-2, 2)];
        opts.push({ s, run: () => this.go(r, 'sleep', night ? 'night' : 'tired', x, z, night ? 45 : 25, home?.id ?? 0) });
      }
    }
    // social
    if (r.mood < 55) {
      const rm = this.marks.find((m) => m.kind === 'rest');
      const w = this.bld(1)!; void rm;
      opts.push({ s: ((100 - r.mood) / 100) * 0.7 + noise(), run: () => { const [x, z] = rm ? [rm.x + this.rng.range(-2, 2), rm.z + this.rng.range(-2, 2)] as [number, number] : this.spot(w, 1.5); this.go(r, 'chat', 'lowmood', x, z, 12, w.id); } });
    }
    // work by role (daytime)
    if (day) {
      const w = 0.75 + noise(); const jb = this.policy.jobs;
      const site = this.buildings.find((b) => b.progress < 1 && b.users.length < 3);
      const farm = this.buildings.find((b) => b.kind === 'farm' && b.progress >= 1 && b.users.length < CAP.farm);
      const lowFood = this.res.food < 40, lowWood = this.res.wood < 40;
      switch (r.role) {
        case 'farmer':
          if (farm) opts.push({ s: w * (0.5 + jb.farm / 100) + (lowFood ? 0.3 : 0), run: () => { const [x, z] = this.spot(farm, 1.2); this.go(r, 'farm', lowFood ? 'shortage' : 'job', x, z, 20, farm.id); } });
          else opts.push({ s: w * 0.7, run: () => { this.goGather(r, 'forage', 'job', 15); } });
          break;
        case 'builder':
          if (site) opts.push({ s: w + 0.4, run: () => { const [x, z] = this.spot(site, 1.6); this.go(r, 'build', 'site', x, z, 25, site.id); } });
          else if (lowWood || this.res.stone <= 20) opts.push({ s: w * (0.5 + jb.gather / 100), run: () => { this.goGather(r, this.pickGather(), 'shortage', 18); } });
          else opts.push({ s: w * 0.9 * (0.5 + jb.gather / 100), run: () => { this.goGather(r, this.pickGather(), 'job', 18); } });
          break;
        case 'merchant': {
          const st = store; if (st) opts.push({ s: w, run: () => { const [x, z] = this.spot(st, 1.2); this.go(r, 'trade', 'job', x, z, 20, st.id); } });
          break;
        }
        case 'guard': opts.push({ s: w * 0.8 * (0.5 + jb.guard / 100), run: () => { const a = this.rng.range(0, 6.28), rad = VILLAGE_R - 1; this.go(r, 'patrol', 'job', Math.cos(a) * rad, Math.sin(a) * rad, 14); } }); break;
        case 'hunter': case 'fisher': case 'herder': opts.push({ s: w * 0.9, run: () => { this.goGather(r, 'forage', 'job', 18); } }); break;
        case 'woodcutter': opts.push({ s: w * 0.9, run: () => { this.goGather(r, 'wood', 'job', 18); } }); break;
        case 'miner': opts.push({ s: w * 0.9, run: () => { this.goGather(r, 'stone', 'job', 18); } }); break;
        case 'smith': case 'priest': case 'healer': case 'brewer': case 'bard': case 'weaver': case 'scout': case 'teacher': {
          const wk = ({ smith: 'smithy', priest: 'chapel', healer: 'well', brewer: 'tavern', bard: 'tavern', weaver: 'market', scout: 'tower', teacher: 'house' } as Record<string, BuildingKind>)[r.role], hb = this.buildings.find((b) => b.kind === wk && b.progress >= 1);
          if (hb) opts.push({ s: w * 1.1, run: () => { const [x, z] = this.spot(hb, 1.6); this.go(r, 'chat', 'job', x, z, 16, hb.id); } });
          if (site) opts.push({ s: w * 0.5, run: () => { const [x, z] = this.spot(site, 1.6); this.go(r, 'build', 'site', x, z, 20, site.id); } });
          break;
        }
        case 'child': opts.push({ s: w * 0.9, run: () => { const [x, z] = this.spot(this.bld(1), 3); this.go(r, 'play', 'job', x, z, 14, 1); } }); break;
        case 'elder': { const wb = this.bld(1)!; opts.push({ s: w * 0.8, run: () => { const [x, z] = this.spot(wb, 1.5); this.go(r, 'chat', 'job', x, z, 18, wb.id); } }); break; }
        default: {
          if (site && this.res.wood >= 0) opts.push({ s: w * 0.7, run: () => { const [x, z] = this.spot(site, 1.6); this.go(r, 'build', 'site', x, z, 20, site.id); } });
          opts.push({ s: w * 0.8, run: () => { const a: Act = lowFood ? 'forage' : this.pickGather(); this.goGather(r, a, lowFood || lowWood ? 'shortage' : 'job', 16); } });
        }
      }
    }
    // idle wander
    opts.push({ s: 0.15 + noise(), run: () => { const p = this.randomLand(); this.go(r, 'wander', 'nothing', p[0], p[1], this.rng.range(2, 6)); } });
    opts.sort((a, b) => b.s - a.s);
    opts[0].run();
  }

  private pickGather(): Act {
    const f = this.policy.focus;
    const rs = this.policy.res; void f;
    const w = { wood: 2 * (0.4 + rs.wood / 83), stone: 1.2 * (0.4 + rs.stone / 83), forage: 0.4 * (0.4 + rs.food / 83) * (rs.food > 50 ? 1 + (rs.food - 50) / 12 : 1) };
    if (this.res.wood < this.res.stone * 0.7) w.wood *= 2;
    if (this.forestFrac < 0.5) w.wood *= Math.max(0.15, this.forestFrac * 2); // spare a thinning forest so it can regrow
    if (this.res.wood > 160) w.wood *= 0.4;
    const tot = w.wood + w.stone + w.forage; let x = this.rng.range(0, tot);
    if ((x -= w.wood) < 0) return 'wood'; if ((x -= w.stone) < 0) return 'stone'; return 'forage';
  }
  private randomLand(): [number, number] {
    for (let i = 0; i < 12; i++) {
      const a = this.rng.range(0, 6.28), rad = this.rng.range(1.5, VILLAGE_R + 4);
      const x = Math.cos(a) * rad, z = Math.sin(a) * rad;
      if (this.terrain.isLand(x, z)) return [x, z];
    }
    return [0, 0];
  }
  private forestPoint(id: number): [number, number] {
    const a = (id * 2.399 + this.rng.range(-0.3, 0.3)) % 6.283, rad = this.rng.range(VILLAGE_R + 1, VILLAGE_R + 8);
    const x = Math.cos(a) * rad, z = Math.sin(a) * rad;
    return this.terrain.isLand(x, z) ? [x, z] : this.randomLand();
  }

  // ---- autonomous construction (the player only nudges needs, never places buildings) ----
  planConstruction() {
    const open = this.buildings.filter((b) => b.progress < 1);
    const surplus = this.res.wood > 250 && this.res.stone > 150;
    if (open.length >= (surplus ? 2 : 1)) return; // one site at a time (a second, luxury-only site when stock piles up)
    const luxuryOnly = open.length > 0;
    const pop = this.alive.length; const bp = this.policy.build; const hb = Math.max(-1, Math.round((bp.house - 50) / 25)); // -2..+2 homes ahead
    const wants: { kind: BuildingKind; why: string }[] = [];
    if (this.buildings.filter((b) => b.kind === 'house').length * CAP.house < pop + hb + (this.avgMood > 55 && this.res.food > 30 ? 2 : 0)) wants.push({ kind: 'house', why: 'needHouse' });
    const farmers = this.alive.filter((r) => r.role === 'farmer' || r.role === 'villager').length;
    if (this.count('farm') * CAP.farm < farmers && this.res.food < Math.max(60, this.policy.foodTarget * 0.6)) wants.push({ kind: 'farm', why: 'needFood' });
    else if (pop >= 40 && this.count('farm', false) < Math.ceil(pop / 12)) wants.push({ kind: 'farm', why: 'needFood' }); // a big village needs farms ahead of the winter dip
    if ((this.res.food > this.cap() * 0.85 || this.cap() < this.policy.foodTarget) && this.count('store') < 3 && (pop >= 7 || this.res.food > this.cap() * 0.85)) wants.push({ kind: 'store', why: 'needStore' });
    const t = this.tier;
    if (t >= 1 && this.count('well') < 1 + (t >= 2 ? 1 : 0) + (t >= 3 ? 1 : 0)) wants.push({ kind: 'well', why: 'grow' });
    if (t >= 2 && this.count('smithy') < t + Math.round((bp.prod - 50) / 60)) wants.push({ kind: 'smithy', why: 'grow' });
    if (t >= 1 && this.count('tower') < t + 1 + Math.round((bp.defense - 50) / 30)) wants.push({ kind: 'tower', why: 'grow' });
    // surplus sinks: only when stock piles up, after the essentials
    const essential = (!luxuryOnly && wants.length > 0) || this.buildings.filter((b) => b.kind === 'house').length * CAP.house < pop + 3; // keep housing ahead of luxuries
    if (!essential && t >= 2 && this.count('market', false) < 1 && this.res.wood > 70 + (50 - bp.leisure)) wants.push({ kind: 'market', why: 'grow' });
    if (!essential && t >= 2 && this.count('tavern', false) < (t >= 3 ? 2 : 1) && this.res.wood > 90 + (50 - bp.leisure)) wants.push({ kind: 'tavern', why: 'grow' });
    if (!essential && t >= 3 && this.count('chapel', false) < 1 && this.res.stone > 90) wants.push({ kind: 'chapel', why: 'grow' });
    if (luxuryOnly) wants.splice(0, wants.length, ...wants.filter((w) => w.kind === 'market' || w.kind === 'tavern' || w.kind === 'chapel'));
    for (const w of wants) {
      const c = COST[w.kind];
      if ((c.wood ?? 0) > this.res.wood || (c.stone ?? 0) > this.res.stone) continue;
      const p = this.findSite(w.kind);
      if (!p) continue;
      this.res.wood -= c.wood ?? 0; this.res.stone -= c.stone ?? 0;
      // face the nearest existing building (roughly where its road runs) instead of the village centre
      let fx = -p[0], fz = -p[1], fd = 1e9;
      for (const b of this.buildings) { const d = Math.hypot(b.x - p[0], b.z - p[1]); if (d < fd) { fd = d; fx = b.x - p[0]; fz = b.z - p[1]; } }
      this.buildings.push({ id: this.nextB++, kind: w.kind, x: p[0], z: p[1], ry: Math.atan2(fx, fz) + this.rng.range(-0.15, 0.15), progress: 0.02, users: [] });
      this.log(w.why, w.kind);
      return;
    }
  }
  private findSite(kind: BuildingKind): [number, number] | null {
    // organic placement: no fixed template. Candidates are sampled broadly,
    // then scored (flatness, attraction to existing buildings, kind habits).
    // The village grows outward from the well as building count rises.
    const lux = kind === 'market' || kind === 'tavern' || kind === 'chapel';
    const n = this.buildings.length;
    const rMax = Math.max(VILLAGE_R - 1, Math.min(VILLAGE_R + 8, 11 + 2.6 * Math.sqrt(Math.max(1, n))));
    const well = this.buildings.find((b) => b.kind === 'well');
    let best: [number, number] | null = null, bestS = -1e9;
    for (let i = 0; i < 60; i++) {
      // 2 in 3 candidates are sampled down the growth axis so the village elongates; the rest roam free
      let a = this.rng.range(0, 6.28);
      if (!lux && i % 3 !== 0) a = this.axisA + (this.rng.chance(0.5) ? 0 : Math.PI) + this.rng.range(-0.55, 0.55);
      const rad = lux ? this.rng.range(VILLAGE_R - 6, VILLAGE_R + 3) : this.rng.range(6.5, rMax);
      let x = Math.cos(a) * rad, z = Math.sin(a) * rad;
      const want: MarkKind = kind === 'house' ? 'home' : 'work';
      const mk = this.marks.filter((m) => m.kind === want);
      if (mk.length && i < 45) { const m = mk[this.rng.int(0, mk.length - 1)]; x = m.x + this.rng.range(-5, 5); z = m.z + this.rng.range(-5, 5); if (!this.terrain.isLand(x, z)) continue; }
      const dh = Math.abs(this.terrain.heightAt(x, z) - 0.9);
      if (dh > 0.55) continue;
      const gap = kind === 'farm' ? 5 : 4.4;
      let blocked = false, nearS = 0, sameS = 0, crowd = 0;
      for (const b of this.buildings) {
        const d = Math.hypot(b.x - x, b.z - z);
        if (d < gap) { blocked = true; break; }
        nearS += Math.exp(-d / 7);
        if (b.kind === kind) sameS += Math.exp(-d / 9);
        if (d < 6.5) crowd += (6.5 - d) / 6.5;
      }
      if (blocked) continue;
      const r0 = Math.hypot(x, z);
      let s = (1 - dh / 0.55) + this.rng.range(0, 0.6);
      s += nearS * (kind === 'farm' ? 0.3 : 0.7) + sameS * (kind === 'farm' ? 0.9 : 0.3) - crowd * 1.3;
      // elongate along the seeded growth axis: reward spots down the axis, keep a corridor about it
      const proj = x * this.axisX + z * this.axisZ, lat = Math.abs(-x * this.axisZ + z * this.axisX);
      s += 0.9 * (proj * proj) / (r0 + 6) - 2.0 * Math.max(0, lat - 3.5) / 4;
      if (!lux && kind !== 'farm') s += 0.4 * Math.exp(-Math.abs(lat - 3.6) / 1.6); // roadside: face the main street
      if (kind === 'tower') s += (r0 / VILLAGE_R) * 1.2;
      if (kind === 'well') s += (1 - Math.min(1, r0 / VILLAGE_R)) * 0.8;
      if (kind === 'farm') s += Math.min(1, r0 / VILLAGE_R) * 0.5;
      if (kind === 'house' && well) s += Math.exp(-Math.hypot(well.x - x, well.z - z) / 10) * 0.35;
      if (s > bestS) { bestS = s; best = [x, z]; }
    }
    return best;
  }
  private bootstrapTraffic() {
    for (const b of this.buildings) {
      if (b.progress < 1) continue;
      const L = Math.hypot(b.x, b.z); if (L < 3) continue;
      for (let f = 2.2; f < L - 1.5; f += 0.7) {
        const gx = Math.round((b.x / L) * f + 22), gz = Math.round((b.z / L) * f + 22);
        if (gx >= 0 && gx < 44 && gz >= 0 && gz < 44) this.traffic[gz * 44 + gx] += 6;
      }
    }
  }
  /** worn-trail road from a building to a goal (nearest earlier building, or the well): greedy walk over the traffic grid, pulled toward the goal and stopping as soon as it joins the existing road net */
  roadPath(bx: number, bz: number, stop?: (gx: number, gz: number) => boolean, goalX = 0, goalZ = 0): [number, number][] | null {
    let cx = bx, cz = bz, pdx = 0, pdz = 0;
    const path: [number, number][] = [];
    for (let step = 0; step < 64; step++) {
      const d0 = Math.hypot(cx - goalX, cz - goalZ);
      if (d0 < 2.4) break;
      let nx = 0, nz = 0, bestS = -1e9;
      for (let k = 0; k < 8; k++) {
        const ang = (k * Math.PI) / 4, ox = Math.cos(ang), oz = Math.sin(ang);
        const tx = cx + ox, tz = cz + oz, d = Math.hypot(tx - goalX, tz - goalZ);
        const gx = Math.round(tx + 22), gz = Math.round(tz + 22);
        const t = gx >= 0 && gx < 44 && gz >= 0 && gz < 44 ? this.traffic[gz * 44 + gx] : 0;
        const s = Math.min(t, 40) * 0.8 - d * 1.6 - (d > d0 ? 3 : 0) + (ox * pdx + oz * pdz) * 0.3;
        if (s > bestS) { bestS = s; nx = tx; nz = tz; }
      }
      pdx = nx - cx; pdz = nz - cz; cx = nx; cz = nz;
      path.push([cx, cz]);
      if (stop && path.length >= 2 && stop(Math.round(cx + 22), Math.round(cz + 22))) break;
    }
    return path.length >= 2 ? path : null;
  }
  save(): SaveData { return { v: 2, seed: this.seed, simTime: this.time, name: this.name, res: this.res, residents: this.residents, buildings: this.buildings, nextB: this.nextB, influence: this.influence, policy: this.policy, cd: this.cd, marks: this.marks, auto: this.auto, festival: this.festival, raidNext: this.nextRaid, damaged: this.damaged, fear: this.fear, tierMax: this.tierMax, chron: this.chron, cf: [...this.cflags], nextVisit: this.nextVisit, eco: this.eco.map((n) => n.v), ecoX: this.eco.map((n) => (n.ex ? 1 : 0)), game: this.game, herd: this.herd, coin: this.coin, rep: this.rep, pd: this.plagueDeaths, st: this.stats, hs: this.hist, nb: this.nb, nbAid: this.nbAid, nbDay: this.nbDay, nbPleaAt: this.nbPleaAt, qTavern: this.qTavern, quest: this.quest, qNext: this.qNext, qN: this.qN, drill: this.drill, fort: this.fort, hunted: this.hunted, nextPlague: this.nextPlague, nextAid: this.nextAid, nextDis: this.nextDisaster, works: this.works, nextWork: this.nextWork, nextFeast: this.nextFeast, traffic: [...this.traffic].map((v) => Math.round(v * 10) / 10), bonds: [...this.bonds].flatMap(([k, v]) => [k, Math.round(v)]), graves: this.graves, wdone: [...this.wdone], over: this.over }; }
  load(d: SaveData) {
    this.res = d.res; this.residents = d.residents; this.buildings = d.buildings; this.nextB = d.nextB; this.time = d.simTime; if (d.influence !== undefined) this.influence = d.influence; if (d.policy) this.policy = { ...DEFAULT_POLICY(), ...d.policy }; if (d.cd) this.cd = d.cd; this.festival = d.festival ?? 0; this.nextAid = d.nextAid ?? 0; this.nextDisaster = d.nextDis ?? this.time + 15 * DAY_SECONDS; this.nextPlague = d.nextPlague ?? this.time + 12 * DAY_SECONDS; this.game = d.game ?? 8; this.herd = d.herd ?? 0; this.coin = d.coin ?? 0; this.rep = d.rep ?? 50; this.qTavern = d.qTavern ?? 0; this.nb = NB_INFO.map((x, i) => d.nb?.[i] ?? x.start); this.plagueDeaths = d.pd ?? 0; this.stats = { ...this.stats, from: this.gameDay, ...d.st }; this.hist = d.hs ?? []; this.nbAid = d.nbAid ?? 0; this.nbDay = d.nbDay ?? 0; this.nbPleaAt = d.nbPleaAt ?? 0; this.quest = d.quest ?? null; this.qNext = d.qNext ?? this.gameDay + 8; this.qN = d.qN ?? 0; this.drill = d.drill ?? 0; this.fort = d.fort ?? 0; this.hunted = d.hunted ?? 0; this.works = d.works ?? 0; this.nextWork = d.nextWork ?? 0; this.nextFeast = d.nextFeast ?? 0; if (d.auto) this.auto = d.auto; this.marks = d.marks ?? []; if (d.raidNext) this.nextRaid = d.raidNext; this.damaged = d.damaged ?? 0; this.fear = d.fear ?? 0; this.tierMax = d.tierMax ?? 0; if (d.eco && d.eco.length === this.eco.length) { this.eco.forEach((n, i) => { n.v = d.eco![i]; n.ex = !!d.ecoX?.[i]; n.by = -1; n.take = 0; this.ecoShow(n, true); }); } for (const r of this.residents) r.node = undefined; if (d.chron) { this.chron = d.chron; this.cflags = new Set(d.cf ?? []); } this.nextVisit = d.nextVisit ?? this.time + 4 * DAY_SECONDS; this.policy = Object.assign({ alert: 1, evac: false, protect: null }, this.policy) as Policy;
    this.bonds = new Map(); if (d.bonds) for (let i = 0; i + 1 < d.bonds.length; i += 2) this.bonds.set(d.bonds[i], d.bonds[i + 1]); this.graves = d.graves ?? []; this.wdone = new Set(d.wdone ?? []); this.storyDay = this.gameDay; this.over = !!d.over;
    if (d.traffic && d.traffic.length === 44 * 44) this.traffic = Float32Array.from(d.traffic); else { this.traffic = new Float32Array(44 * 44); this.bootstrapTraffic(); }
    this.rng = makeRng(this.seed ^ Math.floor(this.time * 10)); this.moodBoost = this.boost();
    for (const r of this.residents) { r.px = r.x; r.pz = r.z; }
  }
}
