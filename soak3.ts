import { Sim, DAY_SECONDS } from './src/sim/sim';
import { Terrain } from './src/gfx/terrain';
const DAYS = Number(process.argv[2] ?? 120);
for (const seed of [1, 2, 3, 4, 5, 6]) {
  const sim = new Sim(new Terrain(seed), seed, 'soak'); const tpd = DAY_SECONDS / 0.1; const tr: number[] = []; let popMin = 999;
  for (let d = 1; d <= DAYS; d++) { for (let i = 0; i < tpd; i++) sim.advance(0.1, 1); if (d % 10 === 0) tr.push(sim.game); if (d > 20) popMin = Math.min(popMin, sim.alive.length); }
  console.log(JSON.stringify({ seed, game: tr.join(','), hunted: sim.hunted, pop: sim.alive.length, popMin, food: Math.round(sim.res.food) }));
}
