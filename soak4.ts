import { Sim, DAY_SECONDS } from './src/sim/sim';
import { Terrain } from './src/gfx/terrain';
const DAYS = Number(process.argv[2] ?? 120);
for (const seed of (process.argv[3] ?? "1,2,3,4,5,6").split(",").map(Number)) {
  const sim = new Sim(new Terrain(seed), seed, 'soak'); const tpd = DAY_SECONDS / 0.1; let peak = 0, outb = 0, prev = 0, popMin = 999, popSum = 0, n = 0;
  for (let d = 1; d <= DAYS; d++) { for (let i = 0; i < tpd; i++) sim.advance(0.1, 1); const c = sim.sickCount; peak = Math.max(peak, c); if (prev === 0 && c > 0) outb++; prev = c; if (d > 20) { popMin = Math.min(popMin, sim.alive.length); popSum += sim.alive.length; n++; } }
  console.log(JSON.stringify({ seed, outbreaks: outb, peakSick: peak, plagueDeaths: sim.plagueDeaths, graves: sim.graves.length, popAvg: Math.round(popSum / n), popMin, pop: sim.alive.length, over: sim.over }));
}
