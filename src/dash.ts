import { CAP, NB_INFO, DAY_SECONDS, Sim, Bld, Resident } from './sim/sim';
import { NAMES, ROLE_LABEL, t, Lang } from './i18n';

export type Hist = { day: number; pop: number; food: number; wood: number; stone: number; mood: number }[];
const S = {
  ko: { title: '마을 현황', pop: '인구', mood: '평균 기분', day: '일차', res: '자원 추이', jobs: '직업 분포', blds: '건물 현황', status: '상태', calm: '평온', warn: '약탈자 접근', atk: '습격 중', blight: '병충해', dmg: '피해 건물', fest: '축제 중', homeless: '집 없음', hist: '추이는 이 접속 중 기록(새로고침 시 초기화)', free: '빈자리', work: '작업 중', live: '거주', occ: '정원', prog: '건설 진행', done: '완공', users: '관련 주민', stock: '창고 재고', none: '없음', eff: '효과', wellTxt: '식수 공급', towerTxt: '습격 시 방어 거점', tavTxt: '모든 주민 기분 상승', chaTxt: '모든 주민 기분 상승', markTxt: '저장 한도 +50', farmTxt: '식량 생산 (계절·날씨 영향)', smTxt: '도구 생산', stTxt: '자원 보관', hoTxt: '주민 휴식 · 수면', eats: '식량', hp: '체력', home: '집', target: '작업지', since: '마을 생활', mdl: '기분', nobody: '없음', hungry: '배고픔', energy: '기력', disc: '불만', stage: '단계', asleep: '집에서 자는 중', age: '체류' },
  en: { title: 'Village overview', pop: 'Population', mood: 'Avg mood', day: 'Day', res: 'Resources', jobs: 'Jobs', blds: 'Buildings', status: 'Status', calm: 'Calm', warn: 'Raiders approaching', atk: 'Under attack', blight: 'Blight', dmg: 'Damaged', fest: 'Festival', homeless: 'Homeless', hist: 'History is recorded this session (resets on reload)', free: 'free', work: 'Working', live: 'Lives here', occ: 'Capacity', prog: 'Construction', done: 'Complete', users: 'Residents', stock: 'Stock', none: 'none', eff: 'Effect', wellTxt: 'Water supply', towerTxt: 'Defense point during raids', tavTxt: 'Raises everyone\'s mood', chaTxt: 'Raises everyone\'s mood', markTxt: 'Store cap +50', farmTxt: 'Food production (season/weather)', smTxt: 'Tool production', stTxt: 'Stores resources', hoTxt: 'Rest and sleep', eats: 'Food', hp: 'HP', home: 'Home', target: 'Workplace', since: 'In village', mdl: 'Mood', nobody: 'nobody', hungry: 'Hunger', energy: 'Energy', disc: 'Discontent', stage: 'Stage', asleep: 'Sleeping indoors', age: 'Stay' },
} as const;
const bar = (label: string, v: number, col = 'var(--brass)') => `<div class="bar"><span>${label}</span><i><u style="width:${Math.max(0, Math.min(100, Math.round(v)))}%;background:${col}"></u></i></div>`;
const name = (lang: Lang, r: Resident) => `<a data-res="${r.id}">${NAMES[lang][r.nameIdx]}</a>`;
const moodCol = (v: number) => (v > 60 ? '#7ab36a' : v > 35 ? '#c8a050' : '#c8625a');

