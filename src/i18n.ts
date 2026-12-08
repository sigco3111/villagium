export type Lang = 'ko' | 'en';
const T = {
  ko: {
    day: '일차', newVillage: '새 마을', view: '시안', viewBack: '마을', lang: 'EN',
    pause: '정지', note: '시안 단계: 코드로 만든 주민과 건물입니다. 마을 화면은 이동만 보여 주는 뼈대입니다.',
    sampleNote: '외형 시안: 위 6종 건물, 아래 20명 주민 변주(직업별)', confirmNew: '현재 마을을 지우고 새 마을을 만들까요?',
    defaultName: '이름 없는 마을',
  },
  en: {
    day: 'Day', newVillage: 'New', view: 'Sample', viewBack: 'Village', lang: '한',
    pause: 'Pause', note: 'Look sample stage: code-generated residents and buildings. The village view is a movement skeleton.',
    sampleNote: 'Look sample: 6 buildings above, 20 residents by role below', confirmNew: 'Discard this village and start a new one?',
    defaultName: 'Unnamed Village',
  },
};
export type Dict = typeof T.ko;
export const t = (lang: Lang): Dict => T[lang];
export const NAMES = {
  ko: ['하준', '서윤', '도윤', '지우', '민재', '수아', '현우', '예린', '준서', '하린', '시우', '유나', '태양', '소율', '강민', '다은', '재민', '나연', '선우', '은서', '건우', '채원', '지호', '보람', '동현', '미소', '영수', '순자', '복동', '말순'],
  en: ['Haru', 'Seoyun', 'Doyun', 'Jiwoo', 'Minjae', 'Sua', 'Hyunwoo', 'Yerin', 'Junseo', 'Harin', 'Siwoo', 'Yuna', 'Taeyang', 'Soyul', 'Kangmin', 'Daeun', 'Jaemin', 'Nayeon', 'Sunwoo', 'Eunseo', 'Gunwoo', 'Chaewon', 'Jiho', 'Boram', 'Donghyun', 'Miso', 'Youngsu', 'Sunja', 'Bokdong', 'Malsun'],
};
export const ROLE_LABEL = {
  ko: { villager: '주민', farmer: '농부', builder: '일꾼', guard: '경비', merchant: '상인', elder: '어르신', child: '아이', raider: '약탈자' },
  en: { villager: 'Villager', farmer: 'Farmer', builder: 'Builder', guard: 'Guard', merchant: 'Merchant', elder: 'Elder', child: 'Child', raider: 'Raider' },
};
