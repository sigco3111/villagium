import { strict as assert } from 'node:assert';
import { Sim, DAY_SECONDS, type SaveData } from '../src/sim/sim';
import { buildingHTML } from '../src/dash';
import { Terrain } from '../src/gfx/terrain';
import { chronCategory, chronLine, chronMatches } from '../src/chronicle';
import { dashTab, TABS, trendRows, trendCsv, notableDays, drawDashCharts } from '../src/dashx';

const s = new Sim(new Terrain(1), 1, 'Dashboard test');
const historic = JSON.parse(JSON.stringify(s.save())) as SaveData;
delete historic.st; delete historic.hs; historic.simTime = 6 * DAY_SECONDS;
const old = new Sim(new Terrain(1), 1, 'Legacy save');
old.load(historic);
assert.equal(old.gameDay, 7);
assert.equal(old.stats.from, 7);
assert.deepEqual(old.hist, []);
assert.equal(old.residents.length, historic.residents.length);
assert.equal(old.buildings.length, historic.buildings.length);
assert.match(dashTab(old, 'ko', 'res', {fem: () => undefined}), /직전 일간 증감 –/);

s.setDelegate(true);
for (let t = 0; t < 45 * DAY_SECONDS * 10; t++) s.advance(0.1, 1);
assert.equal(s.over, false);
assert.ok(s.hist.length >= 40);
assert.ok(s.hist.every((r, i, a) => r.length === 18 && r.every(Number.isFinite) && (!i || a[i - 1][0] < r[0])));
assert.ok(s.stats.raids.length > 0);
assert.equal(s.stats.raids.length, (s.stats.ev.raidWin ?? 0) + (s.stats.ev.raidLoss ?? 0));
assert.ok(s.stats.raids.every((r) => r.food >= 0 && r.wood >= 0 && r.hit >= 0));
assert.ok(Math.abs(Object.values(s.stats.coin).reduce((a, v) => a + v, 0) - s.coin) < 1e-7);
assert.equal(s.stats.built, s.stats.ev.built);
const data = JSON.parse(JSON.stringify(s.save())) as SaveData;
assert.equal(data.v, 2);
const resumed = new Sim(new Terrain(1), 1, 'Resumed');
resumed.load(data);
assert.deepEqual(resumed.hist, data.hs);
assert.deepEqual(resumed.stats, s.stats);
assert.equal(resumed.plagueDeaths, s.plagueDeaths);
resumed.advance(0.1, 1);
assert.equal(resumed.hist.length, s.hist.length);
for (const lang of ['ko','en'] as const) for (const tab of TABS.slice(1)) assert.doesNotMatch(dashTab(resumed, lang, tab, {fem: (i) => i % 2 === 0}), /NaN|undefined/);
assert.equal(chronCategory('spec_teacher'), 'people');
assert.equal(chronCategory('raidLoss'), 'danger');
assert.match(chronLine({d: 23, k: 'plagueDeath', a: 2}, 'ko'), /역병/);
assert.match(chronLine({d: 23, k: 'raidDeath', a: 2}, 'en'), /in a raid/);
assert.doesNotMatch(chronLine({d: 23, k: 'died', a: 2}, 'en'), /defend|raid/);
assert.equal(chronCategory('gift0'), 'foreign');
assert.doesNotMatch(chronLine({d: 30, k: 'baby', a: 2, b: 3}, 'ko'), /\{[ab]\}| 3/);
console.log('Dashboard save migration, currency reconciliation, raid records, and bilingual rendering passed');

assert.deepEqual(trendRows([], 7), []);
assert.deepEqual(trendRows([[1], [4], [5], [11]], 7), [[5], [11]]);
assert.equal(trendRows(s.hist, 7).length, 7);
assert.equal(trendRows(s.hist, 360).length, s.hist.length);