export function dashHTML(sim: Sim, lang: Lang, hist: Hist) {
  const d = t(lang), s = S[lang], al = sim.alive.filter((r) => r.visitUntil === undefined && r.role !== 'merchant');
  const roles: Record<string, number> = {}; al.forEach((r) => { roles[r.role] = (roles[r.role] ?? 0) + 1; });
  const bk: Record<string, number> = {}; let sites = 0; sim.buildings.forEach((b) => { if (b.progress >= 1) bk[b.kind] = (bk[b.kind] ?? 0) + 1; else sites++; });
  const mx = Math.max(1, ...Object.values(roles));
  const homeless = al.filter((r) => r.home === 0 && r.role !== 'child').length;
  const stat = sim.raid.stage === 'attack' ? s.atk : sim.raid.stage === 'warn' ? s.warn : s.calm;
  const chips = [`<b class="chip ${sim.raid.stage === 'none' ? '' : 'bad'}">${stat}</b>`, sim.blight > 0 ? `<b class="chip bad">${s.blight}</b>` : '', sim.drought > 0 ? `<b class="chip bad">${lang === 'ko' ? '가뭄' : 'Drought'}</b>` : '', sim.cold > 0 ? `<b class="chip bad">${lang === 'ko' ? '혹한' : 'Cold snap'}</b>` : '', sim.sickCount > 0 ? `<b class="chip bad">${lang === 'ko' ? '역병' : 'Sick'} ${sim.sickCount}</b>` : '', sim.damaged > 0 ? `<b class="chip bad">${s.dmg} ${sim.damaged}</b>` : '', sim.festival > 0 ? `<b class="chip">${s.fest}</b>` : '', homeless ? `<b class="chip">${s.homeless} ${homeless}</b>` : ''].join('');
  return `<h3>${s.title}</h3><div class="cards"><div><small>${s.pop}</small><b>${al.length}</b></div><div><small>${s.mood}</small><b style="color:${moodCol(sim.avgMood)}">${Math.round(sim.avgMood)}</b></div><div><small>${lang === 'ko' ? d.seasons[sim.season] : d.seasons[sim.season]}</small><b>${sim.gameDay}${lang === 'ko' ? '일' : 'd'}</b></div><div><small>${d.res.food}</small><b>${sim.res.food.toFixed(0)}</b></div><div><small>${lang === 'ko' ? '사슴 / 가축' : 'Deer / Herd'}</small><b>${sim.game} / ${sim.herd}</b></div></div><div class="sub">${lang === 'ko' ? '평판' : 'Reputation'} ${Math.round(sim.rep)}</div>${sim.count('market') > 0 ? `<div class="sub">${lang === 'ko' ? '금화' : 'Coin'} ${Math.round(sim.coin)} · ${lang === 'ko' ? '시세 식량/목재/석재' : 'Prices food/wood/stone'} ${sim.price('food').toFixed(1)}/${sim.price('wood').toFixed(1)}/${sim.price('stone').toFixed(1)}</div>` : ''}
  <div class="chips">${chips}</div>
  ${(() => {
    const k = lang === 'ko';
    const q = sim.quest; const qn = q ? ({ stock: k ? `식량 ${q.goal} 모으기` : `Stock ${q.goal} food`, market: k ? '장터 짓기' : 'Build a market', pop: k ? `주민 ${q.goal}명 달성` : `Reach ${q.goal} residents` } as Record<string, string>)[q.k] : '';
    const qprog = q ? (q.k === 'stock' ? Math.min(100, (sim.res.food / q.goal) * 100) : q.k === 'market' ? (sim.count('market') > 0 ? 100 : 0) : Math.min(100, (al.length / q.goal) * 100)) : 0;
    const left = sim.nextRaid - sim.time, raidTxt = sim.raid.stage !== 'none' ? (k ? '진행 중' : 'now') : left > 0 ? `${(left / DAY_SECONDS).toFixed(1)}${k ? '일 뒤' : 'd'}` : '?';
    const up = `${k ? '훈련' : 'Drill'} ${sim.drill}/5 · ${k ? '방책' : 'Fort'} ${sim.fort}/5${sim.merc ? ' · ' + (k ? '용병' : 'Mercs') : ''}`;
    return `<h4>${k ? '마을 목표' : 'Village goal'}</h4>` + (q ? `<div class="sub">${qn} (~${q.end}${k ? '일' : 'd'})</div>` + bar(`${Math.round(qprog)}%`, qprog, '#8fcf6a') : `<div class="sub">${k ? '다음 목표를 기다리는 중' : 'Waiting for the next goal'}</div>`) +
      `<h4>${k ? '위협' : 'Threats'}</h4><div class="chips"><b class="chip ${sim.esc() > 0.5 ? 'bad' : ''}">${k ? '위협 단계' : 'Threat lv'} ${1 + Math.floor(sim.esc() * 2.5)}</b><b class="chip ${sim.fear >= 2 ? 'bad' : ''}">${k ? '공포' : 'Fear'} ${Math.round(sim.fear * 10) / 10}</b><b class="chip">${k ? '다음 습격' : 'Next raid'} ${raidTxt}</b><b class="chip">${up}</b></div>` +
      `<h4>${k ? '경제' : 'Economy'}</h4>` + bar(`${k ? '평판' : 'Rep'} ${Math.round(sim.rep)}`, sim.rep, sim.rep >= 60 ? '#7ab36a' : sim.rep >= 35 ? '#c8a050' : '#c8625a') + `<div class="chips"><b class="chip">${k ? '금화' : 'Coin'} ${Math.round(sim.coin)}</b><b class="chip">${k ? '도구' : 'Tools'} ${Math.round(sim.res.tools)}</b><b class="chip">${k ? '영향력' : 'Influence'} ${Math.round(sim.influence)}</b>${sim.count('market') > 0 ? `<b class="chip">${k ? '시세' : 'Price'} ${k ? '식' : 'F'}${sim.price('food').toFixed(1)} ${k ? '목' : 'W'}${sim.price('wood').toFixed(1)} ${k ? '석' : 'S'}${sim.price('stone').toFixed(1)}</b>` : ''}</div>`;
  })()}
  <h4>${lang === 'ko' ? '이웃 마을 (6개 마을)' : 'Neighbours (6 villages)'}</h4>${NB_INFO.map((n, i) => bar(`${lang === 'ko' ? n.ko : n.en}·${lang === 'ko' ? n.tko : n.ten}`, sim.nb[i], sim.nb[i] >= 55 ? '#7ab36a' : sim.nb[i] >= 20 ? '#c8a050' : '#c8625a')).join('')}
  <h4>${s.res}</h4><canvas id="dc" width="320" height="120"></canvas><div class="legend"><span style="color:#8fcf6a">■ ${s.pop}</span><span style="color:#e8d27a">■ ${d.res.food}</span><span style="color:#c98f5a">■ ${d.res.wood}</span><span style="color:#9fb4c8">■ ${d.res.stone}</span></div>
  <h4>${s.jobs} (${Object.keys(roles).length})</h4>${Object.entries(roles).sort((a, b) => b[1] - a[1]).map(([k, n]) => `<div class="bar"><span>${(ROLE_LABEL[lang] as Record<string, string>)[k] ?? k}</span><i><u style="width:${(n / mx) * 100}%"></u></i><em>${n}</em></div>`).join('')}
  <h4>${s.blds}</h4><div class="chips">${Object.entries(bk).map(([k, n]) => `<b class="chip">${(d.kinds as Record<string, string>)[k]} ${n}</b>`).join('')}${sites ? `<b class="chip">${s.prog} ${sites}</b>` : ''}</div>
  <div class="hint">${s.hist}</div>`;
}

