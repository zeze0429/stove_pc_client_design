/**
 * 라이브러리 콘텐츠 (MD_container) — Vue 3 CDN 컴포넌트
 * -------------------------------------------------------------
 * 레퍼런스: Figma Make quartz-unique-70171087.figma.site 라이브러리 화면 실측.
 * 구성: 빠른 실행(가로 캐러셀) · 보유게임(도구 줄 + 5단 카드). 페이지 타이틀은
 * 클라이언트 레이아웃 공통(.client-page-title, library.html).
 * Figma 2026_웹전환 11769:156966 기준으로 맞춤.
 * 게임 이름 · 장르 · 썸네일은 공통 카탈로그(js/game-catalog.js)에서 가져오고,
 * 여기엔 라이브러리 고유 정보(최근 플레이 · 총 플레이 시간 · 실행 버튼 상태)만 둔다.
 * 색은 레퍼런스가 쓰는 STDS 시멘틱 토큰 그대로 (css/library.css).
 * 우측패널(js/library-panel-component.js)과는 LIBRARY_STORE로 그룹 · 게임 추가 상태를 같이 쓴다.
 */

// 빠른 실행 — 보유게임 중 플레이한 정식 게임을 최근 플레이 순으로 최대 20개 (별도 목록 없음)
var LIBRARY_QUICK_COUNT = 20;
// 한 페이지(화살표 한 번)에 보이는 카드 수 — 폭에 맞춰 바뀐다 (사용자 11-17, Figma 2026_웹전환 12300:6658):
// 접힌 카드 120 · 펼친 카드 기본 260 · 간격 20 → 기본형이 하나 더 들어갈 때마다 한 장씩 늘어난다(680 4장 · 1020 6장 · 1300 8장).
// 남는 폭은 펼친(activated) 카드만 채우고 접힌 카드는 120 고정.
var LIBRARY_QUICK_CARD = 120, LIBRARY_QUICK_CARD_OPEN = 260, LIBRARY_QUICK_GAP = 20;
// 12-03 라이브러리 test만(사용자 "기본 항목 2개 → 3개로, 확장을 좀 줄여"): 펼친 카드 최소 폭 260 → 236(Figma 펼친 카드 min-w 236, css .library-quick__body 주석)
//   → 1280 창(빠른 실행 폭 ≈658)에서 접힌 카드 2 → 3장. 보유게임 단 수는 원래 장수(quickPerBase) 기준 그대로
// 12-17 사용자 "1280일 때 확장되는 사이즈가 기준 · 최소" → 236에서 원본과 같은 260으로(236이면 창 크기에 따라 236~259로 더 작아지는 구간이 생김).
//   1280 창은 둘 다 3장 · 펼침 260으로 같고, 장수가 늘어나는 창 폭만 24씩 늦어진다(5장 1396 → 1420, 6장 1536 → 1560)
var LIBRARY_TEST_QUICK_CARD_OPEN = 260;
function libraryQuickPerPage(width, open) {
  open = open || LIBRARY_QUICK_CARD_OPEN;
  return Math.max(1, 1 + Math.floor((width - open + 0.5) / (LIBRARY_QUICK_CARD + LIBRARY_QUICK_GAP)));
}

// 빠른 실행 게임 광고 (Figma 2026_웹전환 11856:623971) — 두 번째 자리에 끼워 넣는 카드.
// 게임 개수(최대 20, 타이틀 옆 숫자)에는 포함하지 않는다. 카드 모양은 게임 카드와 같고
// 우측 상단 AD 뱃지 + 플레이 시간 자리에 광고 문구, 버튼은 action(play · install).
var LIBRARY_QUICK_AD_SLOT = 1; // 0부터 — 두 번째 카드
// 스토브게임(사이드바 고정 그룹)은 광고로도 빠른 실행에 넣지 않는다.
// 광고 게임(수박 만들기 2048)은 오너십 없이 설치 없이 플레이하는 게임이라 보유게임이 아니다 —
// LIBRARY_OWNED에 넣지 않으므로 보유게임 · 빠른 실행 일반 카드 · 우측패널에 나오지 않고 이 광고 자리에만 나온다.
var LIBRARY_QUICK_AD = { game: 'store-30', message: '지금 바로 즐겨보세요!', action: 'play' };
// 12-17 광고 두 가지 타입 (하단 메뉴패널 > 빠른 실행): 게임 광고 타입(위 LIBRARY_QUICK_AD) / 일반 배너 타입(아래). 같은 자리라 둘 중 하나만.
// 일반 배너 타입 (Figma 클라이언트_v3.1 68892:140142) — 게임이 아니라 이벤트 배너. 접힘 120 = 이미지(268x132, 오른쪽 · 세로 가운데),
// 펼침 = 같은 이미지(268x132 그대로 — 12-17 사용자 "이미지 사이즈 똑같이") + 이미지 왼쪽 끝부터 그라데이션(148 — 썸네일 120 앞까지, 그 왼쪽은 같은 색) 위에 라벨 · 문구, 버튼 없음. 색은 배너마다 받는 값(전략배너처럼 데이터).
// 이미지 = 온스토브 스토어 PR 배너 "탭스 5분 플레이"(1380x681)와 같은 그림, Figma 원본을 JPG 85로
var LIBRARY_QUICK_BANNER = {
  image: 'assets/library/quick-banner-taps.jpg',
  // 12-17 사용자 "컨테이너 배경도 그라데이션과 같은 색으로" — 카드가 넓어져도(빠른 실행 남는 폭) 이음매가 안 보이게. Figma 배경 #082f98 대신 그라데이션 색 하나
  color: '#1242be', // 카드 배경 = 그라데이션 색 (오른쪽 투명 → 60%부터 이 색)
  label: '이벤트',
  title: '스토브 탭스 5분 하고 25만 플레이크 받자!', // 12-17 줄바꿈 고정 안 함 — 카드 폭에 맞춰 자연스럽게 (최대 2줄)
};
// 12-18 일반 배너 타입 2 (Figma 클라이언트_v3.1 68949:143756) — 이미지 두 장. 위(타입 1)는 이미지 한 장이라 타입 1.
// 접힘 = 정사각 썸네일(120 x 120) 한 장, 펼침 = 배경색 + 오른쪽에 붙은 다른 이미지(154 x 120) + 라벨 · 문구(타입 1과 같은 자리 · 글자), 버튼 없음.
// 펼침 이미지 가장자리가 배경색과 같아 그라데이션 없음. 썸네일은 Figma 원본이 120 x 120(1배)
var LIBRARY_QUICK_BANNER2 = {
  thumb: 'assets/library/quick-banner-beaverrocks-thumb.png',
  image: 'assets/library/quick-banner-beaverrocks.jpg',
  color: '#01002e', // 펼친 카드 배경 (Figma 값 — 배너마다 받는 값)
  label: '비버롹스 2026', // 12-22 사용자 "온라인 전시관 빼줘"
  title: '올해의 인디게임을 무료로 만나보세요!', // 12-22 사용자 "너비 길어지면 대응되게" — 줄바꿈 고정(<br>) 빼고 폭에 맞춰 흐름. 기본 260에선 문구 칸 118이라 Figma와 같은 자리에서 꺾임
};

// 보유게임 — action: play(실행) · update(업데이트) · install(설치)
//   played: 마지막 플레이가 몇 분 전인지 (없으면 플레이 기록 없음), total: 총 플레이 시간
//   우측패널 게임 목록 뱃지(link · multiplay)는 게임 카탈로그 badges에서 온다 (사이드바 · 게임 상세와 같은 값)
var LIBRARY_OWNED = [
  // 화면 순서 = 이 배열 순서. 뱃지(Collection · DLC · DEMO) 게임은 한쪽에 몰리지 않게 줄 · 칸을 흩어 둠.
  // store-NN은 스토어 신작(store-30 수박 만들기는 광고 전용이라 제외) — 버튼 상태 · 최근 플레이는 시안용 임의 값
  // 다운로드 관리에 있는 게임(여기사 아가씨 · 러브인 로그인 · 시크릿 커리큘럼 + DLC)은 store-NN 8개 자리를 바꿔 넣음 (사용자 11-13)
  { id: 'naheulbeuk', action: 'install' }, // 12-02 사용자 "던전 오브 나흘벅(즐겨찾기 첫 항목)을 보유게임 맨 처음으로" — 설치 전 · 플레이 기록 없음(시안용). 직전 첫 게임 = 아톰 RPG
  { id: 'hwayeonwol', action: 'install' }, // 12-02 사용자 "화연월의를 보유게임 두 번째로" — 직전 자리 = 요령 마을 다음
  { id: 'critter-cove', action: 'update' }, // 12-02 사용자 "크리터 코브랑 세 번째 아톰이랑 위치 바꿔" — 아톰 RPG 자리(3번째)로
  { id: 'store-47', action: 'update' }, // 12-02 사용자 "리프레시를 네 번째 고스트러너랑 위치 바꿔" — 4번째로
  { id: 'deluvian-winds', action: 'play', played: 10, total: '총 24시간 30분' },
  { id: 'flower-survivors-ribo', action: 'install' }, // 12-04 사용자 "스카프랑 위치 바꿔" — 스카프 자리(6번째)로
  { id: 'floppy-knight', action: 'update', played: 50000, total: '총 87시간 21분' },
  { id: 'novena-diabolos', action: 'play', played: 1500, total: '총 117시간 5분' },
  { id: 'bullet-delivery', action: 'install' },
  { id: 'atom-rpg-supporter', action: 'update' },
  { id: 'illips', action: 'play', played: 4320, total: '총 128시간 12분' },
  { id: 'undying', action: 'update' },
  { id: 'bus-world', action: 'install' },
  { id: 'dont-touch-mine', action: 'play', played: 10080, total: '총 56시간 42분' }, // 12-09 사용자 "요령 마을 → Don't Touch Mine" — 자리 · 상태 · 플레이 기록 그대로. 직전 = yoryeong-village
  { id: 'fog-detective', action: 'update', played: 52000, total: '총 9시간 47분' },
  { id: 'under-blue-horizon', action: 'play', played: 10200, total: '총 128시간 12분' },
  { id: 'suicide-countdown', action: 'install' },
  { id: 'happy-quest', action: 'play', played: 20160, total: '총 146시간 8분' },
  { id: 'four-lights', action: 'install' },
  { id: 'spookitchen', action: 'install' }, // 12-09 사용자 "눈, 코, 입 → 스푸키친" — 같은 자리 · 같은 상태(설치). 직전 = eyes-nose-mouth
  { id: 'cabbage', action: 'update' },
  { id: 'utawarerumono', action: 'install' },
  { id: 'hamster-talk', action: 'update' },
  { id: 'gigabash', action: 'install' },
  { id: 'sisters', action: 'install' },
  { id: 'dice-eater', action: 'play', played: 30240, total: '총 93시간 51분' },
  { id: 'into-the-room', action: 'play', played: 30400, total: '총 56시간 42분' },
  { id: 'gigabash-4-titans', action: 'play', played: 20300, total: '총 24시간 30분' },
  { id: 'knight-overloaded', action: 'install' },
  { id: 'infinite-incantation', action: 'update' },
  { id: 'everything-is-crab', action: 'install' },
  { id: 'postal2', action: 'install' },
  { id: 'reblade', action: 'play', played: 44000, total: '총 3시간 18분' },
  { id: 'zombie-shooting-star', action: 'install' },
  { id: 'noexistencen', action: 'update' },
  { id: 'dosul', action: 'install' },
  { id: 'primal-slidey', action: 'install' },
  { id: 'atom-rpg', action: 'play', collection: true, played: 60, total: '총 172시간 35분' }, // 12-02 크리터 코브와 자리 바꿈(사용자) — 직전 3번째
  { id: 'yeogisa', action: 'play', played: 2880, total: '총 21시간 40분' },
  { id: 'store-02', action: 'update' },
  { id: 'store-03', action: 'install' },
  { id: 'store-04', action: 'play', played: 60000, total: '총 41시간 3분' },
  { id: 'yeogisa-alice', action: 'play' },
  { id: 'store-06', action: 'install' },
  { id: 'store-07', action: 'update' },
  { id: 'store-08', action: 'play', played: 67000, total: '총 6시간 52분' },
  { id: 'scarf', action: 'install' }, // 12-04 플라워 서바이버스 DLC - 영웅 리보와 자리 바꿈 — 직전 자리 6번째
  { id: 'lovein-login', action: 'install' },
  { id: 'store-10', action: 'update' },
  { id: 'store-11', action: 'install' },
  { id: 'store-12', action: 'play', played: 74000, total: '총 19시간 8분' },
  { id: 'yeogisa-bunny', action: 'install' },
  { id: 'store-14', action: 'install' },
  { id: 'store-15', action: 'update' },
  { id: 'store-16', action: 'play', played: 81000, total: '총 2시간 36분' },
  { id: 'secret-curriculum', action: 'install' },
  { id: 'store-18', action: 'update' },
  { id: 'store-19', action: 'install' },
  { id: 'flower-survivors', action: 'play', played: 43200, total: '총 12시간 4분' },
  { id: 'store-20', action: 'play', played: 88000, total: '총 73시간 15분' },
  { id: 'yeogisa-gangsi', action: 'install' },
  { id: 'store-22', action: 'install' },
  { id: 'store-23', action: 'update' },
  { id: 'store-24', action: 'play', played: 95000, total: '총 158시간 40분' },
  { id: 'lovein-login-asmr', action: 'install' },
  { id: 'store-26', action: 'update' },
  { id: 'store-27', action: 'install' },
  { id: 'store-28', action: 'play', played: 102000, total: '총 11시간 29분' },
  { id: 'yeogisa-voice', action: 'install' },
  { id: 'storm-maid', action: 'update' },
  { id: 'store-31', action: 'update' },
  { id: 'store-32', action: 'play', played: 109000, total: '총 27시간 54분' },
  { id: 'store-33', action: 'install' },
  { id: 'store-34', action: 'update' },
  { id: 'store-35', action: 'install' },
  { id: 'store-36', action: 'play', played: 116000, total: '총 4시간 11분' },
  { id: 'store-37', action: 'install' },
  { id: 'store-38', action: 'install' },
  { id: 'store-39', action: 'update' },
  { id: 'store-40', action: 'play', played: 123000, total: '총 33시간 2분' },
  { id: 'store-41', action: 'install' },
  { id: 'store-42', action: 'update' },
  { id: 'whos-my-manito', action: 'install' },
  { id: 'store-43', action: 'install' },
  { id: 'store-44', action: 'play', played: 130000, total: '총 1시간 45분' },
  { id: 'store-45', action: 'install' },
  { id: 'store-46', action: 'install' },
  { id: 'ghostrunner', action: 'install' }, // 12-02 리:프레시와 자리 바꿈(사용자) — 직전 4번째. 12-02 업데이트 → 설치(사용자, 게임 상세 하단 패널과 같게)
  { id: 'store-48', action: 'play', played: 137000, total: '총 64시간 18분' },
  { id: 'store-49', action: 'install' },
  { id: 'store-50', action: 'update' },
  { id: 'store-51', action: 'install' },
  { id: 'store-52', action: 'play', played: 144000, total: '총 81시간 37분' },
  { id: 'store-53', action: 'install' },
  { id: 'store-54', action: 'install' },
  { id: 'store-55', action: 'update' },
  { id: 'store-56', action: 'play', played: 151000, total: '총 8시간 6분' },
  // 12-02 store-57(기술과 혼돈의 김세브란스밍기뉴, install) 뺌 — 사용자. 나흘벅을 넣어 100개 유지
  { id: 'store-58', action: 'update' },
  { id: 'store-59', action: 'install' },
  { id: 'store-60', action: 'update' },
];

