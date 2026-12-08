import { makeRng, Rng } from '../rng';
import { Role } from '../gfx/people';
import { Terrain, VILLAGE_R } from '../gfx/terrain';
import { BuildingKind } from '../gfx/buildings';

export const TICK = 0.1;            // fixed sim step (seconds)
export const DAY_SECONDS = 240;     // one game day at x1
export const START_HOUR = 7;

export type Act = 'wander' | 'eat' | 'sleep' | 'farm' | 'build' | 'wood' | 'stone' | 'forage' | 'trade' | 'patrol' | 'play' | 'chat';
export type Why = 'hungry' | 'tired' | 'night' | 'job' | 'lowmood' | 'site' | 'nothing' | 'shortage';
export type Res = { food: number; wood: number; stone: number; tools: number };
export type Bld = { id: number; kind: BuildingKind; x: number; z: number; ry: number; progress: number; users: number[] };
export type Resident = {
  id: number; nameIdx: number; role: Role; x: number; z: number; px: number; pz: number; tx: number; tz: number; heading: number;
  speed: number; moving: number; hunger: number; energy: number; mood: number; discontent: number;
  act: Act; why: Why; gone?: boolean; target: number; left: number; arrived: boolean; home: number;
};
export type Focus = 'balanced' | 'food' | 'wood' | 'stone';
export type Policy = { focus: Focus; foodTarget: number; rest: number };
export const INF_CAP = 100;
export const A6_COST = 40, A8_COST = 20, A6_CD = 3, A8_CD = 2;
export type SaveData = { v: 2; seed: number; simTime: number; name: string; res: Res; residents: Resident[]; buildings: Bld[]; nextB: number; influence?: number; policy?: Policy; cd?: { a6: number; a8: number }; festival?: number };
export type SimEvent = { t: number; key: string; kind?: BuildingKind };

export const CAP: Record<BuildingKind, number> = { house: 2, farm: 3, store: 2, smithy: 2, well: 4, tower: 1 };
export const COST: Record<BuildingKind, Partial<Res>> = {
  house: { wood: 20, stone: 5 }, farm: { wood: 25 }, store: { wood: 30, stone: 10 }, smithy: { wood: 15, stone: 25 }, well: { wood: 10, stone: 20 }, tower: { wood: 20, stone: 30 },
};
export const BUILD_WORK: Record<BuildingKind, number> = { house: 1, farm: 1.2, store: 1.4, smithy: 1.5, well: 1, tower: 1.8 };

const START_LAYOUT: { kind: BuildingKind; ang: number; r: number }[] = [
  { kind: 'well', ang: 0, r: 0 },
  { kind: 'house', ang: 0.2, r: 8.5 }, { kind: 'house', ang: 1.3, r: 9.5 }, { kind: 'house', ang: 2.4, r: 8.2 }, { kind: 'house', ang: 5.2, r: 9.0 },
  { kind: 'farm', ang: 3.4, r: 11 }, { kind: 'store', ang: 4.4, r: 8.6 }, { kind: 'smithy', ang: 5.9, r: 10.5 }, { kind: 'tower', ang: 3.0, r: 14.5 },
];

