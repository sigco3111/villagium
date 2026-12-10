import { CAP, STORAGE_CAP, DAY_SECONDS, Sim, Bld, Resident } from './sim/sim';
import { chronLine } from './chronicle';
import { NAMES, t, Lang } from './i18n';

const S = {
  ko: { title: '마을 현황', pop: '인구', mood: '평균 기분', day: '일차', res: '자원 추이', jobs: '직업 분포', blds: '건물 현황', status: '상태', calm: '평온', warn: '약탈자 접근', atk: '습격 중', blight: '병충해', dmg: '피해 건물', fest: '축제 중', homeless: '집 없음', hist: '추이는 이 접속 중 기록(새로고침 시 초기화)', free: '빈자리', work: '작업 중', live: '거주', occ: '정원', prog: '건설 진행', done: '완공', users: '관련 주민', stock: '마을 전체 재고 / 자원별 한도', none: '없음', eff: '효과', wellTxt: '식수 공급', towerTxt: '습격 시 방어 거점', tavTxt: '모든 주민 기분 상승', chaTxt: '모든 주민 기분 상승', markTxt: `자원별 저장 한도 +${STORAGE_CAP.market}`, farmTxt: '식량 생산 (계절·날씨 영향)', smTxt: '도구 생산', stTxt: `자원별 저장 한도 +${STORAGE_CAP.store}`, hoTxt: '주민 휴식 · 수면', eats: '식량', hp: '체력', home: '집', target: '작업지', since: '마을 생활', mdl: '기분', nobody: '없음', hungry: '배고픔', energy: '기력', disc: '불만', stage: '단계', asleep: '집에서 자는 중', age: '체류' },
  en: { title: 'Village overview', pop: 'Population', mood: 'Avg mood', day: 'Day', res: 'Resources', jobs: 'Jobs', blds: 'Buildings', status: 'Status', calm: 'Calm', warn: 'Raiders approaching', atk: 'Under attack', blight: 'Blight', dmg: 'Damaged', fest: 'Festival', homeless: 'Homeless', hist: 'History is recorded this session (resets on reload)', free: 'free', work: 'Working', live: 'Lives here', occ: 'Capacity', prog: 'Construction', done: 'Complete', users: 'Residents', stock: 'Village stock / cap per resource', none: 'none', eff: 'Effect', wellTxt: 'Water supply', towerTxt: 'Defense point during raids', tavTxt: 'Raises everyone\'s mood', chaTxt: 'Raises everyone\'s mood', markTxt: `Storage cap +${STORAGE_CAP.market} per resource`, farmTxt: 'Food production (season/weather)', smTxt: 'Tool production', stTxt: `Storage cap +${STORAGE_CAP.store} per resource`, hoTxt: 'Rest and sleep', eats: 'Food', hp: 'HP', home: 'Home', target: 'Workplace', since: 'In village', mdl: 'Mood', nobody: 'nobody', hungry: 'Hunger', energy: 'Energy', disc: 'Discontent', stage: 'Stage', asleep: 'Sleeping indoors', age: 'Stay' },
} as const;
const bar = (label: string, v: number, col = 'var(--brass)') => `<div class="bar"><span>${label}</span><i><u style="width:${Math.max(0, Math.min(100, Math.round(v)))}%;background:${col}"></u></i></div>`;
const name = (lang: Lang, r: Resident) => `<button class="panel-link" data-res="${r.id}">${NAMES[lang][r.nameIdx]}</button>`;
const moodCol = (v: number) => (v > 60 ? '#7ab36a' : v > 35 ? '#c8a050' : '#c8625a');

