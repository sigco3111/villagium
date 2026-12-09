export type Lang = 'ko' | 'en';
const T = {
  ko: {
    day: '일차', tiers: ['촌락', '마을', '큰 마을', '읍'], seasons: ['봄', '여름', '가을', '겨울'], weather: { rain: '비', snow: '눈' }, newVillage: '새 마을', view: '시안', viewBack: '마을', lang: 'EN',
    pause: '정지', note: '주민이 스스로 일하고 집을 짓습니다. 드래그/Q·E로 회전, 휠로 확대, 우클릭 드래그로 이동.',
    sampleNote: '외형 시안: 위 6종 건물, 아래 20명 주민 변주(직업별)', confirmNew: '현재 마을을 지우고 새 마을을 만들까요?',
    defaultName: '이름 없는 마을',
    res: { food: '식량', wood: '목재', stone: '석재', tools: '도구' },
    needs: { hunger: '배고픔', energy: '기력', mood: '기분', disc: '불만' }, stages: ['평온', '투덜', '불안', '떠날 마음'],
    acts: { wander: '거니는 중', eat: '식사', sleep: '잠', farm: '농사', build: '건설', wood: '나무 모으기', stone: '돌 캐기', forage: '채집', trade: '교역', patrol: '순찰', play: '놀이', chat: '이야기', fight: '맞서 싸우는 중', hide: '대피 중' },
    why: { hungry: '배가 고파서', tired: '지쳐서', night: '밤이라서', job: '맡은 일이라서', lowmood: '기분 전환', site: '지을 곳이 있어서', nothing: '할 일이 없어서', shortage: '자원이 모자라서', defend: '마을을 지키려고', danger: '위험해서' },
    kinds: { house: '집', farm: '농장', store: '창고', smithy: '대장간', well: '우물', tower: '망루', tavern: '주점', market: '장터', chapel: '예배당' },
    ev: { tierUp: '마을이 한 단계 성장했습니다', visitorBye: '나그네가 떠났습니다', tradeWood: '상인과 목재를 식량·도구로 맞바꿨습니다', tradeStone: '상인과 석재를 식량·도구로 맞바꿨습니다', tradeGift: '상인이 도구와 식량을 가져왔습니다', bard: '떠돌이 악사가 들러 모두 기운을 냈습니다', grow: '마을이 커져 새 시설을 짓습니다', migrant: '새 주민이 찾아왔습니다', marked: '그곳의 분위기를 정했습니다', raidWarn: '약탈자의 징후가 보입니다', raidStart: '약탈자가 나타났습니다', raidHit: '약탈당했습니다', raidWin: '약탈자를 물리쳤습니다', raidLoss: '약탈을 막지 못했습니다', evac: '주민들이 대피합니다', died: '주민이 쓰러졌습니다', recovered: '복구를 지원했습니다', repaired: '주민들이 피해를 수리했습니다', blight: '흉작: 수확이 줄고 식량이 상했습니다', relief: '구호 물자를 풀었습니다', festival: '축제가 열렸습니다', left: '주민이 마을을 떠났습니다', built: '완공', needHouse: '집이 모자라 짓기 시작', needFood: '식량이 모자라 짓기 시작', needStore: '비축할 곳이 모자라 짓기 시작' },
    homeless: '집 없음',
    alarmWarn: '⚠ 약탈자 {n}명 접근 · {s}초 뒤 도착', alarmAttack: '⚔ 습격 중 · 남은 약탈자 {n}',
    chronBtn: '연대기', chronTitle: '마을 연대기', chronEmpty: '아직 기록이 없습니다.', traits: ['부지런함', '느긋함', '수줍음', '호기심 많음', '용감함', '다정함'], since: '일차부터 주민',
    chron: { founded: '작은 촌락이 터를 잡았습니다. 주민 넷, 우물 하나.', arrive: '첫 새 식구 {n}, 마을에 도착했습니다.', pop: '주민이 {b}명이 되었습니다.', tierUp: '마을이 "{t}" 단계로 성장했습니다.', season: '{b}년차 {s}이 시작됐습니다.', houses: '집이 {b}채가 되었습니다.', raidFirst: '처음으로 약탈자 {b}명이 다가옵니다.', raidWin: '약탈자 {b}명을 막아냈습니다.', raidLoss: '약탈자 {b}명에게 피해를 입었습니다.', hero: '{n}, 부상을 입고도 끝까지 마을을 지켰습니다.', died: '{n}, 마을을 지키다 쓰러졌습니다.', left: '{n}, 불만을 안고 마을을 떠났습니다.', trader: '떠돌이 상인 {n} 방문.', bard: '악사 {n}의 연주로 마을이 밝아졌습니다.', blight: '병충해가 번져 식량 일부를 잃었습니다.', built: '첫 {k} 완공.' },
    iv: { open: '개입', influence: '영향력', a1: '자원 배분', focus: { balanced: '고르게', food: '식량', wood: '목재', stone: '석재' }, a3: '식량 비축 목표', a4: '일과: 휴식 비율', a6: '구호 물자', a8: '축제', cd: '대기', hint: '직접 명령은 없고, 주민이 스스로 판단합니다.', a6d: '식량 20 소모, 모두의 허기와 불만을 줄임', a8d: '식량 15 소모, 기분 상승', a2: '구역 분위기 표식 (5)', a2hint: '종류를 고른 뒤 마을 땅을 누르세요', marks: { home: '살기 좋은 곳', work: '일터', rest: '쉼터', clear: '지우기' }, auto: '자동 위임 (기본 꺼짐)', autoNote: '켠 항목만 주민 조언자가 대신 사용하고 영향력을 씁니다.', d1: '경계 지침', alert: ['느슨', '보통', '높음'], d2: '지킬 곳 (25)', protect: { none: '없음', store: '창고', farm: '농장', house: '집', tower: '망루' }, d4: '대피 권고 (15)', d4d: '습격 중에만, 비전투원이 우물가로 모임', d8: '복구 지원 (25)', d8d: '목재 30, 습격 뒤 불만과 공포를 줄임' },
  },
  en: {
    day: 'Day', tiers: ['Hamlet', 'Village', 'Large village', 'Town'], seasons: ['Spring', 'Summer', 'Autumn', 'Winter'], weather: { rain: 'rain', snow: 'snow' }, newVillage: 'New', view: 'Sample', viewBack: 'Village', lang: '한',
    pause: 'Pause', note: 'Residents work and build on their own. Drag or Q/E to rotate, wheel to zoom, right-drag to pan.',
    sampleNote: 'Look sample: 6 buildings above, 20 residents by role below', confirmNew: 'Discard this village and start a new one?',
    defaultName: 'Unnamed Village',
    res: { food: 'Food', wood: 'Wood', stone: 'Stone', tools: 'Tools' },
    needs: { hunger: 'Hunger', energy: 'Energy', mood: 'Mood', disc: 'Discontent' }, stages: ['Calm', 'Grumbling', 'Uneasy', 'About to leave'],
    acts: { wander: 'Wandering', eat: 'Eating', sleep: 'Sleeping', farm: 'Farming', build: 'Building', wood: 'Gathering wood', stone: 'Quarrying', forage: 'Foraging', trade: 'Trading', patrol: 'Patrolling', play: 'Playing', chat: 'Chatting', fight: 'Fighting', hide: 'Sheltering' },
    why: { hungry: 'is hungry', tired: 'is tired', night: 'it is night', job: 'it is their job', lowmood: 'needs a lift', site: 'a site needs work', nothing: 'nothing to do', shortage: 'supplies are low', defend: 'defending the village', danger: 'it is dangerous' },
    kinds: { house: 'House', farm: 'Farm', store: 'Storehouse', smithy: 'Smithy', well: 'Well', tower: 'Watchtower', tavern: 'Tavern', market: 'Market', chapel: 'Chapel' },
    ev: { tierUp: 'The village grew a stage', visitorBye: 'The traveller moved on', tradeWood: 'Traded wood to a merchant for food and tools', tradeStone: 'Traded stone to a merchant for food and tools', tradeGift: 'A merchant brought tools and food', bard: 'A wandering bard lifted everyone\'s spirits', grow: 'The village grew and is adding facilities', migrant: 'A newcomer arrived', marked: 'A mood was set for that spot', raidWarn: 'Signs of raiders', raidStart: 'Raiders have arrived', raidHit: 'Raided', raidWin: 'Raiders driven off', raidLoss: 'The raid was not stopped', evac: 'Residents are sheltering', died: 'A resident fell', recovered: 'Recovery support given', repaired: 'Residents repaired the damage', blight: 'Blight: harvest down, food spoiled', relief: 'Relief supplies handed out', festival: 'A festival began', left: 'A resident left the village', built: 'completed', needHouse: 'started: not enough homes', needFood: 'started: food is short', needStore: 'started: no room to store goods' },
    homeless: 'homeless',
    alarmWarn: '⚠ {n} raiders approaching · arrive in {s}s', alarmAttack: '⚔ Under attack · {n} raiders left',
    chronBtn: 'Chronicle', chronTitle: 'Village chronicle', chronEmpty: 'Nothing recorded yet.', traits: ['Hardworking', 'Easygoing', 'Shy', 'Curious', 'Brave', 'Kind'], since: 'a resident since day',
    chron: { founded: 'A small hamlet took root: four residents and a well.', arrive: 'The first newcomer, {n}, arrived.', pop: 'The village reached {b} residents.', tierUp: 'The village grew into a "{t}".', season: 'Year {b}: {s} begins.', houses: 'The village now has {b} houses.', raidFirst: 'Raiders ({b}) approach for the first time.', raidWin: 'Held off {b} raiders.', raidLoss: 'Raiders ({b}) did damage.', hero: '{n} fought on through the wounds and held the line.', died: '{n} fell defending the village.', left: '{n} left the village, unhappy.', trader: 'A traveling merchant, {n}, visited.', bard: 'The bard {n} cheered the whole village.', blight: 'Blight spread and some food was lost.', built: 'First {k} completed.' },
    iv: { open: 'Guide', influence: 'Influence', a1: 'Resource focus', focus: { balanced: 'Balanced', food: 'Food', wood: 'Wood', stone: 'Stone' }, a3: 'Food stock goal', a4: 'Daily rhythm: rest', a6: 'Relief supplies', a8: 'Festival', cd: 'wait', hint: 'No direct orders. Residents decide for themselves.', a6d: 'Costs 20 food, eases hunger and discontent', a8d: 'Costs 15 food, lifts mood', a2: 'Zone mood marks (5)', a2hint: 'Pick a type, then tap the ground', marks: { home: 'Good to live', work: 'Workplace', rest: 'Rest spot', clear: 'Clear' }, auto: 'Auto delegation (off by default)', autoNote: 'Only items you switch on are used for you, spending influence.', d1: 'Alert level', alert: ['Low', 'Normal', 'High'], d2: 'Place to guard (25)', protect: { none: 'None', store: 'Store', farm: 'Farm', house: 'Houses', tower: 'Tower' }, d4: 'Advise sheltering (15)', d4d: 'Only during a raid; non-fighters gather at the well', d8: 'Recovery support (25)', d8d: 'Wood 30, eases discontent and fear after a raid' },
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
