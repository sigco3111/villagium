# Overnight log (12/9 22:10 -> 12/10 07:00, user-delegated)
S1 late-game sinks. Why: user said the game is boring because wood/stone/food sit at the 490 cap. Added village works (up to 8, cost wood 150+35n / stone 100+30n, every 4 days from day 25, +3 pop cap and +0.5 mood each) and a harvest feast (food 90, festival mood lift, every 8 days when food >85% cap). Soak 100 days x 6 seeds: stocks now dip and recover instead of pinning at cap.
S2 street lamps for village works. Why: the new sink (S1) had no visible result. Each finished works adds a pair of lamp posts along the main road (render only, sim untouched, no soak needed).
S3 upkeep cycle + long soak. Why: a 250-day soak (seeds 1-3) was stable (pop 85-90, no collapse, building count capped at ~70) but after the 8 works stone sat at the cap again. After works=8, a village upkeep every 6 days spends wood 260 / stone 220 when stocks are >=85-90% of cap and lifts mood (festival 30s). Stone now cycles (223-392). Wood still regenerates faster than it is spent.
S4 winter food fix. Why: a live screenshot of seed 4 on day 192 (winter) showed Food 0. Soak confirmed: 3 farms for 80 people, 21 days with zero food in 200 days. Farms were only requested after food fell below 60. Now a village of 40+ also asks for one farm per 15 people ahead of winter. Zero-food days 21 -> 6 on seed 4. Winter (farm output x0.45) and blight still dip food by design.
S4 live check: seed 4 day 192 winter live still showed Food 0 (headless soak showed 81 at d192, so the live warp path and soak differ; not resolved). Reported as unverified. Candidate for a later stage: look at winter food buffer (store stock before winter).
S5 (no code change). Investigated the remaining winter Food 0: seed 1 has 8 farms yet hits 0 in winter when a blight (farm output x0.35) lands on winter (x0.45); only 1-3 of 75 residents work farms at a time under the default jobs policy (farm 50). The soak runs with delegate off, so it shows the un-managed baseline. A delegate-mode tweak (seek food earlier in autumn) was tried and reverted: no measurable effect in the soak, so it stayed unverified. Treated as designed difficulty (blight + winter), not a bug.
S6 (no code change) live close-up check, seed 1 day 167 (cam y=30): lamp posts with glowing bulbs stand beside the main road, and the "Village upkeep done" toast showed. Verified live. Gravestones were not seen in this frame (position unknown); still unverified.
S7 debug hook ?over=1 (shows the game-over screen) so the P3 caveat can be verified live. No gameplay change.
S7 result: ?over=1 deployed (c6f0032, bundle index-BIx_tLbX). Game-over screen verified live (EN: "The story ends / Days the village lasted / Start a new village"). Gravestones: the headless sim says seed 1 has 4 graves near (25,3) by day 167, but a live close-up at that spot (cam 25,16,12) showed no grey stones, so grave rendering is still unverified (headless and live runs may diverge). Token note: at 00:30 the 1-day date (12/10) equalled today and the GitHub dialog said "never expire"; I cancelled, used 12/11, and the token script now aborts if the dialog says "never".
S8 debug hook ?gravetest=1 adds three graves near the well so gravestone rendering (P2 caveat) can be checked live. No gameplay change.
S8 result: ?gravetest=1 deployed (c5e5dfd, bundle index-DkhbSElA). Gravestones verified live: three grey upright stones render beside the well (cam 4,6,9). They are plain slabs with no inscription. The earlier miss on seed 1 was just a wrong spot. P2 gravestone caveat closed.
01:10 check: repo clean apart from untracked soak/plot scripts, live bundle index-DkhbSElA matches main. Next candidate (not started): winter food buffer, then main-road visibility in the dense late game. Reason: both are the open items from S4/S6. Each needs a soak before any deploy.
01:41 review of the winter food buffer idea. Food only leaves stock through eating (2 per meal), trades and the feast (90, only when food >85% of cap), so a pre-winter stock is not being wasted by the feast. The dip comes from farm output (x0.45 in winter, x0.35 in blight). A buffer would need a new farm-output or storage rule, which is a balance change with no measured need. Decided not to change the code. Still open: late-game road visibility.
02:11 check: no code change pending, live bundle unchanged. Road visibility left as an unverified observation, no change made.
07:00 request (user): on PC allow status (dash), chronicle and intervention panels open together. Wide screens (>=900px) no longer close each other; chronicle shifts right of the status panel; mobile unchanged (exclusive). UI only, sim untouched.
07:06 user bug: panel buttons needed several clicks. Cause: renderDash/Iv/Chron rewrote the button label every tick, so the click's mousedown and mouseup hit different nodes. Now the label is only rewritten when it changes, and open buttons get an .on class (brass fill) plus aria-pressed. UI only.
10:03 user direction: village needs trials, watch-it-like-an-ecosystem purpose. T1 harsher raids. Baseline 100d x 6 seeds: ~12 raids, 0-2 graves, nothing happened. Changes: from day 30 raids every 4-7 days (was 6-9); raid size +1 per 12 residents; from day 25, 1 raid in 5 is 1.5x size; raid death cap 2 + day/40 (max 5). After: 14-16 raids, 2-12 graves per 100 days, pop avg 60-67 (was 63-68), min 30-33 (same), no collapse. 40d soak pop 50-53, unchanged early game. soak2.ts reports raids/graves/pop.
10:34 E1 wildlife (cand 1+2): deer population in sim (logistic growth in warm seasons, winter starvation by forest capacity, foragers hunt at low rate for +7 food, drift-in when extinct). 6 seeds x 120d: deer 3-18, hunted ~40/120d, pop min 30-33 unchanged. Renders deer boxes in forest ring, dash card. Save field game/hunted.
10:43 E2 plague (cand 5, bobthief zombie-infection SIR idea): outbreak every 14-24d from day 16; sick 4-7 days, work x0.5, mood -3/day; spreads daily to housemates and people within 6 units (p 0.22, chapels cut it up to 50%); deaths 1% adult/4% child/7% elder per sick day; recovered immune 50 days. 6 seeds x120d: 3-4 outbreaks, peak sick 16-35, 2-8 plague deaths, popMin 30-33, no collapse. 40d pop avg 38-44.
11:20 E2b long-run fix. Live seed 3 at day ~600 showed famine and collapse; 450-600 day soaks (seed 3: pop 19 at 600, seed 1: 27 at 450) confirmed T1 raids plus E2 plague were too much late (baseline stayed ~80). Changes: raid death cap 2 + day/100 (max 3, was up to 5), raid interval 5-8 days from day 30 (was 4-7), raid size hard cap 16, plague spread 0.17 (was 0.22), outbreak every 18-30 days, wells cut spread (10% each, max 30%), plague no longer adds raid fear, relief caravan (food +55, once per 10 days) when food <8 and pop >20. After: seed 1 450d pop 77-80, seed 3 600d pop 92-95, seeds 2,5 graves 5-7 per 120d (was 0-2 before T1), popMin 31-33, 40d pop avg 43.
11:26 E3 disasters (cand 6, bobthief fire-spread idea): from day 22 every 10-16 days: summer drought (3d, farms x0.6), winter cold snap (2d, food eaten x1.25, wood -12/day, mood -1/day, illness x1.3), fire (house/farm/store/market; neighbours within 7 may catch 30% each unless a well is within 9; no start in rain; damaged+wood loss). Balance: farms ahead of winter now pop/12, relief caravan food 80. Soaks: seed1 450d pop 78-83, seed3 450d pop 91, seed4 40d avg 42, no collapse. First try (cold 3d x1.4, drought 4d x0.5) collapsed seed 1 to 30 at 450d, so softened.

