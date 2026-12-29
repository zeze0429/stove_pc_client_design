/**
 * 게임 카탈로그 — 클라이언트 전체 공통 게임 정보 (단일 출처)
 * -------------------------------------------------------------
 * 사이드바(스토브게임 · 즐겨찾기), 라이브러리(빠른 실행 · 보유게임),
 * PC방 혜택 팝업이 모두 여기서 게임 이름 · 장르 · 썸네일을 가져온다.
 * 같은 게임을 페이지마다 따로 적지 않는다 — 게임을 추가 · 수정할 때는 이 파일만.
 *
 * 썸네일은 assets/games/{id}.png 한 장 (원본 그대로, 화면마다 크기만 다르게 표시).
 * 원본이 png가 아니면 ext로 확장자를 적는다 (예: ext: 'webp').
 * type: 단품 정식 게임이 아닌 상품만 적는다 — 'dlc' · 'demo' · 'collection'(합본팩) · 'utility'(소설 · 월페이퍼 등 부가 콘텐츠).
 *   스토어 상품 정보(product_detail_type · demo · product_type) 기준. 빠른 실행에는 정식 게임(type 없음)만 나온다.
 * 스토브게임(LOST ARK · 로드나인 등 사이드바 고정 그룹)은 라이브러리 보유게임에 넣지 않는다.
 * badges: 게임 목록 아이콘 뱃지 ['link'(링크 플레이 지원), 'multiplay'(PC방 무료)] — 사이드바 · 우측패널 · 게임 상세(18 링크 지원 마크)가
 *   모두 여기 값을 쓴다. 같은 게임은 어디서나 같은 뱃지 (사용자 11-19 "데이터는 항상 같아야")
 * 이 파일은 gnb-component.js 등 게임을 쓰는 스크립트보다 먼저 불러야 한다.
 */