export function dashHTML(sim: Sim, lang: Lang) {
  const d = t(lang), s = S[lang], al = sim.alive.filter((r) => r.visitUntil === undefined);
  const open = (target: string, label: string) => `<button type="button" class="dash-over-link" data-tab="${target}">${label}</button>`;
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
      open('goal', k ? '목표 상세 보기' : 'View goal details') +
      `<h4>${k ? '위협' : 'Threats'}</h4><div class="chips"><b class="chip ${sim.esc() > 0.5 ? 'bad' : ''}">${k ? '위협 단계' : 'Threat lv'} ${1 + Math.floor(sim.esc() * 2.5)}</b><b class="chip ${sim.fear >= 2 ? 'bad' : ''}">${k ? '공포' : 'Fear'} ${Math.round(sim.fear * 10) / 10}</b><b class="chip">${k ? '다음 습격' : 'Next raid'} ${raidTxt}</b><b class="chip">${up}</b></div>` +
      open('thr', k ? '위협 상세 보기' : 'View threat details') +
      `<h4>${k ? '경제' : 'Economy'}</h4>` + bar(`${k ? '평판' : 'Rep'} ${Math.round(sim.rep)}`, sim.rep, sim.rep >= 60 ? '#7ab36a' : sim.rep >= 35 ? '#c8a050' : '#c8625a') + `<div class="chips"><b class="chip">${k ? '금화' : 'Coin'} ${Math.round(sim.coin)}</b><b class="chip">${k ? '도구' : 'Tools'} ${Math.round(sim.res.tools)}</b><b class="chip">${k ? '영향력' : 'Influence'} ${Math.round(sim.influence)}</b>${sim.count('market') > 0 ? `<b class="chip">${k ? '시세' : 'Price'} ${k ? '식' : 'F'}${sim.price('food').toFixed(1)} ${k ? '목' : 'W'}${sim.price('wood').toFixed(1)} ${k ? '석' : 'S'}${sim.price('stone').toFixed(1)}</b>` : ''}</div>` + open('eco', k ? '경제 상세 보기' : 'View economy details');
  })()}
  <div class="hint">${lang === 'ko' ? '위 탭에서 항목별 수치와 최근 360일 추이를 확인할 수 있습니다.' : 'Use the tabs for detailed metrics and up to 360 days of trends.'}</div>`;
}

export function buildingHTML(sim: Sim, b: Bld, lang: Lang) {
  const d = t(lang), s = S[lang], k = d.kinds[b.kind];
  const built = b.progress >= 1;
  const resi = sim.alive.filter((r) => r.home === b.id), work = sim.alive.filter((r) => r.target === b.id && r.arrived && r.act !== 'sleep');
  const eff: Record<string, string> = { house: s.hoTxt, farm: s.farmTxt, store: s.stTxt, smithy: s.smTxt, well: s.wellTxt, tower: s.towerTxt, tavern: s.tavTxt, market: s.markTxt, chapel: s.chaTxt };
  let h = `<h3>${k} #${b.id}</h3><div class="sub">${built ? s.done : `${s.prog} ${Math.round(b.progress * 100)}%`}</div>`;
  if (!built) return h + bar(s.prog, b.progress * 100) + `<div class="why">${s.work}: ${work.length ? work.map((r) => name(lang, r)).join(', ') : s.nobody}</div>`;
  h += `<div class="why">${s.eff}: ${eff[b.kind]}</div>`;
  if (b.kind === 'house') h += bar(`${s.occ} ${resi.length}/${CAP.house}`, (resi.length / CAP.house) * 100) + `<div class="why">${s.live}: ${resi.length ? resi.map((r) => name(lang, r)).join(', ') : s.none}</div>`;
  else if (CAP[b.kind] > 0) h += bar(`${s.work} ${work.length}/${CAP[b.kind]}`, (work.length / CAP[b.kind]) * 100) + `<div class="why">${work.length ? work.map((r) => name(lang, r)).join(', ') : s.nobody}</div>`;
  if (b.kind === 'store') {
    const cap = sim.cap();
    const resources = [['food', '#e8d27a'], ['wood', '#c98f5a'], ['stone', '#9fb4c8'], ['tools', '#8fcf6a']] as const;
    h += `<div class="sub">${s.stock}</div><div class="store-stock">` + resources.map(([key, color]) => bar(`${d.res[key]} ${Math.round(sim.res[key] * 10) / 10}/${cap}`, sim.res[key] / cap * 100, color)).join('') + '</div>';
  }
  return h;
}