## E4 traits (cand 8)
Personality now mechanical: hardworking work x1.12, curious forage x1.2, kind/shy chat mood 0.6/0.3, brave raid dmg x1.3, shy non-guards hide, easygoing discontent x0.7. Soak 450d: seed1 pop 81, seed3 pop 84.

## E5 observation tools (cand 11)
History graph and chronicle already existed; added camera follow link in resident panel (toggle, smooth). No sim change.

## E6 ambience/status icons (cand 12, part)
Head-top status icons: sick (plague) always, hurt only during raid attack (hp never regenerates in sim, so not shown afterwards). Emoji canvas sprites, no external assets. No sim change.

## E7 livestock (cand 4)
herd: 2 per farm cap, from day 12, breeds outside winter, +0.12 food/head/day, cold snap kills (30%/day), winter shortage slaughter (+6 food). Sheep render beside farms; dash card Deer / Herd. Soak 450d seed1 pop 76 (was 81, noise level).

## E8 economy part 1 (cand 13)
With a market: daily sell of stock above 85% cap (down to 70%) for coin at 60% of a wave price, buy food/wood when low at 120%. Prices drift on fixed sine waves (no rng), food dearer in winter. Coin saved, dash line shows coin and prices. Soak 450d seed1 pop 80, 300d seed3 pop 80.

## E9 raid variety (cand 7)
Raid kinds by day hash (no rng): thief (day>=15, size x0.6, faster, steals 35% food, no building damage), arson (day>=40, extra damage and wood loss, worse with no well within 9), raid (default). New toasts and sounds. Soak 450d seed1 pop 79, seed3 pop 84.

