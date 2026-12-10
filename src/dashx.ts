import { AUTO_TRADE, CAP, STORAGE_CAP, COIN_KEYS, DAY_SECONDS, FARM_SEASON, NB_INFO, TIER_POP, MERC_COST, GIFT_COST, Sim, type Bld } from './sim/sim';
import { NAMES, ROLE_LABEL, t, Lang } from './i18n';

export const TABS = ['ov', 'pop', 'res', 'bld', 'thr', 'dip', 'eco', 'goal', 'stat'] as const;
export type Tab = (typeof TABS)[number];
const TAB_L: Record<Tab, [string, string]> = { ov: ['개요', 'Overview'], pop: ['인구', 'People'], res: ['자원', 'Stock'], bld: ['건물', 'Build'], thr: ['위협', 'Threats'], dip: ['외교', 'Diplomacy'], eco: ['경제', 'Economy'], goal: ['목표', 'Goals'], stat: ['통계', 'Stats'] };
export const tabBar = (tab: Tab, lang: Lang) => `<div class="tabs">${TABS.map((k) => `<button data-tab="${k}" aria-pressed="${k === tab}">${TAB_L[k][lang === 'ko' ? 0 : 1]}</button>`).join('')}</div>`;

const bar = (label: string, v: number, col = 'var(--brass)', val = '') => `<div class="bar"><span>${label}</span><i><u style="width:${Math.max(0, Math.min(100, Math.round(v)))}%;background:${col}"></u></i><em>${val}</em></div>`;
const row = (a: string, b: string) => `<div class="kv"><span>${a}</span><b>${b}</b></div>`;
const chips = (xs: string[]) => `<div class="chips">${xs.map((x) => `<b class="chip">${x}</b>`).join('')}</div>`;
export const TREND_RANGES = [7, 30, 90, 360] as const;
export type TrendRange = (typeof TREND_RANGES)[number];
export function trendRows(history: number[][], days: TrendRange) {
  const last = history[history.length - 1];
  return last ? history.filter((r) => r[0] > last[0] - days) : [];
}
/** Numeric rows only; field order matches Sim.hist, without making up missing dates. */
export function trendCsv(history: number[][], lang: Lang): string {
  const neighbor = NB_INFO.map((n) => lang === 'ko' ? `${n.ko} 우호도` : `${n.en} goodwill`);
  const headers = lang === 'ko'
    ? ['게임 일차', '인구', '식량', '목재', '석재', '도구', '금화', '평판', '평균 기분', ...neighbor, '누적 출생', '누적 사망', '가축', '사슴']
    : ['Game day', 'Population', 'Food', 'Wood', 'Stone', 'Tools', 'Coin', 'Reputation', 'Average mood', ...neighbor, 'Recorded births', 'Recorded deaths', 'Herd', 'Deer'];
  const quoted = headers.map((h) => `"${h.replace(/"/g, '""')}"`).join(',');
  return '\ufeff' + [quoted, ...history.map((r) => headers.map((_, i) => Number.isFinite(r[i]) ? String(r[i]) : '').join(',')), ''].join('\r\n');
}
const chart = (id: string, series: string, legend: [string, string][]) => `<canvas class="dcx" data-chart="${id}" data-series="${series}" width="320" height="110" aria-hidden="true"></canvas><div class="dcx-summary"></div><div class="legend">${legend.map(([c, n]) => `<div class="trend-series"><span class="trend-name"><span style="color:${c}" aria-hidden="true">■</span> ${n}</span><span class="trend-values"></span></div>`).join('')}</div>`;
/** Records from daily snapshots. Birth/death counts compare consecutive snapshots, not exact event dates. */
export function notableDays(history: number[][], lang: Lang): [string, string][] {
  const k = lang === 'ko', day = (n: number) => (k ? `${n}일차` : `day ${n}`);
  if (!history.length) return [];
  const maxAt = (i: number) => history.reduce((a, r) => (r[i] > a[i] ? r : a));
  const minAt = (i: number) => history.reduce((a, r) => (r[i] < a[i] ? r : a));
  const maxDelta = (i: number) => {
    let v = 0, d = 0, pairs = 0;
    for (let n = 1; n < history.length; n++) {
      const a = history[n - 1], b = history[n];
      if (b[0] !== a[0] + 1 || !Number.isFinite(a[i]) || !Number.isFinite(b[i]) || b[i] < a[i]) continue;
      pairs++;
      const x = b[i] - a[i];
      if (x > v) { v = x; d = b[0]; }
    }
    return {v, d, pairs};
  };
  const peak = maxAt(1), moodHi = maxAt(8), moodLo = minAt(8), born = maxDelta(14), died = maxDelta(15);
  const span = (n: number) => k ? `${n - 1}–${n}일차 표본 사이` : `between days ${n - 1} and ${n}`;
  const interval = ({v, d, pairs}: ReturnType<typeof maxDelta>) => v ? `${v}${k ? '명' : ''} · ${span(d)}` : pairs ? (k ? '기록된 변화 없음' : 'No recorded change') : (k ? '연속 기록 부족' : 'No consecutive samples');
  const out: [string, string][] = [[k ? '표본 최고 인구' : 'Highest sampled population', `${peak[1]}${k ? '명' : ''} · ${day(peak[0])}`]];
  out.push([k ? '연속 표본 간 최다 출생' : 'Most births between samples', interval(born)]);
  out.push([k ? '연속 표본 간 최다 사망' : 'Most deaths between samples', interval(died)]);
  out.push([k ? '가장 밝았던 날' : 'Brightest mood', `${moodHi[8]} · ${day(moodHi[0])}`]);
  out.push([k ? '가장 가라앉은 날' : 'Lowest mood', `${moodLo[8]} · ${day(moodLo[0])}`]);
  return out;
}
const DIS_L: Record<string, [string, string]> = { fire: ['화재', 'Fire'], drought: ['가뭄', 'Drought'], cold: ['혹한', 'Cold snap'], plague: ['역병', 'Plague'], blight: ['병충해', 'Blight'] };
export const trendControls = (lang: Lang, range: TrendRange) => `<div class="trend-ranges" role="group" aria-label="${lang === 'ko' ? '추이 기간' : 'Trend window'}"><span>${lang === 'ko' ? '추이 기간' : 'Trend window'}</span>${TREND_RANGES.map((n) => `<button data-range="${n}" aria-pressed="${n === range}">${n}${lang === 'ko' ? '일' : 'd'}</button>`).join('')}</div>`;
const moodCol = (v: number) => (v > 60 ? '#7ab36a' : v > 35 ? '#c8a050' : '#c8625a');
const dayU = (k: boolean) => (k ? '일' : 'd');