export function residentExtra(sim: Sim, r: Resident, lang: Lang) {
  const s = S[lang], hb = sim.bld(r.home), tb = sim.bld(r.target), d = t(lang);
  const days = Math.max(1, sim.gameDay - (r.since ?? 1) + 1), ko = lang === 'ko';
  const parents = r.parents?.map((id) => sim.residents[id]).filter(Boolean) ?? [];
  const kids = sim.residents.filter((o) => o.parents?.includes(r.id));
  const housemates = hb ? sim.alive.filter((o) => o.id !== r.id && o.home === r.home) : [];
  const refs = (rs: Resident[]) => rs.map((o) => o.gone ? NAMES[lang][o.nameIdx] : name(lang, o)).join(', ');
  const family = (lbl: string, rs: Resident[]) => rs.length ? `<div class="why">${lbl}: ${refs(rs)}</div>` : '';
  const rec = sim.chron.filter((c) => c.rid === r.id || c.rid2 === r.id).slice(-5).reverse();
  const history = rec.length ? `<div class="why">${ko ? '최근 기록' : 'Recent history'}<ul>${rec.map((c) => `<li>${c.d}${ko ? '일' : 'd'} · ${chronLine(c, lang)}</li>`).join('')}</ul></div>` : '';
  return `<div class="why">${s.home}: ${hb ? `<button class="panel-link" data-bld="${hb.id}">${d.kinds.house} #${hb.id}</button>${r.act === 'sleep' && r.arrived ? ' · ' + s.asleep : ''}` : s.homeless}</div>` +
    (tb && r.act !== 'wander' ? `<div class="why">${s.target}: <button class="panel-link" data-bld="${tb.id}">${d.kinds[tb.kind]} #${tb.id}</button></div>` : '') +
    (r.hp !== undefined ? bar(s.hp, r.hp, '#c8625a') : '') + `<div class="sub">${s.age}: ${days}${lang === 'ko' ? '일' : 'd'}</div>` + storyExtra(sim, r, lang) + family(ko ? '부모' : 'Parents', parents) + family(ko ? '자녀' : 'Children', kids) + family(ko ? '동거인' : 'Housemates', housemates) + (r.parents ? `<div class="why">${r.since ?? 1}${ko ? '일에 태어남' : 'd: born here'}</div>` : '') + history;
}
const WISH = { ko: ['내 집을 갖고 싶다', '마음 맞는 벗을 사귀고 싶다', '곳간이 가득 찬 걸 보고 싶다', '평화로운 20일을 보내고 싶다', '축제를 즐기고 싶다'], en: ['Wants a home of their own', 'Wants a true friend', 'Wants to see a full storehouse', 'Wants 20 peaceful days', 'Wants to enjoy a festival'] };
function storyExtra(sim: Sim, r: Resident, lang: Lang) {
  const w = sim.wishOf(r), done = sim.wdone.has(r.id * 8 + w), ko = lang === 'ko';
  const bonds = sim.alive.filter((o) => o.id !== r.id && o.visitUntil === undefined).map((o) => ({o, score: Math.round(sim.bond(o.id, r.id))})).filter(({score}) => score !== 0).sort((a,b) => Math.abs(b.score) - Math.abs(a.score));
  const links = (xs: typeof bonds) => xs.slice(0, 4).map(({o,score}) => `${name(lang, o)} <span class="bond-score">${score > 0 ? '+' : ''}${score}</span>`).join(', ');
  const group = (title: string, xs: typeof bonds) => xs.length ? `<div class="why">${title}: ${links(xs)}</div>` : '';
  return `<div class="why">${ko ? '소망' : 'Wish'}: ${WISH[lang][w]}${done ? ' ✔' : ''}</div>` +
    group(ko ? '친구' : 'Friends', bonds.filter((b) => b.score >= 40)) + group(ko ? '앙금' : 'Grudges', bonds.filter((b) => b.score <= -40)) + group(ko ? '눈에 띄는 관계' : 'Other notable ties', bonds.filter((b) => Math.abs(b.score) < 40));
}
export { DAY_SECONDS };
