import { Sim, DAY_SECONDS } from './src/sim/sim';
import { Terrain } from './src/gfx/terrain';
const DAYS = Number(process.argv[2] ?? 100);
for (const seed of [1, 2, 3, 4, 5, 6]) {
  const sim = new Sim(new Terrain(seed), seed, 'soak');
  let raids = 0, prev = 'none', popMin = 999, popSum = 0, n = 0; const tpd = DAY_SECONDS / 0.1;
  for (let d = 1; d <= DAYS; d++) {
    for (let i = 0; i < tpd; i++) { sim.advance(0.1, 1); if (sim.raid.stage === 'attack' && prev !== 'attack') raids++; prev = sim.raid.stage; }
    const p = sim.alive.length; if (d > 20) { popMin = Math.min(popMin, p); popSum += p; n++; }
  }
  console.log(JSON.stringify({ seed, raids, graves: sim.graves.length, pop: sim.alive.length, popAvg: Math.round(popSum / n), popMin, over: sim.over }));
}