export function drawChart(cv: HTMLCanvasElement, hist: Hist) {
  const g = cv.getContext('2d'); if (!g) return; const W = cv.width, H = cv.height; g.clearRect(0, 0, W, H);
  g.strokeStyle = 'rgba(255,255,255,.1)'; g.lineWidth = 1; for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(0, (H * i) / 4); g.lineTo(W, (H * i) / 4); g.stroke(); }
  if (hist.length < 2) return;
  const series: [keyof Hist[number], string][] = [['pop', '#8fcf6a'], ['food', '#e8d27a'], ['wood', '#c98f5a'], ['stone', '#9fb4c8']];
  for (const [k, col] of series) {
    const mxv = Math.max(10, ...hist.map((h) => h[k] as number)); g.strokeStyle = col; g.lineWidth = 2; g.beginPath();
    hist.forEach((h, i) => { const x = (i / (hist.length - 1)) * (W - 4) + 2, y = H - 4 - ((h[k] as number) / mxv) * (H - 10); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke();
  }
}

export function buildingHTML(sim: Sim, b: Bld, lang: Lang) {
  const d = t(lang), s = S[lang], k = d.kinds[b.kind];
  const built = b.progress >= 1;
  const resi = sim.alive.filter((r) => r.home === b.id), work = sim.alive.filter((r) => r.target === b.id && r.arrived && r.act !== 'sleep');
  const eff: Record<string, string> = { house: s.hoTxt, farm: s.farmTxt, store: s.stTxt, smithy: s.smTxt, well: s.wellTxt, tower: s.towerTxt, tavern: s.tavTxt, market: s.markTxt, chapel: s.chaTxt };
  let h = `<h3>${k}</h3><div class="sub">${built ? s.done : `${s.prog} ${Math.round(b.progress * 100)}%`}</div>`;
  if (!built) return h + bar(s.prog, b.progress * 100) + `<div class="why">${s.work}: ${work.length ? work.map((r) => name(lang, r)).join(', ') : s.nobody}</div>`;
  h += `<div class="why">${s.eff}: ${eff[b.kind]}</div>`;
  if (b.kind === 'house') h += bar(`${s.occ} ${resi.length}/${CAP.house}`, (resi.length / CAP.house) * 100) + `<div class="why">${s.live}: ${resi.length ? resi.map((r) => name(lang, r)).join(', ') : s.none}</div>`;
  else if (CAP[b.kind] > 0) h += bar(`${s.work} ${work.length}/${CAP[b.kind]}`, (work.length / CAP[b.kind]) * 100) + `<div class="why">${work.length ? work.map((r) => name(lang, r)).join(', ') : s.nobody}</div>`;
  if (b.kind === 'store') { const cap = sim.cap(); h += bar(`${s.eats} ${Math.round(sim.res.food)}`, (sim.res.food / cap) * 100, '#e8d27a') + bar(`${d.res.wood} ${Math.round(sim.res.wood)}`, (sim.res.wood / cap) * 100, '#c98f5a') + bar(`${d.res.stone} ${Math.round(sim.res.stone)}`, (sim.res.stone / cap) * 100, '#9fb4c8'); }
  return h;
}

export function residentExtra(sim: Sim, r: Resident, lang: Lang) {
  const s = S[lang], hb = sim.bld(r.home), tb = sim.bld(r.target), d = t(lang);
  const days = Math.max(1, sim.gameDay - (r.since ?? 1) + 1);
  return `<div class="why">${s.home}: ${hb ? `<a data-bld="${hb.id}">${d.kinds.house} #${hb.id}</a>${r.act === 'sleep' && r.arrived ? ' · ' + s.asleep : ''}` : s.homeless}</div>` +
    (tb && r.act !== 'wander' ? `<div class="why">${s.target}: <a data-bld="${tb.id}">${d.kinds[tb.kind]} #${tb.id}</a></div>` : '') +
    (r.hp !== undefined ? bar(s.hp, r.hp, '#c8625a') : '') + `<div class="sub">${s.age}: ${days}${lang === 'ko' ? '일' : 'd'}</div>` + storyExtra(sim, r, lang);
}
const WISH = { ko: ['내 집을 갖고 싶다', '마음 맞는 벗을 사귀고 싶다', '곳간이 가득 찬 걸 보고 싶다', '평화로운 20일을 보내고 싶다', '축제를 즐기고 싶다'], en: ['Wants a home of their own', 'Wants a true friend', 'Wants to see a full storehouse', 'Wants 20 peaceful days', 'Wants to enjoy a festival'] };
function storyExtra(sim: Sim, r: Resident, lang: Lang) {
  const w = sim.wishOf(r), done = sim.wdone.has(r.id * 8 + w), ko = lang === 'ko';
  const fr = sim.alive.filter((o) => o.id !== r.id && sim.bond(o.id, r.id) >= 40).map(name.bind(null, lang)).join(', ');
  const ri = sim.alive.filter((o) => o.id !== r.id && sim.bond(o.id, r.id) <= -40).map(name.bind(null, lang)).join(', ');
  return `<div class="why">${ko ? '소망' : 'Wish'}: ${WISH[lang][w]}${done ? (ko ? ' ✔' : ' ✔') : ''}</div>` + (fr ? `<div class="why">${ko ? '친구' : 'Friends'}: ${fr}</div>` : '') + (ri ? `<div class="why">${ko ? '앙금' : 'Grudge'}: ${ri}</div>` : '');
}
export { DAY_SECONDS };
