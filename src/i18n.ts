export type Lang = 'ko' | 'en';
const T = {
  ko: {
    day: '일차', newVillage: '새 마을', view: '시안', viewBack: '마을', lang: 'EN',
    pause: '정지', note: '주민이 스스로 일하고 집을 짓습니다. 주민을 눌러 보세요.',
    sampleNote: '외형 시안: 위 6종 건물, 아래 20명 주민 변주(직업별)', confirmNew: '현재 마을을 지우고 새 마을을 만들까요?',
    defaultName: '이름 없는 마을',
    res: { food: '식량', wood: '목재', stone: '석재', tools: '도구' },
    needs: { hunger: '배고픔', energy: '기력', mood: '기분' },
    acts: { wander: '거니는 중', eat: '식사', sleep: '잠', farm: '농사', build: '건설', wood: '나무 모으기', stone: '돌 캐기', forage: '채집', trade: '교역', patrol: '순찰', play: '놀이', chat: '이야기' },
    why: { hungry: '배가 고파서', tired: '지쳐서', night: '밤이라서', job: '맡은 일이라서', lowmood: '기분 전환', site: '지을 곳이 있어서', nothing: '할 일이 없어서', shortage: '자원이 모자라서' },
    kinds: { house: '집', farm: '농장', store: '창고', smithy: '대장간', well: '우물', tower: '망루' },
    ev: { blight: '흉작: 수확이 줄고 식량이 상했습니다', relief: '구호 물자를 풀었습니다', festival: '축제가 열렸습니다', left: '주민이 마을을 떠났습니다', built: '완공', needHouse: '집이 모자라 짓기 시작', needFood: '식량이 모자라 짓기 시작', needStore: '비축할 곳이 모자라 짓기 시작' },
    homeless: '집 없음',
    iv: { open: '개입', influence: '영향력', a1: '자원 배분', focus: { balanced: '고르게', food: '식량', wood: '목재', stone: '석재' }, a3: '식량 비축 목표', a4: '일과: 휴식 비율', a6: '구호 물자', a8: '축제', cd: '대기', hint: '직접 명령은 없고, 주민이 스스로 판단합니다.', a6d: '식량 20 소모, 모두의 허기와 불만을 줄임', a8d: '식량 15 소모, 기분 상승' },
  },
  en: {
    day: 'Day', newVillage: 'New', view: 'Sample', viewBack: 'Village', lang: '한',
    pause: 'Pause', note: 'Residents work and build on their own. Tap one to look.',
    sampleNote: 'Look sample: 6 buildings above, 20 residents by role below', confirmNew: 'Discard this village and start a new one?',
    defaultName: 'Unnamed Village',
    res: { food: 'Food', wood: 'Wood', stone: 'Stone', tools: 'Tools' },
    needs: { hunger: 'Hunger', energy: 'Energy', mood: 'Mood' },
    acts: { wander: 'Wandering', eat: 'Eating', sleep: 'Sleeping', farm: 'Farming', build: 'Building', wood: 'Gathering wood', stone: 'Quarrying', forage: 'Foraging', trade: 'Trading', patrol: 'Patrolling', play: 'Playing', chat: 'Chatting' },
    why: { hungry: 'is hungry', tired: 'is tired', night: 'it is night', job: 'it is their job', lowmood: 'needs a lift', site: 'a site needs work', nothing: 'nothing to do', shortage: 'supplies are low' },
    kinds: { house: 'House', farm: 'Farm', store: 'Storehouse', smithy: 'Smithy', well: 'Well', tower: 'Watchtower' },
    ev: { blight: 'Blight: harvest down, food spoiled', relief: 'Relief supplies handed out', festival: 'A festival began', left: 'A resident left the village', built: 'completed', needHouse: 'started: not enough homes', needFood: 'started: food is short', needStore: 'started: no room to store goods' },
    homeless: 'homeless',
    iv: { open: 'Guide', influence: 'Influence', a1: 'Resource focus', focus: { balanced: 'Balanced', food: 'Food', wood: 'Wood', stone: 'Stone' }, a3: 'Food stock goal', a4: 'Daily rhythm: rest', a6: 'Relief supplies', a8: 'Festival', cd: 'wait', hint: 'No direct orders. Residents decide for themselves.', a6d: 'Costs 20 food, eases hunger and discontent', a8d: 'Costs 15 food, lifts mood' },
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