export class Sim {
  seed: number; time = 0; residents: Resident[] = []; buildings: Bld[] = []; events: SimEvent[] = [];
  res: Res = { food: 70, wood: 70, stone: 30, tools: 10 };
  influence = 60; policy: Policy = { focus: 'balanced', foodTarget: 120, rest: 30 }; cd = { a6: -99, a8: -99 }; festival = 0; blight = 0; nextCrisis = 4 * DAY_SECONDS;
  rng: Rng; private acc = 0; name: string; private nextB = 1; private decideT = 0;
  constructor(public terrain: Terrain, seed: number, name: string) {
    this.seed = seed; this.rng = makeRng(seed ^ 0xa11ce); this.name = name;
    for (const L of START_LAYOUT) {
      const x = Math.cos(L.ang) * L.r, z = Math.sin(L.ang) * L.r;
      this.buildings.push({ id: this.nextB++, kind: L.kind, x, z, ry: L.r === 0 ? 0 : Math.atan2(-x, -z) + this.rng.range(-0.15, 0.15), progress: 1, users: [] });
    }
    const roles: Role[] = ['farmer', 'farmer', 'builder', 'builder', 'guard', 'guard', 'merchant', 'elder', 'child', 'child', 'villager', 'villager', 'villager', 'villager'];
    roles.forEach((role, i) => {
      const a = this.rng.range(0, 6.28), r = this.rng.range(2.5, VILLAGE_R - 3);
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      this.residents.push({ id: i, nameIdx: this.rng.int(0, 29), role, x, z, px: x, pz: z, tx: x, tz: z, heading: this.rng.range(0, 6.28),
        speed: role === 'elder' ? 0.9 : role === 'child' ? 1.6 : 1.3, moving: 0, hunger: this.rng.range(10, 50), energy: this.rng.range(60, 100), mood: this.rng.range(55, 75), discontent: 0,
        act: 'wander', why: 'nothing', target: 0, left: 0, arrived: true, home: 0 });
    });
    this.assignHomes();
  }
  get gameDay() { return Math.floor((this.time / DAY_SECONDS) + START_HOUR / 24) + 1; }
  get hour() { return ((this.time / DAY_SECONDS) * 24 + START_HOUR) % 24; }
  get isNight() { const h = this.hour; return h >= 21 || h < 5.5; }
  get alive() { return this.residents.filter((r) => !r.gone); }
  get avgMood() { const a = this.alive; return a.length ? a.reduce((t, r) => t + r.mood, 0) / a.length : 0; }
  cooldownLeft(k: 'a6' | 'a8') { return Math.max(0, this.cd[k] + (k === 'a6' ? A6_CD : A8_CD) - this.time / DAY_SECONDS); }
  setFocus(f: Focus) { this.policy.focus = f; }
  setFoodTarget(v: number) { this.policy.foodTarget = Math.max(40, Math.min(400, v)); }
  setRest(v: number) { this.policy.rest = Math.max(0, Math.min(100, v)); }
  /** A6 relief supplies */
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
  houses() { return this.buildings.filter((b) => b.kind === 'house' && b.progress >= 1); }
  count(kind: BuildingKind, builtOnly = true) { return this.buildings.filter((b) => b.kind === kind && (!builtOnly || b.progress >= 1)).length; }
  cap(): number { return 80 + this.count('store') * 120; }

  private assignHomes() {
    const hs = this.houses(); const fill = new Map<number, number>();
    for (const r of this.alive) {
      const h = hs.find((b) => (fill.get(b.id) ?? 0) < CAP.house);
      if (h) { r.home = h.id; fill.set(h.id, (fill.get(h.id) ?? 0) + 1); } else r.home = 0;
    }
  }
  bld(id: number) { return this.buildings.find((b) => b.id === id); }
  private log(key: string, kind?: BuildingKind) { this.events.push({ t: this.time, key, kind }); if (this.events.length > 30) this.events.shift(); }

  advance(dt: number, speed: number): number {
    if (speed <= 0) return this.acc / TICK;
    this.acc += Math.min(dt, 0.25) * speed;
    let guard = 0;
    while (this.acc >= TICK && guard++ < 80) { this.step(); this.acc -= TICK; }
    if (this.acc > TICK) this.acc = 0;
    return this.acc / TICK;
  }

  private step() {
    this.time += TICK;
    for (const r of this.residents) if (!r.gone) this.stepResident(r);
    if (this.time >= this.nextCrisis) {
      this.nextCrisis = this.time + this.rng.range(5, 8) * DAY_SECONDS;
      this.blight = 2 * DAY_SECONDS; this.res.food *= 0.6; this.log('blight');
    }
    if (this.blight > 0) this.blight -= TICK;
    if (this.festival > 0) { this.festival -= TICK; for (const r of this.alive) r.mood = Math.min(100, r.mood + 0.5 * TICK); }
    // influence regenerates with mood and prosperity (8/day at neutral)
    const mult = 0.5 + (this.avgMood / 100) * 0.9 + (this.res.food > 80 ? 0.15 : 0);
    this.influence = Math.min(INF_CAP, this.influence + (8 / DAY_SECONDS) * TICK * mult);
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
    target += (this.policy.rest - 30) * 0.12 + (this.festival > 0 ? 10 : 0);
    r.mood += (target - r.mood) * 0.01 * TICK * 10 * 0.1;
    r.discontent = r.mood < 38 ? Math.min(100, r.discontent + 0.5 * TICK) : Math.max(0, r.discontent - 0.3 * TICK);
    if (r.discontent >= 100) { r.gone = true; this.release(r); this.log('left'); this.assignHomes(); return; }

    r.px = r.x; r.pz = r.z;
    // move toward target
    const dx = r.tx - r.x, dz = r.tz - r.z, d = Math.hypot(dx, dz);
    if (!r.arrived) {
      if (d < 0.35) { r.arrived = true; r.moving = 0; this.onArrive(r); }
      else { const s = r.speed * TICK; r.x += (dx / d) * s; r.z += (dz / d) * s; r.heading = Math.atan2(dx, dz); r.moving = 1; }
      return;
    }
    r.moving = 0;
    this.doWork(r);
    r.left -= TICK;
    if (r.left <= 0) this.decide(r);
  }