var GAME_CATALOG = {
  // 스토브게임 썸네일은 스토어 GNB '인기 게임' 아이콘(gnb_img) 원본
  eclipse: { name: '이클립스: 더 어웨이크닝', genre: '', badges: ['link'] }, // 출시 전 — 스토어 장르 미등록
  lostark: { name: 'LOST ARK', genre: 'MMORPG', ext: 'jpg' },
  rodnine: { name: '로드나인', genre: 'MMORPG', ext: 'jpg', badges: ['link'] }, // 11-30 PC방 무료(multiplay) 뺌 — 스토브게임엔 없음(사용자). 원복 = ['link', 'multiplay']
  // 디자인 시험용 복제(11-27 사용자 "지금껀 두고 듀플리케이트해서 스토브게임 메뉴에") — 썸네일은 원본 게임 것(thumbOf), 상세 데이터는 js/game-detail-component.js에서 복제
  'lostark-test': { name: 'LOST ARK(test)', genre: 'MMORPG', ext: 'jpg', thumbOf: 'lostark' },
  'rodnine-test': { name: '로드나인(test)', genre: 'MMORPG', ext: 'jpg', badges: ['link'], thumbOf: 'rodnine' }, // 11-30 multiplay 뺌(원본과 같게)
  chaos: { name: '카오스 제로 나이트메어', genre: '로그라이트 RPG' },
  e7: { name: '에픽세븐', genre: '턴제RPG' },
  bts: { name: 'BTS 쿠킹온 STOVE : 타이니탄 레스토랑', genre: '캐주얼' },
  tales: { name: '테일즈런너', genre: 'Racing', ext: 'jpg' },
  'atom-rpg': { name: '아톰 RPG 트루도그라드 디럭스 컬렉션', genre: 'RPG', type: 'collection', badges: ['link', 'multiplay'] },
  ghostrunner: { name: '고스트러너: 컴플리트 에디션', genre: '액션', badges: ['multiplay'] }, // 11-30 PC방 무료 뱃지(사용자 "고스트러너에 붙여줘")
  naheulbeuk: { name: '던전 오브 나흘벅: 더 아뮬렛 오브 카오스', genre: 'RPG', ext: 'jpg' }, // 12-01 사용자 추가(store.onstove.com/ko/games/1027), 썸네일 = 스토어 titleImageSquare(TEH.jpg)
  'deluvian-winds': { name: '딜루비안 윈즈 (Diluvian Winds)', genre: '시뮬레이션' },
  scarf: { name: '스카프 (Scarf)', genre: '어드벤처', ext: 'jpg' },
  'floppy-knight': { name: '플로피 나이트 (Floppy Knights)', genre: '전략' },
  'novena-diabolos': { name: '노베나 디아볼로스', genre: '비주얼 노벨' },
  'bullet-delivery': { name: '총알배달 우주반점: 프리퀄 단편소설 (STOVE 한정)', genre: '액션', type: 'utility' },
  illips: { name: '일립스 (Elypse)', genre: '플랫포머', ext: 'jpg' },
  undying: { name: '언다잉 (UNDYING)', genre: '액션', ext: 'jpg' },
  'bus-world': { name: '버스 월드 (Bus World)', genre: '시뮬레이션' },
  // 12-09 사용자 "요령 마을 → Don't Touch Mine(데이터)": 온스토브 스토어 상품(썸네일 500 원본, 장르 = 스토어 첫 장르). 직전 = 'yoryeong-village' 요령 마을: 요령사의 길 (Yaoling: Mythical Journey) · RPG
  'dont-touch-mine': { name: "Don't Touch Mine", genre: '캐주얼', genres: ['캐주얼', '액션', '전략'] },
  hwayeonwol: { name: '화연월의', genre: '비주얼 노벨' },
  'fog-detective': { name: '안개 탐정: 네온 바다의 이야기 (Tales of the Neon Sea)', genre: '어드벤처', ext: 'jpg' },
  'under-blue-horizon': { name: 'Under the blue horizon - Aquarium', genre: '캐주얼', genres: ['캐주얼', '시뮬레이션'] },
  'suicide-countdown': { name: 'Suicide Countdown: 7 Days', genre: '비주얼 노벨', genres: ['비주얼 노벨', '어드벤처', '공포'] },
  'happy-quest': { name: '해피 퀘스트', genre: '캐주얼' },
  'four-lights': { name: '네개의 빛 : 제 1세계 [Iruka Route]', genre: '비주얼 노벨' },
  cabbage: { name: '카베지 (Carbage)', genre: '레이싱', ext: 'jpg' },
  utawarerumono: { name: '칭송받는 자: 거짓의 가면 - DLC 합본팩', genre: '비주얼 노벨', genres: ['비주얼 노벨', '어드벤처', '시뮬레이션'] },
  'atom-rpg-supporter': { name: '아톰 RPG 트루도그라드 DLC 서포터팩 (Trudograd - Supporter Pack)', genre: 'RPG', type: 'dlc' },
  'gigabash-4-titans': { name: 'GigaBash - 4 Titans DLC', genre: '액션', genres: ['액션', '어드벤처', '캐주얼'], type: 'dlc', ext: 'jpg' },
  'flower-survivors-ribo': { name: '플라워 서바이버스 DLC - 영웅 리보', genre: 'RPG', genres: ['RPG', '액션', '슈팅'], type: 'dlc' },
  'storm-maid': { name: '폭풍의 메이드: 시크릿 커리큘럼 콜라보 DLC', genre: '퍼즐', genres: ['퍼즐', '시뮬레이션', '캐주얼'], type: 'dlc' },
  // 12-09 사용자 "눈, 코, 입 → 스푸키친(이미지 · 데이터만)": 온스토브 스토어 스푸키친 DEMO 상품(썸네일 500 원본, 장르 = 스토어 첫 장르). 직전 = 'eyes-nose-mouth' 눈, 코, 입 · 기타 · demo
  spookitchen: { name: '스푸키친 Spookitchen', genre: '시뮬레이션', genres: ['시뮬레이션', '어드벤처', '퍼즐'], type: 'demo' },
  'hamster-talk': { name: '햄스터 톡', genre: '시뮬레이션', genres: ['시뮬레이션', '캐주얼', '기타'] },
  gigabash: { name: '기가배시 (GigaBash) : 괴수 몬스터 대난투', genre: '액션', genres: ['액션', '어드벤처', '캐주얼'] },
  sisters: { name: '시스터즈: 여름의 마지막 날 (Sisters: Last Day of Summer)', genre: '비주얼 노벨' },
  'dice-eater': { name: '다이스 이터: 초능력 추리 카드게임', genre: '시뮬레이션', genres: ['시뮬레이션', '어드벤처', '퍼즐'] },
  'into-the-room': { name: '인투더라움', genre: '액션' },
  'knight-overloaded': { name: '나이트 오버로디드 (Knight Overloaded)', genre: '액션' },
  dosul: { name: '도술회전', genre: '전략', genres: ['전략', '퍼즐', '캐주얼'], type: 'demo' },
  'infinite-incantation': { name: '무한의 주술 (Infinite Incantation)', genre: '액션' },
  'flower-survivors': { name: '플라워 서바이버스 - DEMO', genre: '액션', genres: ['액션', 'RPG', '캐주얼'], type: 'demo' },
  'whos-my-manito': { name: '후즈 마이 마니또 데모', genre: '비주얼 노벨', type: 'demo' },
  'everything-is-crab': { name: '에브리씽 이즈 크랩: 동물 진화 로그라이트 | Everything is Crab', genre: '액션', genres: ['액션', '전략', '기타'] },
  postal2: { name: '포스탈 2 (POSTAL 2)', genre: '어드벤처' },
  reblade: { name: 'Re:Blade', genre: '액션', genres: ['액션', 'RPG', '시뮬레이션'] },
  'zombie-shooting-star': { name: '좀비 슈팅스타: 아케이드', genre: '슈팅' },
  noexistencen: { name: '당신과 나의 존재불명 (The NOexistenceN of you AND me)', genre: '비주얼 노벨', genres: ['비주얼 노벨', 'RPG', '어드벤처'] },
  'primal-slidey': { name: '프라이멀 슬라이디 DX', genre: '레이싱', genres: ['레이싱', '캐주얼', '플랫포머'] },
  'critter-cove': { name: '크리터 코브 (Critter Cove)', genre: '어드벤처', genres: ['어드벤처', '시뮬레이션', '캐주얼'] },
  // 다운로드 관리 진입 화면(Figma 클라이언트_v3.1 67359:360700)에 나오는 게임 — 라이브러리 보유게임에도 있다 (사용자 11-13).
  // 썸네일은 그 시안 원본(러브인 로그인 두 개는 원본이 153px)
  yeogisa: { name: '여기사 아가씨 - 미연시 & 비주얼 노벨', genre: '시뮬레이션', genres: ['시뮬레이션', '비주얼 노벨'] },
  'yeogisa-alice': { name: '여기사 아가씨: 앨리스', genre: '시뮬레이션', genres: ['시뮬레이션', '비주얼 노벨'], type: 'dlc' },
  'yeogisa-bunny': { name: '여기사 아가씨: 바니걸', genre: '시뮬레이션', genres: ['시뮬레이션', '비주얼 노벨'], type: 'dlc' },
  'yeogisa-gangsi': { name: '여기사 아가씨: 강시복', genre: '시뮬레이션', genres: ['시뮬레이션', '비주얼 노벨'], type: 'dlc' },
  'yeogisa-voice': { name: '여기사 아가씨: 여기사의 <추가 대사팩>', genre: '시뮬레이션', genres: ['시뮬레이션', '비주얼 노벨'], type: 'dlc' },
  'lovein-login': { name: '러브인 로그인 (시크릿 플러스)', genre: '비주얼 노벨' },
  'lovein-login-asmr': { name: 'DLC_러브인 로그인 ASMR (시크릿 플러스)', genre: '비주얼 노벨', type: 'dlc' },
  'secret-curriculum': { name: '시크릿 커리큘럼', genre: '비주얼 노벨', genres: ['비주얼 노벨', '캐주얼'] }, // 원래 빠른 실행 광고용 미보유 게임이었는데 지금은 다운로드 관리 · 보유게임
  // 스토어 신작 (store.onstove.com 2026-10 신작 출시 목록) — 라이브러리 보유게임 채우기용
  'store-01': { name: '비욘드 디스 스타즈 (Beyond These Stars)', genre: '시뮬레이션', genres: ['시뮬레이션', '전략'] },
  'store-02': { name: 'Dynamite Blue', genre: 'RPG', genres: ['RPG', '액션'] },
  'store-03': { name: '미귀환 기록실', genre: '비주얼 노벨' },
  'store-04': { name: '럽플레이스', genre: '리듬', genres: ['리듬', '캐주얼'] },
  'store-05': { name: '파멸의 오타쿠', genre: '어드벤처', genres: ['어드벤처', '공포', '비주얼 노벨'] },
  'store-06': { name: '블로샤퍼: 꽃들의 전쟁', genre: '전략', genres: ['전략', 'RPG', '캐주얼'] },
  'store-07': { name: '안락온실 VR', genre: '시뮬레이션', genres: ['시뮬레이션', '어드벤처', '공포'] },
  'store-08': { name: '메테오는 예술이다', genre: '캐주얼', genres: ['캐주얼', '슈팅', '전략'] },
  'store-09': { name: '용사단 키우기', genre: 'RPG', genres: ['RPG', '전략'] },
  'store-10': { name: '봇틀링 (Botlings) - 꼬마 로봇: 자동화 대작전', genre: '전략', genres: ['전략', '시뮬레이션'] },
  'store-11': { name: '네온 어비스 2 (Neon Abyss 2)', genre: '액션', genres: ['액션', 'RPG', '슈팅'], ext: 'webp' },
  'store-12': { name: '안락온실', genre: '시뮬레이션', genres: ['시뮬레이션', '어드벤처', '공포'] },
  'store-13': { name: 'That Which Comes', genre: '기타', genres: ['기타', '액션', '슈팅'] },
  'store-14': { name: '라스트 소녀 전사', genre: '전략', genres: ['전략', 'RPG', '시뮬레이션'] },
  'store-15': { name: '어센딩 인페르노 (Ascending Inferno)', genre: '플랫포머' },
  'store-16': { name: 'Yellow Terminal', genre: '캐주얼', genres: ['캐주얼', '시뮬레이션'] },
  'store-17': { name: '777용사 ~시간을 거스르는 자~', genre: 'RPG', genres: ['RPG', '시뮬레이션', '캐주얼'] },
  'store-18': { name: 'MO or DO', genre: '캐주얼', genres: ['캐주얼', '액션', '전략'] },
  'store-19': { name: '좀비 버스터즈 (ZombieBusters: Reborn)', genre: '액션', genres: ['액션', '전략'] },
  'store-20': { name: '참지말고 뽑자!', genre: '시뮬레이션', genres: ['시뮬레이션', '캐주얼'] },
  'store-21': { name: '조선퇴마전', genre: '액션', genres: ['액션', 'RPG', '캐주얼'] },
  'store-22': { name: '바벨의 영주', genre: '시뮬레이션', genres: ['시뮬레이션', '전략'] },
  'store-23': { name: '시큐리티 51', genre: '시뮬레이션', genres: ['시뮬레이션', '공포', '캐주얼'] },
  'store-24': { name: '삼한쟁패', genre: '시뮬레이션', genres: ['시뮬레이션', '전략'] },
  'store-25': { name: '전설의 술안주', genre: '액션' },
  'store-26': { name: '귀신은 그림자가 없다', genre: '캐주얼' },
  'store-27': { name: 'Wielder', genre: 'RPG', genres: ['RPG', '액션'] },
  'store-28': { name: 'Island For Sale', genre: '어드벤처', genres: ['어드벤처', '캐주얼', '기타'] },
  'store-29': { name: 'Upload Aliens', genre: '액션' },
  'store-30': { name: '수박 만들기 2048', genre: '퍼즐', genres: ['퍼즐', '캐주얼'] },
  'store-31': { name: '프로젝트 폴라리스', genre: '액션', genres: ['액션', 'RPG'] },
  'store-32': { name: '악귀를 베라!', genre: '액션', genres: ['액션', '공포', '캐주얼'] },
  'store-33': { name: '귀척사', genre: '전략', genres: ['전략', '캐주얼'] },
  'store-34': { name: '비트디펜스', genre: '리듬', genres: ['리듬', '디펜스', '캐주얼'] },
  'store-35': { name: '타이거스톤', genre: '시뮬레이션', genres: ['시뮬레이션', '어드벤처'] },
  'store-36': { name: '등불 골짜기', genre: '캐주얼', genres: ['캐주얼', '전략'] },
  'store-37': { name: '대국삼국지', genre: '전략', genres: ['전략', '시뮬레이션'] },
  'store-38': { name: '인형 공방: 기워진 기억', genre: '공포', genres: ['공포', '어드벤처'] },
  'store-39': { name: '어깨 너머', genre: '어드벤처', genres: ['어드벤처', '퍼즐'] },
  'store-40': { name: 'Creator Chronicles', genre: '시뮬레이션', genres: ['시뮬레이션', 'RPG', '전략'] },
  'store-41': { name: '아스트로 번', genre: '액션', genres: ['액션', '어드벤처', '캐주얼'] },
  'store-42': { name: 'PHOBOS: PSYCHODEATH 狂死', genre: '공포', genres: ['공포', '슈팅', '플랫포머'], ext: 'webp' },
  'store-43': { name: '통로에서 살아남다', genre: '전략' },
  'store-44': { name: 'Esc ape, You died?', genre: '퍼즐', genres: ['퍼즐', '공포', '플랫포머'] },
  'store-45': { name: '윈몬 (WinMon)', genre: '캐주얼', genres: ['캐주얼', '시뮬레이션'] },
  'store-46': { name: '길드림', genre: '시뮬레이션', genres: ['시뮬레이션', '캐주얼'] },
  'store-47': { name: '리:프레시 (Re:Fresh)', genre: '플랫포머', genres: ['플랫포머', '어드벤처', '캐주얼'] },
  'store-48': { name: '솔라테리아', genre: '액션' },
  'store-49': { name: 'Rich PaPa', genre: '슈팅', genres: ['슈팅', '캐주얼'] },
  'store-50': { name: '홀로라이브 트레저 마운틴 메가팩 (hololive Treasure Mountain MegaPack)', genre: '퍼즐', genres: ['퍼즐', '캐주얼'] },
  'store-51': { name: 'MarshmallowLand', genre: '디펜스', genres: ['디펜스', '전략', '캐주얼'] },
  'store-52': { name: '쌀먹의 시대', genre: '시뮬레이션', genres: ['시뮬레이션', 'RPG', '캐주얼'] },
  'store-53': { name: '미확인 개체 대응반', genre: '캐주얼', genres: ['캐주얼', '공포', '기타'] },
  'store-54': { name: '스페셜포스 리마스터', genre: '액션' },
  'store-55': { name: '우주공강', genre: '비주얼 노벨', genres: ['비주얼 노벨', '시뮬레이션', '캐주얼'] },
  'store-56': { name: '어서오세요, 셰어하우스에!', genre: '비주얼 노벨', genres: ['비주얼 노벨', '어드벤처', '시뮬레이션'], ext: 'webp' },
  'store-57': { name: '기술과 혼돈의 김세브란스밍기뉴', genre: '비주얼 노벨' },
  'store-58': { name: '저녁식사는 천사님이었습니다', genre: '비주얼 노벨' },
  'store-59': { name: '대학 조교 생활 -송하윤편-', genre: '비주얼 노벨', genres: ['비주얼 노벨', '시뮬레이션'] },
  'store-60': { name: 'Chrono', genre: '어드벤처', genres: ['어드벤처', '액션', '퍼즐'] },
};