type Ui = { fem: (id: number) => boolean | undefined; allRaids?: boolean };

export function dashTab(sim: Sim, lang: Lang, tab: Tab, ui: Ui): string {
  const k = lang === 'ko', d = t(lang), L = (a: string, b: string) => (k ? a : b);
  const al = sim.alive.filter((r) => r.visitUntil === undefined), H = sim.hist, last = H[H.length - 1], prev = H[H.length - 2];
  const rl = (r: string) => (ROLE_LABEL[lang] as Record<string, string>)[r] ?? r;
  const delta = (i: number) => last && prev && last[0] === prev[0] + 1 && Number.isFinite(last[i]) && Number.isFinite(prev[i]) ? last[i] - prev[i] : undefined;
  const sg = (v: number | undefined) => v === undefined ? '–' : (v > 0 ? '+' : '') + Math.round(v * 10) / 10;
  const since = `<div class="hint">${L(`기록 시작: ${sim.stats.from}일차`, `Tracking since day ${sim.stats.from}`)}</div>`;
  if (tab === 'pop') {
    const kids = al.filter((r) => r.role === 'child').length, eld = al.filter((r) => r.role === 'elder').length, adults = al.length - kids - eld;
    let f = 0, m = 0; for (const r of al) { const x = ui.fem(r.id); if (x === true) f++; else if (x === false) m++; }
    const roles: Record<string, number> = {}; al.forEach((r) => { roles[r.role] = (roles[r.role] ?? 0) + 1; });
    const mx = Math.max(1, ...Object.values(roles));
    const mb = [0, 0, 0, 0, 0];
    al.forEach((r) => { mb[Math.max(0, Math.min(4, Math.floor(Math.round(r.mood) / 20)))]++; });
    const visitors = sim.alive.length - al.length;
    const riskGroups = [
      { title: L('환자', 'Sick'), detail: (r: (typeof al)[number]) => L(`남은 질병 수치 ${r.sick ?? 0}`, `Remaining illness counter ${r.sick ?? 0}`), test: (r: (typeof al)[number]) => !!r.sick, score: (r: (typeof al)[number]) => r.sick ?? 0 },
      { title: L('부상', 'Hurt'), detail: (r: (typeof al)[number]) => L(`체력 ${Math.floor(r.hp ?? 100)}/100`, `HP ${Math.floor(r.hp ?? 100)}/100`), test: (r: (typeof al)[number]) => (r.hp ?? 100) < 60, score: (r: (typeof al)[number]) => 100 - (r.hp ?? 100) },
      { title: L('배고픔', 'Hungry'), detail: (r: (typeof al)[number]) => L(`배고픔 ${Math.ceil(r.hunger)}/100`, `Hunger ${Math.ceil(r.hunger)}/100`), test: (r: (typeof al)[number]) => r.hunger > 70, score: (r: (typeof al)[number]) => r.hunger },
      { title: L('지침', 'Tired'), detail: (r: (typeof al)[number]) => L(`기력 ${Math.floor(r.energy)}/100`, `Energy ${Math.floor(r.energy)}/100`), test: (r: (typeof al)[number]) => r.energy < 25, score: (r: (typeof al)[number]) => 100 - r.energy },
      { title: L('불만', 'Unhappy'), detail: (r: (typeof al)[number]) => L(`불만 ${Math.ceil(r.discontent)}/100`, `Discontent ${Math.ceil(r.discontent)}/100`), test: (r: (typeof al)[number]) => r.discontent > 50, score: (r: (typeof al)[number]) => r.discontent },
      { title: L('집 없음', 'Homeless'), detail: () => '', test: (r: (typeof al)[number]) => r.home === 0 && r.role !== 'child', score: (_r: (typeof al)[number]) => 0 },
    ].map(({ title, test, score, detail }) => ({title, detail, residents: al.filter(test).sort((a,b) => score(b) - score(a) || a.id - b.id)}));
    const person = (r: (typeof al)[number], detail = '') => `<button class="dash-person" data-res="${r.id}">${NAMES[lang][r.nameIdx]}<small>${rl(r.role)} #${r.id}${detail ? `<br>${detail}` : ''}</small></button>`;
    const watch = riskGroups.filter((g) => g.residents.length).map(({title, residents, detail}) => `<div class="dash-watch"><b>${title} ${residents.length}</b><div>${residents.slice(0, 6).map((r) => person(r, detail(r))).join('')}${residents.length > 6 ? `<span class="sub">${L(`외 ${residents.length - 6}명`, `+${residents.length - 6} more`)}</span>` : ''}</div></div>`).join('');
    const activity = new Map<(typeof al)[number]['act'], number>();
    for (const r of al) activity.set(r.act, (activity.get(r.act) ?? 0) + 1);
    const moving = al.filter((r) => !r.arrived).length;
    const activityRows = [...activity.entries()].sort((a, b) => b[1] - a[1]).map(([act, n]) => bar(d.acts[act], n / Math.max(1, al.length) * 100, '#9fb4c8', String(n))).join('');
    const days = al.length ? Math.round(al.reduce((a, r) => a + Math.max(1, sim.gameDay - (r.since ?? 1) + 1), 0) / al.length) : 0;
    const sorted = al.slice().sort((a, b) => a.mood - b.mood);
    const mid = Math.floor(sorted.length / 2);
    const median = sorted.length ? (sorted[mid].mood + sorted[Math.floor((sorted.length - 1) / 2)].mood) / 2 : null;
    const list = (xs: typeof al) => xs.map((r) => `<button class="dash-person" data-res="${r.id}">${NAMES[lang][r.nameIdx]}</button> ${rl(r.role)} ${Math.round(r.mood)}`).join(' · ');
    return `<h4>${L('연령·성별', 'Age and sex')} (${al.length})</h4>` + bar(L('아이', 'Children'), (kids / Math.max(1, al.length)) * 100, '#8fcf6a', String(kids)) + bar(L('성인', 'Adults'), (adults / Math.max(1, al.length)) * 100, '#e8d27a', String(adults)) + bar(L('어르신', 'Elders'), (eld / Math.max(1, al.length)) * 100, '#9fb4c8', String(eld)) + bar(L('여성', 'Female'), (f / Math.max(1, al.length)) * 100, '#d86a9a', String(f)) + bar(L('남성', 'Male'), (m / Math.max(1, al.length)) * 100, '#6a9ad8', String(m)) + (al.length > f + m ? row(L('집계 중', 'Not counted yet'), String(al.length - f - m)) : '') +
      row(L('현재 방문객 (인구 제외)', 'Visitors (not in population)'), String(visitors)) + row(L('평균 거주 기간', 'Avg time here'), al.length ? days + dayU(k) : '–') + row(L('태어남 / 사망 / 떠남', 'Born / died / left'), `${sim.stats.born} / ${sim.stats.died} / ${sim.stats.left}`) + since +
      `<h4>${L('기분 분포', 'Mood spread')}</h4>` + row(L('기분 중앙값', 'Median mood'), median === null ? '–' : `${Math.round(median)}/100`) + mb.map((n, i) => bar(`${i * 20}–${i === 4 ? 100 : i * 20 + 19}`, (n / Math.max(1, al.length)) * 100, moodCol(i * 20 + 10), String(n))).join('') +
      `<h4>${L('건강·상태', 'Health')}</h4>` + chips(riskGroups.map(({title, residents}) => `${title} ${residents.length}`)) + (watch ? `<div class="hint">${L('상태별로 최대 6명까지 표시합니다. 여러 상태에 해당하면 중복으로 표시될 수 있습니다.', 'Shows up to six per condition. A resident may appear in several groups.')}</div>${watch}` : `<div class="hint">${L('현재 표시할 주민이 없습니다.', 'No residents meet these conditions.')}</div>`) +
      `<h4>${L('지금 하는 일', 'Current activities')} (${al.length})</h4>` + (activityRows || `<div class="sub">${L('남아 있는 주민이 없습니다.', 'No residents remain.')}</div>`) +
      (al.length ? `<div class="hint">${L(`이동 중 ${moving}명. 목적지로 가는 주민은 도착 후 할 일에 포함합니다.`, `${moving} in transit. Travelling residents count toward their intended activity.`)}</div>` : '') +
      `<h4>${L('직업', 'Jobs')} (${Object.keys(roles).length})</h4>` + Object.entries(roles).sort((a, b) => b[1] - a[1]).map(([r, n]) => bar(rl(r), (n / mx) * 100, 'var(--brass)', String(n))).join('') +
      `<h4>${L('인구 추이', 'Population over time')}</h4>` + chart('pop', '1:#8fcf6a,14:#e8d27a,15:#c8625a', [['#8fcf6a', L('인구', 'Pop')], ['#e8d27a', L('누적 출생', 'Births')], ['#c8625a', L('누적 사망', 'Deaths')]]) +
      (sorted.length ? `<h4>${L('기분이 낮은 주민', 'Lowest mood')}</h4><div class="why">${list(sorted.slice(0, 5))}</div><h4>${L('기분이 높은 주민', 'Highest mood')}</h4><div class="why">${list(sorted.slice(-5).reverse())}</div>` : '');
  }
  if (tab === 'res') {
    const cap = sim.cap(), R = sim.res;
    const stores = sim.count('store'), markets = sim.count('market');
    const one = (name: string, v: number, i: number, col?: string) => {
      const change = delta(i);
      const runway = v <= 0 ? `0${dayU(k)}` : change === undefined || change >= 0 ? '–' : `${(v / -change).toFixed(1)}${dayU(k)}`;
      const shown = Math.round(v * 10) / 10;
      const headroom = col ? `<div class="sub">${L('남은 저장 여유', 'Storage headroom')} ${Math.max(0, Math.round((cap - shown) * 10) / 10)}</div>` : '';
      return (col ? bar(name, v / cap * 100, col, `${shown}/${cap}`) : row(name, String(Math.round(v)))) + headroom + `<div class="why">${L('직전 일간 증감', 'Last daily change')} ${sg(change)} · ${L('고갈까지(추정)', 'Time to zero (est.)')} ${runway}</div>`;
    };
    const trees = sim.eco.filter((n) => n.kind === 'tree');
    const mature = trees.filter((n) => n.v >= 1).length;
    const growing = trees.filter((n) => n.v >= 0 && n.v < 1).length;
    const nodes = (kind: 'rock' | 'bush') => sim.eco.filter((n) => n.kind === kind);
    const geology = nodes('rock'), forage = nodes('bush');
    const available = (ns: typeof geology) => ns.filter((n) => !n.ex && n.v > 0).length;
    const weather = sim.weather === 'clear' ? L('맑음', 'Clear') : d.weather[sim.weather];
    const fauna = chart('wildlife', '17:#e8d27a,16:#8fcf6a', [['#e8d27a', L('사슴', 'Deer')], ['#8fcf6a', L('가축', 'Herd')]]);
    return `<h4>${L('재고 · 자원별 창고 한도', 'Stock · Cap per resource')}</h4><div class="hint">${L(`기본 ${STORAGE_CAP.base} + 완공 창고 ${stores}곳 × ${STORAGE_CAP.store} + 완공 장터 ${markets}곳 × ${STORAGE_CAP.market} = ${cap}`, `Base ${STORAGE_CAP.base} + ${stores} finished storehouses × ${STORAGE_CAP.store} + ${markets} finished markets × ${STORAGE_CAP.market} = ${cap}`)}</div>` + one(d.res.food, R.food, 2, '#e8d27a') + one(d.res.wood, R.wood, 3, '#c98f5a') + one(d.res.stone, R.stone, 4, '#9fb4c8') + one(d.res.tools, R.tools, 5, '#8fcf6a') + one(L('금화', 'Coin'), sim.coin, 6) +
      `<div class="hint">${L('연속된 최근 두 표본으로 비교합니다. 날짜가 건너뛰면 증감과 고갈 추정을 표시하지 않습니다.', 'Compares the latest two samples only when they are on consecutive days. Changes and depletion estimates are omitted across gaps.')}</div>` +
      `<h4>${L('자원 추이', 'Stock over time')}</h4>` + chart('res', '2:#e8d27a,3:#c98f5a,4:#9fb4c8,5:#8fcf6a', [['#e8d27a', d.res.food], ['#c98f5a', d.res.wood], ['#9fb4c8', d.res.stone], ['#8fcf6a', d.res.tools]]) +
      `<h4>${L('생태와 계절', 'Ecology and season')}</h4>` + row(L('날씨', 'Weather'), `${d.seasons[sim.season]} · ${weather}`) + row(L('농사 계절 계수', 'Seasonal crop factor'), `${Math.round(FARM_SEASON[sim.season] * 100)}%`) +
      row(L('성숙한 나무 / 시작 대비', 'Mature trees / vs. start'), `${mature} / ${Math.round(mature / sim.treeBase * 100)}%`) + row(L('자라는 나무', 'Growing trees'), String(growing)) + row(L('활성 돌무더기 / 전체', 'Active stone deposits / total'), `${available(geology)}/${geology.length}`) + row(L('활성 덤불 / 전체', 'Active forage bushes / total'), `${available(forage)}/${forage.length}`) +
      row(L('사슴 / 가축', 'Deer / herd'), `${sim.game} / ${sim.herd}`) + row(L('겨울 늑대', 'Winter wolves'), String(sim.wolves)) + fauna +
      `<div class="hint">${L('농사 계수는 계절 영향만 표시합니다. 비·가뭄·병충해의 영향은 별도입니다.', 'The crop factor covers the season only. Rain, drought and blight affect output separately.')}</div>` +
      `<h4>${L('시장 시세', 'Market prices')}</h4>` + (sim.count('market') > 0 ? chips([`${d.res.food} ${sim.price('food').toFixed(2)}`, `${d.res.wood} ${sim.price('wood').toFixed(2)}`, `${d.res.stone} ${sim.price('stone').toFixed(2)}`]) : `<div class="sub">${L('시장이 없습니다', 'No market yet')}</div>`) +
      `<h4>${L('일일 생산 추정(전문 직업)', 'Daily output (trades, est.)')}</h4>` + chips(prodChips(sim, lang));
  }
  if (tab === 'bld') {
    const kinds = new Map<Bld['kind'], { buildings: Bld[]; users: number }>();
    const sites: Bld[] = [];
    const assigned = new Map<number, number>();
    for (const r of al) {
      if (r.target && r.arrived && r.act !== 'sleep') assigned.set(r.target, (assigned.get(r.target) ?? 0) + 1);
    }
    for (const b of sim.buildings) {
      if (b.progress < 1) { sites.push(b); continue; }
      const group = kinds.get(b.kind) ?? {buildings: [], users: 0};
      group.buildings.push(b);
      group.users += assigned.get(b.id) ?? 0;
      kinds.set(b.kind, group);
    }
    const houses = kinds.get('house'), homeCount = new Map<number, number>();
    const completedHomeIds = new Set(houses?.buildings.map((b) => b.id));
    for (const r of al) if (completedHomeIds.has(r.home)) homeCount.set(r.home, (homeCount.get(r.home) ?? 0) + 1);
    const occ = [...homeCount.values()].reduce((a, v) => a + v, 0);
    const finished = [...kinds.values()].reduce((n, group) => n + group.buildings.length, 0);
    const housing = (houses?.buildings.length ?? 0) * CAP.house;
    const housingInProgress = sites.filter((b) => b.kind === 'house').length * CAP.house;
    if (houses) houses.users = occ;
    const building = (b: Bld, note = '') => `<button class="dash-building" data-bld="${b.id}">${d.kinds[b.kind]} #${b.id}${note ? `<small>${note}</small>` : ''}</button>`;
    const buildingLabel = (b: Bld) => b.kind === 'house' ? `${homeCount.get(b.id) ?? 0}/${CAP.house}` : CAP[b.kind] > 0 ? `${assigned.get(b.id) ?? 0}/${CAP[b.kind]}` : '';
    return `<h4>${L('건물 현황', 'Buildings')}</h4>` + row(L('완공 / 공사 중', 'Finished / under construction'), `${finished} / ${sites.length}`) + [...kinds].map(([kind, group]) => {
      const count = group.buildings.length, capacity = CAP[kind] * count;
      return bar(`${d.kinds[kind]} ×${count}`, capacity ? (group.users / capacity) * 100 : 0, '#c8a050', capacity ? `${group.users}/${capacity}` : '');
    }).join('') +
      row(L('주거 수용', 'Housing'), `${occ}/${housing}`) + row(L('완공 주택 빈자리', 'Open beds in finished homes'), String(Math.max(0, housing - occ))) + row(L('공사 중 주택의 예정 정원', 'Beds in homes under construction'), String(housingInProgress)) + row(L('집 없는 주민', 'Homeless'), String(al.filter((r) => !completedHomeIds.has(r.home) && r.role !== 'child').length)) + row(L('복구가 필요한 피해 점수', 'Damage needing repair'), String(sim.damaged)) + row(L('불타는 지점', 'Fire sites'), String(sim.fires.length)) +
      row(L('마을 단계', 'Tier'), d.tiers[sim.tier]) + row(L('마을 공사 횟수', 'Village works'), String(sim.works)) +
      `<h4>${L('공사 중', 'Under construction')} (${sites.length})</h4><div class="dash-building-grid">${sites.map((b) => building(b, `${Math.round(b.progress * 100)}%`)).join('') || L('없음', 'none')}</div>` +
      `<h4>${L('개별 완공 건물', 'Finished buildings')}</h4><div class="hint">${L('건물을 누르면 상세 정보가 열립니다. 숫자는 현재 거주·방문 인원 / 정원입니다.', 'Open a building to see details. Counts show residents or people present / capacity.')}</div>` + [...kinds].map(([kind, {buildings}]) => `<div class="dash-building-kind">${d.kinds[kind]} ×${buildings.length}</div><div class="dash-building-grid">${buildings.map((b) => building(b, buildingLabel(b))).join('')}</div>`).join('') +
      `<h4>${L('방어 시설', 'Defences')}</h4>` + chips([`${L('훈련', 'Drill')} ${sim.drill}/5`, `${L('방책', 'Fort')} ${sim.fort}/5`, `${L('망루', 'Towers')} ${sim.count('tower')}`, `${L('경비', 'Guards')} ${al.filter((r) => r.role === 'guard').length}`]);
  }
  if (tab === 'thr') {
    const left = sim.nextRaid - sim.time, st = sim.stats, won = st.ev.raidWin ?? 0, lost = st.ev.raidLoss ?? 0;
    const raids = st.raids, recent = raids[raids.length - 1], activeImpact = sim.currentRaidImpact;
    const listedRaids = (ui.allRaids ? raids : raids.slice(-10)).slice().reverse();
    const damage = raids.reduce((a, r) => ({deaths: a.deaths + r.x, hits: a.hits + r.hit, food: a.food + r.food, wood: a.wood + r.wood}), {deaths: 0, hits: 0, food: 0, wood: 0});
    const seen = won + lost;
    const kindL = (x: string) => (x === 'thief' ? L('도둑', 'Thieves') : x === 'arson' ? L('방화', 'Arson') : L('약탈', 'Raid'));
    const disL = (x: string) => ({ fire: L('화재', 'Fire'), drought: L('가뭄', 'Drought'), cold: L('혹한', 'Cold'), plague: L('역병', 'Plague'), blight: L('병충해', 'Blight') } as Record<string, string>)[x] ?? x;
    return `<h4>${L('현재', 'Now')}</h4>` + chips([`${L('위협 단계', 'Threat lv')} ${1 + Math.floor(sim.esc() * 2.5)}`, `${L('공포', 'Fear')} ${sim.fear.toFixed(1)}`, sim.raid.stage === 'none' ? `${L('다음 습격', 'Next raid')} ${left > 0 ? (left / DAY_SECONDS).toFixed(1) + dayU(k) : '?'}` : sim.raid.stage === 'warn' ? `${L('습격까지 게임 시간', 'Attack in (game time)')} ${(sim.raid.t * 24 / DAY_SECONDS).toFixed(1)}${L('시간', 'h')} · ${sim.raid.size}${L('명', '')}` : `${L('습격 진행', 'Raid')} ${sim.raid.raiders.filter((r) => r.state === 'in').length}${L('명', '')}`, `${L('병자', 'Sick')} ${sim.sickCount}`, sim.raid.stage !== 'none' ? `${L('이번 습격 사망', 'Deaths this raid')} ${sim.raidDeaths}` : '', sim.drought > 0 ? L('가뭄 중', 'Drought') : '', sim.cold > 0 ? L('혹한 중', 'Cold') : '', sim.blight > 0 ? L('병충해 중', 'Blight') : ''].filter(Boolean)) +
      (activeImpact ? `<h4>${L('진행 중인 습격 피해', 'Current raid damage')}</h4>` + chips([`${L('타격', 'Hits')} ${activeImpact.hit}`, `${d.res.food} −${Math.round(activeImpact.food)}`, `${d.res.wood} −${Math.round(activeImpact.wood)}`]) : '') +
      row(L('방어(훈련/방책/용병)', 'Defence (drill/fort/mercs)'), `${sim.drill}/5 · ${sim.fort}/5 · ${sim.merc ? L('고용됨', 'hired') : L('없음', 'none')}`) + row(L('습격 기록', 'Raids'), `${won + lost} (${L('승리', 'wins')} ${won}, ${L('패배', 'losses')} ${lost})`) +
      (seen ? row(L('방어 성공률', 'Defence win rate'), `${Math.round(won / seen * 100)}% (${won}/${seen})`) : '') +
      (recent ? row(L('마지막 습격 종료일', 'Last raid ended'), `${recent.d}${dayU(k)} · ${kindL(recent.k)}`) : '') +
      (raids.length ? `<h4>${L(`최근 ${raids.length}회 습격 누적 피해`, `Damage across ${raids.length} recorded raids`)}</h4>` +
        chips([`${L('사망', 'Deaths')} ${damage.deaths}`, `${L('타격', 'Hits')} ${damage.hits}`, `${d.res.food} −${Math.round(damage.food)}`, `${d.res.wood} −${Math.round(damage.wood)}`]) +
        `<div class="hint">${L('상세 피해는 최근 60회까지 저장합니다. 이웃의 소규모 약탈과 진행 중인 습격은 이 합계에 포함되지 않습니다.', 'Detailed damage is kept for up to 60 finished raids. Incidents of neighbour theft and unfinished raids are not counted here.')}</div>` : '') +
      `<h4>${L('습격 이력', 'Raid log')}</h4>` + (raids.length > 10 ? `<button type="button" class="dash-export" data-raid-log aria-expanded="${!!ui.allRaids}" aria-controls="raid-log-list">${ui.allRaids ? L('최근 10회만 보기', 'Show latest 10 only') : L(`저장된 ${raids.length}회 모두 보기`, `Show all ${raids.length} saved raids`)}</button>` : '') +
      `<ul id="raid-log-list" class="raid-log" aria-label="${L('종료된 습격', 'Finished raids')}">${listedRaids.map((x) => `<li><strong>${x.d}${dayU(k)} · ${kindL(x.k)} · ${L('습격 인원', 'Raiders')} ${x.n}</strong><span class="raid-result ${x.w ? 'won' : 'lost'}">${x.w ? L('방어 성공', 'Held') : L('방어 실패', 'Lost')}</span><small>${L('사망', 'Deaths')} ${x.x} · ${L('타격', 'Hits')} ${x.hit} · ${d.res.food} −${Math.round(x.food)} · ${d.res.wood} −${Math.round(x.wood)}</small></li>`).join('')}</ul>` + (listedRaids.length ? '' : `<div class="why">${L('아직 없음', 'none yet')}</div>`) +
      `<h4>${L('재난·질병 이력', 'Disasters')}</h4><div class="why">${st.dis.slice(-10).reverse().map((x) => `${x.d}${dayU(k)} ${disL(x.k)}`).join('<br>') || L('아직 없음', 'none yet')}</div>` +
      `<h4>${L('피해 누적', 'Totals')}</h4>` + chips([`${L('역병 사망', 'Plague deaths')} ${sim.plagueDeaths}`, `${L('최고 공포', 'Peak fear')} ${st.peakFear}`, `${L('묘비', 'Graves')} ${sim.graves.length}`]);
  }
  if (tab === 'dip') {
    const eff = [L('40 이상에서 하루 금화 +1 · 식량 +0.5', '40+: +1 coin and +0.5 food per day'), L('40 이상에서 하루 식량 +1.2 · 55 이상에서 기근 지원 가능', '40+: +1.2 food per day. 55+: possible famine aid'), L('철산 55 이상 또는 이웃 3곳이 각각 60 이상이면 습격 때 용병 지원', 'Ironhold 55+ or three neighbours at 60+ can send sellswords during a raid'), L('20 미만이면 약탈 위험과 습격 규모 +25%', 'Below 20: theft risk and 25% larger raids'), L('40 이상에서 환자 회복 지원 · 기분 +0.3/일', '40+: recovery aid and +0.3 mood per day')];
    const aid = Math.max(0, (sim.nbAid - sim.time) / DAY_SECONDS);
    const relief = Math.max(0, sim.nbPleaAt - sim.gameDay);
    const qualifyingAllies = sim.nb.filter((v) => v >= 60).length;
    const aidEligible = sim.nb[2] >= 55 || qualifyingAllies >= 3;
    const aidState = aid > 0 ? L(`대기 ${aid.toFixed(1)}일`, `Cooldown: ${aid.toFixed(1)}d`) : aidEligible ? L('조건 충족', 'Eligible') : L('우호도 조건 미충족', 'Goodwill too low');
    const displayedTenths = (n: number) => Math.floor(n * 10 + 1e-8);
    const progress = (n: number, threshold: number) => {
      if (n >= threshold) return L('조건 충족', 'Threshold met');
      const missing = (Math.max(1, threshold * 10 - displayedTenths(n)) / 10).toFixed(1);
      return L(`${missing} 부족`, `Needs ${missing} more`);
    };
    const status = [progress(sim.nb[0], 40), progress(sim.nb[1], 40), aidState, sim.nb[3] < 20 ? `${L('주의', 'Risk')} · ${progress(sim.nb[3], 20)}` : L('약탈 위험 기준 해소', 'Above theft threshold'), progress(sim.nb[4], 40)];
    const reliefState = sim.nb[1] < 55 ? progress(sim.nb[1], 55) : relief > 0 ? L(`대기 ${relief}일`, `Cooldown: ${relief}d`) : sim.res.food >= 30 ? L('식량 30 미만일 때 지원 가능', 'Requires fewer than 30 food') : L('지원 조건 충족 · 외교 이벤트 대기', 'Eligible at the next aid event');
    return `<h4>${L('이웃 5개 마을', 'Five neighbours')}</h4>` + NB_INFO.map((n, i) => bar(`${k ? n.ko : n.en}`, sim.nb[i], sim.nb[i] >= 55 ? '#7ab36a' : sim.nb[i] >= 20 ? '#c8a050' : '#c8625a', (displayedTenths(sim.nb[i]) / 10).toFixed(1)) + `<div class="why dash-diplomat">${k ? n.tko : n.ten} · ${eff[i]}<strong>${status[i]}</strong></div>`).join('') +
      row(L('용병 지원', 'Sellsword aid'), aidState) + row(L('우호도 60 이상 이웃', 'Neighbours at 60+'), `${qualifyingAllies}/5`) + row(L('강나루 기근 지원', 'Riverford famine aid'), reliefState) + row(L('선물 비용', 'Gift cost'), `${GIFT_COST} ${L('금화', 'coin')}`) + row(L('보낸 선물', 'Gifts sent'), String(sim.stats.ev.gift ?? 0)) +
      `<h4>${L('우호도 추이', 'Goodwill over time')}</h4>` + chart('nb', '9:#e8d27a,10:#8fcf6a,11:#c8625a,12:#d86a2a,13:#9a7ad8', NB_INFO.map((n, i) => [['#e8d27a', '#8fcf6a', '#c8625a', '#d86a2a', '#9a7ad8'][i], k ? n.ko : n.en] as [string, string]));
  }
  if (tab === 'eco') {
    const labels = [L('상인', 'Merchants'), L('주점지기', 'Innkeepers'), L('직조공', 'Weavers'), L('이웃 교역', 'Neighbour trade'), L('시장 판매', 'Market sales'), L('시장 구매', 'Market purchases'), L('외교 선물', 'Gifts'), L('용병 고용', 'Hired mercenaries'), L('시장 잔치', 'Market feasts')];
    const values = COIN_KEYS.map((key) => sim.stats.coin[key] ?? 0);
    const total = (xs: number[]) => Math.round(xs.reduce((a, v) => a + Math.abs(v), 0));
    const net = values.reduce((a, v) => a + v, 0);
    const opening = sim.coin - net;
    const ledger = (offset: number, length: number) => values.slice(offset, offset + length).map((v, i) => row(labels[i + offset], sg(v))).join('');
    return `<h4>${L('금고', 'Treasury')}</h4>` + row(L('금화', 'Coin'), String(Math.round(sim.coin))) + row(L('직전 일간 증감', 'Last daily change'), sg(delta(6))) + row(L('최고 보유', 'Peak'), String(Math.max(sim.stats.peakCoin, Math.round(sim.coin)))) +
      `<h4>${L('누적 금화 수입', 'Recorded income')}: ${total(values.slice(0, 5))}</h4>` + ledger(0, 5) +
      `<h4>${L('누적 금화 지출', 'Recorded expenses')}: ${total(values.slice(5))}</h4>` + ledger(5, 4) + row(L('기록된 순증감', 'Recorded net change'), sg(net)) + (Math.abs(opening) >= 0.05 ? row(L('장부에 기록되지 않은 잔액', 'Balance not covered by ledger'), sg(opening)) : '') + since +
      `<h4>${L('평판', 'Reputation')}</h4>` + bar(L('평판', 'Rep'), sim.rep, moodCol(sim.rep), String(Math.round(sim.rep))) + row(L('판매 평판 보정', 'Reputation sales multiplier'), `${Math.round((0.8 + sim.rep / 250) * 100)}%`) +
      `<h4>${L('자동 교역 단가', 'Automatic trade rates')}</h4>` + (sim.count('market') ? (['food','wood','stone'] as const).map((key) => row(d.res[key], `${L('판매', 'Sell')} ${sim.sellPrice(key).toFixed(2)}${key === 'stone' ? '' : ` · ${L('구매', 'Buy')} ${sim.buyPrice(key).toFixed(2)}`}`)).join('') + `<div class="hint">${L('단위당 금화. 마을이 자동 교역할 때 적용되며, 석재는 자동 구매하지 않습니다.', 'Coins per unit in automatic trades. The village does not auto-buy stone.')}</div>` +
        row(L('자동 판매 기준', 'Auto-sell rule'), L(`자원별 한도의 ${AUTO_TRADE.sellAt * 100}% 초과 → ${AUTO_TRADE.sellTo * 100}%까지 판매`, `Above ${AUTO_TRADE.sellAt * 100}% of cap → sell down to ${AUTO_TRADE.sellTo * 100}%`)) +
        row(L('자동 구매 기준', 'Auto-buy rule'), L(`식량 ${AUTO_TRADE.food} 미만 또는 목재 ${AUTO_TRADE.wood} 미만 · 금화 ${AUTO_TRADE.minCoin} 이상`, `Food below ${AUTO_TRADE.food} or wood below ${AUTO_TRADE.wood} · at least ${AUTO_TRADE.minCoin} coin`)) +
        `<div class="hint">${L(`금화가 허용하는 만큼 자원별로 한 번에 최대 ${AUTO_TRADE.maxBuy}개를 구매합니다.`, `Buys up to ${AUTO_TRADE.maxBuy} units per resource, as the treasury allows.`)}</div>` : `<div class="hint">${L('장터가 완공되면 표시합니다.', 'Available when a market is finished.')}</div>`) +
      `<h4>${L('금화 추이', 'Coin over time')}</h4>` + chart('eco', '6:#e8d27a', [['#e8d27a', L('금화', 'Coin')]]) +
      `<h4>${L('평판 추이', 'Reputation over time')}</h4>` + chart('rep', '7:#8fcf6a', [['#8fcf6a', L('평판', 'Rep')]]);
  }
  if (tab === 'goal') {
    const q = sim.quest, qs = sim.stats.quests, ok = sim.stats.ev.questOk ?? 0, failed = sim.stats.ev.questNo ?? 0;
    const qn = (kd: string, g: number) => (kd === 'stock' ? L(`식량 ${g} 모으기`, `Stock ${g} food`) : kd === 'market' ? L('장터 짓기', 'Build a market') : L(`주민 ${g}명`, `Reach ${g} residents`));
    const nextTier = TIER_POP[Math.min(TIER_POP.length - 1, sim.tier + 1)];
    const progress = q && (q.k === 'stock' ? Math.floor(sim.res.food) : q.k === 'market' ? Math.min(1, sim.count('market')) : al.length);
    const site = q?.k === 'market' ? sim.buildings.find((b) => b.kind === 'market' && b.progress < 1) : undefined;
    const daysLeft = q ? q.end - sim.gameDay : 0;
    const deadlineState = daysLeft > 0 ? L(`${daysLeft}일 남음`, `${daysLeft} game days left`) : daysLeft === 0 ? L('오늘 마감', 'Due today') : L('마감 지남 · 다음 판정 대기', 'Past deadline; awaiting review');
    const unmet = q?.k === 'stock' ? L(`식량 ${Math.ceil(q.goal - sim.res.food)} 더 필요`, `Needs ${Math.ceil(q.goal - sim.res.food)} more food (whole units)`) : q?.k === 'market' ? L('완공 장터 1곳 필요', 'Needs 1 finished market') : q ? L(`주민 ${q.goal - al.length}명 더 필요`, `Needs ${q.goal - al.length} more residents`) : '';
    const waiting = sim.over ? L('마을 종료', 'Village ended') : sim.gameDay < sim.qNext ? L(`빠르면 ${sim.qNext}일차에 새 목표`, `Next goal no earlier than day ${sim.qNext}`) : al.length < 6 ? L('새 목표에는 주민 6명 이상 필요', 'At least 6 residents needed for the next goal') : L('다음 게임 날짜에 확인', 'Checked on the next game day');
    return `<h4>${L('진행 중인 목표', 'Current goal')}</h4>` + (q && progress !== null && !sim.over ? `<div class="sub">${qn(q.k, q.goal)}</div>` + row(L('마감', 'Deadline'), L(`${q.end}일차까지`, `Through day ${q.end}`)) + row(L('게임 날짜 기준', 'In-game deadline'), deadlineState) + bar(L('진행', 'Progress'), progress / q.goal * 100, '#8fcf6a', `${progress}/${q.goal}`) + (progress >= q.goal ? `<div class="hint">${L('현재 조건 충족 · 다음 게임 날짜에 판정', 'Target met now; checked on the next game day')}</div>` : `<div class="hint">${unmet}</div>`) + (site ? `<div class="hint">${L('장터 공사', 'Market construction')} ${Math.floor(site.progress * 100)}%</div>` : '') : `<div class="sub">${waiting}</div>`) +
      row(L('달성 / 실패', 'Done / missed'), `${ok} / ${failed}`) + `<h4>${L('목표 이력', 'History')}</h4><div class="why">${qs.slice(-10).reverse().map((x) => `${x.d}${dayU(k)} ${x.ok ? '✔' : '✘'} ${qn(x.k, x.goal)}`).join('<br>') || L('아직 없음', 'none yet')}</div>` +
      `<h4>${L('마을 성장', 'Growth')}</h4>` + row(L('현재 단계', 'Tier'), d.tiers[sim.tier]) + row(L('다음 단계 인구', 'Next tier pop'), sim.tier + 1 < TIER_POP.length ? `${al.length}/${nextTier}` : L('최고', 'max')) + bar(L('진행', 'Progress'), sim.tier + 1 < TIER_POP.length ? (al.length / nextTier) * 100 : 100, '#8fcf6a') + row(L('이룬 소원', 'Wishes met'), String(sim.wdone.size));
  }
  if (tab === 'stat') {
    const st = sim.stats, ev = st.ev, won = ev.raidWin ?? 0, lost = ev.raidLoss ?? 0;
    const lastDis = st.dis[st.dis.length - 1];
    const notable = notableDays(H, lang);
    return `<h4>${L('기록', 'Records')}</h4>` + row(L('경과 일수', 'Days'), String(sim.gameDay)) + row(L('최고 인구', 'Peak population'), String(Math.max(st.peakPop, al.length))) + row(L('최고 금화', 'Peak coin'), String(Math.max(st.peakCoin, Math.round(sim.coin)))) + row(L('최고 공포', 'Peak fear'), String(st.peakFear)) + row(L('최근 재해', 'Last disaster'), lastDis ? `${(DIS_L[lastDis.k] ?? [lastDis.k, lastDis.k])[k ? 0 : 1]} · ${k ? `${lastDis.d}일차` : `day ${lastDis.d}`}` : L('없음', 'none')) +
      `<h4>${L('누적', 'Totals')}</h4>` + row(L('태어남', 'Born'), String(st.born)) + row(L('사망', 'Deaths'), String(st.died)) + row(L('떠남', 'Left'), String(st.left)) + row(L('완공한 건물', 'Buildings finished'), String(st.built)) +
      row(L('습격(막음/피해)', 'Raids (held/lost)'), `${won + lost} (${won}/${lost})`) + row(L('목표(달성/실패)', 'Goals (done/missed)'), `${ev.questOk ?? 0}/${ev.questNo ?? 0}`) +
      `<h4>${L('사건 횟수', 'Event counts')}</h4>` + chips(Object.entries({ fire: L('화재', 'Fire'), drought: L('가뭄', 'Drought'), cold: L('혹한', 'Cold'), plague: L('역병', 'Plague'), blight: L('병충해', 'Blight'), merc: L('용병', 'Mercs'), gift: L('선물', 'Gifts'), feast: L('잔치', 'Feasts'), drill: L('훈련', 'Drills'), fort: L('방책', 'Forts'), migrant: L('이주민', 'Migrants'), tierUp: L('단계 상승', 'Tier ups') }).map(([key, nm]) => `${nm} ${ev[key] ?? 0}`)) +
      (notable.length ? `<h4>${L('특별한 날', 'Notable days')}</h4><div class="hint">${L(`저장된 ${H.length}개 일별 표본(${H[0][0]}–${last[0]}일차) 기준. 날짜가 건너뛴 구간은 출생·사망 비교에서 제외합니다.`, `Based on ${H.length} saved daily samples (days ${H[0][0]}–${last[0]}). Gaps are excluded from birth and death comparisons.`)}</div>` + notable.map(([a, b]) => row(a, b)).join('') : '') +
      since + `<h4>${L('평균 기분 추이', 'Average mood over time')}</h4>` + chart('stat', '8:#c8a050', [['#c8a050', L('평균 기분', 'Mood')]]) +
      `<h4>${L('기록 다운로드', 'Download records')}</h4><button type="button" class="dash-export" data-export="csv" ${H.length ? '' : 'disabled'}>${L('일별 통계 CSV 다운로드', 'Download daily statistics CSV')}</button><div class="hint">${H.length ? L(`선택 기간과 무관하게 일별 기록 전체(${H.length}행, 최대 360일)를 저장합니다.`, `Exports all ${H.length} saved daily samples (up to 360), regardless of selected range.`) : L('하루가 지나면 다운로드할 수 있습니다.', 'Available after the first daily sample.')}</div>`;
  }
  return '';
}