  private onArrive(r: Resident) {
    const b = this.bld(r.target);
    if (r.act === 'eat') { if (this.res.food >= 2) { this.res.food -= 2; r.hunger = Math.max(0, r.hunger - 55); } r.left = 2; }
    if (b && b.users.indexOf(r.id) < 0 && (r.act === 'farm' || r.act === 'build' || r.act === 'trade' || r.act === 'chat')) b.users.push(r.id);
  }
  private release(r: Resident) { const b = this.bld(r.target); if (b) b.users = b.users.filter((u) => u !== r.id); }

  private doWork(r: Resident) {
    const q = TICK * (this.res.tools > 0 ? 1.15 : 0.9) * (1 - (this.policy.rest - 30) * 0.006);
    switch (r.act) {
      case 'farm': this.res.food += 0.3 * q * (this.blight > 0 ? 0.35 : 1); break;
      case 'forage': this.res.food += 0.07 * q; break;
      case 'wood': this.res.wood += 0.22 * q; break;
      case 'stone': this.res.stone += 0.14 * q; break;
      case 'trade': this.res.tools += 0.03 * q; this.res.wood -= 0.012 * q; break;
      case 'build': {
        const b = this.bld(r.target);
        if (b && b.progress < 1) {
          b.progress = Math.min(1, b.progress + (0.012 * q) / BUILD_WORK[b.kind]);
          if (b.progress >= 1) { this.log('built', b.kind); this.assignHomes(); }
        }
        if (b && b.progress >= 1) r.left = 0;
        break;
      }
      case 'chat': case 'play': r.mood = Math.min(100, r.mood + 0.4 * TICK); break;
      default: break;
    }
  }

  private go(r: Resident, act: Act, why: Why, x: number, z: number, dur: number, target = 0) {
    this.release(r);
    r.act = act; r.why = why; r.tx = x; r.tz = z; r.arrived = false; r.left = dur; r.target = target;
  }