## E10 reputation and rumours (cand 10)
rep 0-100 (start 50): +0.4/day mood>=60, -0.6 food<10, -0.5 sick>=4, -0.3 fear>=3, +4 raid win, -3 raid death. Crossing 75/25 writes a rumour line in the chronicle. Sways sell/buy prices. Coin sink: paid feast at 300 coin (12 day cooldown). Coin still piles up (about 10k by day 120). Soak 450d seed1 pop 79, seed3 pop 86.

## E11 predators (cand 3)
Winter wolf packs (2-4) in ~60% of winters after day 30, derived from date (no save, no rng): deer cull, 40%/day to take a sheep unless 2+ towers. Dark wolves render at forest edge. Soak 450d seed1 pop 82, seed3 pop 86.

## E12 family and generations (cand 9)
Bonded adult housemates have a child (6%/day check, needs pop<85% of cap, food>=60, no raid). Children grow up at 40 days (villager), adults become elders at 260 days, elders die of old age (0.4%/day after 300 days). Model rebuilt on role change. Soak: seed1 450d pop 86, seed3 450d pop 80 (elders 13, children 0-3).

## R2-A balance + intervention (user 16:43)
TUNE defaults: first raid day 12, gap x0.6, size x2 (cap 24), no raid death cap, raider hp 60, damage x2.5, migrants blocked while fear>=2 or rep<=30, raids even on tiny hamlets, game over when <6 residents after day 12. New: guard drill (3 levels) and palisade (3 levels), buttons in the intervention panel (20 influence + resources); delegate mode buys them automatically. hard.ts measures: no intervention over@21-28 on seeds 1-6 (limit 30); delegate alive 300d (pop 52/31 seeds 3,4; 75/49 seeds 1,2 with a harsher test config), 450d seeds 1,5 pop 73/81.

## R2-B economy 2
Mercenaries: 200 coin, during a raid, hit raiders x1.5 for that raid; delegate hires automatically, manual button in the intervention panel. Merchants earn 0.8 coin/day each with a market. hard.ts: no-intervention over@21-28 (6/6 seeds), delegate 300d seed3 pop 78, seed4 pop 66 (was 52/31).

## R2-C trial effects
- Burning buildings now show flames and smoke for the fire disaster (sim.fires, visual only, not saved). Cold snap: breath puffs on residents. Drought: floating dust motes. No external assets added (pixelfx licence check not completed, so none used).

## R2-D village goal quests
- One goal at a time (stock food / build a market / reach +3 residents), 8-10 day window, next one 8 days after. Success: rep +5, influence +5, mood +10. Failure: rep -2, mood -4. Chronicle lines, toast, and the goal is shown in the intervention panel. Saved (quest, qNext, qN).
- Soaks: no-intervention over 21-28 days on 6/6 seeds; delegate 300 days alive on seeds 3 (pop 54) and 4 (pop 30).

## R2-E chronicle rewind
- Chronicle rows that name a living resident show a target mark and jump to that resident with the follow camera on tap.

## R2-F specialist jobs (13 new)
- hunter, woodcutter, miner, fisher, herder (no/farm need), smith (smithy), priest (chapel), healer (well), innkeeper (tavern), bard (tavern, pop 18), weaver (market), scout (tower, +10s raid warning each), teacher (8 houses, children grow up at 32 days). Villagers are promoted daily without rng, always leaving 3 villagers. Each has a small daily effect (specEffects in sim.ts), its own coat colour and hat, and an emoji label in the resident panel and dashboard.
- Soaks: no-intervention over at 22-29 days on 6/6 seeds; delegate 300 days alive on seeds 3 (pop 41) and 4 (pop 76).

## R3-1 verification, dashboard, job interactions
- Delegate 300 days alive on all 6 seeds (pop 45/78/60/39/48/90 at various builds). Manual proxy (auto upgrades and mercs but no delegate) pop 72-85 at 60-120 days, coin piles up (5-8k): needs sinks (caravans).
- New over rule: after day 30, fewer than 14 residents ends the story (seeds 7 and 10 lingered at pop 8-11). No-intervention over at 22-31 days on 10/10 seeds.
- Dashboard: goal progress bar, threats (fear, next raid, upgrades), economy (rep bar, coin, tools, influence, market prices), wider job labels.
- Job interactions: smith +10% guard damage, healer cures, bard + innkeeper hold a tavern night every 10 days (+8 mood, chronicle).