const buildings = dashTab(resumed, 'ko', 'bld', {fem: () => undefined});
assert.match(buildings, /개별 완공 건물/);
for (const b of resumed.buildings) assert.match(buildings, new RegExp(`data-bld="${b.id}"`));

const csv = trendCsv(resumed.hist, 'ko');
assert.ok(csv.startsWith('\ufeff"게임 일차","인구"'));
const csvLines = csv.trimEnd().split('\r\n');
assert.equal(csvLines.length, resumed.hist.length + 1);
assert.equal(csvLines[1], resumed.hist[0].join(','));
assert.match(dashTab(old, 'en', 'stat', {fem: () => undefined}), /data-export="csv" disabled/);

const distressed = resumed.alive.find((r) => r.visitUntil === undefined)!;
distressed.hunger = 91;
assert.match(dashTab(resumed, 'en', 'pop', {fem: () => undefined}), new RegExp(`Hungry [0-9]+</b><div>.*?data-res="${distressed.id}"`));

resumed.nb = [39.98, 54.2, 52, 19.98, 60];
resumed.nbAid = 0;
const dip = () => dashTab(resumed, 'en', 'dip', {fem: () => undefined});
assert.match(dip(), /Goodwill too low/);
assert.match(dip(), /Risk · Needs 0.1 more/);
resumed.nb = [65, 61, 52, 21, 60];
assert.match(dip(), /Sellsword aid<\/span><b>Eligible/);
resumed.nbAid = resumed.time + DAY_SECONDS;
assert.match(dip(), /Sellsword aid<\/span><b>Cooldown: 1.0d/);

const ecology = dashTab(resumed, 'en', 'res', {fem: () => undefined});
assert.match(ecology, /Seasonal crop factor<\/span><b>[0-9]+%/);
assert.match(ecology, /Active stone deposits \/ total<\/span><b>[0-9]+\/[0-9]+/);
assert.match(ecology, /data-chart="wildlife" data-series="17:#e8d27a,16:#8fcf6a"/);

const danger = dashTab(s, 'en', 'thr', {fem: () => undefined});
assert.match(danger, /Defence win rate/);
assert.match(danger, new RegExp(`Damage across ${s.stats.raids.length} recorded raids`));
assert.match(danger, new RegExp(`Deaths ${s.stats.raids.reduce((a, r) => a + r.x, 0)}`));

const activities = dashTab(resumed, 'en', 'pop', {fem: () => undefined});
assert.match(activities, new RegExp(`Current activities \\(${resumed.alive.filter((r) => r.visitUntil === undefined).length}\\)`));
assert.match(activities, new RegExp(`${resumed.alive.filter((r) => r.visitUntil === undefined && !r.arrived).length} in transit`));

assert.deepEqual(notableDays([], 'ko'), []);
const nd = notableDays([[1, 5, 0, 0, 0, 0, 10, 50, 60, 0, 0, 0, 0, 0, 0, 0, 0, 0], [2, 9, 0, 0, 0, 0, 12, 55, 70, 0, 0, 0, 0, 0, 2, 1, 0, 0], [3, 7, 0, 0, 0, 0, 9, 45, 30, 0, 0, 0, 0, 0, 2, 4, 0, 0]], 'ko');
assert.deepEqual(nd, [['표본 최고 인구', '9명 · 2일차'], ['연속 표본 간 최다 출생', '2명 · 1–2일차 표본 사이'], ['연속 표본 간 최다 사망', '3명 · 2–3일차 표본 사이'], ['가장 밝았던 날', '70 · 2일차'], ['가장 가라앉은 날', '30 · 3일차']]);
assert.deepEqual(notableDays([[1, 5, 0, 0, 0, 0, 10, 50, 60, 0, 0, 0, 0, 0, 0, 0, 0, 0]], 'en').map((r) => r[1]), ['5 · day 1', 'No consecutive samples', 'No consecutive samples', '60 · day 1', '60 · day 1']);
const statKo = dashTab(resumed, 'ko', 'stat', {fem: () => undefined});
assert.match(statKo, /특별한 날/);
assert.match(statKo, /표본 최고 인구<\/span><b>[0-9]+명 · [0-9]+일차/);
assert.match(statKo, /최근 재해/);
assert.doesNotMatch(dashTab(old, 'ko', 'stat', {fem: () => undefined}), /특별한 날/);
console.log('Notable-days records and last-disaster rendering passed');