  private decide(r: Resident) {
    const hour = this.hour, day = hour >= 6 && hour < 19, night = this.isNight;
    const store = this.buildings.find((b) => b.kind === 'store' && b.progress >= 1);
    const home = this.bld(r.home);
    type Opt = { s: number; run: () => void };
    const opts: Opt[] = [];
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
      const w = this.bld(1)!;
      opts.push({ s: ((100 - r.mood) / 100) * 0.7 + noise(), run: () => { const [x, z] = this.spot(w, 1.5); this.go(r, 'chat', 'lowmood', x, z, 12, w.id); } });
    }
    // work by role (daytime)
    if (day) {
      const w = 0.75 + noise();
      const site = this.buildings.find((b) => b.progress < 1 && b.users.length < 3);
      const farm = this.buildings.find((b) => b.kind === 'farm' && b.progress >= 1 && b.users.length < CAP.farm);
      const lowFood = this.res.food < 40, lowWood = this.res.wood < 40;
      const forest = () => this.forestPoint(r.id);
      switch (r.role) {
        case 'farmer':
          if (farm) opts.push({ s: w + (lowFood ? 0.3 : 0), run: () => { const [x, z] = this.spot(farm, 1.2); this.go(r, 'farm', lowFood ? 'shortage' : 'job', x, z, 20, farm.id); } });
          else opts.push({ s: w * 0.7, run: () => { const p = forest(); this.go(r, 'forage', 'job', p[0], p[1], 15); } });
          break;
        case 'builder':
          if (site) opts.push({ s: w + 0.4, run: () => { const [x, z] = this.spot(site, 1.6); this.go(r, 'build', 'site', x, z, 25, site.id); } });
          else if (lowWood || this.res.stone <= 20) opts.push({ s: w, run: () => { const p = forest(); this.go(r, this.pickGather(), 'shortage', p[0], p[1], 18); } });
          else opts.push({ s: w * 0.9, run: () => { const p = forest(); this.go(r, this.pickGather(), 'job', p[0], p[1], 18); } });
          break;
        case 'merchant': {
          const st = store; if (st) opts.push({ s: w, run: () => { const [x, z] = this.spot(st, 1.2); this.go(r, 'trade', 'job', x, z, 20, st.id); } });
          break;
        }
        case 'guard': opts.push({ s: w * 0.8, run: () => { const a = this.rng.range(0, 6.28), rad = VILLAGE_R - 1; this.go(r, 'patrol', 'job', Math.cos(a) * rad, Math.sin(a) * rad, 14); } }); break;
        case 'child': opts.push({ s: w * 0.9, run: () => { const [x, z] = this.spot(this.bld(1), 3); this.go(r, 'play', 'job', x, z, 14, 1); } }); break;
        case 'elder': { const wb = this.bld(1)!; opts.push({ s: w * 0.8, run: () => { const [x, z] = this.spot(wb, 1.5); this.go(r, 'chat', 'job', x, z, 18, wb.id); } }); break; }
        default: {
          if (site && this.res.wood >= 0) opts.push({ s: w * 0.7, run: () => { const [x, z] = this.spot(site, 1.6); this.go(r, 'build', 'site', x, z, 20, site.id); } });
          opts.push({ s: w * 0.8, run: () => { const p = forest(); const a: Act = lowFood ? 'forage' : this.pickGather(); this.go(r, a, lowFood || lowWood ? 'shortage' : 'job', p[0], p[1], 16); } });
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
    const w = { wood: f === 'wood' ? 3 : f === 'balanced' ? 2 : 1, stone: f === 'stone' ? 3 : f === 'balanced' ? 1.2 : 1, forage: f === 'food' ? 3 : 0.4 };
    if (this.res.wood < this.res.stone * 0.7) w.wood *= 2;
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
    if (this.buildings.some((b) => b.progress < 1)) return; // one site at a time
    const pop = this.alive.length;
    const wants: { kind: BuildingKind; why: string }[] = [];
    if (this.houses().length * CAP.house < pop) wants.push({ kind: 'house', why: 'needHouse' });
    const farmers = this.alive.filter((r) => r.role === 'farmer' || r.role === 'villager').length;
    if (this.count('farm') * CAP.farm < farmers && this.res.food < Math.max(60, this.policy.foodTarget * 0.6)) wants.push({ kind: 'farm', why: 'needFood' });
    if ((this.res.food > this.cap() * 0.85 || this.cap() < this.policy.foodTarget) && this.count('store') < 3) wants.push({ kind: 'store', why: 'needStore' });
    for (const w of wants) {
      const c = COST[w.kind];
      if ((c.wood ?? 0) > this.res.wood || (c.stone ?? 0) > this.res.stone) continue;
      const p = this.findSite(w.kind);
      if (!p) continue;
      this.res.wood -= c.wood ?? 0; this.res.stone -= c.stone ?? 0;
      this.buildings.push({ id: this.nextB++, kind: w.kind, x: p[0], z: p[1], ry: Math.atan2(-p[0], -p[1]) + this.rng.range(-0.2, 0.2), progress: 0.02, users: [] });
      this.log(w.why, w.kind);
      return;
    }
  }
  private findSite(kind: BuildingKind): [number, number] | null {
    for (let i = 0; i < 60; i++) {
      const a = this.rng.range(0, 6.28), rad = this.rng.range(6.5, VILLAGE_R - 1);
      const x = Math.cos(a) * rad, z = Math.sin(a) * rad;
      if (Math.abs(this.terrain.heightAt(x, z) - 0.9) > 0.5) continue;
      const gap = kind === 'farm' ? 5 : 4.4;
      if (this.buildings.some((b) => Math.hypot(b.x - x, b.z - z) < gap)) continue;
      return [x, z];
    }
    return null;
  }
  save(): SaveData { return { v: 2, seed: this.seed, simTime: this.time, name: this.name, res: this.res, residents: this.residents, buildings: this.buildings, nextB: this.nextB, influence: this.influence, policy: this.policy, cd: this.cd, festival: this.festival }; }
  load(d: SaveData) {
    this.res = d.res; this.residents = d.residents; this.buildings = d.buildings; this.nextB = d.nextB; this.time = d.simTime; if (d.influence !== undefined) this.influence = d.influence; if (d.policy) this.policy = d.policy; if (d.cd) this.cd = d.cd; this.festival = d.festival ?? 0;
    this.rng = makeRng(this.seed ^ Math.floor(this.time * 10));
    for (const r of this.residents) { r.px = r.x; r.pz = r.z; }
  }
}