## R3-1b raid escalation instead of an extra end rule
- Removed the 'under 14 after day 30' rule (over2Pop 0). Raids now ramp up from day 18: esc = min(1.3, (day-18)*0.12), scaled down by defence (x max(0.35, 1-0.12*(drill+fort))). Raid size x(1+esc), raid gap /(1+0.6 esc). Drill and palisade go to 5 levels. Dashboard shows a threat level chip.
- Soaks: no intervention over at 18-34 days on 12/12 seeds (22-26 typical, s5 34, s7 32). Delegate 300 days alive on seeds 1-7.

## R3-2 neighbour villages
- Two neighbours (Pinewood, Riverford) with goodwill 0-100 (start 30, fades 0.6/day). Gift = 120 coin, +18 goodwill, +1.5 rep (buttons in the intervention panel, delegate auto-gifts when coin >= 400). Goodwill >= 55 at a raid warning: neighbours send sellswords for that raid (once per 12 days). Saved (nb, nbAid). Dashboard chips show goodwill.
- Soaks: no intervention 18-34 days on 12/12; delegate 300 days alive on seeds 1-6 (pop 73-93, coin now spent instead of piling up).

## R3-2b six villages (player + 5 neighbours)
- Neighbours: Pinewood (trade: >=40 goodwill gives +1 coin, +0.5 food/day, trade event), Riverford (farming: +1.2 food/day, food aid when starving), Ironhold (warlike: >=55 sends sellswords at raids), Redcliff (hostile, starts 8: below 20 steals food and raids grow x1.25), Moonwood (scholars: heals, +mood). Diplomatic event every 9 days (plea for food, trade, raid). Gift buttons for all five, dashboard bars, delegate gifts to the lowest goodwill when coin >= 400.
- Soaks: no intervention over at 17-38 days on 12 seeds (s7 and s10 at 38); delegate 300 days alive on seeds 1-7.

## R3-4 chronicle book, raid warning vignette
- Chronicle panel: export link downloads a .txt (title, day, pop, rep, coin, jobs, neighbour goodwill, then all chronicle lines). Raid warning/attack: pulsing red vignette on screen edges (body[data-raid]). Neighbour bar labels shortened. No sim change.

### 12/10 R4 · 마을 현황판
- 개요/인구/자원/건물/위협/외교/경제/목표/통계 9개 탭. 저장형 일별 그래프는 최근 360일, 누적 수치는 기록 시작일부터. 이전 저장은 기존 진행을 유지하며 대시보드 수치는 패치 후 새로 수집.
- 인구와 수요/건강, 재고 변화 및 감소 추세 기준 고갈 추정, 건설 상태, 습격 규모·피해, 이웃 5곳 우호도, 실제 금화 수입·지출, 목표 이력, 주민 관계·기록. 이주민과 출생/떠남/사망, 알 수 없는 과거 정보는 구분.
- 토글과 탭, 한국어 기본/EN, Chrome 1200px 및 390px, 주민 상세 열기, 연대기 클릭(카메라 추적 모드), 실제 TXT 다운로드를 로컬 빌드에서 확인. 실제 폰 Safari/터치 및 라이브 QA 별도.
- 시뮬레이션 균형 상수 변경 없음: 무개입 시드 1~12 전부 17~38일에 종료, 위임 시드 1~2 모두 300일 생존(76/88명).
- 보강: 기존 v2 저장 이관/새 기록 복원, 실제 금화 총액 대사, 습격 이력, 양 언어 렌더 회귀 테스트 추가(`npx tsx tests/dashboard.ts`). Chrome 재현용 새 마을에서 습격 경고/진입 붉은 테두리와 시안의 직업별 외형을 각각 캡처 확인. 동작 줄이기 설정에서는 경고 효과가 깜박이지 않음.

### 12/10 R5 · 연대기 탐색
- 전체/주민/위기/마을/외교 필터와 분류 표시. 분류 버튼과 내보내기는 스크롤 중에도 유지. TXT는 필터와 상관없이 전체 기록을 내보냄.
- 모바일에서 연대기와 주민 창 겹침을 막고, 주민 기록을 누르면 연대기가 접히면서 해당 주민 정보와 카메라 추적이 열림. 주인공이 확정되지 않는 옛날 동명이인 기록은 잘못된 주민으로 이동하지 않음.
- 출산 기록에서 자리 표시자 대신 부모 이름 두 개 표시. Chrome 390px에서 필터, TXT 내려받기, 추적 전환과 화면 겹침 없음 확인. 시뮬레이션 규칙 변경 없음.