function prodChips(sim: Sim, lang: Lang): string[] {
  const k = lang === 'ko', n = (r: string) => sim.alive.filter((x) => x.role === r && x.visitUntil === undefined).length;
  const v: [string, number, string][] = [['hunter', 0.6, k ? '식량' : 'food'], ['fisher', 0.6, k ? '식량' : 'food'], ['herder', 0.4, k ? '식량' : 'food'], ['woodcutter', 0.8, k ? '목재' : 'wood'], ['miner', 0.6, k ? '석재' : 'stone'], ['smith', 0.4, k ? '도구' : 'tools']];
  return v.filter(([r]) => n(r) > 0).map(([r, x, u]) => `${(ROLE_LABEL[lang] as Record<string, string>)[r]} +${(x * n(r)).toFixed(1)} ${u}`).concat(v.every(([r]) => n(r) === 0) ? [k ? '전문 직업 없음' : 'no trades yet'] : []);
}

/** line charts over the saved per-day history (columns see Sim.hist) */
export function drawDashCharts(root: HTMLElement, sim: Sim, lang: Lang, range: TrendRange) {
  const history = trendRows(sim.hist, range);
  root.querySelectorAll<HTMLCanvasElement>('canvas.dcx').forEach((cv) => {
    const g = cv.getContext('2d'); if (!g) return;
    const w = cv.width, h = cv.height, x1 = 30, x2 = w - 12, y1 = 11, y2 = h - 19;
    const day = (n: number) => lang === 'ko' ? `${n}일` : `D${n}`;
    g.clearRect(0, 0, w, h); g.font = '10px sans-serif'; g.fillStyle = '#d2cbb8';
    const summary = cv.nextElementSibling as HTMLElement;
    const legend = summary.nextElementSibling as HTMLElement;
    const k = lang === 'ko';
    const first = history[0], last = history[history.length - 1];
    const series = (cv.dataset.series ?? '').split(',').map((s) => { const [n, color] = s.split(':'); return { i: Number(n), color }; });
    for (const [j, {i}] of series.entries()) {
      const item = legend.children[j]?.querySelector('.trend-values');
      if (!item) continue;
      if (!first || !last) { item.textContent = ''; continue; }
      if (first === last) { item.textContent = String(last[i]); continue; }
      const values = history.map((row) => row[i]);
      const low = Math.min(...values), high = Math.max(...values);
      item.textContent = k ? `${first[i]} → ${last[i]} · 최저 ${low} / 최고 ${high}` : `${first[i]} → ${last[i]} · min ${low} / max ${high}`;
    }
    if (!first || !last) { summary.textContent = k ? '저장된 일별 기록이 아직 없습니다.' : 'No daily samples have been saved yet.'; return; }
    const span = last[0] - first[0] + 1;
    const coverage = history.length < span ? (k ? ` · ${span}일 중 ${history.length}일 기록` : ` · ${history.length} of ${span} days recorded`) : '';
    summary.textContent = (first === last ? day(first[0]) : `${day(first[0])} → ${day(last[0])}`) + coverage;
    if (history.length < 2) { g.fillText(lang === 'ko' ? '이틀치 기록부터 추이가 표시됩니다.' : 'Trends need two days of data.', 10, 22); return; }
    const max = Math.max(4, ...history.flatMap((r) => series.map(({i}) => r[i])));
    const unit = 10 ** Math.floor(Math.log10(max / 4));
    const top = ['stat', 'nb', 'rep'].includes(cv.dataset.chart ?? '') ? 100 : Math.ceil(max / (4 * unit)) * 4 * unit;
    for (let i = 0; i <= 4; i++) {
      const y = y2 - (y2-y1) * i / 4;
      g.strokeStyle = 'rgba(255,255,255,.14)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x1, y); g.lineTo(x2, y); g.stroke();
      g.textAlign = 'right'; g.fillText(String(top * i / 4), x1 - 4, y + 3);
    }
    for (const {i, color} of series) {
      const point = (r: number[]) => [x1 + ((r[0] - first[0]) / (last[0] - first[0])) * (x2 - x1), y2 - (r[i] / top) * (y2 - y1)] as const;
      g.strokeStyle = color; g.fillStyle = color; g.lineWidth = 2; g.beginPath();
      history.forEach((r, j) => {
        const [x, y] = point(r);
        if (r[0] === history[j - 1]?.[0] + 1) g.lineTo(x, y); else g.moveTo(x, y);
      });
      g.stroke();
      history.forEach((r, j) => {
        if (r[0] === history[j - 1]?.[0] + 1 || r[0] === history[j + 1]?.[0] - 1) return;
        const [x, y] = point(r);
        g.beginPath(); g.arc(x, y, 2, 0, 2 * Math.PI); g.fill();
      });
    }
    g.fillStyle = '#d2cbb8'; g.textAlign = 'left'; g.fillText(day(history[0][0]), x1, h - 4);
    g.textAlign = 'right'; g.fillText(day(history[history.length - 1][0]), x2, h - 4);
  });
}
