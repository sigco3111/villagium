import { makeRng, Rng } from '../rng';
import { Role } from '../gfx/people';
import { Terrain, VILLAGE_R } from '../gfx/terrain';

export const TICK = 0.1;            // fixed sim step (seconds)
export const DAY_SECONDS = 240;     // one game day at x1
export const START_HOUR = 7;

export type Resident = { id: number; nameIdx: number; role: Role; x: number; z: number; px: number; pz: number; tx: number; tz: number; heading: number; wait: number; speed: number; moving: number };
export type SaveData = { v: 1; seed: number; simTime: number; name: string };

export class Sim {
  seed: number; time = 0; residents: Resident[] = []; rng: Rng; private acc = 0; name: string;
  constructor(public terrain: Terrain, seed: number, name: string, time = 0) {
    this.seed = seed; this.rng = makeRng(seed ^ 0xa11ce); this.time = time; this.name = name;
    const roles: Role[] = ['farmer', 'farmer', 'builder', 'builder', 'guard', 'guard', 'merchant', 'elder', 'child', 'child', 'villager', 'villager', 'villager', 'villager'];
    roles.forEach((role, i) => {
      const a = this.rng.range(0, 6.28), r = this.rng.range(2.5, VILLAGE_R - 3);
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      this.residents.push({ id: i, nameIdx: this.rng.int(0, 29), role, x, z, px: x, pz: z, tx: x, tz: z, heading: this.rng.range(0, 6.28), wait: this.rng.range(0, 4), speed: role === 'elder' ? 0.9 : role === 'child' ? 1.6 : 1.3, moving: 0 });
    });
  }
  get gameDay() { return Math.floor((this.time / DAY_SECONDS) + START_HOUR / 24) + 1; }
  get hour() { return ((this.time / DAY_SECONDS) * 24 + START_HOUR) % 24; }
  /** Advance by real dt scaled by speed; returns interpolation alpha. */
  advance(dt: number, speed: number): number {
    if (speed <= 0) return this.acc / TICK;
    this.acc += Math.min(dt, 0.25) * speed;
    while (this.acc >= TICK) { this.step(); this.acc -= TICK; }
    return this.acc / TICK;
  }
  private step() {
    this.time += TICK;
    for (const r of this.residents) {
      r.px = r.x; r.pz = r.z;
      if (r.wait > 0) { r.wait -= TICK; r.moving = 0; if (r.wait <= 0) this.pickTarget(r); continue; }
      const dx = r.tx - r.x, dz = r.tz - r.z, d = Math.hypot(dx, dz);
      if (d < 0.2) { r.wait = this.rng.range(1.5, 6); r.moving = 0; continue; }
      const s = r.speed * TICK;
      r.x += (dx / d) * s; r.z += (dz / d) * s;
      r.heading = Math.atan2(dx, dz); r.moving = 1;
    }
  }
  private pickTarget(r: Resident) {
    for (let i = 0; i < 12; i++) {
      const a = this.rng.range(0, 6.28), rad = this.rng.range(1.5, VILLAGE_R + 6);
      const x = Math.cos(a) * rad, z = Math.sin(a) * rad;
      if (this.terrain.isLand(x, z)) { r.tx = x; r.tz = z; return; }
    }
    r.tx = 0; r.tz = 0;
  }
  save(): SaveData { return { v: 1, seed: this.seed, simTime: this.time, name: this.name }; }
}