### 12/10 R6 · 주민 추적과 모바일 표시
- 주민 창에서 추적 시작/해제와 닫기, 클릭으로 집이나 일터의 건물 창 열기. 건물 창에도 닫기 제공. 지도에서는 보이는 주민만 선택.
- 연대기에서 역병/습격/원인 미기록 사망을 구분하고, 출산/친구/경쟁/애도의 상대를 주민별 기록에서 확인. 이전 저장 호환 유지.
- 320px에서 상하단 버튼의 줄바꿈 억제. Chrome 320/360px에서 대시보드 9개 탭, 주민 창, 건물 이동 및 연대기 추적 확인. 밸런스 변경 없음.

### 12/10 R7 · 기간별 추이
- 인구·자원·외교·경제·통계 그래프에 최근 7/30/90/360일 선택. 기본 30일, 탭을 바꿔도 선택 유지.
- 실제 기록 범위와 시작·끝 값 표시. 기록이 없는 날을 채우지 않고, 그래프 가로축 간격은 게임 날짜 기준. 저장 데이터·게임 규칙 변경 없음.
- 저장 기록 필터 테스트 및 Chrome 320px에서 기간 전환, 실제 표본 범위, 탭 간 유지, 영문 전환 확인.

### 12/10 R8 · 건물 찾아보기
- 건물 탭에서 공사 중인 건물의 진행률과 완공한 건물의 종류별 목록·시설별 인원/정원을 표시. 목록에서 건물 상세를 직접 열 수 있음.
- 모바일에서는 건물 상세를 열 때 대시보드를 접고, PC에서는 같이 표시. 건물 링크를 누르는 중 실시간 갱신이 링크를 교체하지 않도록 보완. 주거 수용은 완공한 주택에 배정된 주민만 집계.
- 자동 테스트 및 데스크톱/360px Chrome에서 건물 상세 연결 확인. 저장 데이터·게임 규칙 변경 없음.

### 12/10 R9 · 일별 통계 CSV
- 통계 탭에서 기록 전체(최대 360일) CSV 다운로드. 그래프 기간과 별개, 한·영 헤더, UTF-8 BOM, 날짜와 수치 18열. 기록이 없으면 다운로드 비활성.
- 실제 다운로드 파일의 18일·18열과 한글/영문 헤더 검증. 저장 데이터·게임 규칙 변경 없음.

### 12/10 R10 · 상태별 주민 찾기
- 인구 탭에서 환자·부상·배고픔·지침·불만·집 없음으로 주민을 보고 바로 상세 정보로 이동. 그룹마다 우선 관찰할 최대 6명과 나머지 인원 표시.
- Chrome 360px에서 역병·부상 등 실제 주민 링크가 상세 창을 여는지 확인. 영어 경고 주민 목록 회귀 테스트 추가. 저장과 규칙 변경 없음.

### 12/10 R11 · 외교 지원 조건
- 외교 탭에 이웃별 현재 혜택 조건, 모자란 우호도, 적대 마을 위협 기준을 표시. 용병 지원과 강나루 기근 지원을 각각 조건 부족·충족·재지원 대기로 구분.
- Chrome 320px 한·영, 자동 테스트로 우호도 경계·3개 이웃 조건·재지원 대기 확인. 규칙과 저장 데이터 변경 없음.

### 12/10 R12 · 마을 종료 후 기록 열람
- 자연 종료 뒤에도 마을을 재시작하지 않고 대시보드·연대기를 읽고 CSV/TXT를 받을 수 있음. 새 마을을 시작하려면 기록 삭제 확인 필요. 기록 열람 중 종료 화면으로 돌아갈 수 있음.
- Chrome 360px에서 23일차 자연 종료, 열람, 일시 정지 상태, 실제 CSV/TXT, 영문 전환 검증. 게임 규칙과 저장 버전 변경 없음.

### 12/10 R13 · 마을 기록 저장 안정성
- 프레임 속도와 별개로 10초마다 저장을 시도하고 페이지를 떠날 때도 저장. 브라우저가 저장을 거절하면 한·영 경고를 표시하고 다음 성공 때 숨김.
- 저속 Chrome에서 12일치 추이 자동 저장 및 재접속 복원 확인. 저장 용량 오류를 재현해 경고, 화면 정상 동작, 저장 복구 확인. 저장 버전·게임 진행 속도 변경 없음.

### 12/10 R14 · 자원 탭 생태 지표
- 성숙·생장 나무 수, 채집 가능한 돌·덤불, 계절과 날씨, 농사 계절 계수, 사슴·가축·겨울 늑대 수를 표시. 사슴·가축 추이는 이미 저장되던 일별 기록을 기간별로 표시.
- Chrome 360px에서 한·영 표시와 7일 범위를 검증. 규칙·저장 형식 변경 없음.

### 12/10 R15 · 습격 집계
- 위협 탭에 기록된 방어 성공률, 마지막 습격 종료일, 최근 최대 60회 상세의 사망·타격·식량/목재 손실 합계. 이웃의 소규모 약탈과 아직 진행 중인 습격은 상세 합계에서 제외.
- Chrome 360px 한·영과 자동 집계 테스트 검증. 규칙·저장 형식 변경 없음.