// 게임 정보 하나 — { id, name, genre, genres, type, thumb, badges }. 카탈로그에 없는 id면 null
// genres = 스토어 장르 최대 3개(대표장르 → 추천장르1 · 2, 상세 페이지 '장르' 순서). 하나뿐이면 안 적고 [genre]로
function gameInfo(id) {
  var g = GAME_CATALOG[id];
  if (!g) return null;
  return { id: id, name: g.name, genre: g.genre, genres: g.genres || (g.genre ? [g.genre] : []), type: g.type || 'game', thumb: 'assets/games/' + (g.thumbOf || id) + '.' + (g.ext || 'png'), badges: g.badges || [] };
}

// ---- 게임 색 (12-29 라이브러리 test에서 옮겨 옴 — 라이브러리 test 카드 · 목록, 다운로드 관리 test 행 공용) ----
// 썸네일을 4:5로 가운데 자른 영역의 아래 절반 평균색(12-02, 온스토브는 상품마다 --from-color를 받음 — 여긴 그림에서 뽑음).
// 12-09 밝기 상한: 흰 글자와 대비 WCAG AA 큰 글자 3:1 이상 — 상대 휘도 Y ≤ 0.30, 더 밝으면 선형 RGB를 같은 비율로 줄임(색조 · 채도는 그대로).
// (1차 4.5:1 · Y ≤ 0.183은 41장이 걸려 너무 어두움, 사용자 "덜 어둡게")
var GAME_TINT_MAX_Y = 0.30;
function gameTintCap(rgb) {
  var lin = rgb.map(function (v) { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
  var y = 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
  var k = y > GAME_TINT_MAX_Y ? GAME_TINT_MAX_Y / y : 1;
  return lin.map(function (v) {
    v *= k;
    v = v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055;
    return Math.round(Math.min(1, Math.max(0, v)) * 255);
  });
}
// 불러온 썸네일 <img> → 'r,g,b' (CSS rgb(var(--card-tint))). 그림을 못 읽으면 null
function gameTintFromImg(img) {
  try {
    var w = img.naturalWidth, h = img.naturalHeight;
    if (!w || !h) return null;
    var cw = Math.min(w, h * 4 / 5), ch = Math.min(h, w * 5 / 4); // 4:5로 가운데 자른 영역
    var cv = document.createElement('canvas'); cv.width = 16; cv.height = 10;
    var ctx = cv.getContext('2d');
    ctx.drawImage(img, (w - cw) / 2, (h - ch) / 2 + ch / 2, cw, ch / 2, 0, 0, 16, 10);
    var d = ctx.getImageData(0, 0, 16, 10).data, r = 0, g = 0, b = 0, n = d.length / 4;
    for (var i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; }
    return gameTintCap([r / n, g / n, b / n]).join(',');
  } catch (err) { return null; }
}