resumed.stats.raids = Array.from({ length: 12 }, (_, i) => ({ d: i + 1, k: i === 11 ? 'arson' : 'raid', n: 4, w: i % 2, x: 0, hit: 2, food: 2.2, wood: 0 }));
const raidLog = (allRaids: boolean) => dashTab(resumed, 'en', 'thr', { fem: () => undefined, allRaids });
assert.match(raidLog(false), /aria-expanded="false" aria-controls="raid-log-list">Show all 12 saved raids/);
assert.match(raidLog(false), /12d · Arson · Raiders 4<\/strong><span class="raid-result won">Held/);
assert.equal((raidLog(false).match(/class="raid-result /g) ?? []).length, 10);
assert.match(raidLog(true), /aria-expanded="true" aria-controls="raid-log-list">Show latest 10 only/);
assert.equal((raidLog(true).match(/class="raid-result /g) ?? []).length, 12);

const goals = () => dashTab(resumed, 'en', 'goal', { fem: () => undefined });
resumed.over = false;
resumed.quest = { k: 'stock', goal: 200, end: 60 };
resumed.res.food = 199.9;
assert.match(goals(), /Through day 60/);
assert.match(goals(), /199\/200/);
assert.match(goals(), /Needs 1 more food/);
assert.match(goals(), new RegExp(`${60 - resumed.gameDay} game days left`));
resumed.quest.end = resumed.gameDay;
assert.match(goals(), /Due today/);
resumed.quest.end--;
assert.match(goals(), /Past deadline; awaiting review/);
resumed.res.food = 200;
assert.match(goals(), /Target met now/);

resumed.quest = null;
resumed.qNext = resumed.gameDay + 2;
assert.match(goals(), new RegExp(`Next goal no earlier than day ${resumed.qNext}`));
resumed.over = true;
assert.match(goals(), /Village ended/);

const firstSample = [1, 5, 0, 0, 0, 0, 10, 50, 60, 0, 0, 0, 0, 0, 0, 0, 0, 0];
const gapSample = [...firstSample]; gapSample[0] = 5; gapSample[14] = 9;
const nextSample = [...gapSample]; nextSample[0] = 6; nextSample[14] = 10;
assert.deepEqual(notableDays([firstSample, gapSample, nextSample], 'en').slice(1, 3), [['Most births between samples', '1 · between days 5 and 6'], ['Most deaths between samples', 'No recorded change']]);

const calls: string[] = [];
const ctx = Object.fromEntries(['clearRect','fillText','beginPath','stroke','fill','moveTo','lineTo','arc'].map(k => [k, () => calls.push(k)]));
const rangeText = {textContent: ''};
const summary = {textContent: '', nextElementSibling: {children: [{querySelector: () => rangeText}]}};
const root = {querySelectorAll: () => [{getContext: () => ctx, width: 320, height: 110, dataset: {series: '1:#ccc'}, nextElementSibling: summary}]};
resumed.hist = [firstSample, gapSample, nextSample];
drawDashCharts(root as unknown as HTMLElement, resumed, 'en', 7);
assert.equal(summary.textContent, 'D1 → D6 · 3 of 6 days recorded');
assert.equal(calls.filter(k => k === 'lineTo').length, 6); // five grid lines, one real segment
assert.equal(calls.filter(k => k === 'arc').length, 1); // isolated first sample
gapSample[1] = 12;
nextSample[1] = 7;
drawDashCharts(root as unknown as HTMLElement, resumed, 'en', 7);
assert.equal(rangeText.textContent, '5 → 7 · min 5 / max 12');
drawDashCharts(root as unknown as HTMLElement, resumed, 'ko', 7);
assert.equal(rangeText.textContent, '5 → 7 · 최저 5 / 최고 12');
resumed.hist = [nextSample];
drawDashCharts(root as unknown as HTMLElement, resumed, 'en', 7);
assert.equal(rangeText.textContent, '7');
resumed.hist = [];
drawDashCharts(root as unknown as HTMLElement, resumed, 'en', 7);
assert.equal(rangeText.textContent, '');


const sampleBeforeGap = [...firstSample]; sampleBeforeGap[2] = 100; sampleBeforeGap[6] = 10;
const sampleAfterGap = [...gapSample]; sampleAfterGap[2] = 40; sampleAfterGap[6] = 5;
resumed.hist = [sampleBeforeGap, sampleAfterGap];
resumed.res.food = 40;
const stock = () => dashTab(resumed, 'en', 'res', {fem: () => undefined});
assert.match(stock(), new RegExp(`40/${resumed.cap()}`));
assert.match(stock(), new RegExp(`Storage headroom ${resumed.cap() - 40}`));
assert.match(stock(), /Last daily change – · Time to zero \(est\.\) –/);
assert.match(dashTab(resumed, 'en', 'eco', {fem: () => undefined}), /Last daily change<\/span><b>–/);
sampleAfterGap[0] = 2;
assert.match(stock(), /Last daily change -60 · Time to zero \(est\.\) 0.7d/);
assert.match(stock(), new RegExp(`Base 80 \\+ ${resumed.count('store')} finished storehouses × 120 \\+ ${resumed.count('market')} finished markets × 50 = ${resumed.cap()}`));
assert.match(stock(), new RegExp(`Tools<\\/span>.*?<em>[0-9.]+/${resumed.cap()}<\\/em>`));
assert.match(dashTab(resumed, 'en', 'pop', {fem: () => undefined}), new RegExp(`data-res="${distressed.id}"[^>]*>[^<]*<small>[^<]*<br>Hunger 91/100`));

const trading = new Sim(new Terrain(2), 2, 'Trade quote test');
assert.match(dashTab(trading, 'en', 'eco', {fem: () => undefined}), /Available when a market is finished/);
trading.buildings.push({id: 99, kind: 'market', x: 0, z: 0, ry: 0, progress: 1, users: []});
trading.res.food = 10; trading.res.stone = trading.cap(); trading.res.wood = 100; trading.coin = 100;
trading.rep = 63;
const sellStone = trading.sellPrice('stone'), buyFood = trading.buyPrice('food');
const rates = dashTab(trading, 'en', 'eco', {fem: () => undefined});
assert.ok(rates.includes(`Stone</span><b>Sell ${sellStone.toFixed(2)}</b>`));
assert.ok(rates.includes(`Buy ${buyFood.toFixed(2)}`));
trading.stepTrade();
assert.ok(Math.abs((trading.stats.coin.sales ?? 0) / (trading.cap() - trading.res.stone) - sellStone) < 1e-8);
assert.ok(Math.abs(-(trading.stats.coin.buy ?? 0) / (trading.res.food - 10) - buyFood) < 1e-8);

assert.equal(chronMatches({d: 18, k: 'raidWin'}, 'ko', '１８일차'), true);
assert.equal(chronMatches({d: 118, k: 'raidWin'}, 'ko', '18'), false);
assert.equal(chronMatches({d: 18, k: 'raidWin'}, 'en', ' DAY  18 '), true);
assert.equal(chronMatches({d: 18, k: 'raidDeath', a: 1}, 'en', 'IN  A RAID'), true);

const housed = trading.alive.find(r => r.visitUntil === undefined)!;
const house = trading.buildings.find(b => b.kind === 'house' && b.progress >= 1)!;
assert.ok(house);
for (const r of trading.alive) r.home = 0;
housed.home = house.id;
trading.buildings.push({id: 100, kind: 'house', x: 0, z: 0, ry: 0, progress: .5, users: []});
const housingDash = dashTab(trading, 'en', 'bld', {fem: () => undefined});
assert.match(housingDash, new RegExp(`Open beds in finished homes</span><b>${trading.count('house') * 2 - 1}<`));
assert.match(housingDash, /Beds in homes under construction<\/span><b>2</);

assert.doesNotMatch(dashTab(s, 'en', 'eco', {fem: () => undefined}), /Balance not covered by ledger/);
const oldLedger = dashTab(trading, 'en', 'eco', {fem: () => undefined});
assert.match(oldLedger, /Recorded net change/);
assert.match(oldLedger, /Balance not covered by ledger<\/span><b>\+100/);

trading.raid.stage = 'warn';
assert.equal(trading.currentRaidImpact, null);
assert.doesNotMatch(dashTab(trading, 'en', 'thr', {fem: () => undefined}), /Current raid damage/);
trading.raid.stage = 'attack';
assert.deepEqual(trading.currentRaidImpact, {hit:0, food:0, wood:0});
assert.match(dashTab(trading, 'en', 'thr', {fem: () => undefined}), /Current raid damage<\/h4>.*Hits 0/);

const stockVillage = new Sim(new Terrain(1), 1, 'Building panel');
const newStore = {id: 999, kind: 'store', x: 0, z: 0, ry: 0, progress: 0.4, users: []} as const;
const store = {...newStore, users: []};
stockVillage.buildings.push(store);
const baseCap = stockVillage.cap();
assert.match(buildingHTML(stockVillage, store, 'ko'), /<h3>창고 #999<\/h3>/);
assert.doesNotMatch(buildingHTML(stockVillage, store, 'ko'), /마을 전체 재고/);
store.progress = 1;
assert.equal(stockVillage.cap() - baseCap, 120);
stockVillage.res.tools = 42;
const storePanel = buildingHTML(stockVillage, store, 'en');
assert.match(storePanel, /Storage cap \+120 per resource/);
assert.match(storePanel, /Village stock \/ cap per resource/);
assert.ok(storePanel.includes(`Tools 42/${stockVillage.cap()}`));

const peopleVillage = new Sim(new Terrain(1), 1, 'Population panel');
assert.equal(peopleVillage.alive.length, 4);
[0, 19.6, 39.49, 100].forEach((mood, i) => { peopleVillage.alive[i].mood = mood; });
peopleVillage.residents.push({...peopleVillage.alive[0], id: 4, visitUntil: DAY_SECONDS, mood: 100});
const peoplePanel = dashTab(peopleVillage, 'en', 'pop', {fem: () => undefined});
assert.match(peoplePanel, /Age and sex \(4\)/);
assert.match(peoplePanel, /Visitors \(not in population\)<\/span><b>1/);
assert.match(peoplePanel, /Median mood<\/span><b>30\/100/);
for (const [bucket, n] of [['0–19', 1], ['20–39', 2], ['40–59', 0], ['60–79', 0], ['80–100', 1]] as const) {
  assert.match(peoplePanel, new RegExp(`${bucket}</span><i><u[^>]+></u></i><em>${n}</em>`));
}
peopleVillage.residents.forEach((r) => { r.gone = true; });
assert.match(dashTab(peopleVillage, 'en', 'pop', {fem: () => undefined}), /Median mood<\/span><b>–/);

const marketRules = dashTab(trading, 'en', 'eco', {fem: () => undefined});
assert.match(marketRules, /Above 85% of cap → sell down to 70%/);
assert.match(marketRules, /Food below 20 or wood below 15 · at least 8 coin/);
assert.match(marketRules, /Buys up to 40 units per resource/);
assert.doesNotMatch(dashTab(stockVillage, 'en', 'eco', {fem: () => undefined}), /Auto-buy rule/);