### 12/10 R16 · 주민 활동
- 인구 탭에 주민의 현재 또는 이동 중인 목적 활동과 이동 인원 수를 표시. 거주 주민만 집계하고 이동 중인 사람은 도착 후 활동에 포함한다고 안내.
- Chrome 360px 한·영 및 총인원·이동 집계 검증. 규칙·저장 형식 변경 없음.

### 12/10 R17 · 키보드로 관찰 창 사용
- 대시보드·연대기·개입 창 열림 상태를 접근성 속성에 연결. Esc 닫기 및 버튼으로 초점 복귀, 키보드 초점 표시, 소리·화질·언어 레이블 개선. 종료 화면 뒤의 입력을 잠그고 기록 열람 시 초점을 통계 탭으로 이동.
- Chrome 390px에서 Esc, 초점, 모달 전환, 한·영 레이블 검증. 실제 음성 스크린리더는 미검증. 규칙·저장 형식 변경 없음.

### 12/10 R18 · 가로 화면 패널
- 짧은 가로 화면에서 탭을 두 줄로 배치하고 대시보드·연대기 높이를 맞춤. 자원과 알림이 화면 버튼을 가리지 않으며, 중간 폭에서 주민/건물 상세를 열면 기존 목록을 접음.
- Chrome 1200px 데스크톱에서 740×390 가로 화면 전환과 패널 겹침 해소 확인. 규칙·저장 형식 변경 없음.

### 12/10 R19 · 통계 탭 특별한 날
- 저장된 일별 기록에서 최고 인구일, 하루 최다 출생·사망일, 기분이 가장 좋았던/가라앉았던 날을 날짜와 함께 표시. 출생·사망은 누적 열의 증가분으로 계산해 기록 첫날은 제외. 기록이 없으면 이 항목을 숨김.
- 기록 항목에 가장 최근 재해와 그 날짜를 추가. 재해가 없으면 '없음'으로 표시.
- 자동 테스트와 Chrome 390px 한·영 렌더링 검증. 규칙·저장 형식 변경 없음.

### 12/10 R20 · 연대기 검색
- 연대기 상단에 검색 상자를 두고 입력한 글자가 본문이나 날짜에 들어가는 기록만 표시. 분류 필터와 함께 쓸 수 있고, 검색을 지우면 전체 기록이 돌아옴. 맞는 기록이 없으면 그렇게 안내.
- TXT 내보내기는 검색과 상관없이 전체 기록을 저장. Chrome 390px 한·영에서 검색, 분류 결합, 복원, 안내 문구 확인. 규칙·저장 형식 변경 없음.

### 12/10 검증 · 전문 직업 자연 발생
- 위임 모드 300일 시뮬레이션(seed 1·2)에서 장기 생존(76명·88명)을 확인. Seed 2의 300일 시점 생존 주민에 전문 직업 13종이 모두 존재. 직업을 직접 배정하거나 게임 규칙을 바꾸지 않음.
- 이는 시뮬레이션 검증이며, 일반 플레이 화면의 전문 직업별 외형 검증은 별도임.

### 12/10 R21 · 개별 습격 기록
- 위협 탭에서 종료일, 유형, 인원, 방어 결과 및 피해를 습격별로 구분. 기본 최근 10회, 더 많으면 보관한 최대 60회까지 펼쳐 볼 수 있음.
- 360px Chrome에서 실제 종료된 습격 및 테스트용 12건 기록으로 한·영 전환과 펼치기·접기, 초점 복귀를 확인. 게임 규칙 및 저장 형식 변경 없음.

### 12/10 R22 · 연대기 작은 화면
- 모바일에서 시작 주소가 여러 패널을 요청해도 서로 가리지 않게 한 패널만 표시. 검색을 바꾸면 결과를 위에서부터 보여 줌. 패널 높이에 따라 연대기 목록이 줄어들며 마지막 항목까지 스크롤 가능.
- Chrome 390px 세로와 740×390 가로를 확인. 게임 규칙·저장 형식 변경 없음.

### 12/10 R23 · 목표 탭 수치 및 일정
- 현재 목표의 마감일과 진행 수치, 조건 충족 시 실제 판정 시점, 장터 목표에서 공사 중인 장터의 진행률을 표시. 목표가 없으면 빠르면 언제 새 목표가 생기는지 또는 주민 수 조건을 안내.
- 자동 테스트와 Chrome 360px 한·영에서 실제 식량 목표와 대기 상태 확인. 규칙·저장 형식 변경 없음.

