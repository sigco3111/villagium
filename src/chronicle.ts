import { t, NAMES, type Lang } from './i18n';
import type { Chron } from './sim/sim';

export function chronLine(c: Chron, lang: Lang): string {
  const d = t(lang);
  const deaths = lang === 'ko' ? { died: '{n}이(가) 세상을 떠났습니다.', plagueDeath: '{n}이(가) 역병으로 세상을 떠났습니다.', raidDeath: '{n}이(가) 습격으로 세상을 떠났습니다.' } : { died: '{n} died.', plagueDeath: '{n} died of the plague.', raidDeath: '{n} died in a raid.' };
  const tpl = (deaths as Record<string, string>)[c.k] ?? (d.chron as Record<string, string>)[c.k.startsWith('built_') ? 'built' : c.k] ?? c.k;
  const kind = c.k.startsWith('built_') ? d.kinds[c.k.slice(6) as keyof typeof d.kinds] : '';
  return tpl.replace('{a}', c.a === undefined ? '' : NAMES[lang][c.a]).replace('{n}', c.a !== undefined && c.k !== 'season' ? NAMES[lang][c.a] : '').replace('{m}', c.b !== undefined && ['friend','rival','mourn'].includes(c.k) ? NAMES[lang][c.b] : '').replace('{b}', c.k === 'baby' && c.b !== undefined ? NAMES[lang][c.b] : String(c.b ?? '')).replace('{t}', c.k === 'tierUp' ? d.tiers[c.b ?? 0] : '').replace('{s}', c.k === 'season' ? d.seasons[c.a ?? 0] : '').replace('{k}', kind);
}
export const CATEGORIES = ['all','people','danger','village','foreign'] as const;
export type Category = typeof CATEGORIES[number];
export const categoryNames: Record<Lang, Record<Category, string>> = {
  ko: {all:'전체', people:'주민', danger:'위기', village:'마을', foreign:'외교'},
  en: {all:'All', people:'People', danger:'Crises', village:'Village', foreign:'Diplomacy'},
};
export function chronCategory(key: string): Exclude<Category, 'all'> {
  if (/^(raid|plague|fire|wolves|blight|drought|cold|hero|drill|fort|merc|over)/.test(key)) return 'danger';
  if (/^(gift|nb|allyAid|trader|bard$|rumor|aid$)/.test(key)) return 'foreign';
  if (/^(arrive|baby|died|oldAge|left|grown|elderNow|friend|rival|memorial|mourn|spec_|wish|diary_)/.test(key)) return 'people';
  return 'village';
}

const cleanSearch = (s: string) => s.normalize('NFKC').trim().toLowerCase().replace(/\s+/gu, ' ');
/** A bare number or a localized day label matches an exact day, not a partial day number. */
export function chronMatches(c: Chron, lang: Lang, query: string): boolean {
  const q = cleanSearch(query);
  if (!q) return true;
  const day = q.match(/^(?:day\s*|d\s*)?(\d+)(?:\s*(?:일차|일|d))?$/u);
  return day ? c.d === Number(day[1]) : cleanSearch(chronLine(c, lang)).includes(q);
}
