import { Sim, DAY_SECONDS, TUNE } from './src/sim/sim';
import { Terrain } from './src/gfx/terrain';
// usage: tsx hard.ts <delegate 0|1> <maxDays> <seeds> k=v ...
const [dg, maxD, seedsS, ...kv] = process.argv.slice(2);
for (const a of kv) { const [k, v] = a.split('='); (TUNE as any)[k] = v === 'true' ? true : v === 'false' ? false : Number(v); }
const out: string[] = [];
for (const seed of seedsS.split(',').map(Number)) {
  const sim = new Sim(new Terrain(seed), seed, 'h'); if (dg === '1') sim.setDelegate(true);
  const tpd = DAY_SECONDS / 0.1; let d = 1, end = -1; const trace: number[] = [];
  for (; d <= Number(maxD); d++) { for (let i = 0; i < tpd; i++) sim.advance(0.1, 1); if (d === 10 || d === 20 || d === 30) trace.push(sim.alive.length); if (sim.over) { end = d; break; } }
  out.push(`s${seed}:${end > 0 ? 'over@' + end : 'alive@' + (d - 1) + ' pop' + sim.alive.length + ' coin' + Math.round(sim.coin)}[${trace.join('/')}]`);
}
console.log(`dg=${dg} ${kv.join(' ')} ${out.join(' ')}`);
