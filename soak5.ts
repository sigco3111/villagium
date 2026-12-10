import { Sim, DAY_SECONDS } from './src/sim/sim';
import { Terrain } from './src/gfx/terrain';
const DAYS = Number(process.argv[2] ?? 450); const seed = Number(process.argv[3] ?? 3);
const sim = new Sim(new Terrain(seed), seed, 'soak'); const tpd = DAY_SECONDS / 0.1; let raids = 0, prev = 'none';
for (let d = 1; d <= DAYS; d++) { for (let i = 0; i < tpd; i++) { sim.advance(0.1, 1); if (sim.raid.stage === 'attack' && prev !== 'attack') raids++; prev = sim.raid.stage; }
  if (d % 50 === 0) console.log(d, 'pop', sim.alive.length, 'raids', raids, 'plagueDeaths', sim.plagueDeaths, 'food', Math.round(sim.res.food), 'bld', sim.buildings.length, 'dmg', sim.damaged, 'fear', Math.round(sim.fear), 'sick', sim.sickCount); }