// 실행 버튼 아이콘
var LIBRARY_ACTION_ICON = {
  play: 'ic-v2-media-av-play-round-fill',
  update: 'ic-v2-control-update-line',
  install: 'ic-v2-object-download-line',
};
var LIBRARY_ACTION_LABEL = { play: '실행', update: '업데이트', install: '설치' };
// 12-02 라이브러리 test 카드 호버 버튼 글자(사용자 "플레이, 업데이트, 설치") — 원본 카드는 아이콘만(aria-label = 위 LIBRARY_ACTION_LABEL)
// 12-09 test 카드 색 밝기 상한(사용자 "게임 컬러 지정할 때 최소값도 있어야 — 썸네일이 밝으면 텍스트가 너무 안 보여", 도술회전):
// 흰 글자(게임명)와 바탕(게임 색)의 대비가 WCAG AA 큰 글자 · 굵은 글자 기준 3:1 이상이 되게 — 상대 휘도 Y ≤ 0.30 ((1 + 0.05) / (Y + 0.05) ≥ 3).
// 더 밝으면 선형 RGB를 같은 비율로 줄여 색조 · 채도 느낌은 두고 밝기만 내림. 어두운 색은 그대로
// (1차 = 4.5:1 · Y ≤ 0.183 — 41장이 걸려 너무 어두움, 사용자 "덜 어둡게")
var LIBRARY_TINT_MAX_Y = 0.30;
function libraryTintCap(rgb) {
  var lin = rgb.map(function (v) { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
  var y = 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
  var k = y > LIBRARY_TINT_MAX_Y ? LIBRARY_TINT_MAX_Y / y : 1;
  return lin.map(function (v) {
    v *= k;
    v = v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055;
    return Math.round(Math.min(1, Math.max(0, v)) * 255);
  });
}
var LIBRARY_TEST_ACTION_TEXT = { play: '플레이', update: '업데이트', install: '설치' };

// 마지막 플레이(분 전) → "10분 전 플레이" · "어제 플레이" · "3일 전 플레이" …
function libraryPlayedLabel(min) {
  if (min == null) return '';
  if (min < 60) return min + '분 전 플레이';
  if (min < 1440) return Math.floor(min / 60) + '시간 전 플레이';
  if (min < 2880) return '어제 플레이';
  if (min < 10080) return Math.floor(min / 1440) + '일 전 플레이';
  if (min < 43200) return Math.floor(min / 10080) + '주 전 플레이';
  return Math.floor(min / 43200) + '달 전 플레이';
}

// 우측패널과 콘텐츠가 같이 쓰는 상태 — 두 Vue 앱이 같은 reactive 객체를 본다.
//   groups: 나의 게임 그룹 [{ id, title, gameIds }] (새 그룹이 맨 위)
//   addTargetId: 게임 추가 중인 그룹 — 있으면 보유게임 영역이 선택 UI로 바뀐다 (Figma 1131:5779 ⑦ · 3-3)
//   selectMode: 보유게임 "게임 선택" 버튼으로 들어간 선택 UI (대상 그룹 없음, Figma 클라이언트_v3.1 67959:409416)
//   viewGroupId: 그룹 화면으로 연 그룹 — 타이틀에 "보유게임 | 그룹명 · X"가 붙는다 (Figma 1131:5779 ⑧ 1260:25286)
//   viewOwned: 그룹 화면 타이틀에서 "보유게임"을 눌러 전체를 보는 중 — 그룹명은 비활성으로 남고, X를 눌러야 없어진다
// removedToast: 패널 컨텍스트메뉴 '그룹에서 제거' 직후 보유게임 하단 토스트 요청 { count, title, at }
// hiddenIds: 숨긴 게임 (보유게임 · 빠른 실행 · 우측패널에서 빠지고 숨겨진 게임 화면에만), viewHidden: 숨겨진 게임 화면을 보는 중
// 숨긴 게임은 페이지를 옮겨도 유지 — 탭 세션(sessionStorage)에 둔다
var LIBRARY_HIDDEN_KEY = 'stove-proto-library-hidden';
function libraryReadHidden() {
  try { var v = JSON.parse(sessionStorage.getItem(LIBRARY_HIDDEN_KEY) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; }
}
var LIBRARY_STORE = Vue.reactive({ groups: [], addTargetId: null, selectMode: false, viewGroupId: null, viewOwned: false, removedToast: null, floatingAction: null, moreOpen: false,
  hiddenIds: libraryReadHidden(), viewHidden: false,
  // 보유게임 없음 화면 (하단 메뉴패널 > 라이브러리 설정 > 보유게임 없음, Figma 클라이언트_v3.1 48960:383577) — 콘텐츠 · 패널 모두 보유게임 0개로
  noOwned: !!protoSettingsRead().libraryNoOwned,
  // 그룹 없는 게임의 자리 — 바로 아래에 오는 그룹 id, null이면 맨 아래 (설정 팝업 · 우측패널에서 순서 변경 가능, 사용자 11-09)
  ungroupedBefore: null,
  // 선택 UI에서 고른 게임을 우측패널 그룹으로 끄는 중 (2026_웹전환 7-3 12221:52390) — { gameIds, thumb, x, y, targetId, blocked }.
  // 콘텐츠가 끌고, 패널은 targetId 그룹을 놓을 그룹 상태로 보여 준다
  cardDrag: null });
protoSettingsSubscribe(function (s) { LIBRARY_STORE.noOwned = !!s.libraryNoOwned; });
// 보유게임 없음 화면의 추천 목록 "지금! 가장 핫한 게임을 해보세요." — 스토어(타팀) 상품 카드, 가격 정보는 시안 그대로
var LIBRARY_HOT_GAMES = [
  { id: 'atom-rpg', badge: 'Collection', sale: '-50%', origin: '₩32,000', price: '₩16,000' },
  { id: 'illips', badge: 'PRE · DLC', price: '₩16,000' },
  { id: 'cabbage', price: '무료', free: true },
  { id: 'four-lights', note: '구매할 수 없는 게임입니다' },
  { id: 'ghostrunner', price: '출시 예정' },
];
// 그룹 + 그룹 없는 게임을 화면 순서대로 — 그룹 없는 게임은 { id: 'ungrouped', ungrouped: true }
function libraryGroupOrder(groups) {
  var list = groups.slice();
  var before = LIBRARY_STORE.ungroupedBefore;
  var i = before ? list.findIndex(function (g) { return g.id === before; }) : -1;
  list.splice(i < 0 ? list.length : i, 0, { id: 'ungrouped', ungrouped: true });
  return list;
}
// 순서 변경 결과(id 배열, 'ungrouped' 포함 가능)를 그룹 배열 · 그룹 없는 게임 자리에 반영
function libraryApplyOrder(ids) {
  var byId = {};
  LIBRARY_STORE.groups.forEach(function (g) { byId[g.id] = g; });
  LIBRARY_STORE.groups = ids.filter(function (id) { return id !== 'ungrouped'; }).map(function (id) { return byId[id]; }).filter(Boolean);
  var k = ids.indexOf('ungrouped');
  if (k >= 0) LIBRARY_STORE.ungroupedBefore = k < ids.length - 1 ? ids[k + 1] : null;
}
// 그룹을 지우기 전에 — 그룹 없는 게임이 그 그룹 바로 위였으면 다음 그룹 위로 옮긴다
function libraryBeforeDeleteGroup(id) {
  if (LIBRARY_STORE.ungroupedBefore !== id) return;
  var g = LIBRARY_STORE.groups;
  var i = g.findIndex(function (x) { return x.id === id; });
  LIBRARY_STORE.ungroupedBefore = i >= 0 && i < g.length - 1 ? g[i + 1].id : null;
}
// 숨기기 · 숨김 해제 — 게임 메뉴(패널)와 콘텐츠가 같이 쓴다. 최근에 숨긴 게임이 앞
function libraryHideGames(ids) {
  var h = LIBRARY_STORE.hiddenIds;
  ids.slice().reverse().forEach(function (id) { if (h.indexOf(id) < 0) h.unshift(id); });
  try { sessionStorage.setItem(LIBRARY_HIDDEN_KEY, JSON.stringify(h)); } catch (e) { /* 이 페이지에서만 유지 */ }
}
// 그룹 개수 표시 — 숨긴 게임은 세지 않는다 (그룹에는 남아 있어 숨김 해제하면 다시 보인다)
function libraryGroupCount(group) {
  if (LIBRARY_STORE.noOwned) return 0; // 보유게임 없음 — 그룹에 넣어 둔 게임도 보유가 아니니 0
  var h = LIBRARY_STORE.hiddenIds;
  return h.length ? group.gameIds.filter(function (id) { return h.indexOf(id) < 0; }).length : group.gameIds.length;
}
function libraryUnhideGames(ids) {
  LIBRARY_STORE.hiddenIds = LIBRARY_STORE.hiddenIds.filter(function (id) { return ids.indexOf(id) < 0; });
  try { sessionStorage.setItem(LIBRARY_HIDDEN_KEY, JSON.stringify(LIBRARY_STORE.hiddenIds)); } catch (e) { /* 이 페이지에서만 유지 */ }
}
// moreOpen: 더보기 메뉴가 열려 있는 동안 — 더보기 버튼 selected
// floatingAction: 하단 플로팅 더보기 메뉴(패널이 띄움)에서 고른 동작 { kind: 'add' (groupIds) | 'done', at } — 콘텐츠가 받아 처리
var LIBRARY_TOAST_MS = 3000;

// 썸네일 아래 뱃지 — 합본팩(collection 표시한 것)은 Collection, 카탈로그 type이 dlc · demo면 DLC · DEMO (모양은 같은 Badge/Game type)
var LIBRARY_TYPE_BADGE = { dlc: 'DLC', demo: 'DEMO' };
function libraryGame(entry) {
  var info = gameInfo(entry.id);
  var badge = entry.collection ? 'Collection' : LIBRARY_TYPE_BADGE[info.type] || '';
  return Object.assign({}, info, entry, { lastPlayed: libraryPlayedLabel(entry.played), badge: badge });
}

// 하단 플로팅 아이콘 — 아이콘 폰트는 맥에서 획이 두껍게 보정돼(font dilation) 폴더 선 · + 선 · 점 굵기가 들쭉날쭉해진다.
// Figma SVG 패스 그대로 쓰고 색만 currentColor (ic-v2-control-close-circle-line · content-folder-add-line · navigation-option-horizontal-fill)
function libraryFloatingIcon(paths) {
  return '<svg class="library-floating__icon" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + paths + '</svg>';
}
var LIBRARY_FLOATING_ICON = {
  close: libraryFloatingIcon('<path d="M8.29291 15.7071C7.90239 15.3166 7.90238 14.6834 8.29291 14.2929L10.5858 12L8.29291 9.70711C7.90239 9.31658 7.90238 8.68342 8.29291 8.29289C8.68343 7.90237 9.3166 7.90237 9.70712 8.29289L12 10.5858L14.2929 8.29289C14.6834 7.90237 15.3166 7.90237 15.7071 8.29289C16.0976 8.68342 16.0976 9.31658 15.7071 9.70711L13.4142 12L15.7071 14.2929C16.0976 14.6834 16.0976 15.3166 15.7071 15.7071C15.3166 16.0976 14.6834 16.0976 14.2929 15.7071L12 13.4142L9.70712 15.7071C9.3166 16.0976 8.68343 16.0976 8.29291 15.7071Z"/><path d="M12 1.5C6.20103 1.5 1.50002 6.20101 1.50002 12C1.50002 17.799 6.20103 22.5 12 22.5C17.799 22.5 22.5 17.799 22.5 12C22.5 6.20101 17.799 1.5 12 1.5ZM12 3.5C7.3056 3.5 3.50002 7.30558 3.50002 12C3.50002 16.6944 7.3056 20.5 12 20.5C16.6944 20.5 20.5 16.6944 20.5 12C20.5 7.30558 16.6944 3.5 12 3.5Z" fill-rule="evenodd" clip-rule="evenodd"/>'),
  folderAdd: libraryFloatingIcon('<path d="M21.581 7.87C21.21 7.144 20.629 6.565 19.9 6.195C19.079 5.778 18.145 5.778 16.452 5.778H13.091L12.311 4.222C11.979 3.561 11.78 3.163 11.432 2.824C11.127 2.526 10.753 2.296 10.35 2.157C9.892 2 9.47 2 8.705 2H6.031C4.85 2 4.199 2 3.581 2.314C3.033 2.593 2.595 3.029 2.315 3.576C1.999 4.195 1.999 4.844 1.999 6.022V16.466C1.999 18.155 1.999 19.086 2.418 19.907C2.789 20.632 3.369 21.211 4.098 21.582C4.919 21.999 5.852 21.999 7.546 21.999H16.451C18.144 21.999 19.078 21.999 19.9 21.582C20.628 21.212 21.209 20.633 21.58 19.907C21.999 19.086 21.999 18.156 21.999 16.466V11.31C21.999 9.62 21.999 8.689 21.58 7.869L21.581 7.87ZM4.097 4.486C4.183 4.318 4.318 4.183 4.488 4.097C4.68 3.999 5.247 3.999 6.032 3.999H8.706C9.22 3.999 9.559 3.999 9.701 4.048C9.826 4.09 9.941 4.162 10.035 4.254C10.142 4.358 10.294 4.661 10.523 5.118L10.854 5.777H4C4 5.123 4.01 4.655 4.097 4.485V4.486ZM20 16.467C20 17.846 20 18.607 19.8 18.998C19.623 19.345 19.345 19.623 18.996 19.8C18.6 20 17.838 20 16.452 20H7.547C6.162 20 5.399 20 5.005 19.8C4.655 19.622 4.377 19.345 4.2 18.998C4 18.606 4 17.846 4 16.466V7.778H12.454C12.468 7.778 12.482 7.778 12.496 7.778H16.453C17.839 7.778 18.601 7.778 18.996 7.978C19.346 8.155 19.624 8.433 19.801 8.78C20.001 9.172 20.001 9.931 20.001 11.311L20 16.467ZM16.182 13.813C16.182 14.365 15.735 14.813 15.182 14.813H13.002V17.07C13.002 17.622 12.554 18.07 12.002 18.07C11.45 18.07 11.002 17.622 11.002 17.07V14.813H8.818C8.266 14.813 7.818 14.365 7.818 13.813C7.818 13.261 8.266 12.813 8.818 12.813H11.002V10.707C11.002 10.155 11.45 9.707 12.002 9.707C12.554 9.707 13.002 10.155 13.002 10.707V12.813H15.182C15.735 12.813 16.182 13.261 16.182 13.813Z"/>'),
  folderRemove: libraryFloatingIcon('<path d="M15.1816 12.8045C15.7338 12.8045 16.1814 13.2514 16.1816 13.8035C16.1816 14.3558 15.7339 14.8035 15.1816 14.8035H8.81836C8.26607 14.8035 7.81836 14.3558 7.81836 13.8035C7.8186 13.2514 8.26622 12.8045 8.81836 12.8045H15.1816Z"/><path d="M8.70508 1.99976C9.3127 1.99976 9.85471 1.98661 10.3506 2.15699L10.501 2.21363C10.8474 2.35462 11.1642 2.56197 11.4326 2.82398L11.5664 2.96656C11.8661 3.31343 12.0728 3.74837 12.3105 4.22242L13.0908 5.77711H16.4521C17.2315 5.77711 17.8765 5.77644 18.4004 5.8191C18.9359 5.86272 19.4332 5.9573 19.9014 6.19508L20.166 6.34254C20.7676 6.71045 21.2584 7.23873 21.5811 7.86988L21.6641 8.04664C21.8427 8.46205 21.9197 8.90058 21.958 9.36793C22.0008 9.89066 22 10.5345 22 11.3113V16.4666C22 17.2432 22.0008 17.8862 21.958 18.4089C21.9197 18.8766 21.8428 19.3156 21.6641 19.7312L21.5811 19.908C21.2585 20.5391 20.7675 21.0664 20.166 21.4343L19.9014 21.5828C19.4332 21.8206 18.9359 21.9142 18.4004 21.9578C17.8765 22.0004 17.2315 21.9998 16.4521 21.9998H7.54785C6.76849 21.9998 6.12353 22.0004 5.59961 21.9578C5.13084 21.9196 4.6916 21.8428 4.27539 21.6648L4.09863 21.5828C3.46626 21.2615 2.93685 20.7723 2.56738 20.1716L2.41894 19.908C2.17995 19.4403 2.08579 18.9434 2.04199 18.4089C1.99918 17.8862 2 17.2432 2 16.4666V6.02222L2.00293 5.30543C2.00648 5.08485 2.01435 4.88241 2.0293 4.69996C2.06021 4.32297 2.12899 3.94263 2.3164 3.57594L2.42773 3.37672C2.70621 2.92422 3.10575 2.55614 3.58203 2.31422L3.71973 2.24976C4.04338 2.11144 4.37568 2.05597 4.70605 2.02906C5.07192 1.99927 5.51732 1.99976 6.03125 1.99976H8.70508ZM4 16.4666C4 17.2763 4.00058 17.8238 4.03516 18.2459C4.06878 18.6559 4.12956 18.8595 4.20019 18.9978L4.27148 19.1238C4.4481 19.4108 4.70146 19.6454 5.00488 19.7996L5.12402 19.8503C5.25997 19.8989 5.45257 19.9394 5.76172 19.9646C6.18563 19.9991 6.73554 19.9998 7.54785 19.9998H16.4521C17.2645 19.9998 17.8144 19.9991 18.2383 19.9646C18.6503 19.931 18.8554 19.8705 18.9951 19.7996L19.1221 19.7283C19.4106 19.5518 19.6457 19.2993 19.7998 18.9978L19.8506 18.8796C19.899 18.7449 19.9396 18.5535 19.9648 18.2459C19.9994 17.8238 20 17.2763 20 16.4666V11.3113C20 10.5017 19.9994 9.95404 19.9648 9.53199C19.9396 9.2246 19.8989 9.0329 19.8506 8.8982L19.7998 8.78004C19.6456 8.47842 19.4108 8.22506 19.1221 8.04859L18.9951 7.97828C18.8554 7.90731 18.6504 7.84682 18.2383 7.81324C17.8144 7.77871 17.2644 7.77711 16.4521 7.77711H4V16.4666ZM6.03125 3.99976C5.48442 3.99976 5.13404 4.00057 4.86816 4.02222C4.74092 4.03259 4.65528 4.04658 4.59668 4.06031L4.4873 4.09742C4.36094 4.16164 4.25219 4.2542 4.16992 4.36695L4.09668 4.48609C4.07763 4.52337 4.04319 4.61036 4.02246 4.86304C4.00421 5.08573 4.00161 5.36823 4.00098 5.77711H10.8535L10.5234 5.1189C10.2711 4.6158 10.166 4.42434 10.0967 4.32789L10.0352 4.25465C9.96428 4.18546 9.88244 4.12805 9.79297 4.0857L9.70019 4.04859C9.59579 4.01279 9.45645 3.99976 8.70508 3.99976H6.03125Z" fill-rule="evenodd" clip-rule="evenodd"/>'),
  more: libraryFloatingIcon('<path d="M5.25 14.25C6.49264 14.25 7.5 13.2426 7.5 12C7.5 10.7574 6.49264 9.75 5.25 9.75C4.00736 9.75 3 10.7574 3 12C3 13.2426 4.00736 14.25 5.25 14.25Z"/><path d="M14.25 12C14.25 13.2426 13.2426 14.25 12 14.25C10.7574 14.25 9.75 13.2426 9.75 12C9.75 10.7574 10.7574 9.75 12 9.75C13.2426 9.75 14.25 10.7574 14.25 12Z"/><path d="M21 12C21 13.2426 19.9926 14.25 18.75 14.25C17.5074 14.25 16.5 13.2426 16.5 12C16.5 10.7574 17.5074 9.75 18.75 9.75C19.9926 9.75 21 10.7574 21 12Z"/>'),
};

// 그룹명 최대 길이 · 중복 문구 — 우측패널과 같은 규칙 (가이드의 20자 대신 패널과 통일, 사용자 결정)
var LIBRARY_ADD_GROUP_NAME_MAX = 30;
var LIBRARY_ADD_GROUP_MAX = 20;
var LIBRARY_ADD_GROUP_DUP_MSG = '이 이름은 이미 사용 중이에요. 다른 이름을 입력해 주세요.';

/**
 * 그룹에 추가 팝업 (Figma 클라이언트_v3.1 67967:409417 "그룹추가 팝업") — 게임 선택으로 들어온 선택 UI에서 하단 "그룹에 추가".
 * 공용 레이어 셸(LayerDialog) · 너비 404. 위: 그룹 만들기(버튼 → 누르면 입력칸 + 완료), 아래: 나의 그룹 목록(체크박스, 여러 개).
 * 고른 게임이 전부 이미 들어 있는 그룹은 비활성(체크된 채). 새로 만든 그룹은 목록 맨 위에 체크 안 된 채로 들어온다.
 * 확인 = 체크한 그룹에 게임 추가 (부모가 그룹 데이터에 넣고 선택 UI를 끝낸다)
 */
var LibraryAddToGroupDialog = {
  components: { 'layer-dialog': LayerDialog },
  props: {
    groups: { type: Array, required: true }, // LIBRARY_STORE.groups (새 그룹은 여기에 바로 넣는다)
    gameIds: { type: Array, required: true },
  },
  emits: ['confirm', 'close'],
  data: function () {
    return { checked: [], creating: false, text: '', error: '', focused: false, overflow: false, listOverflow: false };
  },
  computed: {
    canCreate: function () { return this.groups.length < LIBRARY_ADD_GROUP_MAX; },
    canSubmitName: function () { return !this.error && this.text.trim().length > 0; },
    // 확인은 체크한 그룹만 본다 — 이름 입력 에러는 완료 버튼만 막는다 (사용자 정정)
    canConfirm: function () { return this.checked.length > 0; },
  },
  mounted: function () { this.$nextTick(this.checkListOverflow); },
  methods: {
    // 고른 게임이 전부 이미 들어 있는 그룹 — 비활성
    isFull: function (g) {
      return this.gameIds.every(function (id) { return g.gameIds.indexOf(id) >= 0; });
    },
    isChecked: function (g) { return this.checked.indexOf(g.id) >= 0; },
    toggle: function (g) {
      if (this.isFull(g)) return;
      var i = this.checked.indexOf(g.id);
      if (i >= 0) this.checked.splice(i, 1); else this.checked.push(g.id);
    },
    startCreate: function () {
      if (!this.canCreate) return;
      this.creating = true;
      this.$nextTick(function () { this.$refs.input.focus(); });
    },
    // 한글 조합 중에도 값을 받는다 (패널 입력칸과 같은 이유)
    onInput: function (e) { this.text = e.target.value; this.error = ''; this.checkOverflow(); },
    checkOverflow: function () { var el = this.$refs.input; this.overflow = !!el && el.scrollLeft > 0; },
    clear: function () { this.text = ''; this.error = ''; this.overflow = false; this.$refs.input.focus(); },
    submitName: function () {
      if (!this.canSubmitName) return;
      var name = this.text.trim();
      if (this.groups.some(function (g) { return g.title === name; })) { this.error = LIBRARY_ADD_GROUP_DUP_MSG; return; }
      var id = 'g' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      this.groups.unshift({ id: id, title: name, gameIds: [], createdAt: Date.now() }); // 최신 생성 순 — 맨 위 (체크는 사용자가 직접)
      this.text = '';
      this.creating = false;
      this.$nextTick(this.checkListOverflow);
    },
    onKey: function (e) {
      if (e.isComposing) return;
      if (e.key === 'Enter') { e.preventDefault(); this.submitName(); }
    },
    // 목록이 넘치면 아래쪽에 배경색 그라디언트 (가이드 "목록 갯수가 늘어날 경우 gradiant 노출")
    checkListOverflow: function () {
      var el = this.$refs.list;
      this.listOverflow = !!el && el.scrollHeight - el.scrollTop - el.clientHeight > 1;
    },
    confirm: function () {
      if (!this.canConfirm) return;
      var ids = this.checked.slice();
      this.$emit('confirm', ids);
    },
  },
  template:
    '<layer-dialog title="그룹에 추가" width="40.4rem" @close="$emit(\'close\')">' +
      '<div class="add-group-dialog" :class="{ \'has-groups\': groups.length }" data-name="contents">' +
        // 그룹 만들기 — 버튼(tab) / 누르면 입력칸 + 완료
        '<div v-if="!creating" class="add-group-dialog__create">' +
          // 우측패널의 그룹 만들기 버튼 그대로(.library-panel__create) — 폭만 hug
          '<button class="stds-button stds-button-secondary stds-button-sm library-panel__create add-group-dialog__tab" type="button" :disabled="!canCreate" @click="startCreate" data-name="btn/create group">' +
            '<i class="ic-v2-control-add-line" aria-hidden="true"></i>그룹 만들기' +
          '</button>' +
        '</div>' +
        '<div v-else class="add-group-dialog__create add-group-dialog__create--input" data-name="그룹 만들기">' +
          '<p class="add-group-dialog__label">그룹 만들기</p>' +
          '<div class="add-group-dialog__row" data-name="input">' +
            '<label class="add-group-dialog__field" :class="{ \'is-active\': focused || text, \'is-error\': error }" data-name="Input">' +
              '<span v-if="overflow" class="add-group-dialog__fade" aria-hidden="true"></span>' +
              '<input ref="input" class="add-group-dialog__input" type="text" :value="text" :maxlength="' + LIBRARY_ADD_GROUP_NAME_MAX + '" ' +
                'placeholder="그룹 이름을 입력해주세요 (최대 ' + LIBRARY_ADD_GROUP_NAME_MAX + '자)" @input="onInput" @scroll="checkOverflow" @keyup="checkOverflow" @keydown="onKey" @focus="focused = true" @blur="focused = false" />' +
              '<button v-if="text" class="add-group-dialog__clear" type="button" aria-label="지우기" @mousedown.prevent @click="clear"><i class="ic-v2-control-close-circle-fill"></i></button>' +
            '</label>' +
            '<button class="stds-button stds-button-primary stds-button-sm add-group-dialog__done" type="button" :disabled="!canSubmitName" @mousedown.prevent @click="submitName" data-name="Button">완료</button>' +
          '</div>' +
          '<p v-if="error" class="add-group-dialog__error" data-name="유효성문구"><i class="ic-v2-state-warning-circle-fill" aria-hidden="true"></i>{{ error }}</p>' +
        '</div>' +
        '<div class="add-group-dialog__div" aria-hidden="true"></div>' +
        // 나의 그룹 목록
        '<div class="add-group-dialog__groups" data-name="나의 게임 그룹">' +
          '<p class="add-group-dialog__label">나의 그룹 목록</p>' +
          '<div v-if="groups.length" class="add-group-dialog__list-wrap">' +
            '<div ref="list" class="add-group-dialog__list" @scroll="checkListOverflow">' +
              '<button v-for="g in groups" :key="g.id" class="add-group-dialog__item" type="button" ' +
                ':class="{ \'is-checked\': isChecked(g), \'is-full\': isFull(g) }" :disabled="isFull(g)" role="checkbox" :aria-checked="String(isChecked(g) || isFull(g))" ' +
                '@click="toggle(g)" data-name="component/selection UI/dialog/list">' +
                // 공통 체크박스 sm 상자 (css/checkbox.css) — 행 전체가 버튼이라 input 없이 상태 클래스로
                '<span class="stds-checkbox stds-checkbox-sm add-group-dialog__check" aria-hidden="true" data-name="Checkbox">' +
                  '<span class="stds-checkbox-box" :class="{ \'is-checked\': isChecked(g) || isFull(g), \'is-disabled\': isFull(g) }">' +
                    '<i class="ic-v2-control-check-bold-line"></i>' +
                  '</span>' +
                '</span>' +
                '<span class="add-group-dialog__name">{{ g.title }}</span>' +
                '<span class="add-group-dialog__count" data-name="badge">{{ g.gameIds.length }}</span>' +
              '</button>' +
            '</div>' +
            '<span v-if="listOverflow" class="add-group-dialog__list-fade" aria-hidden="true"></span>' +
          '</div>' +
          '<div v-else class="add-group-dialog__empty" data-name="항목 없음">' +
            // APNG(사용자 리소스 07_data_none, 원본 320 → 120으로 줄여 씀), 테마별 이미지
            '<img class="theme-img--dark" src="assets/library/07_data_none_dark.png" width="120" height="120" alt="" />' +
            '<img class="theme-img--light" src="assets/library/07_data_none_light.png" width="120" height="120" alt="" loading="lazy" />' +
            '<p class="stds-text4">그룹을 만들어 게임을 추가해 보세요.</p>' +
          '</div>' +
        '</div>' +
        '<button v-if="groups.length" class="stds-button stds-button-primary stds-button-md add-group-dialog__confirm" type="button" :disabled="!canConfirm" @click="confirm" data-name="Button">확인</button>' +
      '</div>' +
    '</layer-dialog>',
};

// 12-22 test 설치 진행률 숫자 — 자릿수마다 굴러가는 숫자 (사용자 "숫자 애니메이션 다시, 아까 레퍼런스는 너무 긴박 → 자연스럽게").
// 1차(되돌림)는 막대가 차는 0.45초 동안 사이 숫자를 전부 세며 일의 자리가 빠르게 돌고 세로 흐림까지 있어 긴박했음.
// 2차: 자리마다 지금 숫자 → 새 숫자까지 띠로 굴러감(3 → 7이면 4 · 5 · 6을 지나감).
// 3차(사용자 "돌아가는 횟수를 한 번만"): 바뀌는 자리만 딱 한 번 — 옛 숫자가 위로 빠지고 새 숫자가 아래에서 올라옴(사이 숫자 안 거침), 안 바뀌는 자리는 그대로.
// 빠지는 · 들어오는 숫자는 투명도 교차, 천천히 출발해 부드럽게 서는 곡선 0.6초(cubic-bezier(0.4, 0, 0.2, 1)).
// 4차(사용자 "레퍼런스처럼 숫자 중간에 블러"): 굴러가는 동안만 세로로 흐림(SVG 필터) — 가운데(진행 50%)에서 가장 흐리고(3px) 출발 · 도착은 또렷(sin 곡선).
// 레퍼런스(최대 약 6px 느낌)보다 약하게.
// 앞자리가 새로 생기면(9 → 10) 빈칸에서 올라옴.
// 5차(사용자 "두 자리가 같이 올라가니 어색 → 한 자리씩"): 여러 자리가 바뀌면 일의 자리부터 0.2초 간격으로 차례로(자리마다 0.5초). 시간 · 곡선은 코드에서 정한 임시 값
var ROLL_MS = 500; // 자리 하나가 굴러가는 시간 (5차: 0.6 → 0.5 — 한 자리씩 차례로라 전체가 1초 걸음 안에 끝나게)
var ROLL_STAGGER = 200; // 다음 자리가 출발하는 간격 — 두 자리 0.7초, 세 자리(99 → 100) 0.9초
var ROLL_EASE = [0.4, 0, 0.2, 1];
var ROLL_BLUR_MAX = 3; // 세로 흐림 최대(px) — 임시 값
function rollFilters() { // 세로 흐림 필터 1~3px — 문서에 한 번만
  if (document.getElementById('roll-blur-1')) return;
  var ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('style', 'position:absolute;width:0;height:0;overflow:hidden');
  for (var n = 1; n <= ROLL_BLUR_MAX; n++) {
    var f = document.createElementNS(ns, 'filter'), g = document.createElementNS(ns, 'feGaussianBlur');
    f.setAttribute('id', 'roll-blur-' + n);
    f.setAttribute('x', '0'); f.setAttribute('y', '-50%'); f.setAttribute('width', '100%'); f.setAttribute('height', '200%');
    g.setAttribute('stdDeviation', '0 ' + n);
    f.appendChild(g); svg.appendChild(f);
  }
  document.body.appendChild(svg);
}
function rollEase(t) { // cubic-bezier — 시간 t(0~1) → 진행
  var x1 = ROLL_EASE[0], y1 = ROLL_EASE[1], x2 = ROLL_EASE[2], y2 = ROLL_EASE[3];
  function bx(s) { return 3 * x1 * s * (1 - s) * (1 - s) + 3 * x2 * s * s * (1 - s) + s * s * s; }
  function by(s) { return 3 * y1 * s * (1 - s) * (1 - s) + 3 * y2 * s * s * (1 - s) + s * s * s; }
  var lo = 0, hi = 1, s = t;
  for (var i = 0; i < 24; i++) { s = (lo + hi) / 2; if (bx(s) < t) lo = s; else hi = s; }
  return by(s);
}
var LibraryRollNum = {
  props: { value: { type: Number, default: 0 } }, // 정수 퍼센트(0~100)
  template:
    '<span class="roll-num" :aria-label="value + \'%\'">' +
      // 자리 칸 3개(백 · 십 · 일) — 보이지 않는 숫자 하나가 폭 · 기준선을 잡고, 그 위에 빠지는 숫자(out) · 들어오는 숫자(in) 두 칸
      '<span v-for="k in 3" :key="k" ref="col" class="roll-num__col" aria-hidden="true">' +
        '<span class="roll-num__ghost">0</span>' +
        '<span class="roll-num__digit"></span><span class="roll-num__digit"></span>' +
      '</span>' +
      '<span aria-hidden="true">%</span>' +
    '</span>',
  mounted: function () {
    rollFilters();
    this.reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.$el.rollNum = this; // 실측 · 디버그용(브라우저에서 중간 상태 확인)
    this.shown = this.value; // 지금 화면 숫자(굴러가는 중이면 들어오는 쪽)
    this.prev = this.value;
    this.ms = 0; this.delays = {}; this.total = 0; // 다 굴러간 상태
    this.paint();
  },
  beforeUnmount: function () { cancelAnimationFrame(this.raf); },
  watch: {
    value: function (to) {
      this.prev = this.shown; // 굴러가는 중에 또 바뀌면 들어오던 숫자에서 다시 출발
      this.shown = to;
      // 12-22 5차(사용자 "두 자리가 같이 올라가니 어색 → 한 자리씩"): 바뀌는 자리만 일의 자리부터 차례로 — 다음 자리는 ROLL_STAGGER 뒤 출발
      var delays = {}, n = 0;
      for (var k = 0; k < 3; k++) if (this.digit(this.prev, k) !== this.digit(to, k)) delays[k] = (n++) * ROLL_STAGGER;
      this.delays = delays; this.total = n ? (n - 1) * ROLL_STAGGER + ROLL_MS : 0;
      if (this.reduce || !n) { this.ms = this.total; this.paint(); return; }
      this.ms = 0; this.t0 = performance.now();
      this.paint();
      if (!this.raf) this.raf = requestAnimationFrame(this.tick);
    },
  },
  methods: {
    tick: function (now) {
      this.ms = Math.min(this.total, now - this.t0);
      this.paint();
      this.raf = this.ms < this.total ? requestAnimationFrame(this.tick) : 0;
    },
    // 자리 k(0 = 일)의 숫자 — 그 수의 자릿수보다 앞이면 빈칸
    digit: function (n, k) { return k < String(n).length ? String(Math.floor(n / Math.pow(10, k)) % 10) : ''; },
    paint: function () {
      var len = Math.max(String(this.shown).length, String(this.prev).length), els = this.$refs.col || [], busy = this.ms < this.total;
      for (var k = 0; k < 3; k++) {
        var col = els[2 - k]; if (!col) continue;
        // 이 자리의 진행(0~1) — 자기 차례(delay) 전엔 0(옛 숫자 그대로), 끝나면 1
        var e = this.delays[k] == null ? 1 : rollEase(Math.max(0, Math.min(1, (this.ms - this.delays[k]) / ROLL_MS)));
        var blur = e > 0 && e < 1 ? Math.round(ROLL_BLUR_MAX * Math.sin(Math.PI * e)) : 0, filter = blur > 0 ? 'url(#roll-blur-' + blur + ')' : '';
        var show = k < String(this.shown).length || (busy && k < len);
        col.style.display = show ? '' : 'none';
        if (!show) continue;
        var a = this.digit(this.prev, k), b = this.digit(this.shown, k), out = col.children[1], inn = col.children[2];
        if (a === b || e >= 1 || !busy) { // 안 바뀐 자리 · 다 굴러간 자리 — 새 숫자만 제자리에
          out.textContent = ''; inn.textContent = b;
          inn.style.transform = ''; inn.style.opacity = ''; col.style.filter = '';
          continue;
        }
        out.textContent = a; inn.textContent = b;
        // 투명도 = 등전력 교차(cos · sin) — 한가운데서 둘 다 0.71(직전 직선 교차는 0.5씩 + 흐림이라 숫자가 거의 사라져 보였음, 실측)
        out.style.transform = 'translateY(' + (-e * 100) + '%)'; out.style.opacity = Math.cos(e * Math.PI / 2);
        inn.style.transform = 'translateY(' + ((1 - e) * 100) + '%)'; inn.style.opacity = Math.sin(e * Math.PI / 2);
        col.style.filter = filter; // 바뀌는 자리만 흐림
      }
    },
  },
};

var LibraryMain = {
  // 'library-settings-dialog'는 js/library-settings-component.js가 로드되며 여기 붙인다 (그 파일이 이 파일의 상수 · 스토어를 쓴다)
  components: { 'add-to-group-dialog': LibraryAddToGroupDialog, 'stds-search-field': StdsSearchField, 'library-filter-layer': LibraryFilterLayer, 'library-roll-num': LibraryRollNum },
  data: function () {
    return {
      ownedAll: LIBRARY_OWNED.map(libraryGame), // 숨긴 게임 포함 전체 — 화면에는 owned(숨긴 게임 뺀 것)
      // 12-02 라이브러리 test(library-test.html, <html>.library-test-page)만 — 보유게임 카드 = 온스토브 프로필 '스토어 상품' 카드 스타일 시험(사용자).
      // 원본 라이브러리는 false라 아래 test 분기가 전부 안 걸림. 스타일 = css/library-test.css
      libTest: document.documentElement.classList.contains('library-test-page'),
      LIBRARY_TEST_ACTION_TEXT: LIBRARY_TEST_ACTION_TEXT,
      // 12-02 끄는 중 원래 자리 점선 길이 — 카드 둘레를 4+8 단위로 나눈 값(beginCardDrag가 잼). 고정 444(= 120 정사각 카드 둘레 445.7)였을 땐
      // 카드가 커지면(test 4:5 · 158×198 둘레 678) 점 · 간격이 같이 늘어 6/12처럼 넓어 보였음(사용자 "점선 사이가 너무 넓어")
      cardDashLen: 444,
      // 12-09 test: 설치 버튼 → 카드가 설치 중 모습(Figma 68616:455171)으로 바뀌고 진행률이 올라감 — 게임 id → { pct, paused, done }.
      // 100%가 되면 0.9초 뒤(막대 0.45 + 100% 유지 0.45) action 'play' + done(설치 레이어 0.6초 동안 사라짐, 12-22). 페이지 안에서만(새로 고침하면 원래 데이터)
      installs: {},
      justInstalled: {}, // 12-22 설치 · 업데이트가 막 끝난 카드 — 잠깐 플레이 버튼을 호버 없이도 보여 준 뒤 기본형으로 (id: true)
      cardTints: {}, // test: 카드 아래 정보 칸 그라데이션 색(게임 id → 'r,g,b') — 썸네일 아래쪽 평균색(onCardImgLoad)
      quickPage: 0,
      quickActive: 0, // 넓게 펼쳐진 카드 — 마우스를 올린 카드, 없으면 지금 페이지 첫 카드
      quickPer: 4, // 한 페이지 카드 수 — 빠른 실행 폭에 맞춰 (libraryQuickPerPage)
      quickPerBase: 4, // 원래 기준(펼침 최소 260) 장수 — test는 장수가 달라도 보유게임 단 수는 이 값으로
      quickOpen: 260, // 꽉 찬 페이지의 펼친 카드 폭(px) — 남는 폭을 채운 값
      view: 'grid',
      query: '', // 검색 필드에 친 글자 — 엔터 · 검색 버튼을 누르면 queries에 올린다(글자는 남김)
      queries: [], // 확인한 검색어 칩 (여러 개면 모두 맞는 게임만)
      filter: libraryFilterDefault(), // 필터 레이어 (js/library-filter-component.js) — 보유게임은 정렬에 게임 줄만
      filterOpen: false,
      quickAd: protoSettingsRead().libraryQuickAd, // 하단 메뉴패널 > 빠른 실행 > 게임 광고 타입
      quickBanner: protoSettingsRead().libraryQuickBanner, // 하단 메뉴패널 > 빠른 실행 > 일반 배너 타입 1 (12-17)
      quickBanner2: protoSettingsRead().libraryQuickBanner2, // 하단 메뉴패널 > 빠른 실행 > 일반 배너 타입 2 (12-18)
      arrowRest: 0, // 방금 누른 화살표(-1 · 1) — 마우스가 나갈 때까지 hover 배경을 끈다
      store: LIBRARY_STORE,
      selected: [], // 선택 UI에서 고른 게임 id (고른 순서)
      settingsOpen: false, // 라이브러리 설정 팝업 (타이틀 옆 설정 버튼)
      addedToast: null, // 그룹에 추가한 직후 토스트 { count, title } (3초)
      // 결과 메시지 위치 (사용자 11-10): 선택 UI가 유지되면 툴 영역 안내 문구 자리(selectNotice),
      // 선택 UI가 닫히면 일반 화면으로 돌아가면서 하단 토스트(addedToast). 모양 { count, skipped, removed, title }
      selectNotice: null,
      addGroupDialog: false, // 게임 선택 모드의 그룹에 추가 팝업
      headStuck: false, // 선택 UI 고정 헤더가 위에 붙어 있음 — 유틸리티 바 뒤까지 배경을 덮는다
      headOver: false, // 카드가 고정 헤더 밑으로 스크롤돼 들어감 — 이때만 헤더 배경
      ownedMinHeight: 0, // 그룹 화면에서 보유게임 영역 최소 높이(px) — 타이틀을 고정 헤더 자리까지 올릴 수 있게
    };
  },
  mounted: function () {
    var vm = this;
    protoSettingsSubscribe(function (s) { vm.quickAd = s.libraryQuickAd; vm.quickBanner = s.libraryQuickBanner; vm.quickBanner2 = s.libraryQuickBanner2; });
    this._onResize = function () { vm.snapFloating(); vm.checkHeadStuck(); vm.updateOwnedMinHeight(); vm.updateQuickPer(); };
    // 빠른 실행 폭이 바뀌면(창 크기 · 우측패널 켜고 끄기) 한 페이지 카드 수를 다시 — 창 크기는 resize, 패널은 ResizeObserver
    this._quickRO = window.ResizeObserver && new ResizeObserver(function () { vm.updateQuickPer(); });
    if (this._quickRO && this.$refs.root) this._quickRO.observe(this.$refs.root);
    this.updateQuickPer();
    window.addEventListener('resize', this._onResize);
    this._scrollBox = this.$refs.owned && this.$refs.owned.closest('.main');
    this._onScroll = this.checkHeadStuck.bind(this);
    if (this._scrollBox) this._scrollBox.addEventListener('scroll', this._onScroll, { passive: true });
    // 라이브러리 타이틀 옆 설정 버튼(library.html 고정 마크업) — 라이브러리 설정 팝업
    this._settingsBtn = document.querySelector('.client-page-title__setting');
    this._onSettings = function () { vm.settingsOpen = true; };
    if (this._settingsBtn) this._settingsBtn.addEventListener('click', this._onSettings);
    // 필터 레이어 바깥을 누르면 닫는다 (레이어 · 버튼은 click.stop)
    this._onDocClick = function () { vm.filterOpen = false; };
    document.addEventListener('click', this._onDocClick);
    this._onCardDragKey = function (e) { if (e.key === 'Escape' && vm.store.cardDrag) vm.endCardDrag(false); };
    document.addEventListener('keydown', this._onCardDragKey);
  },
  unmounted: function () {
    clearTimeout(this._toastTimer);
    clearInterval(this._installTimer);
    document.removeEventListener('click', this._onDocClick);
    document.removeEventListener('keydown', this._onCardDragKey);
    this.endCardDrag(false);
    window.removeEventListener('resize', this._onResize);
    if (this._quickRO) this._quickRO.disconnect();
    if (this._scrollBox) this._scrollBox.removeEventListener('scroll', this._onScroll);
  },
  watch: {
    // 선택 UI 진입 경로 두 가지 — 패널 게임 추가(대상 그룹) · 게임 선택 버튼(대상 없음)
    'store.addTargetId': function (id, prev) { if (id) this.store.viewHidden = false; this.onSelectEnter(id, prev); },
    'store.selectMode': function (on, prev) { this.onSelectEnter(on, prev); },
    // 보유게임 없음으로 바뀌면 고를 게임이 없으니 선택 UI · 숨겨진 게임 화면을 끝낸다
    'store.noOwned': function (on) {
      if (!on) return;
      this.selected = [];
      this.store.addTargetId = null;
      this.store.selectMode = false;
      this.store.viewHidden = false;
    },
    // 그룹 화면을 열고 닫거나 다른 그룹으로 바꾸면 맨 위(라이브러리 타이틀)부터
    'store.viewGroupId': function (id) { if (id) this.store.viewHidden = false; this.onViewChange(); },
    // 숨겨진 게임 화면을 열고 닫으면 맨 위부터 (빠른 실행은 숨긴다).
    // 보유게임 ↔ 숨겨진 게임은 다른 목록이라 검색어 · 필터 조건은 넘어가지 않게 비운다(정렬은 유지) — 사용자 11-13
    'store.viewHidden': function () {
      this.selected = [];
      this.resetResults();
      if (this._scrollBox) this._scrollBox.scrollTo({ top: 0 });
    },
    // 패널에서 그룹에서 제거 — 추가 완료 토스트와 같은 자리 · 모양, 문구만 제거 (사용자 11-09, Figma 11564:174292)
    // 더보기 메뉴 동작 — 그룹에 추가(2뎁스 그룹 · 그룹 만들기)는 그룹에 추가 팝업 확인과 같이
    // (게임 선택 진입이면 선택 UI 유지 + 툴 영역, 패널 게임 추가면 종료 + 하단 토스트 — 사용자 11-10),
    // 즐겨찾기 추가는 선택 UI만 끝낸다
    'store.floatingAction': function (a) {
      if (!a) return;
      if (a.kind === 'add') this.confirmAddGroups(a.groupIds);
      else if (a.kind === 'reset') this.selected = []; // 선택 UI 유지 · 선택만 리셋 (숨기기)
      else this.cancelAdd();
    },
    // 선택 UI 중이면 툴 영역, 아니면 하단 토스트 (사용자 11-10)
    'store.removedToast': function (t) {
      if (t) this.showResult({ count: t.count, title: t.title, removed: true });
    },
    // 선택 UI가 끝나면 툴 영역 결과 문구도 같이 없앤다. 게임을 다시 고르면 선택 안내 문구로
    selecting: function (on) { if (!on) this.selectNotice = null; },
    // 타이틀의 보유게임 ↔ 그룹명 전환은 목록만 바꾸고 스크롤은 그대로 (사용자 11-06)
    'store.viewOwned': function () { this.selected = []; },
    // 게임을 다시 고르면 결과 문구 대신 선택 안내로 — 결과와 함께 선택을 비운 경우(_keepNotice)만 예외
    'selected.length': function () {
      if (this._keepNotice) this._keepNotice = false;
      else this.selectNotice = null;
      this.$nextTick(this.snapFloating);
    },
    // 광고를 켜고 끄면 카드 수가 바뀐다 — 없어진 페이지에 머물지 않게
    quickPages: function (n) {
      if (this.quickPage > n - 1) this.goQuick(n - 1 - this.quickPage);
    },
  },
  computed: {
    owned: function () {
      if (this.store.noOwned) return [];
      var h = this.store.hiddenIds;
      return h.length ? this.ownedAll.filter(function (g) { return h.indexOf(g.id) < 0; }) : this.ownedAll;
    },
    hotGames: function () {
      return LIBRARY_HOT_GAMES.map(function (h) { return Object.assign({}, gameInfo(h.id), h); });
    },
    // 숨겨진 게임 화면 — 최근에 숨긴 게임부터
    // 숨겨진 게임 화면인데 숨긴 게임이 없음 — 구분선 · 도구 줄 없이 안내 박스만 (사용자 11-13)
    hiddenEmpty: function () { return this.store.viewHidden && !this.hiddenGames.length; },
    hiddenGames: function () {
      if (this.store.noOwned) return [];
      var byId = {};
      this.ownedAll.forEach(function (g) { byId[g.id] = g; });
      return this.store.hiddenIds.map(function (id) { return byId[id]; }).filter(Boolean);
    },
    // 빠른 실행 — 플레이 기록이 있는 정식 게임(DLC · 데모 · 합본팩 · 부가 콘텐츠 제외)을 최근 순으로 최대 20개
    quick: function () {
      return this.owned
        .filter(function (g) { return g.type === 'game' && g.played != null; })
        .sort(function (a, b) { return a.played - b.played; })
        .slice(0, LIBRARY_QUICK_COUNT);
    },
    // 화면에 놓이는 카드 — 게임 목록 두 번째 자리에 광고 카드를 끼운다
    quickCards: function () {
      var cards = this.quick.map(function (g) { return Object.assign({ key: g.id, action: 'play' }, g); });
      var ad = this.quickAd && gameInfo(LIBRARY_QUICK_AD.game);
      if (ad && cards.length) {
        cards.splice(Math.min(LIBRARY_QUICK_AD_SLOT, cards.length), 0, Object.assign({}, ad, {
          key: 'ad-' + ad.id, ad: true, message: LIBRARY_QUICK_AD.message, action: LIBRARY_QUICK_AD.action,
        }));
      } else if (this.quickBanner && cards.length) {
        // 일반 배너 타입 — 게임 id가 없어 클릭해도 게임 상세로 가지 않고, 우클릭 메뉴도 없다(ad)
        cards.splice(Math.min(LIBRARY_QUICK_AD_SLOT, cards.length), 0, Object.assign({ key: 'ad-banner', ad: true, banner: true }, LIBRARY_QUICK_BANNER));
      } else if (this.quickBanner2 && cards.length) {
        // 일반 배너 타입 2 (12-18) — 이미지 두 장(접힘 썸네일 · 펼침 이미지)
        cards.splice(Math.min(LIBRARY_QUICK_AD_SLOT, cards.length), 0, Object.assign({ key: 'ad-banner2', ad: true, banner2: true }, LIBRARY_QUICK_BANNER2));
      }
      return cards;
    },
    quickStep: function () { return this.quickPer; },
    // 보유게임 단 수 — 빠른 실행 장수와 짝 (Figma 12300:6658 4장 5단 · 6장 6단 · 8장 7단, 사용자 11-17 "빠른 실행과 같이")
    ownedCols: function () {
      // 12-02 test: 카드 안에 정보가 들어가 5열은 빠듯 → 최소 창 4열부터(사용자).
      // 12-07 test(사용자 "1559일 때 4개, 2139일 때 5개는 커 — 한 개씩 더, 1280은 4열 유지"): 구간을 잘게.
      // 12-07 2차(사용자 "1396에서 빠른 실행이 5개로 변할 때 같이 5개로"): 원래 기준 장수(quickPerBase) 대신
      //   test 빠른 실행 실제 장수(quickPer, 펼친 카드 236 기준)를 따른다 —
      //   4장 4열(창 1280~1395) · 5 · 6장 5열(1396~1975) · 7 · 8장 6열(1976~, 우측패널 켠 창 기준 실측). 카드 폭 약 143~204.
      //   (1차: quickPerBase 기준이라 5열 1420~ · 6열 2000~ / 그 전: 원래 단 수 - 1)
      // 12-17 test 펼침 최소 폭 236 → 260(사용자 "1280 펼침 폭이 최소")으로 장수 구간이 24씩 늦어짐 → 4열 ~1419 · 5열 1420~ · 6열 2000~ (원본 기준 장수와 같아짐)
      if (this.libTest) { var t = this.quickPer; return t >= 7 ? 6 : t >= 5 ? 5 : 4; }
      var q = this.quickPer;
      return q >= 8 ? 7 : q >= 6 ? 6 : 5;
    },
    // 12-17 test 보유게임 없음 추천 목록(사용자 "5열로"): 추천 카드는 원본 모양(정보가 카드 밖)이라 test 보유게임 열(4~) 대신 원본 열 수(5 · 6 · 7, 빠른 실행 장수 짝)
    hotCols: function () {
      var q = this.quickPer;
      return q >= 8 ? 7 : q >= 6 ? 6 : 5;
    },
    quickPages: function () { return Math.ceil(this.quickCards.length / this.quickPer); },
    // 한 페이지 장수(quickPer)씩 묶은 페이지 — 각 카드에 전체 순번(index)을 붙여 둔다
    quickPageList: function () {
      var pages = [], per = this.quickPer;
      this.quickCards.forEach(function (g, i) {
        var p = Math.floor(i / per);
        (pages[p] = pages[p] || []).push(Object.assign({ index: i }, g));
      });
      return pages;
    },
    quickTrackStyle: function () {
      // 페이지 상자(트랙 폭 100%) + 간격 20씩 넘긴다
      var p = this.quickPage;
      return { transform: 'translateX(calc(' + (-p * 100) + '% - ' + (p * 20) + 'px))' };
    },
    // 게임 추가 중인 그룹 (없으면 기본 UI)
    addTarget: function () {
      var id = this.store.addTargetId;
      return id ? this.store.groups.find(function (g) { return g.id === id; }) || null : null;
    },
    selecting: function () { return !!this.addTarget || this.store.selectMode; },
    // 그룹 화면 (⑧) — 패널에서 그룹명을 누르면. 게임 추가(선택 UI) 중에는 보유게임 전체가 필요해서 열리지 않는다
    // "그룹 없는 게임"도 그룹 메뉴에 그룹 화면 보기가 있어 같은 모양으로 연다 (어느 그룹에도 없는 보유게임)
    // 그룹에 하나도 없는 게임 수 (숨긴 게임 제외) — 라이브러리 설정 그룹 목록 맨 아래 "그룹 없는 게임"
    ungroupedCount: function () {
      var inGroup = {};
      this.store.groups.forEach(function (g) { g.gameIds.forEach(function (id) { inGroup[id] = true; }); });
      return this.owned.filter(function (g) { return !inGroup[g.id]; }).length;
    },
    // 내가 만든 그룹 화면을 보는 중 (그룹 없는 게임 · 보유게임 탭 제외)
    inUserGroup: function () { return !!this.viewGroup && this.viewGroup.id !== 'ungrouped' && !this.store.viewOwned; },
    viewGroup: function () {
      var id = this.store.viewGroupId;
      if (!id || this.addTarget) return null;
      if (id === 'ungrouped') {
        var inGroup = {};
        this.store.groups.forEach(function (g) { g.gameIds.forEach(function (gid) { inGroup[gid] = true; }); });
        return {
          id: 'ungrouped', title: '그룹 없는 게임',
          gameIds: this.owned.filter(function (g) { return !inGroup[g.id]; }).map(function (g) { return g.id; }),
        };
      }
      return this.store.groups.find(function (g) { return g.id === id; }) || null;
    },
    // 보유게임 영역의 바탕 목록 — 그룹 화면에서 그룹명이 활성이면 그 그룹 게임(그룹에 넣은 순서), 아니면 보유게임 전체
    baseOwned: function () {
      if (this.store.viewHidden) return this.hiddenGames;
      if (!this.viewGroup || this.store.viewOwned) return this.owned;
      var byId = {};
      this.owned.forEach(function (g) { byId[g.id] = g; });
      return this.viewGroup.gameIds.map(function (id) { return byId[id]; }).filter(Boolean);
    },
    // 이미 그 그룹에 들어 있는 게임 — 선택 UI에서 비활성(회색 체크)으로 보인다
    addedIds: function () {
      var map = {};
      if (this.addTarget) this.addTarget.gameIds.forEach(function (id) { map[id] = true; });
      return map;
    },
    // 선택 UI에서는 검색 칸이 사라지니 검색어 없이 보유게임 전체
    filteredOwned: function () {
      var qs = this.queries.map(function (q) { return q.toLowerCase(); });
      var list = libraryFilterGames(this.baseOwned, this.filter);
      if (!qs.length || this.selecting) return list;
      return list.filter(function (g) {
        var name = g.name.toLowerCase(), genre = g.genre.toLowerCase();
        return qs.every(function (q) { return name.indexOf(q) >= 0 || genre.indexOf(q) >= 0; });
      });
    },
    // 필터 · 검색 결과 줄 (Figma 11564:174213) — 조건이 하나라도 있으면. 선택 UI 동안은 숨긴다
    resultsActive: function () { return !this.selecting && (this.queries.length > 0 || libraryFilterActive(this.filter)); },
    // 칩 순서 — 설치된 게임 · 상품 타입 · 장르 · 검색어 (Figma 0831 메모 + 시안 순서). 누르면 그 조건만 뺀다
    resultChips: function () {
      var f = this.filter, vm = this, chips = [];
      if (f.installedOnly) chips.push({ key: 'installed', label: '설치된 게임', remove: function () { vm.filter = Object.assign({}, f, { installedOnly: false }); } });
      LIBRARY_FILTER_TYPES.forEach(function (t) {
        if (f.types.indexOf(t.key) >= 0) chips.push({ key: 'type:' + t.key, label: t.label, remove: function () { vm.filter = Object.assign({}, f, { types: f.types.filter(function (k) { return k !== t.key; }) }); } });
      });
      f.genres.forEach(function (g) {
        chips.push({ key: 'genre:' + g, label: g, remove: function () { vm.filter = Object.assign({}, f, { genres: f.genres.filter(function (k) { return k !== g; }) }); } });
      });
      this.queries.forEach(function (q) {
        // 칩을 지우면 입력칸에 같은 글자가 남아 있을 때 그것도 비운다
        chips.push({ key: 'query:' + q, label: q, remove: function () {
          vm.queries = vm.queries.filter(function (k) { return k !== q; });
          if (vm.query.trim() === q) vm.query = '';
        } });
      });
      return chips;
    },
  },
  methods: {
    // 빠른 실행 폭 = 라이브러리 콘텐츠 폭(.library 좌우 여백 뺀 폭) — 빠른 실행은 조건부라 항상 있는 루트로 잰다.
    // 장수가 바뀌면 펼친 카드가 있는 페이지를 계속 보여 준다
    updateQuickPer: function () {
      var root = this.$refs.root;
      if (!root) return;
      var cs = getComputedStyle(root);
      var w = root.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      var per = libraryQuickPerPage(w);
      this.quickPerBase = per;
      var open = LIBRARY_QUICK_CARD_OPEN;
      if (this.libTest) { open = LIBRARY_TEST_QUICK_CARD_OPEN; per = libraryQuickPerPage(w, open); }
      // 펼친 카드의 최종 폭 — 접힌 카드(120 + 간격 20)를 뺀 나머지. 이 값으로만 커지고 줄어 합이 항상 맞는다
      this.quickOpen = Math.max(open, Math.floor(w - (per - 1) * (LIBRARY_QUICK_CARD + LIBRARY_QUICK_GAP)));
      if (per === this.quickPer) return;
      this.quickPer = per;
      this.quickPage = Math.floor(this.quickActive / per);
    },
    goQuick: function (delta) {
      // 카드가 없을 때(보유게임 없음) 페이지 수 0 → -1로 내려가지 않게 0 아래로는 안 간다
      var next = Math.max(Math.min(this.quickPage + delta, this.quickPages - 1), 0);
      if (next === this.quickPage) return;
      this.quickPage = next;
      this.quickActive = next * this.quickPer;
    },
    // 화살표를 누르면 넘기고, 마우스가 위에 있어도 기본 상태로 돌려 둔다
    pressArrow: function (delta) {
      this.goQuick(delta);
      this.arrowRest = delta;
    },
    hoverQuick: function (i) {
      if (Math.floor(i / this.quickPer) === this.quickPage) this.quickActive = i;
    },
    // 12-02 test: 썸네일이 뜨면 아래 절반(카드 4:5로 보이는 영역)의 평균색을 정보 칸 그라데이션 색으로 — 온스토브는 상품마다 색 값(--from-color)을 받음, 여긴 그림에서 뽑음
    onCardImgLoad: function (e, g) {
      if (!this.libTest || this.cardTints[g.id]) return;
      try {
        var img = e.target, w = img.naturalWidth, h = img.naturalHeight;
        var cw = Math.min(w, h * 4 / 5), ch = Math.min(h, w * 5 / 4); // 4:5로 가운데 자른 영역
        var cv = document.createElement('canvas'); cv.width = 16; cv.height = 10;
        var ctx = cv.getContext('2d');
        ctx.drawImage(img, (w - cw) / 2, (h - ch) / 2 + ch / 2, cw, ch / 2, 0, 0, 16, 10);
        var d = ctx.getImageData(0, 0, 16, 10).data, r = 0, gg = 0, b = 0, n = d.length / 4;
        for (var i = 0; i < d.length; i += 4) { r += d[i]; gg += d[i + 1]; b += d[i + 2]; }
        this.cardTints[g.id] = libraryTintCap([r / n, gg / n, b / n]).join(',');
      } catch (err) { /* 그림을 못 읽으면 색 없이(검정 20%만) */ }
    },
    // 12-09 test(사용자 "게임명 대응이 잘 안 돼, 호버하면 텍스트 천천히 흐르는 건"): 말줄임으로 잘린 이름만 호버하면 한 방향으로 흘러 반복
    // (Web Animations — 이름마다 시간이 달라 CSS 키프레임 %로는 못 맞춤). 안 잘린 이름 · 마우스 떼면 원래(말줄임). 설치 중 카드 위 이름도 같음
    startNameMarquee: function (e) { // e = mouseenter 이벤트 또는 카드 요소(진행 카드가 새로 생길 때)
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      (e.currentTarget || e).querySelectorAll('.library-card__info-name:not(.is-marquee)').forEach(function (p) {
        var sp = p.firstElementChild;
        if (p.scrollWidth - p.clientWidth <= 1 || !sp || !sp.animate) return;
        // 한 방향 반복(12-09 사용자 "끝까지 갔다 거꾸로 흐르는 게 맞나" → 선택): 흐를 때만 같은 이름을 24px 뒤에 하나 더 붙이고(aria-hidden),
        // 둘 다 왼쪽으로 (이름 폭 + 24)만큼 — 그 자리에 오면 붙인 이름이 원래 이름 자리와 같아서 이어 보임 → 1.5초 멈춤 → 반복.
        // 호버하자마자 linear 초당 30px. 직전 = 왕복(끝 · 처음 0.8초 멈춤)
        var gap = 24, dist = sp.getBoundingClientRect().width / (p.getBoundingClientRect().width / p.offsetWidth || 1) + gap;
        var dup = sp.cloneNode(true);
        dup.className = 'library-card__info-name-dup';
        dup.setAttribute('aria-hidden', 'true');
        p.appendChild(dup);
        var move = dist / 30 * 1000, hold = 1500, total = move + hold, // 12-09 멈춤 0.8 → 1.5초(사용자 "한 번 멈추고 다시 시작할 때 좀 더 길게")
             x = 'translateX(' + -dist + 'px)';
        var frames = [
          { transform: 'translateX(0)', offset: 0 },
          { transform: x, offset: move / total },
          { transform: x, offset: 1 },
        ];
        p.classList.add('is-marquee');
        p._marquee = [sp, dup].map(function (el) { return el.animate(frames, { duration: total, iterations: Infinity }); });
        // 12-15 사용자 "왼쪽은 페이드가 안 돼 있어": 흐르는 동안만 왼쪽 끝 페이드(css --name-fade-left 0 → 12px) — 글자가 밀린 만큼 생기고,
        // 다음 이름이 처음 자리로 들어오는 마지막 12px에 다시 0(멈춰 있을 땐 첫 글자 또렷). 오른쪽 12px 페이드와 같은 폭
        var fade = 1.2 * parseFloat(getComputedStyle(document.documentElement).fontSize), m = move / total, f = Math.min(fade / dist, 0.5) * m;
        p._marquee.push(p.animate([
          { '--name-fade-left': '0px', offset: 0 },
          { '--name-fade-left': fade + 'px', offset: f },
          { '--name-fade-left': fade + 'px', offset: m - f },
          { '--name-fade-left': '0px', offset: m },
          { '--name-fade-left': '0px', offset: 1 },
        ], { duration: total, iterations: Infinity }));
      });
    },
    stopNameMarquee: function (e) {
      (e.currentTarget || e).querySelectorAll('.library-card__info-name.is-marquee').forEach(function (p) {
        p.classList.remove('is-marquee');
        (p._marquee || []).forEach(function (a) { a.cancel(); });
        p._marquee = null;
        var dup = p.querySelector('.library-card__info-name-dup');
        if (dup) dup.remove();
      });
    },
    cardTintStyle: function (g) { var c = this.cardTints[g.id]; return c ? { '--card-tint': c } : null; },
    actionIcon: function (a) { return LIBRARY_ACTION_ICON[a]; },
    actionLabel: function (a) { return LIBRARY_ACTION_LABEL[a]; },

    // 선택 UI를 시작 · 전환 · 종료하면 고른 게임은 비운다.
    // 시작할 때 보유게임 타이틀을 고정 헤더 자리(우측패널 타이틀과 같은 높이)에 앵커로 붙인다 — Figma 레퍼런스 동작
    // 고정 헤더가 sticky 자리(위 여백 + 24)에 닿았는지
    checkHeadStuck: function () {
      var box = this._scrollBox;
      var head = this.selecting && this.$refs.ownedHead;
      if (!box || !head) { this.headStuck = false; this.headOver = false; return; }
      var stickyTop = box.getBoundingClientRect().top + (parseFloat(getComputedStyle(box).paddingTop) || 0) +
        (parseFloat(getComputedStyle(head).top) || 0);
      this.headStuck = head.getBoundingClientRect().top <= stickyTop + 0.5;
      // 카드가 실제로 헤더 밑으로 스크롤돼 들어갔을 때만 헤더 배경을 깐다 — 가만히 있을 땐 끄는 중 점선(바깥 1.5)이 가리지 않게
      var grid = head.parentNode.querySelector('.library-grid, .library-game-list'); // 12-15 리스트형도(사용자 "리스트형 스크롤할 때 보유게임 타이틀 영역") — 직전 = 카드형 그리드만 봐서 리스트형은 배경이 안 깔림
      this.headOver = !!grid && grid.getBoundingClientRect().top < head.getBoundingClientRect().bottom - 0.5;
    },
    onSelectEnter: function (on, prev) {
      this.selected = [];
      this.$nextTick(this.checkHeadStuck);
      if (on && !prev) {
        this.addedToast = null;
        this.$nextTick(this.scrollToOwned);
      }
    },
    // 보유게임 타이틀을 고정 헤더 자리(y82 — 사이드바 "스토어" · 우측패널 타이틀과 같은 줄)로 올린다.
    // 선택 UI 시작 · 그룹 화면 열기 · 보유게임 ↔ 그룹 전환 공통. 빠른 실행은 위에 남아 있어 스크롤하면 보인다
    scrollToOwned: function () {
      var el = this.$refs.owned;
      var box = el && el.closest('.main');
      if (!box) return;
      var top = el.getBoundingClientRect().top - box.getBoundingClientRect().top;
      box.scrollTo({ top: box.scrollTop + top - this.ownedAnchorPad(box), behavior: 'smooth' });
    },
    // 스크롤 영역 위 패딩(유틸리티 바) + 고정 헤더 위 여백 3.4rem
    ownedAnchorPad: function (box) {
      var rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 10;
      return (parseFloat(getComputedStyle(box).paddingTop) || 0) + 3.4 * rem;
    },
    // 그룹 화면은 게임이 적어도 타이틀이 그 자리까지 올라가야 한다 — 보유게임 영역을 화면 높이만큼은 잡아 둔다
    updateOwnedMinHeight: function () {
      var box = this._scrollBox;
      if (!box || !this.viewGroup || this.store.noOwned) { this.ownedMinHeight = 0; return; }
      this.ownedMinHeight = box.clientHeight - this.ownedAnchorPad(box) - (parseFloat(getComputedStyle(box).paddingBottom) || 0);
    },
    // ── 선택 UI (게임 추가) — 카드 아무 곳이나 누르면 선택/해제, 이미 그룹에 있는 게임은 못 고른다 ──
    isSelected: function (g) { return this.selected.indexOf(g.id) >= 0; },
    // 12-02 사용자 "빠른 실행 · 보유게임 클릭하면 게임 상세로" — 사이드바 게임 클릭(js/gnb-component.js selectGame)과 같은 주소 game-detail.html?id=게임id.
    // 실행 · 업데이트 · 설치 버튼, 선택 UI(그룹에 게임 추가) 중, 끌기 직후 click은 이동 안 함. 상세 작업 안 된 게임도 상세 페이지(준비 중 · 음영)는 있음
    openGameDetail: function (e, g) {
      if (this.selecting || this._dragClickGuard || !g || !g.id) return;
      if (e && e.target && e.target.closest && e.target.closest('button')) return;
      var url = 'game-detail.html?id=' + encodeURIComponent(g.id);
      location.href = typeof gnbFreshUrl === 'function' ? gnbFreshUrl(url) : url;
    },
    // 12-09 test 카드 실행 버튼 — 설치 · 업데이트면 진행 카드로(사용자 "다른 카드들도 이렇게", 업데이트도 같은 카드 · 문구만 "업데이트 중"). 플레이는 아무 일 없음
    onCardAction: function (g, e) {
      if (!this.libTest || (g.action !== 'install' && g.action !== 'update') || this.installs[g.id]) return;
      // 12-09 사용자 "동시에 설치는 안 돼, 먼저 진행 중인 카드가 있으면 대기 중" — 누른 순서대로 한 개씩(설치 · 업데이트 같은 줄)
      var busy = Object.keys(this.installs).some(function (id) { return !this.installs[id].done; }, this);
      this.installs[g.id] = { kind: g.action, pct: 0, paused: false, done: false, full: false, waiting: busy };
      this.runInstallTimer();
      // 12-09 사용자 "설치 중 · 대기 중으로 바뀌어 게임명이 위로 올라가면 안 흘러, 다시 호버해야 흘러": 진행 카드 이름은 버튼을 누른 뒤에 생겨서
      // 카드 mouseenter를 못 받음 → 그려진 뒤 마우스가 아직 카드 위면 바로 흐르게
      var card = e && e.currentTarget && e.currentTarget.closest('.library-card'), vm = this;
      if (card) this.$nextTick(function () { if (card.matches(':hover')) vm.startNameMarquee(card); });
    },
    toggleInstallPause: function (g) {
      var it = this.installs[g.id];
      if (it && !it.done && !it.waiting) it.paused = !it.paused;
    },
    // 대기 중 취소(사용자 12-09 "버튼명 X 취소") — 진행 카드가 사라지며(0.6초, 완료와 같은 퇴장 — 12-22 0.4 → 0.6) 원래 카드(설치 · 업데이트)로
    cancelInstall: function (g) {
      var it = this.installs[g.id], vm = this;
      if (!it || it.done) return;
      it.done = true;
      setTimeout(function () { delete vm.installs[g.id]; }, 600);
    },
    // 진행 더미 — 12-10 사용자 "다운로드 관리 바처럼 다른 속도감, 지금은 똑같이 수치가 올라가서 설치되는 느낌이 덜해":
    // 다운로드 관리(js/download-sim.js downloadBurst)와 같은 규칙 — 한 걸음마다 0(멈칫, 연달아 두 번은 없음) 또는 0.5~1.8배 덩어리로
    // 확 늘었다가 툭 멈춤(막대는 css 0.45s cubic-bezier(.2,.8,.2,1), 다운로드 막대와 같음). 걸음 간격은 1초 · 기본 14%(약 8걸음 · 10초 안팎 —
    // 다운로드 관리는 2초 걸음, 카드는 전체 길이를 직전과 비슷하게 1초로). 직전: 0.1초마다 0.3~1.2% 고르게(평균 약 13초)
    runInstallTimer: function () {
      if (this._installTimer) return;
      var vm = this;
      this._installTimer = setInterval(function () {
        // 진행은 맨 앞(누른 순서) 한 개만 — 나머지는 대기 중. 앞 카드를 일시정지하면 뒤도 그대로 기다림(다운로드 관리와 같음)
        var busy = false, active = null;
        Object.keys(vm.installs).forEach(function (id) {
          var it = vm.installs[id];
          if (it.done) return;
          busy = true;
          if (!active) active = id;
          it.waiting = active !== id;
          if (it.waiting || it.paused) return;
          if (it.pct >= 100) return; // 100% 막대가 다 차는 동안(아래 0.5초) 기다림
          it.ticks = (it.ticks || 0) + 1;
          if (it.ticks % 10) return; // 1초(0.1초 × 10)마다 한 걸음
          it.pct = Math.min(100, it.pct + 14 * downloadBurst(it, Math.random)); // 12-10 사용자 "단계를 좀 줄여도" — 직전 8%(약 14~18걸음) → 14%(약 8걸음)
          if (it.pct >= 100) {
            // 12-22 사용자 "100% 다음 급한 느낌 · 중간에 '설치'가 보임" — 막대가 100%까지 차는 0.45초 + 100%를 잠깐 보여 주는 0.45초 뒤(직전 0.5초),
            // 진행 층이 0.6초(직전 0.4초) 동안 사라지며 아래 플레이 상태와 교차. 사라지기 시작할 때 미리 '플레이'로 바꿔 둠 —
            // 직전엔 다 사라진 뒤 바꿔서, 사라지는 동안 아래 원래 정보(호버 버튼 '설치')가 비쳐 보였다. 0.45 · 0.6초는 코드에서 정한 임시 값
            // 12-22 사용자 "100%일 때 설치 중 말고 설치 완료": 숫자가 100%에 멈추는 때(굴림 최대 0.9초)에 라벨을 '설치 완료'(업데이트는 '업데이트 완료')로
            setTimeout(function () { it.full = true; }, 900);
            setTimeout(function () {
              var g = vm.ownedAll.filter(function (x) { return x.id === id; })[0];
              if (g) g.action = 'play';
              it.done = true;
              // 12-22 사용자 "100% 끝나면 바로 기본형(버튼 없음)으로 바뀜 → 플레이 버튼을 일정 시간 보여 주고 기본형으로":
              // 교차 전환(0.6초)부터 플레이 버튼을 호버 모양으로 열어 두고, 전환이 끝난 뒤 3초(코드에서 정한 임시 값) 지나면 천천히 닫힘(아래 out 단계)
              // 12-22 2차(사용자 "중간 깜박임 없이 · 없어질 때도 자연스럽게"): 'in'(열림) → 3초 뒤 'out'(천천히 닫히는 단계, 0.6초) → 기본형
              vm.justInstalled[id] = 'in';
              setTimeout(function () {
                vm.justInstalled[id] = 'out';
                setTimeout(function () { delete vm.justInstalled[id]; }, 600);
              }, 600 + 3000);
              setTimeout(function () { delete vm.installs[id]; }, 600);
            }, 900 + 2000); // 12-22 3차(사용자 "100% 직후 바로 바뀌어 답답 — 100%를 좀 더 보여 주고 전환"): 숫자 굴림(최대 0.9초)이 멈춘 뒤 100% 설치 완료를 2초(임시 값) 보여 줌 — 처음 0.9초 → 1초 → 4차("여전히 빨리 바뀜") 2초
          }
        });
        if (!busy) { clearInterval(vm._installTimer); vm._installTimer = null; }
      }, 100);
    },
    onOwnedCardClick: function (e, g) {
      if (this.selecting) this.toggleSelect(g);
      else this.openGameDetail(e, g);
    },
    toggleSelect: function (g) {
      if (this._dragClickGuard) return; // 끌었다 같은 카드 위에서 놓으면 click이 한 번 더 온다
      if (!this.selecting || this.addedIds[g.id]) return;
      var i = this.selected.indexOf(g.id);
      if (i >= 0) this.selected.splice(i, 1);
      else this.selected.push(g.id);
    },
    // ── 7-3 그룹에 게임 추가 > 드래그 (2026_웹전환 12221:52390, 패널 쪽 놓을 그룹 상태는 지금 패널 디자인이 최신 — 사용자 11-11) ──
    // 선택 UI에서 카드를 눌러 5px 넘게 움직이면 시작. 누른 카드가 안 골라져 있으면 골라서 같이 끈다. 이미 그룹에 있는 카드는 못 끈다
    onCardPointerDown: function (e, g) {
      if (e.button !== 0 || !this.selecting || this.addedIds[g.id]) return;
      var vm = this;
      var thumb = e.currentTarget.querySelector('.library-card__thumb, .library-game__thumb').getBoundingClientRect(); // 리스트형(12-15)은 행 썸네일 90
      var sx = e.clientX, sy = e.clientY;
      var move = function (ev) {
        if (!vm.store.cardDrag) {
          if (Math.abs(ev.clientX - sx) < 5 && Math.abs(ev.clientY - sy) < 5) return;
          vm.beginCardDrag(g, thumb, sx, sy);
        }
        vm.onCardDragMove(ev.clientX, ev.clientY);
      };
      var up = function () {
        document.removeEventListener('mousemove', move);
        document.removeEventListener('mouseup', up);
        if (vm.store.cardDrag) vm.endCardDrag(true);
      };
      document.addEventListener('mousemove', move);
      document.addEventListener('mouseup', up);
      this._cardDragUnbind = function () { document.removeEventListener('mousemove', move); document.removeEventListener('mouseup', up); };
    },
    beginCardDrag: function (g, thumb, sx, sy) {
      if (!this.isSelected(g)) this.selected.push(g.id);
      var rem = (parseFloat(getComputedStyle(document.documentElement).fontSize) || 10) / 10;
      // 점선 = 실제 둘레(모서리 20 둥근 사각형)를 12(점 4 + 간격 8) 단위 정수 개로 — 시작 · 끝 이음매에서 점이 붙지 않게(원래 444와 같은 방식)
      // 12-15 test 카드 R 32(4xl) — 모서리를 고정 20 대신 실제 카드 칸 값으로
      var thumbEl = document.querySelector('.library-grid .library-card__thumb');
      var r = (thumbEl && parseFloat(getComputedStyle(thumbEl).borderTopLeftRadius)) || 20 * rem, perim = 2 * (thumb.width + thumb.height) - 8 * r + 2 * Math.PI * r;
      this.cardDashLen = Math.max(1, Math.round(perim / 12)) * 12;
      var size = thumb.width + 16 * rem; // 프리뷰 = 지금 카드 썸네일보다 가로 · 세로 16 크게 (사용자 11-11)
      var k = size / thumb.width; // 잡은 자리 비율 그대로
      this.store.moreOpen = false;
      this.store.cardDrag = {
        gameIds: this.selected.slice(), thumb: g.thumb, x: 0, y: 0, size: size, targetId: null, blocked: false,
        grabX: (sx - thumb.left) * k, grabY: (sy - thumb.top) * k,
      };
      document.documentElement.classList.add('is-card-dragging');
      this._dragClickGuard = true;
      var vm = this;
      (function tick() {
        if (!vm.store.cardDrag) return;
        vm.cardDragAutoScroll();
        vm._cardDragRaf = requestAnimationFrame(tick);
      })();
    },
    // 놓을 그룹 = 커서가 패널 스크롤 영역 안 그룹 위. 그룹 없는 게임 위면 추가 불가 프리뷰,
    // 끄는 게임이 전부 이미 든 그룹은 대상 아님 (패널 복제 드래그와 같은 규칙)
    onCardDragMove: function (cx, cy) {
      var d = this.store.cardDrag;
      if (!d) return;
      d.x = cx - d.grabX;
      d.y = cy - d.grabY;
      d.lastX = cx;
      d.lastY = cy;
      var body = document.querySelector('.library-panel__scroll');
      var panel = document.querySelector('.library-panel');
      var r = body && body.getBoundingClientRect();
      var pr = panel && panel.getBoundingClientRect(); // 좌우는 패널 여백까지 — 프리뷰가 패널 안에 갇히니 끝에서도 놓을 수 있게
      var inside = r && pr && cx >= pr.left && cx <= pr.right && cy >= r.top && cy <= r.bottom;
      var hit = inside && Array.prototype.slice.call(body.querySelectorAll('.library-group[data-group-id]')).find(function (s) {
        var sr = s.getBoundingClientRect();
        return cy >= sr.top && cy <= sr.bottom;
      });
      var id = hit && hit.dataset.groupId;
      d.blocked = id === 'ungrouped';
      var group = id && !d.blocked && this.store.groups.find(function (x) { return x.id === id; });
      d.targetId = group && d.gameIds.some(function (gid) { return group.gameIds.indexOf(gid) < 0; }) ? group.id : null;
      this.clampCardDragToPanel(d, cx); // 추가 불가면 뒤 판이 없어 범위가 달라진다 — 판정 뒤에
    },
    // 프리뷰 위치 제한 (사용자 11-11) — 언제나 사이드바(GNB)와 아래 PR영역으로는 안 넘어간다.
    // 커서가 우측패널 안이면: 오른쪽은 패널 끝에서 16, 위 · 아래는 그룹 영역(스크롤)에서 12 안. 왼쪽은 풀어 둔다(웹 전체 영역 가정).
    // 뒤 판이 삐져나오는 만큼(회전 ±5도 · 13 어긋남 — 실제 기하로 계산)도 안에 들어오게
    clampCardDragToPanel: function (d, cx) {
      var clamp = function (v, lo, hi) { return Math.max(lo, Math.min(v, hi)); };
      var rem = (parseFloat(getComputedStyle(document.documentElement).fontSize) || 10) / 10;
      var s = d.size, off = 13 * rem, cos = Math.cos(Math.PI / 36), sin = Math.sin(Math.PI / 36);
      var n = d.blocked ? 1 : d.gameIds.length;
      var extX = 0, extY = 0;
      if (n >= 2) { extX = s * (cos + sin) - s; extY = off + s * cos - s; }          // --mid: 위 13, -5도
      if (n >= 3) { extX = Math.max(extX, off + s * cos - s); extY = Math.max(extY, s * (cos + sin) - s); } // --back: 왼쪽 13, 5도
      var main = document.querySelector('.app > .main');
      if (main) d.x = Math.max(d.x, main.getBoundingClientRect().left);
      // 아래 PR영역(.proto-pr)으로도 안 내려간다 — 클라이언트(.app)는 PR 높이만큼 줄어 있으니 그 바닥까지
      var app = document.querySelector('.app');
      if (app) d.y = Math.min(d.y, app.getBoundingClientRect().bottom - s - extY);
      var panel = document.querySelector('.library-panel');
      var list = document.querySelector('.library-panel__scroll');
      if (!panel || !list) return;
      var pr = panel.getBoundingClientRect();
      if (cx < pr.left) return;
      var lr = list.getBoundingClientRect();
      d.x = Math.min(d.x, pr.right - 16 * rem - s - extX);
      d.y = clamp(d.y, lr.top + 12 * rem, lr.bottom - 12 * rem - s - extY);
    },
    // 패널 스크롤 영역 위 · 아래 64 안이면 자동 스크롤 — 패널 드래그(dragAutoScroll)와 같은 속도
    cardDragAutoScroll: function () {
      var d = this.store.cardDrag;
      var box = document.querySelector('.library-panel__scroll');
      if (!d || !box || d.lastY == null) return;
      var r = box.getBoundingClientRect();
      var panel = document.querySelector('.library-panel');
      var pr = panel ? panel.getBoundingClientRect() : r;
      if (d.lastX < pr.left || d.lastX > pr.right) return;
      var top = document.querySelector('.library-panel__top');
      var bottom = top ? top.getBoundingClientRect().top : r.bottom;
      var edge = 64, dir = 0, dist = 0;
      if (d.lastY < r.top + edge && d.lastY >= r.top) { dir = -1; dist = r.top + edge - d.lastY; }
      else if (d.lastY > bottom - edge && d.lastY <= r.bottom) { dir = 1; dist = d.lastY - (bottom - edge); }
      if (!dir) return;
      var prev = box.scrollTop;
      box.scrollTop += dir * Math.min(7, 1.5 + dist * 0.1);
      if (box.scrollTop !== prev) this.onCardDragMove(d.lastX, d.lastY);
    },
    // commit = 마우스를 뗌 (Esc는 취소). 놓으면 그룹에 추가 확인과 같은 흐름(결과 문구 · 선택 리셋 · 토스트)
    endCardDrag: function (commit) {
      var d = this.store.cardDrag;
      if (!d) return;
      if (this._cardDragUnbind) this._cardDragUnbind();
      cancelAnimationFrame(this._cardDragRaf);
      this.store.cardDrag = null;
      document.documentElement.classList.remove('is-card-dragging');
      var vm = this;
      setTimeout(function () { vm._dragClickGuard = false; }, 0);
      if (commit && d.targetId) this.confirmAddGroups([d.targetId]);
    },
    // 카드 우클릭 — 우측패널의 게임 메뉴를 그 자리에 연다 (메뉴 · 그룹 동작은 패널이 맡는다). 선택 UI 중에는 열지 않는다.
    // 메뉴는 콘텐츠 영역(.main) 안에만 뜬다 — 그 사각형을 같이 넘긴다
    openCardMenu: function (e, g) {
      if (this.selecting) return;
      var r = this._scrollBox.getBoundingClientRect();
      var bar = document.querySelector('.utility-bar'); // 콘텐츠 위에 떠 있는 유틸리티 바 아래부터
      var top = bar ? Math.max(r.top, bar.getBoundingClientRect().bottom) : r.top;
      var area = { left: r.left, top: top, right: r.right, bottom: r.bottom };
      window.dispatchEvent(new CustomEvent('library-game-menu', { detail: { gameId: g.id, x: e.clientX, y: e.clientY, area: area, hidden: this.store.viewHidden } }));
    },
    // 하단 플로팅 더보기 (Figma 클라이언트_v3.1 48960:386175 "더보기 상세" — 케이스는 게임 메뉴 가이드) —
    // 여러 개 선택 메뉴(3-5-3)를 더보기 위에 연다. 메뉴 · 그룹 동작은 패널이 맡고, 결과는 store.floatingAction으로 받는다
    openMoreMenu: function (e) {
      if (!this.selected.length) return;
      var btn = e.currentTarget.getBoundingClientRect();
      var r = this._scrollBox.getBoundingClientRect();
      var ub = document.querySelector('.utility-bar');
      var top = ub ? Math.max(r.top, ub.getBoundingClientRect().bottom) : r.top;
      window.dispatchEvent(new CustomEvent('library-game-menu', { detail: {
        gameIds: this.selected.slice(), source: 'floating',
        anchor: { right: btn.right, top: btn.top },
        area: { left: r.left, top: top, right: r.right, bottom: r.bottom },
      } }));
    },
    // 이 그룹에서 제거 — 고른 게임을 보고 있는 그룹에서 빼고, 선택 UI를 끝내고 하단 토스트 (그룹에 추가 완료와 같은 흐름)
    removeFromViewGroup: function () {
      var self = this;
      var group = this.store.groups.find(function (g) { return g.id === self.store.viewGroupId; });
      if (!group || !this.selected.length) return;
      var ids = this.selected.slice();
      var removed = ids.filter(function (id) { return group.gameIds.indexOf(id) >= 0; }).length;
      group.gameIds = group.gameIds.filter(function (id) { return ids.indexOf(id) < 0; });
      // 게임 선택 버튼으로 들어온 선택 UI는 계속 유지(사용자 11-10) — 빠진 게임은 목록에서 사라지니 선택에서도 뺀다.
      // 결과는 툴 영역 (선택이 바뀌어도 이번 결과 문구는 지우지 않게 표시)
      if (this.store.selectMode) {
        this._keepNotice = true;
        this.selected = [];
      } else {
        this.store.addTargetId = null;
        if (this._scrollBox) this._scrollBox.scrollTo({ top: 0, behavior: 'smooth' });
      }
      this.showResult({ count: removed, title: group.title, removed: true });
    },
    // 그룹에 추가 팝업 확인 · 더보기 그룹 선택 — 체크한 그룹마다 아직 없는 게임만 넣는다.
    // 플로우 (사용자 11-10): 게임 선택 버튼으로 들어온 선택 UI(selectMode)는 계속 고를 수 있게 유지 → 결과는 툴 영역,
    // 우측패널 게임 추가(대상 그룹)는 일회성 → 끝나면 일반 UI로 돌아가며 하단 토스트
    confirmAddGroups: function (groupIds) {
      var self = this;
      var games = this.selected.slice();
      var picked = this.store.groups.filter(function (g) { return groupIds.indexOf(g.id) >= 0; });
      // 토스트 문구 (2026_웹전환 11564:174282) — 다 들어감 / 이미 포함된 게임 빼고 들어감 / 하나도 안 들어감(실패)
      var added = [], skipped = false;
      picked.forEach(function (g) {
        games.forEach(function (id) {
          if (g.gameIds.indexOf(id) >= 0) { skipped = true; return; }
          g.gameIds.push(id);
          if (added.indexOf(id) < 0) added.push(id);
        });
      });
      this.addGroupDialog = false;
      var title = picked.length > 1 ? picked[0].title + ' 외 ' + (picked.length - 1) + '개 그룹' : (picked[0] && picked[0].title) || '';
      // 하나도 안 들어감(전부 이미 포함)이면 어느 경로든 선택 UI를 그대로 두고 툴 영역에 ✖ 문구. 고른 게임은 그대로 둔다
      if (added.length && this.store.selectMode) {
        // 게임 선택 진입은 선택 UI 유지 + 선택만 리셋 (체크 해제 · 플로팅 비활성, 사용자 11-10). 결과 문구는 남긴다
        this._keepNotice = true;
        this.selected = [];
      } else if (added.length) {
        this.store.addTargetId = null;
        // 취소와 같이 앵커를 풀고 맨 위(라이브러리 타이틀)로 (사용자 11-03)
        if (this._scrollBox) this._scrollBox.scrollTo({ top: 0, behavior: 'smooth' });
      }
      this.showResult({ count: added.length, skipped: skipped, title: title });
    },
    // 하단 플로팅을 정수 픽셀에 맞춘다 — 버튼 폭(글자 폭)이 소수면 아이콘이 반 픽셀에 그려져 굵기가 번지고
    // 더보기 점 세 개 크기가 달라 보인다. 버튼 폭은 짝수 정수로 올리고(아이콘이 가운데 정수 위치),
    // 바 전체는 translate로 남은 소수만큼 당긴다. 펼쳐지는 중인 선택 해제는 끝난 뒤(after-enter) 다시 맞춘다
    snapFloating: function () {
      var bar = this.$el.querySelector('.library-floating__bar');
      if (!bar) return;
      var btns = bar.querySelectorAll('.library-floating__btn:not(.library-floating-clear-enter-active):not(.library-floating-clear-leave-active)');
      Array.prototype.forEach.call(btns, function (b) { b.style.width = ''; });
      Array.prototype.forEach.call(btns, function (b) { b.style.width = Math.ceil(b.getBoundingClientRect().width / 2) * 2 + 'px'; });
      bar.style.translate = '';
      var x = bar.getBoundingClientRect().left;
      var frac = x - Math.round(x);
      if (frac) bar.style.translate = -frac + 'px 0';
    },
    // 게임 선택 버튼 — 대상 그룹 없이 선택 UI로 (패널 게임 추가 중이면 그것을 끝내고)
    // 필터 레이어 오른쪽 끝 = 검색 필드 오른쪽 끝
    searchEl: function () { return this.$refs.search && this.$refs.search.$el; },
    filterBtnEl: function () { return this.$refs.filterBtn; },
    // 라이브러리 설정 > 숨겨진 게임 보기 — 팝업을 닫고 보유게임 자리에 숨겨진 게임 (그룹 화면 · 선택 UI는 끝낸다)
    groupCount: libraryGroupCount,
    openHidden: function () {
      this.settingsOpen = false;
      this.store.addTargetId = null;
      this.store.selectMode = false;
      this.store.viewGroupId = null;
      this.store.viewOwned = false;
      this.store.viewHidden = true;
    },
    goStore: function () { location.href = typeof gnbFreshUrl === 'function' ? gnbFreshUrl('app-shell.html') : 'app-shell.html'; },
    startSelect: function () { this.store.addTargetId = null; this.store.selectMode = true; },
    // 그룹 화면 닫기(X) — 그룹명이 타이틀에서 빠지고 보유게임 전체로, 패널은 아무 그룹도 선택되지 않은 상태 (⑧)
    closeGroupView: function () {
      this.store.viewGroupId = null;
      this.store.viewOwned = false;
    },
    // 그룹 화면을 열거나 다른 그룹으로 바꾸면 고른 게임은 비우고 선택 UI처럼 보유게임 타이틀을 위로 올린다.
    // X로 닫으면 맨 위(라이브러리 타이틀)로 (게임 선택 취소와 같음)
    // 보유게임 없음이면 위치를 그대로 둔다 — 앵커(타이틀 위로 올리기) 안 잡음 (사용자 11-11)
    onViewChange: function () {
      this.selected = [];
      this.updateOwnedMinHeight();
      if (this.store.noOwned) return;
      if (this.viewGroup) this.$nextTick(this.scrollToOwned);
      else if (this._scrollBox) this._scrollBox.scrollTo({ top: 0, behavior: 'smooth' });
    },
    // 검색 확인 — 칩으로 올리고 입력칸 글자는 그대로 둔다 (Figma 48960:382994, 사용자 11-05). 같은 검색어는 한 번만
    submitQuery: function (value, e) {
      if (e && e.isComposing) return; // 한글 조합 중 엔터는 무시 — 맥 크롬은 조합 끝 엔터가 한 번 더 온다
      var q = this.query.trim();
      if (!q) return;
      if (this.queries.indexOf(q) < 0) this.queries.push(q);
    },
    // 초기화 칩 — 필터 조건(정렬은 그대로)과 검색어 · 입력칸 글자를 모두 지운다
    resetResults: function () {
      this.filter = Object.assign(libraryFilterDefault(), { groupSort: this.filter.groupSort, gameSort: this.filter.gameSort });
      this.queries = [];
      this.query = '';
    },
    // 결과 메시지 — 선택 UI가 아직 열려 있으면 툴 영역, 닫혔으면 하단 토스트 (사용자 11-10). 3초 뒤 사라진다
    showResult: function (r) {
      var self = this;
      clearTimeout(this._toastTimer);
      if (this.selecting) {
        this.addedToast = null;
        this.selectNotice = r;
        this._toastTimer = setTimeout(function () { self.selectNotice = null; }, LIBRARY_TOAST_MS);
      } else {
        this.selectNotice = null;
        this.addedToast = r;
        this._toastTimer = setTimeout(function () { self.addedToast = null; }, LIBRARY_TOAST_MS);
      }
    },
    // 게임 선택 취소 — 시작할 때 걸었던 앵커를 풀고 맨 위(라이브러리 타이틀)로 되돌린다 (사용자 11-03)
    cancelAdd: function () {
      this.store.addTargetId = null;
      this.store.selectMode = false;
      if (this._scrollBox) this._scrollBox.scrollTo({ top: 0, behavior: 'smooth' });
    },
    // 그룹에 추가 — 패널 그룹에 게임이 들어가고, 선택 UI는 풀리고, 보유게임 영역 하단에 토스트 (⑦)
    addToGroup: function () {
      // 게임 선택으로 들어온 선택 UI — 대상 그룹이 없으니 그룹에 추가 팝업에서 고른다
      if (!this.addTarget && this.store.selectMode) {
        if (this.selected.length) this.addGroupDialog = true;
        return;
      }
      var group = this.addTarget;
      if (!group || !this.selected.length) return;
      var count = this.selected.length;
      Array.prototype.push.apply(group.gameIds, this.selected);
      this.store.addTargetId = null;
      this.showResult({ count: count, title: group.title });
    },
  },
  template:
    '<div ref="root" class="library" :class="{ \'is-no-owned\': store.noOwned }" :style="{ \'--library-cols\': ownedCols }">' +


      // ---- 빠른 실행 ----
      '<section v-if="!store.viewHidden && !store.noOwned" class="library-section library-quick">' +
        '<div class="library-section__head">' +
          '<h2 class="client-section-title library-section__title">빠른 실행<span>{{ quick.length }}</span></h2>' +
          '<div class="library-quick__nav">' +
            '<button class="library-quick__arrow" :class="{ \'is-rest\': arrowRest === -1 }" type="button" aria-label="이전" :disabled="quickPage === 0" @click="pressArrow(-1)" @mouseleave="arrowRest = 0"><i class="ic-v2-control-arrow-left-line"></i></button>' +
            '<button class="library-quick__arrow" :class="{ \'is-rest\': arrowRest === 1 }" type="button" aria-label="다음" :disabled="quickPage >= quickPages - 1" @click="pressArrow(1)" @mouseleave="arrowRest = 0"><i class="ic-v2-control-arrow-right-line"></i></button>' +
          '</div>' +
        '</div>' +
        '<div class="library-quick__viewport" :style="{ \'--quick-open\': quickOpen + \'px\' }">' +
          '<div class="library-quick__track" :style="quickTrackStyle">' +
           // 페이지(quickPer장)마다 빠른 실행 폭 고정 상자 — 카드들이 동시에 커지고 줄어도 합이 항상 그 폭
           '<div v-for="(page, p) in quickPageList" :key="p" class="library-quick__page" :class="{ \'is-offpage\': p !== quickPage, \'is-full\': page.length === quickStep }">' +
            '<div v-for="g in page" :key="g.key" class="library-quick__card"' +
              ' :class="{ \'is-active\': g.index === quickActive, \'library-quick__card--ad\': g.ad, \'library-quick__card--banner\': g.banner, \'library-quick__card--banner2\': g.banner2 }" :style="(g.banner || g.banner2) ? { \'--banner-color\': g.color } : null" @mouseenter="hoverQuick(g.index)" @click="openGameDetail($event, g)" @contextmenu.prevent="g.ad || openCardMenu($event, g)">' + // 클릭 = 게임 상세(12-02, 광고 게임 포함)
              // 일반 배너 타입 (12-17) — 이미지 한 장이 접힘(268x132) → 펼침(244x120)으로 줄며 오른쪽에 붙고, 왼쪽에 그라데이션 + 라벨 · 문구
              '<template v-if="g.banner">' +
                // 12-17 이미지 + 그라데이션(왼쪽으로 배경색까지 이어진 한 장)을 한 묶음으로 — 이미지 크기는 접힘 · 펼침 같고(268 x 132), 그라데이션이 이미지에 붙어 펼쳐지는 동안 경계가 안 보이게
                '<div class="library-quick__banner-art">' +
                  '<img class="library-quick__banner-img" :src="g.image" alt="" />' +
                  '<div class="library-quick__banner-shade" aria-hidden="true"></div>' +
                '</div>' +
                '<div class="library-quick__banner-text"><span class="library-quick__genre">{{ g.label }}</span><span class="library-quick__name" v-html="g.title"></span></div>' +
              '</template>' +
              // 일반 배너 타입 2 (12-18) — 접힘 썸네일(아래 공용 thumb)이 사라지면 배경색 + 오른쪽 펼침 이미지 + 라벨 · 문구(타입 1과 같은 글자 칸)
              '<template v-if="g.banner2">' +
                '<img class="library-quick__banner2-img" :src="g.image" alt="" />' +
                '<div class="library-quick__banner-text"><span class="library-quick__genre">{{ g.label }}</span><span class="library-quick__name" v-html="g.title"></span></div>' +
              '</template>' +
              '<img v-if="!g.banner" class="library-quick__thumb" :src="g.thumb" alt="" />' +
              // 펼친 카드 — 같은 이미지를 크게 깔고 흐리게 + 검정 60%
              '<div v-if="!g.banner && !g.banner2" class="library-quick__expanded">' +
                '<div class="library-quick__backdrop"><img :src="g.thumb" alt="" /></div>' +
                '<div class="library-quick__body">' +
                  '<div class="library-quick__info">' +
                    '<span class="library-quick__icon"><img :src="g.thumb" alt="" /></span>' +
                    '<span class="library-quick__text"><span class="library-quick__genre">{{ g.genre }}</span><span class="library-quick__name">{{ g.name }}</span></span>' +
                  '</div>' +
                  '<div class="library-quick__foot">' +
                    // 게임: 최근 플레이 · 총 시간 / 광고: 같은 자리에 광고 문구
                    '<span v-if="g.ad" class="library-quick__meta"><span>{{ g.message }}</span></span>' +
                    '<span v-else class="library-quick__meta"><span>{{ g.lastPlayed }}</span><template v-if="g.total"><i aria-hidden="true"></i><span>{{ g.total }}</span></template></span>' +
                    '<button class="stds-button stds-button-blue stds-button-sm is-icon-only library-action" type="button" :aria-label="actionLabel(g.action)"><i :class="actionIcon(g.action)"></i></button>' +
                  '</div>' +
                '</div>' +
              '</div>' +
              '<span class="library-quick__border" aria-hidden="true"></span>' +
              '<img v-if="g.ad" class="library-ad-badge" src="assets/library/ad.png?v=3" alt="AD" />' +
            '</div>' +
           '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      // ---- 보유게임 ----
      '<section ref="owned" class="library-section library-owned" :class="{ \'is-hidden-view\': store.viewHidden, \'is-selecting\': selecting, \'is-head-stuck\': selecting && headStuck, \'is-head-over\': selecting && headOver }" ' +
        ':style="ownedMinHeight ? { minHeight: ownedMinHeight + \'px\' } : null">' +
        // 선택 UI에서는 타이틀 · 구분선 · 도구 줄이 위에 고정되고 아래 카드만 스크롤된다 (사용자 요청)
        '<div ref="ownedHead" class="library-owned__head">' +
        // 개수는 전체 보유게임 수 — 필터 · 검색으로 바뀌지 않는다 (사용자 11-04, 적용된 필터는 나중에 칩스로 보여줄 예정)
        // 그룹 화면 (⑧ component/title/group) — 보유게임 | 그룹명 개수 · 닫기(X).
        // 보유게임 · 그룹명은 탭처럼 하나만 활성(activated), 나머지는 비활성(inacitve, 마우스 올리면 link line).
        // 보유게임을 눌러도 그룹명은 남고, X를 눌러야 빠진다 (사용자 11-06)
        '<h2 v-if="viewGroup" class="client-section-title library-section__title library-section__title--group" data-name="component/title/group">' +
          '<button class="library-crumb" :class="{ \'is-active\': store.viewOwned }" type="button" :aria-pressed="String(store.viewOwned)" ' +
            '@click="store.viewOwned = true" data-name="component/tilte">보유게임<span>{{ owned.length }}</span></button>' +
          '<i class="library-crumb__div" aria-hidden="true"></i>' +
          '<button class="library-crumb" :class="{ \'is-active\': !store.viewOwned }" type="button" :aria-pressed="String(!store.viewOwned)" ' +
            '@click="store.viewOwned = false" data-name="component/tilte">{{ viewGroup.title }}<span>{{ groupCount(viewGroup) }}</span></button>' +
          '<button class="library-crumb__close" type="button" aria-label="그룹 화면 닫기" @click="closeGroupView">' +
            '<i class="ic-v2-control-close-circle-fill"></i>' +
          '</button>' +
        '</h2>' +
        // 숨겨진 게임 화면 (Figma 클라이언트_v3.1 48960:383358 참고) — 제목 + 오른쪽 "보유 게임 목록 >"(돌아가기)
        '<div v-else-if="store.viewHidden" class="library-hidden-title">' +
          '<h2 class="client-section-title library-section__title">숨겨진 게임<span>{{ hiddenGames.length }}</span></h2>' +
          '<button class="stds-button stds-button-tertiary stds-button-sm has-arrow library-tool-btn" type="button" @click="store.viewHidden = false">보유 게임 목록<i class="ic-v2-control-arrow-right-line" aria-hidden="true"></i></button>' +
        '</div>' +
        '<h2 v-else class="client-section-title library-section__title">보유게임<span>{{ owned.length }}</span></h2>' +
        '<div v-if="!store.noOwned && !hiddenEmpty" class="library-owned__divider"></div>' + // 보유게임 없음 · 숨긴 게임 없음이면 구분선도 미노출 (사용자 11-10 · 11-13)
        // 선택 UI — 도구 줄 자리에 게임 추가 취소 + 안내 문구 (Figma ⑦ · 0825 게임 추가 취소)
        '<div v-if="selecting" class="library-toolbar library-toolbar--select" data-name="filter area">' +
          '<button class="stds-button stds-button-tertiary stds-button-sm library-tool-btn" type="button" @click="cancelAdd"><i class="ic-v2-control-long-arrow-left-line"></i>{{ addTarget ? \'게임 추가 취소\' : \'게임 선택 취소\' }}</button>' +
          // 메시지 영역 (Figma 클라이언트_v3.1 67953:409405) — 게임 선택 전 / 선택 후
          // 결과 문구가 길어 취소 버튼을 가릴 수 있어서, 결과가 떠 있는 동안은 툴 줄 전체를 배경색 레이어로 덮고 가운데 (66867:271587)
          '<p class="library-select-msg" :class="{ \'is-result\': selectNotice }" role="status" data-name="안내 문구">' +
            // 결과 (67953:409405 그룹에 추가 · 그룹에서 제거) — 선택 UI가 유지될 때만 여기, ✔ img_done / ✖ img_error + 그룹명 칩
            '<template v-if="selectNotice">' +
              '<img class="library-select-msg__icon" :src="selectNotice.count ? \'assets/library/img_done.png\' : \'assets/library/img_error.png\'" alt="" />' +
              '<span v-if="!selectNotice.count">선택한 게임이 이미 포함되어 있습니다.</span>' +
              '<span v-else><template v-if="selectNotice.skipped">이미 포함된 게임을 제외하고 </template><b class="library-select-msg__count">{{ selectNotice.count }}개 게임</b>{{ selectNotice.removed ? \'을 해당 그룹에서 제거했습니다.\' : \'을 추가했습니다.\' }}</span>' +
              '<span class="library-select-msg__group" data-name="group"><i class="ic-v2-control-long-arrow-right-line" aria-hidden="true"></i>{{ selectNotice.title }}</span>' +
            '</template>' +
            '<template v-else>' +
              '<img class="library-select-msg__icon" src="assets/library/img_info.png" alt="" />' +
              '<span v-if="!selected.length">게임을 먼저 선택해 주세요.</span>' +
              '<span v-else><b class="library-select-msg__count">{{ selected.length }}개 게임</b>이 선택되었습니다.</span>' +
            '</template>' +
          '</p>' +
        '</div>' +
        // 보유게임 없음 · 숨긴 게임 없음이면 도구 줄 전체 미노출 (사용자 11-10 · 11-13) — 타이틀 아래 바로 빈 상태 박스
        '<div v-else-if="!store.noOwned && !hiddenEmpty" class="library-toolbar" data-name="filter area">' +
          '<button v-if="!store.viewHidden" class="stds-button stds-button-tertiary stds-button-sm library-tool-btn" type="button" @click="startSelect"><i class="ic-v2-control-check-circle-line"></i>게임 선택</button>' +
          '<span v-else aria-hidden="true"></span>' +
          '<div class="library-toolbar__right">' +
            '<div class="library-view-toggle" role="tablist" aria-label="보기 방식">' +
              '<button type="button" role="tab" :aria-selected="view === \'grid\'" :class="{ \'is-selected\': view === \'grid\' }" aria-label="카드 보기" @click="view = \'grid\'"><i class="ic-v2-community-view-card-fill"></i></button>' +
              '<button type="button" role="tab" :aria-selected="view === \'list\'" :class="{ \'is-selected\': view === \'list\' }" aria-label="목록 보기" @click="view = \'list\'"><i class="ic-v2-community-view-list-fill"></i></button>' +
            '</div>' +
            // 필터 — 누르면 아래에 레이어(폭 = 필터 버튼 + 여백 + 검색 필드), 열려 있는 동안 버튼은 선택 테두리
            '<button ref="filterBtn" class="stds-button stds-button-tertiary stds-button-sm library-tool-btn" :class="{ \'is-selected\': filterOpen }" type="button" :aria-expanded="String(filterOpen)" @click.stop="filterOpen = !filterOpen"><i class="ic-v2-community-filter-line"></i>필터</button>' +
            '<library-filter-layer v-if="filterOpen" v-model="filter" width="26rem" :anchor="filterBtnEl" :align-right="searchEl" @close="filterOpen = false"></library-filter-layer>' +
            // 공통 서치필드 outline sm (js/search-field-component.js, 사용자 11-03) — 폭만 186
            // 엔터 · 검색 버튼으로 확인하면 검색어 칩이 생기고 입력칸은 비워진다
            '<stds-search-field ref="search" v-model="query" class="library-search" placeholder="게임 또는 검색어 입력" @search="submitQuery"></stds-search-field>' +
          '</div>' +
        '</div>' +
        '</div>' +
        // 필터 · 검색 결과 — 개수 · 초기화 칩 · 조건 칩 (Figma 2026_웹전환 11564:174213, 칩은 우측패널과 같은 컴포넌트)
        '<div v-if="resultsActive" class="library-result" data-name="필터검색결과">' +
          '<p class="library-result__title stds-btn2 fw-bold">검색 결과<span class="library-result__count" :class="{ \'is-zero\': !filteredOwned.length }">{{ filteredOwned.length }}</span><i class="library-result__dot" aria-hidden="true"></i></p>' +
          '<div class="library-result__chips" data-name="선택한 필터">' +
            // 초기화 — 시스템 버튼 tertiary xs 알약형, 높이만 칩과 같은 28 (사용자 11-05)
            '<button class="stds-button stds-button-tertiary stds-button-xs stds-button-full library-result__reset" type="button" @click="resetResults" data-name="Chips"><i class="ic-v2-control-refresh-line" aria-hidden="true"></i>초기화</button>' +
            '<button v-for="c in resultChips" :key="c.key" class="library-chip stds-btn3 fw-medium" type="button" :aria-label="c.label + \' 조건 지우기\'" @click="c.remove()" data-name="Chips">' +
              '<span class="library-chip__label">{{ c.label }}</span><i class="ic-v2-control-close-line" aria-hidden="true"></i>' +
            '</button>' +
          '</div>' +
        '</div>' +
        // 결과 없음 안내 박스 (Figma 클라이언트_v3.1 48960:383019 empty / basic) — 그림은 사용자 APNG 06_contents(320 → 120)
        '<div v-if="resultsActive && !filteredOwned.length && !hiddenEmpty" class="library-no-result" data-name="empty">' +
          '<img class="library-no-result__img theme-img--dark" src="assets/library/06_contents_dark.png" width="120" height="120" alt="" />' +
          '<img class="library-no-result__img theme-img--light" src="assets/library/06_contents_light.png" width="120" height="120" alt="" loading="lazy" />' +
          '<div class="library-no-result__text">' +
            '<p class="library-no-result__title stds-title7 fw-medium">검색 결과가 없습니다.</p>' +
            '<p class="library-no-result__desc stds-text3">검색어의 단어 수를 줄이거나 필터 조건을 변경하세요.</p>' +
          '</div>' +
        '</div>' +
        // 보유게임 없음 안내 (사용자 시안 11-10 — Figma 48960:383577의 일러스트 · 오른쪽 스토어 홈 칸 대신 아이콘 + 버튼 한 줄 가운데).
        // 박스는 결과 없음 박스와 같은 셸, 버튼은 시스템 primary md + 오른쪽 아이콘
        '<div v-if="store.noOwned && !store.viewHidden && !resultsActive" class="library-no-result library-no-owned" data-name="empty">' +
          // 그림은 숨겨진 게임 없음과 같은 APNG 08_down_none 120 (사용자 11-13, 아이콘 48 대신)
          '<img class="library-no-result__img theme-img--dark" src="assets/library/08_down_none_dark.png" width="120" height="120" alt="" />' +
          '<img class="library-no-result__img theme-img--light" src="assets/library/08_down_none_light.png" width="120" height="120" alt="" loading="lazy" />' +
          '<div class="library-no-result__text">' +
            '<p class="library-no-result__title stds-title7 fw-medium">아직 보유한 게임이 없어요.</p>' +
            '<p class="library-no-result__desc stds-text3">재미있는 게임을 찾아서 라이브러리를 채워보세요.</p>' +
          '</div>' +
          // 시스템 버튼은 <button>이어야 hover · pressed가 걸린다 (:enabled) — 누르면 스토어 페이지로 (GNB와 같은 이동)
          '<button class="stds-button stds-button-primary stds-button-md library-no-owned__btn" type="button" @click="goStore">스토어 둘러보기<i class="ic-v2-control-arrow-right-circle-fill" aria-hidden="true"></i></button>' +
        '</div>' +
        // 숨긴 게임이 없을 때 (Figma 클라이언트_v3.1 48960:383609) — 결과 없음 박스와 같은 크기 · 글자(사용자 11-09), 그림은 사용자 APNG 08_down_none(320 → 120)
        '<div v-if="hiddenEmpty" class="library-no-result" data-name="empty">' +
          '<img class="library-no-result__img theme-img--dark" src="assets/library/08_down_none_dark.png" width="120" height="120" alt="" />' +
          '<img class="library-no-result__img theme-img--light" src="assets/library/08_down_none_light.png" width="120" height="120" alt="" loading="lazy" />' +
          '<div class="library-no-result__text">' +
            '<p class="library-no-result__title stds-title7 fw-medium">숨겨진 게임이 없습니다.</p>' +
          '</div>' +
        '</div>' +
        // 보유게임 없음이면 빈 목록이 위 여백(16)만 남기니 빼 둔다 — 안내 박스 아래가 바로 섹션 끝
        '<ul v-if="!store.noOwned && view === \'grid\'" class="library-grid">' +
          '<li v-for="g in filteredOwned" :key="g.id" class="library-card" ' +
            ':class="{ \'is-selectable\': selecting, \'is-selected\': selecting && isSelected(g), \'is-added\': selecting && addedIds[g.id], ' +
              '\'is-drag-origin\': store.cardDrag && store.cardDrag.gameIds.indexOf(g.id) >= 0 }" ' +
            ':aria-checked="selecting ? String(isSelected(g)) : null" :role="selecting ? \'checkbox\' : null" @click="onOwnedCardClick($event, g)" ' +
            '@mouseenter="libTest && startNameMarquee($event)" @mouseleave="libTest && stopNameMarquee($event)" ' + // 12-09 test: 잘린 게임명은 호버하면 천천히 흐름
            '@mousedown="onCardPointerDown($event, g)" @dragstart.prevent @contextmenu.prevent="openCardMenu($event, g)">' +
            '<div class="library-card__thumb" :class="{ \'is-installing\': installs[g.id] && !installs[g.id].done, \'is-installed\': justInstalled[g.id] === \'in\', \'is-installed-out\': justInstalled[g.id] === \'out\' }" :style="libTest ? cardTintStyle(g) : null">' + // 12-02 test: 게임 색을 썸네일 칸에 — 이미지 아래 빈칸 바탕 · 정보 칸 그라데이션이 같이 씀
              '<span class="library-card__media"><img :src="g.thumb" alt="" loading="lazy" @load="onCardImgLoad($event, g)" /></span>' +
              // 12-02 test(libTest): 정보를 썸네일 안 아래로 — 온스토브 프로필 스토어 상품 카드(profile.onstove.com/…/products) 구조 그대로:
              //   블러(아래 절반 가득 → 위로 사라짐) · 검정 20% 그라데이션 · 게임 색 그라데이션 → 뱃지 · 이름 · 장르 · 플레이, 호버하면 아래에 버튼 줄이 열림
              '<div v-if="libTest" class="library-card__info" :class="{ \'has-tint\': !!cardTints[g.id] }">' +
                '<span class="library-card__info-dim" aria-hidden="true"></span><span class="library-card__info-tint" aria-hidden="true"></span>' +
                '<div class="library-card__info-body">' +
                  '<span v-if="g.badge" class="library-card__badge">{{ g.badge }}</span>' +
                  '<div class="library-card__info-text">' +
                    // 12-02 사용자 "빠른 실행에 쓰인 장르, 게임명을 보유게임에도 · 위치는 그대로, 사이즈 · 굵기 · 투명도만" — 순서(이름 → 장르)는 웹 그대로, 글자는 css/library-test.css
                    '<p class="library-card__info-name"><span>{{ g.name }}</span></p>' +
                    '<p v-if="g.genre" class="library-card__info-genre">{{ g.genre }}</p>' +
                  '</div>' +
                  // 12-02 사용자 "플레이 정보는 바로 안 보여주고, 호버할 때 넓어지는 자리에 버튼 3개 대신 플레이 정보랑 플레이 · 업데이트 · 설치 버튼(너비에 맞게)"
                  '<div v-if="!selecting" class="library-card__info-actions"><div>' +
                    '<p v-if="g.lastPlayed" class="library-card__info-played"><i class="ic-v2-media-av-play-round-fill" aria-hidden="true"></i><span>{{ g.lastPlayed }}</span></p>' +
                    '<button class="stds-button stds-button-blue stds-button-sm library-card__info-button" type="button" @click="onCardAction(g, $event)"><i :class="actionIcon(g.action)"></i>{{ LIBRARY_TEST_ACTION_TEXT[g.action] }}</button>' +
                  '</div></div>' +
                '</div>' +
              '</div>' +
              // 12-09 test 설치 중(Figma 68616:455171): 썸네일 게임 색 80% · 카드 전체 블러 + 검정 20% · 게임 색 그라데이션, 이름 · 장르는 위로,
              // 아래 = 진행률(50% 설치 중) · 막대 · 일시정지 버튼. 일시정지하면 "일시정지 됨" · 이어받기(다운로드 관리와 같은 문구 · 아이콘)
              '<div v-if="libTest && installs[g.id]" class="library-card__install" :class="{ \'is-done\': installs[g.id].done }" data-name="installing">' +
                '<span class="library-card__install-dim" aria-hidden="true"></span><span class="library-card__install-blur" aria-hidden="true"></span><span class="library-card__install-tint" aria-hidden="true"></span>' +
                '<div class="library-card__install-body">' +
                  '<div class="library-card__info-text library-card__install-top">' +
                    '<p class="library-card__info-name"><span>{{ g.name }}</span></p>' +
                    '<p v-if="g.genre" class="library-card__info-genre">{{ g.genre }}</p>' +
                  '</div>' +
                  '<div class="library-card__install-bottom">' +
                    // 대기 중(사용자 12-09 "0% 제거하고 대기 중으로" + "폰트 크기는 설치 중이랑 맞춰"): 진행률(%) 없이 라벨 "대기 중"만 — 글자 · 높이는 설치 중 라벨과 같음
                    '<p class="library-card__install-status" :class="{ \'is-waiting\': installs[g.id].waiting }"><library-roll-num v-if="!installs[g.id].waiting" class="library-card__install-pct" :value="Math.floor(installs[g.id].pct)"></library-roll-num><span class="library-card__install-label">{{ installs[g.id].waiting ? \'대기 중\' : installs[g.id].full ? (installs[g.id].kind === \'update\' ? \'업데이트 완료\' : \'설치 완료\') : installs[g.id].paused ? \'일시정지 됨\' : installs[g.id].kind === \'update\' ? \'업데이트 중\' : \'설치 중\' }}</span></p>' +
                    '<span class="library-card__install-bar" :class="{ \'is-paused\': installs[g.id].paused && !installs[g.id].waiting }" aria-hidden="true"><span :style="{ width: installs[g.id].pct + \'%\' }"></span></span>' +
                    '<button class="stds-button stds-button-tertiary stds-button-sm library-card__install-button" type="button" @click="installs[g.id].waiting ? cancelInstall(g) : toggleInstallPause(g)">' +
                      // 대기 중 버튼 = X 취소(사용자 12-09, 직전 = 점 3개 애니메이션 + "대기 중" · 비활성)
                      '<template v-if="installs[g.id].waiting"><i class="ic-v2-control-close-line"></i>취소</template>' +
                      '<template v-else><i :class="installs[g.id].paused ? \'ic-v2-object-download-line\' : \'ic-v2-media-av-pause-fill\'"></i>{{ installs[g.id].paused ? \'이어받기\' : \'일시정지\' }}</template>' +
                    '</button>' +
                  '</div>' +
                '</div>' +
              '</div>' +
              '<span class="library-card__border" aria-hidden="true"></span>' +
              // 끄는 중 원래 자리 — 카드 30% + 점선 (Figma 1562:54194). 둥근 끝(라운드 캡)은 CSS border로 못 해서 SVG rect —
              // 값은 전부 CSS(library.css .library-card__dash). 카드 가장자리에 걸치는 센터 스트록
              '<svg v-if="store.cardDrag && store.cardDrag.gameIds.indexOf(g.id) >= 0" class="library-card__dash" aria-hidden="true"><rect :pathLength="cardDashLen"></rect></svg>' +
              // 선택 UI 체크 — STDS 체크박스 상자(css/checkbox.css) 그대로, 모양만 원. 미선택 · 선택 · 이미 그룹에 있음(비활성 선택)
              '<span v-if="selecting" class="stds-checkbox-box library-card__check" :class="{ \'is-checked\': isSelected(g) || addedIds[g.id], \'is-disabled\': addedIds[g.id] }" aria-hidden="true" data-name="Checkbox">' +
                '<i class="ic-v2-control-check-bold-line"></i>' +
              '</span>' +
              '<button v-else-if="!libTest" class="stds-button stds-button-blue stds-button-sm is-icon-only library-action library-card__action" type="button" :aria-label="actionLabel(g.action)"><i :class="actionIcon(g.action)"></i></button>' +
              '<span v-if="g.badge && !libTest" class="library-card__badge">{{ g.badge }}</span>' +
            '</div>' +
            '<div v-if="!libTest" class="library-card__text">' +
              '<div class="library-card__main">' +
                '<p class="library-card__genre">{{ g.genre }}</p>' +
                '<p class="library-card__name">{{ g.name }}</p>' +
              '</div>' +
              '<p v-if="g.lastPlayed && !selecting" class="library-card__played">{{ g.lastPlayed }}</p>' +
            '</div>' +
          '</li>' +
        '</ul>' +
        // 12-15 리스트형(사용자 "카드형만 있는데 리스트형도" — Figma 클라이언트 Library 0.3.1 4069:14259 component/game 스타일 참고,
        // 구조 · 값은 지금 카드 우선(사용자 "컴포넌트 최종은 구현한 게 우선, 디자인 스타일만 참고")): 썸네일 90 · 장르 · 이름 · 플레이 정보 · 실행 버튼 + 설정.
        // 동작은 카드와 같음 — 누르면 상세 · 우클릭 게임 메뉴 · 선택 UI(왼쪽 체크) · 끌어서 그룹에 추가
        '<ul v-if="!store.noOwned && view === \'list\'" class="library-game-list" data-name="list">' +
          '<li v-for="g in filteredOwned" :key="g.id" class="library-game" ' +
            ':class="{ \'is-selectable\': selecting, \'is-selected\': selecting && isSelected(g), \'is-added\': selecting && addedIds[g.id], ' +
              '\'is-drag-origin\': store.cardDrag && store.cardDrag.gameIds.indexOf(g.id) >= 0 }" ' +
            ':aria-checked="selecting ? String(isSelected(g)) : null" :role="selecting ? \'checkbox\' : null" @click="onOwnedCardClick($event, g)" ' +
            '@mousedown="onCardPointerDown($event, g)" @dragstart.prevent @contextmenu.prevent="openCardMenu($event, g)" data-name="component/game">' +
            '<span v-if="selecting" class="stds-checkbox-box library-game__check" :class="{ \'is-checked\': isSelected(g) || addedIds[g.id], \'is-disabled\': addedIds[g.id] }" aria-hidden="true" data-name="Checkbox">' +
              '<i class="ic-v2-control-check-bold-line"></i>' +
            '</span>' +
            // 12-15 test(사용자 "test 카드에서 쓴 값이랑 동일하게 · 게임 카드 컬러도 · 호버하면 커지게"): 바탕 = 카드와 같은 게임 색(cardTints, 썸네일에서 뽑음) + 검정 20%,
            // 뱃지 → 이름 → 장르 → 플레이(아이콘) 순 · 글자 값 = test 카드(css/library-test.css .library-game*), 버튼 sm
            '<div class="library-game__card" :class="{ \'has-tint\': libTest && !!cardTints[g.id] }" :style="libTest ? cardTintStyle(g) : null" data-name="card">' +
              '<span class="library-game__thumb" data-name="thumbnail"><img :src="g.thumb" alt="" loading="lazy" @load="onCardImgLoad($event, g)" /></span>' +
              '<div class="library-game__info" data-name="info">' +
                '<span v-if="g.badge" class="library-card__badge library-game__badge">{{ g.badge }}</span>' + // 12-15 사용자 "원본 리스트형에도 뱃지" — 라이브러리 · test 공통(정보 맨 위)
                // 12-15 사용자 "원본 리스트형에도 적용": 장르 최대 3개(대표장르 · 추천장르1 · 추천장르2, 스토어 순서) — 원본은 이름 위, test는 이름 아래(같은 마크업)
                '<p v-if="g.genre && !libTest" class="library-game__genre library-game__genres"><template v-for="(gn, gi) in g.genres" :key="gn"><i v-if="gi" class="library-game__dot" aria-hidden="true"></i><span>{{ gn }}</span></template></p>' +
                '<p class="library-game__name">{{ g.name }}</p>' +
                // 12-15 test(사용자 "리스트형에서는 장르정보가 세 개까지, 온스토브 메인에서 확인하고 적용"): 대표장르 · 추천장르1 · 추천장르2 — 스토어 장르 순서, 사이 점(플레이 줄과 같은 점)
                '<p v-if="g.genre && libTest" class="library-game__genre library-game__genres"><template v-for="(gn, gi) in g.genres" :key="gn"><i v-if="gi" class="library-game__dot" aria-hidden="true"></i><span>{{ gn }}</span></template></p>' +
                '<p v-if="(g.lastPlayed || g.total) && !selecting" class="library-game__sub">' +
                  '<i v-if="libTest && g.lastPlayed" class="ic-v2-media-av-play-round-fill library-game__sub-icon" aria-hidden="true"></i>' +
                  '<span v-if="g.lastPlayed">{{ g.lastPlayed }}</span><i v-if="g.lastPlayed && g.total" class="library-game__dot" aria-hidden="true"></i><span v-if="g.total">{{ g.total }}</span>' +
                '</p>' +
              '</div>' +
              // 12-17 test 설치 중(사용자 "카드형 설치 인터랙션 리스트형에도" + "UI를 좀 더 고려"): 진행 상태는 카드와 같은 부품(진행률 · 라벨 · 막대, 같은 클래스 · 값),
              // 자리만 행에 맞게 — 실행 버튼 바로 왼쪽에 버튼과 같은 폭으로(행마다 막대가 같은 세로줄에 정렬), 누른 버튼은 그 자리에서 일시정지 · 이어받기 · 취소로 바뀜.
              // 썸네일 · 이름 · 장르는 그대로 보여 어떤 게임인지 안 가림(카드는 썸네일 위를 덮지만 행은 옆 칸이 있어서). 선택 UI 중에도 상태는 보임(버튼만 숨김)
              '<div v-if="libTest && installs[g.id]" class="library-game__install" :class="{ \'is-done\': installs[g.id].done, \'is-waiting\': installs[g.id].waiting }" data-name="installing">' +
                // 12-17 사용자 "44% 숫자를 바 앞으로, 바는 버튼이랑 하단 여백 맞춰": 진행률(왼쪽) · [라벨 위 / 막대 아래] — 숫자 글자 바닥 · 막대 바닥 = 버튼 바닥
                // 대기 중에도 숫자 칸 자리는 비워 둠(12-17 3차) — 진행 중 · 대기 중 줄의 막대 시작이 같은 세로줄
                // 12-22 숫자 = 굴러가는 숫자(LibraryRollNum). 대기 중엔 칸만 남기고 비움(직전과 같음)
                '<span class="library-card__install-pct library-game__install-pct"><library-roll-num v-if="!installs[g.id].waiting" :value="Math.floor(installs[g.id].pct)"></library-roll-num></span>' +
                '<div class="library-game__install-main">' +
                  '<span class="library-card__install-label library-game__install-label">{{ installs[g.id].waiting ? \'대기 중\' : installs[g.id].full ? (installs[g.id].kind === \'update\' ? \'업데이트 완료\' : \'설치 완료\') : installs[g.id].paused ? \'일시정지 됨\' : installs[g.id].kind === \'update\' ? \'업데이트 중\' : \'설치 중\' }}</span>' +
                  '<span class="library-card__install-bar" :class="{ \'is-paused\': installs[g.id].paused && !installs[g.id].waiting }" aria-hidden="true"><span :style="{ width: installs[g.id].pct + \'%\' }"></span></span>' +
                '</div>' +
              '</div>' +
              '<div v-if="!selecting" class="library-game__actions" data-name="right">' +
                '<button v-if="libTest && installs[g.id] && !installs[g.id].done" class="stds-button stds-button-tertiary stds-button-sm library-game__play library-game__install-button" type="button" @click.stop="installs[g.id].waiting ? cancelInstall(g) : toggleInstallPause(g)">' +
                  '<template v-if="installs[g.id].waiting"><i class="ic-v2-control-close-line"></i>취소</template>' +
                  '<template v-else><i :class="installs[g.id].paused ? \'ic-v2-object-download-line\' : \'ic-v2-media-av-pause-fill\'"></i>{{ installs[g.id].paused ? \'이어받기\' : \'일시정지\' }}</template>' +
                '</button>' +
                '<button v-else class="stds-button stds-button-blue library-game__play" :class="[libTest ? \'stds-button-sm\' : \'stds-button-md\', { \'is-installed\': installs[g.id] && installs[g.id].done }]" type="button" @click.stop="onCardAction(g, $event)"><i :class="actionIcon(g.action)"></i>{{ LIBRARY_TEST_ACTION_TEXT[g.action] }}</button>' +
                '<button class="stds-button stds-button-tertiary is-icon-only library-game__setting" :class="libTest ? \'stds-button-sm\' : \'stds-button-md\'" type="button" aria-label="게임 설정" @click.stop="openCardMenu($event, g)"><i class="ic-v2-navigation-setting-fill"></i></button>' +
              '</div>' +
            '</div>' +
          '</li>' +
        '</ul>' +
      '</section>' +

      // ---- 보유게임 없음 — 추천 목록 (스토어 상품 카드, 썸네일 · 이름은 보유게임 카드와 같은 크기) ----
      '<section v-if="store.noOwned && !store.viewHidden && (!viewGroup || store.viewOwned)" class="library-section library-hot" data-name="list">' +
        // 제목은 24 줄(head) 없이 바로 — 빠른 실행 → 보유게임처럼 위 섹션 끝에서 제목까지 36 (사용자 11-10)
        '<h2 class="client-section-title library-section__title">지금! 가장 핫한 게임을 해보세요.</h2>' +
        '<ul class="library-grid" :style="libTest ? { \'--library-cols\': hotCols } : null">' +
          '<li v-for="g in hotGames" :key="g.id" class="library-card" data-name="component/list">' +
            '<div class="library-card__thumb">' +
              '<span class="library-card__media"><img :src="g.thumb" alt="" loading="lazy" /></span>' +
              '<span class="library-card__border" aria-hidden="true"></span>' +
              '<span v-if="g.badge" class="library-card__badge">{{ g.badge }}</span>' +
            '</div>' +
            '<div class="library-card__text library-hot__text">' +
              '<p class="library-card__name">{{ g.name }}</p>' +
              '<p v-if="g.note" class="library-hot__note">{{ g.note }}</p>' +
              '<div v-else class="library-hot__price" :class="{ \'is-free\': g.free }" data-name="가격정보">' +
                '<span v-if="g.sale" class="library-hot__sale" data-name="Badge_sale">{{ g.sale }}</span>' +
                '<span class="library-hot__amount">' +
                  '<s v-if="g.origin" class="library-hot__origin">{{ g.origin }}</s>' +
                  '<span class="library-hot__now">{{ g.price }}</span>' +
                '</span>' +
              '</div>' +
            '</div>' +
          '</li>' +
        '</ul>' +
      '</section>' +

      // 하단 플로팅 (component/selection UI/floating) — 선택 UI 동안 항상. 고르기 전엔 비활성(그레이, 그룹에 추가 · 더보기),
      // 하나 이상 고르면 오렌지로 바뀌면서 선택 해제가 앞에 펼쳐진다 (Figma 2115:32819 비활성)
      '<transition name="library-floating" @after-enter="snapFloating">' +
        '<div v-if="selecting" class="library-floating" :class="{ \'is-active\': selected.length }" data-name="하단 플로딩 컴포넌트">' +
          '<div class="library-floating__bar" data-name="component/selection UI/floating">' +
            '<div class="library-floating__group">' +
              '<transition name="library-floating-clear" @after-enter="snapFloating" @after-leave="snapFloating">' +
                '<button v-if="selected.length" class="library-floating__btn library-floating__btn--clear" type="button" @click="selected = []" data-name="component/selection UI/btn">' + LIBRARY_FLOATING_ICON.close + '선택 해제</button>' +
              '</transition>' +
              '<button class="library-floating__btn" type="button" :disabled="!selected.length" @click="addToGroup" data-name="component/selection UI/btn">' + LIBRARY_FLOATING_ICON.folderAdd + '<template v-if="inUserGroup">다른 </template>그룹에 추가</button>' +
              // 내가 만든 그룹 화면(그룹 탭 활성)에서만 — "다른 그룹에 추가" + 이 그룹에서 제거 (사용자 11-09, Figma 클라이언트_v3.1 68059:330432 플로우)
              '<button v-if="inUserGroup" class="library-floating__btn" type="button" :disabled="!selected.length" @click="removeFromViewGroup" data-name="component/selection UI/btn">' + LIBRARY_FLOATING_ICON.folderRemove + '이 그룹에서 제거</button>' +
            '</div>' +
            '<span class="library-floating__div" aria-hidden="true"></span>' +
            '<button class="library-floating__btn" type="button" :disabled="!selected.length" :class="{ \'is-selected\': store.moreOpen && selected.length }" data-floating-more @click="openMoreMenu" data-name="component/selection UI/btn">' + LIBRARY_FLOATING_ICON.more + '더보기</button>' +
          '</div>' +
        '</div>' +
      '</transition>' +

      // 라이브러리 설정 — 숨겨진 게임 보기는 팝업을 닫는다 (숨긴 게임 화면은 가이드 받으면)
      '<library-settings-dialog v-if="settingsOpen" :ungrouped-count="ungroupedCount" @close="settingsOpen = false" @hidden-games="openHidden"></library-settings-dialog>' +
      // 7-3 드래그 프리뷰 (Figma interaction_drag 4493:55947 — 1개 / n개이상 / 추가불가). 크기는 카드 썸네일 + 16 (사용자 11-11).
      // 패널 위까지 따라가야 해서 body로 띄운다
      '<teleport to="body">' +
        '<div v-if="store.cardDrag" class="library-card-drag" :class="{ \'is-blocked\': store.cardDrag.blocked }" ' +
          ':style="{ left: store.cardDrag.x + \'px\', top: store.cardDrag.y + \'px\', width: store.cardDrag.size + \'px\', height: store.cardDrag.size + \'px\' }" aria-hidden="true" data-name="interaction_drag">' +
          // 판은 고른 개수만큼만 — 2개면 카드 + 판 1장, 3개 이상이면 판 2장
          '<template v-if="store.cardDrag.gameIds.length > 1 && !store.cardDrag.blocked">' +
            '<span v-if="store.cardDrag.gameIds.length > 2" class="library-card-drag__layer library-card-drag__layer--back"></span>' +
            '<span class="library-card-drag__layer library-card-drag__layer--mid"></span>' +
          '</template>' +
          '<span class="library-card-drag__card"><img :src="store.cardDrag.thumb" alt="" /></span>' +
          '<span v-if="store.cardDrag.gameIds.length > 1 && !store.cardDrag.blocked" class="library-card-drag__count" data-name="badge/게임선택갯수">{{ store.cardDrag.gameIds.length }}</span>' +
          '<span v-if="store.cardDrag.blocked" class="library-card-drag__blocked">' +
            '<i class="ic-v2-state-warning-circle-fill"></i>' +
            '<span>그룹 없는 게임에는<br>추가할 수 없습니다.</span>' +
          '</span>' +
        '</div>' +
      '</teleport>' +
      '<add-to-group-dialog v-if="addGroupDialog" :groups="store.groups" :game-ids="selected" @confirm="confirmAddGroups" @close="addGroupDialog = false"></add-to-group-dialog>' +

      // 게임 추가 · 그룹에서 제거 완료 토스트 — 보유게임 영역 하단 가운데, 3초 뒤 사라진다
      '<transition name="library-toast">' +
        '<div v-if="addedToast" class="library-toast-wrap">' +
          '<div class="library-toast" :class="{ \'is-error\': !addedToast.count }" role="status" data-name="toast popup">' +
            '<img class="library-toast__icon" :src="addedToast.count ? \'assets/library/check_circle_color.svg\' : \'assets/library/close_circle_color.svg\'" alt="" />' +
            '<div class="library-toast__body">' +
              '<p v-if="!addedToast.count" class="library-toast__text stds-title8">선택한 게임이 이미 포함되어 있습니다.</p>' +
              '<p v-else class="library-toast__text stds-title8"><template v-if="addedToast.skipped">이미 포함된 게임을 제외하고 </template><b>{{ addedToast.count }}개 게임</b>{{ addedToast.removed ? \'을 해당 그룹에서 제거했습니다.\' : \'을 추가했습니다.\' }}</p>' +
              '<span class="library-toast__group stds-cap2"><i class="ic-v2-control-long-arrow-right-line" aria-hidden="true"></i>{{ addedToast.title }}</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</transition>' +
    '</div>',
};

function mountLibraryMain(selector) {
  return Vue.createApp(LibraryMain).mount(selector);
}