### 12/10 R24 · 통계 날짜 정확도
- 출생·사망은 실제 사건 날짜가 아닌 연속 일별 표본 사이 누적 수치의 변화라고 명시. 날짜에 빈 구간이 있거나 비교할 표본이 부족하면 날짜별 숫자를 만들지 않음. 표본 범위와 표본 최고 인구 표시.
- 표본 1개, 날짜 건너뜀, 연속 기록의 자동 테스트와 390px 한·영 Chrome 확인. 저장 형식과 시뮬레이션 변경 없음.

### 12/10 R25 · 추이 그래프에서 누락 날짜 표시
- 연속된 기록끼리만 선으로 연결하고 양옆 기록이 없는 표본은 점으로 표시. 저장 누락이 있는 기간에는 전체 날짜 수와 실제 기록 날짜 수를 함께 표시.
- 자동 캔버스 호출 테스트, 390px Chrome 한·영 및 누락일 테스트 저장으로 레이아웃 확인. 규칙 및 저장 형식 변경 없음.

### 12/10 R26 · 자원 저장 여유와 증감
- 식량·목재·석재의 실제 재고/한도와 남은 저장 여유를 표시. 자원·경제 탭의 직전 일간 증감과 고갈 추정은 연속 표본을 비교할 수 있을 때만 계산.
- 자동 테스트와 390px 한·영 Chrome에서 실제 재고와 누락일 테스트 저장 확인. 규칙 및 저장 형식 변경 없음.

### 12/10 R27 · 창고 한도 구성
- 도구도 식량·목재·석재와 같은 자원별 저장 한도의 적용을 받으므로 재고/한도와 남은 여유를 표시. 금화는 별도. 완공 창고와 장터가 한도에 더하는 양을 표시.
- 자동 테스트 및 390px 한·영 Chrome 확인. 규칙·저장 형식 변경 없음.

### 12/10 R28 · 주민 상태 상세 수치
- 인구 탭 상태별 카드에 질병 수치·체력·배고픔·기력·불만을 각각 표시. 주민 창으로 이동하기 전에 어느 주민을 먼저 확인할지 판단할 수 있게 함.
- 자동 테스트 및 Chrome 360px 실제 질병·부상 수치와 주민 상세 이동 확인. 규칙·저장 형식 변경 없음.

### 12/11 R29 · 자동 교역 적용 단가
- 경제 탭에서 장터 완공 시 평판을 반영한 단위당 금화 구매가·판매가를 표시. 석재는 자동 구매 대상이 아님을 명시.
- 계산 값과 실제 거래 결과가 일치하는지 자동 테스트. 장터 없는 상태 및 장터를 넣은 테스트 저장에서 390px Chrome 한·영 확인. 실제 거래 로직 및 저장 형식 변경 없음.

### 12/11 R30 · 글꼴에 덜 의존하는 관찰 화면 (로컬)
- 300일 진행한 시뮬레이션 저장을 라이브 390px Chrome에서 열어 직업 13종 모델의 초기화를 확인. 실제 플레이 중 외형 전환을 전부 관찰한 것은 아님. 이 테스트에서 일부 기기 글꼴에 없는 이모지가 네모로 보이는 문제 재현.
- 직업 이름은 읽을 수 있는 텍스트만 표시하고, 모바일 음향·화질·연대기·현황 버튼에는 벡터 아이콘과 접근성 이름을 사용. 로컬 빌드·테스트·화면 검증 완료. 배포 토큰이 만료되어 R29부터 미배포.

### 12/11 R31 · 날짜로 연대기 검색 (로컬)
- `8`, `8일차`, `Day 8`처럼 입력하면 8일차 기록만 찾고, 18일차에 잘못 맞지 않음. 전각 숫자, 영문 대소문자, 연속 공백을 정규화. 본문 검색과 분류 필터 유지.
- 자동 테스트와 390px Chrome 한·영 확인. 로컬만 준비, 미배포.

### 12/11 R32 · 주거 여유와 건물 수 (로컬)
- 건물 탭에 완공/공사 중 개수와, 완공 주택의 빈자리 및 공사 중 주택의 예정 정원을 별도로 표시. 공사 중인 집은 현재 수용량에 더하지 않음.
- 자동 집계 테스트와 Chrome 360px·데스크톱 건물 링크 재검증. 로컬만 준비, 미배포.

### 12/11 R33 · 장부 순증감과 기존 잔액 (로컬)
- 경제 탭에 장부에 남은 수입·지출의 순증감을 합쳐 표시. 금고 잔액과 장부 누적 합계가 다른 기존 저장은 그 차이를 따로 표시하며 과거 거래를 추정하지 않음.
- 자동 합계 테스트와 390px Chrome 한·영, 장부에 100 금화가 반영되지 않은 테스트 저장 확인. 로컬만 준비, 미배포.

### 12/11 R34 · 개요에서 상세 탭 바로 열기 (로컬)
- 개요의 목표·위협·경제 요약에서 해당 상세 탭으로 바로 이동. 이동한 탭의 시작 위치와 키보드 초점을 맞춤.
- Chrome 360px에서 세 링크, 초점 이동, 영문 전환 확인. 로컬만 준비, 미배포.

### 12/11 R35 · 진행 중인 습격 피해 (로컬)
- 위협 탭에 습격이 시작된 뒤의 누적 타격 횟수와 식량·목재 피해를 표시. 종료된 습격의 이력과 합계는 기존대로 별도 집계.
- 자동 회귀 테스트 및 360px Chrome 강제 습격에서 경고 중 미표시, 습격 중 타격 2·식량 15·목재 10 손실, 영문 전환 확인. 로컬만 준비, 미배포.

### 12/11 R36 · 건물 번호와 전체 재고 표기 (로컬)
- 건물 제목에 목록과 같은 고유 번호를 표시. 창고에서는 개별 재고가 아니라 마을 전체 재고임을 명시하고, 식량·목재·석재·도구의 자원별 한도를 수치로 표시. 완공 창고 +120, 장터 +50의 계수는 시뮬레이션과 화면에서 하나를 공유하므로 게임 수치는 그대로.
- 자동 테스트에서 공사 중 창고를 한도에 포함하지 않는지 확인. 300일 진행 테스트 저장을 사용해 Chrome 360px 한·영 및 데스크톱에서 서로 다른 창고 링크와 표시를 확인. 로컬만 준비, 미배포.

### 12/11 R37 · 방문객과 기분 분포 (로컬)
- 인구 탭에 전체 인구에서 제외한 현재 방문객 수와 주민 기분 중앙값 표시. 반올림한 기분 점수를 겹치지 않는 구간에 넣고, 주민이 없으면 중앙값과 평균 거주 기간은 공란으로 표시.
- 구간 경계와 방문객 제외를 자동 테스트. 방문객을 추가한 300일 진행 테스트 저장에서 Chrome 360px와 한·영 전환을 확인. 로컬만 준비, 미배포.

### 12/11 R38 · 짧고 좁은 화면의 탭 이름 (로컬)
- 320×430 화면에서 영문 Diplomacy와 Economy 탭 이름이 이웃 버튼과 겹치는 문제를 재현. 폭 380px 이하의 짧은 화면에서는 3열로 배치하고, 위쪽 자원바와 아래쪽 조작 버튼 사이에서 본문을 스크롤할 수 있게 함.
- Chrome 5가지 화면 크기 × 9개 탭 × 한·영(90개 조합)에서 탭 문자가 버튼 밖으로 넘치지 않고 최하단까지 스크롤되는지 자동 확인. 320×430 영문 캡처도 확인. 미배포, 공개판은 R37.

### 12/11 R39 · 차트 수치 요약 (로컬)
- 기간별 추이 범례에 시작·끝 값과 최저·최고를 글자로 표시해 차트 선과 색을 보지 않고 비교할 수 있게 함. 한 표본일 때는 값 하나, 표본이 없으면 수치를 표시하지 않음. 중간값을 지어내지 않고 선택한 기간의 실제 표본만 사용.
- 누락 날짜, 한 표본, 빈 기록, 한·영 렌더링 회귀 테스트와 390px Chrome 기간 전환을 확인. 실제 음성 낭독 미검증. 미배포, 공개판은 R37.

### 12/11 R40 · 자동 교역이 시작되는 조건 (로컬)
- 경제 탭에 완공 장터의 자동 판매·구매 조건, 구매 상한을 설명. 시뮬레이션과 화면이 같은 상수를 공유하며 기존 거래 규칙을 바꾸지 않음.
- 기존 거래·장부 회귀 테스트 및 완공 장터 유무에 따른 Chrome 390px 한·영 표기를 확인. 미배포, 공개판은 R37.

### 12/11 R41 · 목표까지 남은 양과 게임 날짜 (로컬)
- 목표 탭에 마감까지 남은 게임 일수, 오늘 마감, 마감 후 판정 대기를 구분. 조건을 아직 충족하지 못하면 부족한 식량(정수 단위), 주민 수 또는 완공 장터를 표시. 시뮬레이션의 목표 판정은 바꾸지 않음.
- 마감 경계·199.9/200 식량·목표 충족 자동 테스트, 360px Chrome 한·영 목표 표시 확인. 미배포, 공개판은 R37.
