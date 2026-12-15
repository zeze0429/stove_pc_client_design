/**
 * STOVE GNB — 공통 Vue 컴포넌트 (빌드 없이 CDN Vue로 동작)
 * -------------------------------------------------------------
 * app-shell.html, gnb.html이 이 파일 하나를 공유한다.
 * 구조(마크업)를 바꿀 일이 생기면 여기 template 한 곳만 고치면
 * 두 페이지 모두에 반영된다 — 예전처럼 두 파일에 각각 복제해서
 * 고치던 방식의 문제를 없애기 위한 목적.
 *
 * 색상 등 값은 css/gnb.css의 CSS Custom Property(토큰/지역 변수)만
 * 참조하고, 이 파일 안에는 색상을 직접 넣지 않는다.
 */

// ── 데이터 (실제로는 props/스토어/API로 주입) ────────────────
var GNB_MENU_ITEMS = [
  { id: 'store', label: '스토어', icon: 'ic-v2-navigation-home-fill', pageUrl: 'app-shell.html' },
  { id: 'lounge', label: '라운지', icon: 'ic-v2-community-board-fill', badge: 'new', pageUrl: 'lounge.html' },
  { id: 'event', label: '이벤트', icon: 'ic-v2-navigation-community-event-fill', pageUrl: 'event.html' },
  { id: 'library', label: '라이브러리', icon: 'ic-v2-navigation-library-fill', pageUrl: 'library.html' },
  { id: 'library-test', label: '라이브러리 test', icon: 'ic-v2-navigation-library-fill', pageUrl: 'library-test.html' }, // 12-02 디자인 테스트용 복제(사용자) — 지우면 메뉴만 빠짐
  { id: 'download', label: '다운로드 관리', icon: 'ic-v2-object-download-line', symbol: 'component/GNB/menu/download_manage', pageUrl: 'download.html' },
  { id: 'studio', label: '스튜디오 테스트', icon: 'ic-v2-navigation-studio-test-fill', pageUrl: 'studio.html' },
];

// 페이지 이동 주소에 시각을 붙여 항상 최신 HTML을 받게 한다 — GitHub Pages가
// HTML을 10분까지 캐시해서, 배포 직후 옮겨 간 페이지가 예전 마크업에 새
// 이미지만 받아 깨져 보이는 일이 있었다.
function gnbFreshUrl(url) {
  return url + (url.indexOf('?') === -1 ? '?' : '&') + '_=' + Date.now();
}

// 현재 페이지 파일명으로 어떤 메뉴가 active 상태여야 하는지 추론 —
// 각 메뉴가 실제로 별도 HTML 문서(멀티 페이지)라서, 페이지가 열릴 때마다
// 사이드바가 자기 자신을 맞게 하이라이트하려면 이렇게 역으로 찾아야 함.
function gnbInferActiveMenuId() {
  var file = (location.pathname.split('/').pop() || 'app-shell.html');
  if (file === 'game-detail.html') return null; // 게임이 선택된 상태라 메뉴 쪽은 선택 없음
  for (var i = 0; i < GNB_MENU_ITEMS.length; i++) {
    if (GNB_MENU_ITEMS[i].pageUrl === file) return GNB_MENU_ITEMS[i].id;
  }
  return 'store';
}

// 사이드바 고정 그룹 — 게임 정보(이름 · 썸네일 · 뱃지)는 공통 카탈로그(js/game-catalog.js)에서
// 가져온다. 여기엔 그룹 안의 순서 · 항목 id만 둔다.
function gnbGroupGame(entry) {
  var info = gameInfo(entry.game) || { name: entry.game, thumb: '' };
  return { id: entry.id, game: entry.game, name: info.name, thumb: info.thumb, badges: info.badges || [] };
}

var GNB_GAME_GROUPS = [
  {
    id: 'stove-games',
    title: '스토브게임',
    count: 9, // 11-27 test 2개 추가 — 직전 7
    collapsed: false,
    games: [
      { id: 'lostark', game: 'lostark' }, // 순서: 로스트아크 · 로드나인 · 이클립스 (사용자 11-18)
      { id: 'rodnine', game: 'rodnine' },
      { id: 'eclipse', game: 'eclipse' },
      { id: 'chaos', game: 'chaos' },
      { id: 'e7', game: 'e7' },
      { id: 'bts', game: 'bts' },
      { id: 'tales', game: 'tales' },
      { id: 'lostark-test', game: 'lostark-test' }, // 11-27 디자인 시험용 복제 (원복 = 이 두 줄 + count 7)
      { id: 'rodnine-test', game: 'rodnine-test' },
    ].map(gnbGroupGame),
  },
  {
    id: 'favorites',
    title: '즐겨찾기',
    count: 24, // 12-01 나흘벅 추가로 23 → 24
    collapsed: false,
    games: [
      { id: 'fav-naheulbeuk', game: 'naheulbeuk' }, // 12-01 첫 줄 = 던전 오브 나흘벅 (사용자 "첫번째로, 고스트러너는 두번째")
      { id: 'fav-ghostrunner', game: 'ghostrunner' }, // 두 번째 = 고스트러너 (12-01부터, 그 전 첫 줄 — 사용자 11-24)
      { id: 'fav-hwayeonwol', game: 'hwayeonwol' },
      { id: 'fav-lostark', game: 'lostark' },
      { id: 'fav-rodnine', game: 'rodnine' },
      { id: 'fav-deluvian-winds', game: 'deluvian-winds' },
      { id: 'fav-bus-world', game: 'bus-world' },
      { id: 'fav-happy-quest', game: 'happy-quest' },
      { id: 'fav-atom-rpg', game: 'atom-rpg' },
      { id: 'fav-under-blue-horizon', game: 'under-blue-horizon' },
      { id: 'fav-chaos', game: 'chaos' },
      { id: 'fav-illips', game: 'illips' },
      { id: 'fav-cabbage', game: 'cabbage' },
      { id: 'fav-scarf', game: 'scarf' },
      { id: 'fav-e7', game: 'e7' },
      { id: 'fav-bts', game: 'bts' },
      { id: 'fav-fog-detective', game: 'fog-detective' },
      { id: 'fav-bullet-delivery', game: 'bullet-delivery' },
      { id: 'fav-four-lights', game: 'four-lights' },
      { id: 'fav-floppy-knight', game: 'floppy-knight' },
      { id: 'fav-undying', game: 'undying' },
      { id: 'fav-suicide-countdown', game: 'suicide-countdown' },
      { id: 'fav-novena-diabolos', game: 'novena-diabolos' },
      { id: 'fav-dont-touch-mine', game: 'dont-touch-mine' }, // 12-09 요령 마을 → Don't Touch Mine(보유게임과 같은 데이터). 직전 = fav-yoryeong-village
    ].map(gnbGroupGame),
  },
];

// 즐겨찾기는 페이지를 옮겨도 유지 — 사이드바 게임을 누르면 상세 페이지로 이동(새로 로드)하므로
// 추가 · 제거 · 순서 변경한 목록을 탭 세션(sessionStorage)에 두고 로드할 때 되살린다. 새 탭이면 처음 목록
var GNB_FAVORITES_KEY = 'stove-proto-favorites-2'; // 12-01 목록에 게임 추가 → 열려 있는 탭의 예전 저장 목록 대신 새 목록이 보이게 키 바꿈 (직전 'stove-proto-favorites')
function gnbSaveFavorites() {
  try {
    var fav = gnbFavoriteGroup();
    if (!fav) return;
    sessionStorage.setItem(GNB_FAVORITES_KEY, JSON.stringify({
      count: fav.count,
      games: fav.games.map(function (g) { return { id: g.id, game: g.game }; }),
    }));
  } catch (e) { /* 저장 못 하면 이 페이지에서만 유지 */ }
}
// 12-01 그룹 접힘(스토브게임 · 즐겨찾기)도 페이지를 옮겨도 유지 — 사용자 "의도해서 닫은 건 계속 유지". 즐겨찾기 목록과 같은 탭 세션 저장. 직전 = 페이지마다 처음(펼침)으로
var GNB_COLLAPSED_KEY = 'stove-proto-gnb-collapsed';
function gnbReadCollapsed() {
  try { var v = JSON.parse(sessionStorage.getItem(GNB_COLLAPSED_KEY) || 'null'); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; }
}
function gnbSaveCollapsed(map) {
  try { sessionStorage.setItem(GNB_COLLAPSED_KEY, JSON.stringify(map)); } catch (e) { /* 저장 못 하면 이 페이지에서만 */ }
}
(function gnbRestoreFavorites() {
  try {
    var saved = JSON.parse(sessionStorage.getItem(GNB_FAVORITES_KEY) || 'null');
    if (!saved || !Array.isArray(saved.games)) return;
    var fav = GNB_GAME_GROUPS.find(function (g) { return g.id === 'favorites'; });
    if (!fav) return;
    fav.games = saved.games.map(function (e) {
      return gnbGroupGame({ id: e.id, game: e.game || e.id.replace(/^fav-/, '') });
    });
    fav.count = saved.count;
  } catch (e) { /* 깨진 값이면 처음 목록 */ }
})();

// 게임 리스트 뱃지 — 이미지 리소스 (Figma 2026_웹전환 11716:51837, 2배수 32 → 16 표시).
// 게임마다 카탈로그(js/game-catalog.js) badges: ['link', 'multiplay'] 중 필요한 것만 달면 어느 게임에든 붙는다.
// 파일명은 Figma 컴포넌트 이름 그대로 (공백은 %20)
// 라운지 메뉴 옆 롤링 뱃지 (사용자 12-08) — 순서대로 3초씩, 위로 넘김. key = CSS 변형(.badge-menu-challenge--{key}: 폭 · 그라데이션)
var GNB_LOUNGE_BADGES = [
  { key: 'challenge', label: '챌린지', icon: 'flash' },
  { key: 'quiz', label: '퀴즈 타임', icon: 'clock' },
];
var GNB_LOUNGE_BADGE_INTERVAL = 3000;

var GNB_BADGE_ICON = {
  link: 'assets/gnb-badge/img_badge_link.png',
  multiplay: 'assets/gnb-badge/img_badge_free%20game.png',
};
// 유리 버전(12-15 사용자 "라운지 뱃지와 같은 값으로" → "코드로 그려서") — 원본 이미지 위에 paintBadgeGlass 값 그대로
// (윗면 반사 · 안쪽 음영 · 테두리 빛 · 프레넬 · 아래 따뜻한 빛)를 canvas로 계산. 카탈로그 badgeGlass(로드나인(test))만.
// 원본 = 배경(색 20% 둥근 사각, 반지름 = 한 변의 1/4) + 아이콘(같은 색 100%). 배경 알파는 그대로 남겨 행 호버 · 테마가 바뀌어도 다시 안 그려도 됨:
// 유리 몸통(배경 틴트, 가장자리 20% 묽게) → 음영(검정 층, 알파 = 1 − 윗면 반사 × 안쪽 음영) → caustic · 테두리 빛(흰 층) → 아이콘 맨 위.
// 12-15 사용자 "화살표 아이콘은 뚜렷한데 뱃지는 뿌옇다" → 아이콘은 32px 이미지를 늘리지 않고 같은 모양의 아이콘 폰트(GNB_BADGE_FONT_ICON)로 기기 픽셀 크기에 맞춰 그림.
// 크기 · 위치 = 원본 이미지 실측(32px 기준 글자 24 · 가운데에서 0.45 위, 테두리 상자 6~26). 색은 원본 이미지 아이콘 색 그대로. 원본 이미지는 색 읽는 데만 씀.
// 화면 배율(devicePixelRatio)이 바뀌면(창 확대 · 다른 모니터) 그 크기로 다시 계산. 뱃지 종류 × 기기 픽셀 크기마다 한 번 계산해 두고 canvas마다 찍기만 함
function gameBadgeGlass(game) {
  var g = game && (GAME_CATALOG[game.game] || GAME_CATALOG[game.id]);
  return !!(g && g.badgeGlass);
}
var GNB_BADGE_FONT_ICON = { link: 'ic-v2-navigation-link-fill', multiplay: 'ic-v2-navigation-pcbang-fill' };
var GNB_BADGE_GLASS_CACHE = {};
function listBadgeGlassData(im, W, glyph) {
  var sc = document.createElement('canvas'); sc.width = sc.height = 32; // 원본(32px) 그대로 읽어 색만 뽑음
  var sctx = sc.getContext('2d'); sctx.drawImage(im, 0, 0, 32, 32);
  var src = sctx.getImageData(0, 0, 32, 32).data, bi = (16 * 32 + 3) * 4, ii = -1; // 배경 자리(3, 16)
  for (var t = 3; t < src.length; t += 4) if (src[t] === 255) { ii = t - 3; break; } // 아이콘 색 = 처음 만나는 불투명 픽셀
  var tint = [src[bi] / 255, src[bi + 1] / 255, src[bi + 2] / 255], BG_A = src[bi + 3] || 51;
  var iconColor = ii >= 0 ? 'rgb(' + src[ii] + ',' + src[ii + 1] + ',' + src[ii + 2] + ')' : 'rgb(' + src[bi] + ',' + src[bi + 1] + ',' + src[bi + 2] + ')';
  var oc = document.createElement('canvas'); oc.width = oc.height = W;
  var octx = oc.getContext('2d'), out = octx.createImageData(W, W), D = out.data;
  function sst(a, b, x) { var t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
  function dim(k) { return Math.pow(Math.min(1, Math.max(0, k)), 1 / 2.2); }
  var DH = 120, uUnit = W / DH, devPx = 1 / uUnit, HY = DH / 2, HX = HY, R = DH / 4, bevel = DH * 0.42;
  var TOPR = 0.3, TOPB = 0.02, INNER = 0.1, RIM = 0.55, FRES = 0.02, CAUS = 0.08, EDGE_CLEAR = 0.2, EDGE_BAND = 0.35;
  function shape(x, y) { var qx = Math.abs(x) - (HX - R), qy = Math.abs(y) - (HY - R); return Math.sqrt(Math.max(qx, 0) * Math.max(qx, 0) + Math.max(qy, 0) * Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - R; }
  function height(x, y) { var t = Math.pow(Math.min(1, Math.max(0, -shape(x, y) / bevel)), 1 / 1.4); return Math.sqrt(1 - (1 - t) * (1 - t)); }
  var rimW = Math.max(devPx * 1.1, 1), aa = devPx, e = 1.25, px = [0, 0, 0, 0];
  function over(c0, c1, c2, a) { var da = px[3], oa = a + da * (1 - a); if (oa <= 0) { px = [0, 0, 0, 0]; return; } px = [(c0 * a + px[0] * da * (1 - a)) / oa, (c1 * a + px[1] * da * (1 - a)) / oa, (c2 * a + px[2] * da * (1 - a)) / oa, oa]; }
  for (var j = 0, k = 0; j < W; j++) {
    for (var i = 0; i < W; i++, k += 4) {
      var lx = (i + 0.5 - W / 2) / uUnit, ly = (j + 0.5 - W / 2) / uUnit;
      var dist = shape(lx, ly), mask = 1 - sst(-aa, aa, dist);
      if (mask <= 0) { D[k + 3] = 0; continue; }
      var ny = ly / HY, nx = lx / HX, hh = height(lx, ly), depth = Math.min(1, Math.max(0, 1 - hh));
      var gx = (height(lx + e, ly) - hh) / e, gy = (height(lx, ly + e) - hh) / e;
      var n0 = -gx * 42, n1 = -gy * 42, nz = 1 / Math.sqrt(n0 * n0 + n1 * n1 + 1);
      var dx = shape(lx + e, ly) - dist, dy = shape(lx, ly + e) - dist, dl = Math.sqrt(dx * dx + dy * dy) || 1; dx /= dl; dy /= dl;
      var up = Math.max(0, -dy), right = Math.max(0, dx), left = Math.max(0, -dx), down = Math.max(0, dy);
      var edge = 1 - sst(0, bevel * EDGE_BAND, -dist), mixK = 1 - edge * EDGE_CLEAR;
      var top = (1 - sst(-0.05, 0.75, ny)) * (1 - nx * 0.12) * TOPR * 0.6 + TOPB;
      var f = dim(1 - sst(bevel * -0.19, bevel * -0.024, dist) * (up + left * 0.6 + right * 0.3 + down * 0.15) * INNER * 2.2);
      f *= dim(1 - sst(bevel * -0.73, bevel * -0.13, dist) * left * INNER * 2);
      var hx = (dist + bevel * 0.45) / (bevel * 0.26);
      f *= dim(1 - Math.exp(-hx * hx) * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * INNER * 1.5);
      var fres = Math.pow(Math.min(1, Math.max(0, 1 - nz)), 6);
      var rimLine = 1 - sst(0, rimW * 1.6, Math.abs(dist + rimW * 1.8));
      var fall = Math.exp(-(ly / 30) * (ly / 30));
      var studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
      var add = (1 + (0.6 - 1) * left * 0.85) * (rimLine * studio * RIM + fres * right * FRES);
      var caus = sst(0.72, 0.98, depth) * down * CAUS;
      px = [0, 0, 0, 0];
      over(tint[0], tint[1], tint[2], BG_A / 255 * mixK);               // 유리 몸통
      over(0, 0, 0, 1 - dim(1 - top) * f);                               // 윗면 반사 · 안쪽 음영
      over(1, 0.92, 0.86, Math.min(1, caus));                            // 아래 따뜻한 빛
      over(1, 1, 1, Math.min(1, add));                                   // 테두리 빛 · 프레넬
      for (var q = 0; q < 3; q++) D[k + q] = Math.round(Math.min(1, Math.max(0, px[q])) * 255);
      D[k + 3] = Math.round(px[3] * mask * 255);
    }
  }
  octx.putImageData(out, 0, 0);
  if (glyph) { // 아이콘(맨 위) — 아이콘 폰트 글자
    octx.font = (W * 0.75) + 'px ' + glyph.family;
    octx.textAlign = 'center'; octx.textBaseline = 'middle'; octx.fillStyle = iconColor;
    octx.fillText(glyph.ch, W / 2, W / 2 - W * 0.45 / 32);
  }
  return oc;
}
function badgeGlyph(b) { // 아이콘 폰트 클래스의 ::before 글자 · 글꼴 이름
  var cls = GNB_BADGE_FONT_ICON[b];
  if (!cls) return null;
  var el = document.createElement('i'); el.className = cls; el.style.cssText = 'position:absolute;visibility:hidden';
  document.body.appendChild(el);
  var cs = getComputedStyle(el, '::before'), ch = (cs.content || '').replace(/^["']|["']$/g, ''), family = cs.fontFamily;
  el.remove();
  return ch && ch !== 'none' ? { ch: ch, family: family } : null;
}
var GNB_BADGE_GLASS_LIVE = []; // 붙어 있는 canvas — 화면 배율 바뀌면 다시 그림
function paintListBadgeGlass(cv, b) {
  if (!cv || !GNB_BADGE_ICON[b]) return;
  var dpr = Math.max(1, Math.round((window.devicePixelRatio || 1) * 100) / 100);
  var W = Math.round((cv.offsetWidth || 16) * dpr), key = b + '@' + W;
  function put(x, oc) { x.width = x.height = W; var cx = x.getContext('2d'); cx.clearRect(0, 0, W, W); cx.drawImage(oc, 0, 0); x.setAttribute('data-glass', 'ready'); x._glassKey = key; }
  var c = GNB_BADGE_GLASS_CACHE[key];
  if (c && c.data) { if (cv._glassKey !== key) put(cv, c.data); return; }
  if (c) { if (c.wait.indexOf(cv) < 0) c.wait.push(cv); return; }
  c = GNB_BADGE_GLASS_CACHE[key] = { wait: [cv] };
  var glyph = badgeGlyph(b), im = new Image();
  var fontReady = glyph && document.fonts ? document.fonts.load('16px ' + glyph.family, glyph.ch) : Promise.resolve();
  var imgReady = new Promise(function (res) { im.onload = res; im.onerror = res; im.src = GNB_BADGE_ICON[b]; });
  Promise.all([fontReady.catch(function () {}), imgReady]).then(function () {
    c.data = listBadgeGlassData(im, W, glyph);
    c.wait.forEach(function (x) { if (x.isConnected) put(x, c.data); });
    c.wait = [];
  });
}
function watchBadgeGlassDpr() {
  if (!window.matchMedia) return;
  var mq = window.matchMedia('(resolution: ' + (window.devicePixelRatio || 1) + 'dppx)');
  var on = function () {
    mq.removeEventListener ? mq.removeEventListener('change', on) : mq.removeListener(on);
    GNB_BADGE_GLASS_LIVE.forEach(function (x) { x.cv._glassKey = null; paintListBadgeGlass(x.cv, x.b); });
    watchBadgeGlassDpr();
  };
  mq.addEventListener ? mq.addEventListener('change', on) : mq.addListener(on);
}
watchBadgeGlassDpr();
// 컴포넌트 공용 디렉티브 — <canvas v-badge-glass="b">: 붙을 때 · 뱃지 종류가 바뀔 때 다시 그림
var GNB_BADGE_GLASS_DIRECTIVE = {
  mounted: function (el, binding) { GNB_BADGE_GLASS_LIVE.push({ cv: el, b: binding.value }); paintListBadgeGlass(el, binding.value); },
  updated: function (el, binding) {
    if (binding.value !== binding.oldValue) {
      el._glassKey = null;
      GNB_BADGE_GLASS_LIVE.forEach(function (x) { if (x.cv === el) x.b = binding.value; });
    }
    paintListBadgeGlass(el, binding.value);
  },
  unmounted: function (el) { GNB_BADGE_GLASS_LIVE = GNB_BADGE_GLASS_LIVE.filter(function (x) { return x.cv !== el; }); },
};

// 다운로드 관리 진행 표시 — 남은 개수 뱃지 → 진행률(%) → 완료 체크(+ 퍼지는 링). 모양 · 움직임은
// Figma Make 레퍼런스(quartz-unique-70171087.figma.site) 실측 그대로.
// 데이터는 다운로드 관리 페이지와 같은 js/download-sim.js (사용자 11-16, 항목 단위):
// 뱃지 = 아직 설치 안 된 항목 수, % = 지금 설치 중인 항목, 항목이 끝날 때마다 체크, 다 끝나면 마지막 체크 뒤 사라짐.
// 속도는 다운로드 페이지와 별개로 예전 그대로 (사용자 11-16): 한 단계 2초, 중간 체크 5초, 마지막 체크 8초.
// 설치 중엔 진행률 ↔ 남은 개수를 2초마다 번갈아.
var GNB_DOWNLOAD_STEP = 2000;        // 단계마다 머무는 시간
var GNB_DOWNLOAD_CHECK = 4000;       // 중간 완료 체크 — 링 펄스 1.4초 x 2 + 들어오는 시간 (사용자 11-16: 3번 → 2번)
var GNB_DOWNLOAD_FINAL_CHECK = 8000; // 마지막 완료 체크는 더 오래
var GNB_DOWNLOAD_SLIDE = 700;        // css/gnb.css .download-queue__layer 애니메이션 길이

// 뱃지에 마우스를 올리면 뜨는 툴팁 문구
var GNB_BADGE_TOOLTIP = {
  link: '링크 플레이 지원',
  multiplay: 'PC방에서 플레이하면 무료!',
};

// 아이콘 툴팁(Tooltip/iconbtn, 규칙 11636:530562) 가로 위치 — 사이드바 · 우측패널 공용.
// 기준(뱃지 · 버튼) 중앙에 맞추되 노출 가능 영역(bound, 보통 행) 밖으로 나가면 영역 끝에 붙이고
// 꼬리만 기준 중앙을 가리킨다. 오른쪽 끝에 붙을 땐 left가 아니라 right로 고정해서, 잰 뒤에
// 폭이 바뀌어도 오른쪽 끝이 행 끝을 벗어나지 않게 한다. 그려진 뒤 실제 위치를 한 번 더 재서
// 어긋난 만큼 보정한다. tip은 반응형 상태 { left, right, tailLeft, tailRight, measuring }.
function iconTipPlace(tip, el, anchorRect, bound) {
  var center = anchorRect.left + anchorRect.width / 2;
  var w = el.offsetWidth;
  var left = Math.max(center - w / 2, bound.left);
  if (left + w > bound.right) {
    tip.left = null;
    tip.right = document.documentElement.clientWidth - bound.right;
    tip.tailLeft = null;
    tip.tailRight = bound.right - center - 3; // 꼬리 폭 6의 절반
  } else {
    tip.left = left;
    tip.right = null;
    tip.tailLeft = center - left - 3;
    tip.tailRight = null;
  }
  tip.measuring = false;
  requestAnimationFrame(function () {
    if (!el.isConnected) return;
    var r = el.getBoundingClientRect();
    var dx = tip.right != null ? r.right - bound.right : r.left - tip.left;
    if (Math.abs(dx) < 0.5) return;
    if (tip.right != null) tip.right += dx;
    else tip.left -= dx;
  });
}
function iconTipStyle(tip) {
  return tip.right != null
    ? { right: tip.right + 'px', top: tip.top + 'px' }
    : { left: tip.left + 'px', top: tip.top + 'px' };
}
function iconTipTailStyle(tip) {
  return tip.tailRight != null
    ? { alignSelf: 'flex-end', marginRight: tip.tailRight + 'px' }
    : { marginLeft: tip.tailLeft + 'px' };
}

// 사이드바 즐겨찾기 — 다른 화면(라이브러리 게임 메뉴)에서도 같은 목록을 바꾼다.
// Vue.reactive(GNB_GAME_GROUPS)는 사이드바 data가 쓰는 것과 같은 프록시라 바로 다시 그려진다.
// gameId = 카탈로그 게임 id (js/game-catalog.js)
function gnbFavoriteGroup() {
  return Vue.reactive(GNB_GAME_GROUPS).find(function (g) { return g.id === 'favorites'; });
}
function gnbIsFavorite(gameId) {
  var fav = gnbFavoriteGroup();
  return !!fav && fav.games.some(function (g) { return g.game === gameId || g.id === 'fav-' + gameId; });
}
// 맨 위에 넣는다 (사이드바 컨텍스트메뉴 "즐겨찾기 추가"와 같은 자리). 개수는 표시값(가짜 총수)에 더한다
function gnbAddFavorite(gameId) {
  var fav = gnbFavoriteGroup();
  if (!fav || gnbIsFavorite(gameId)) return false;
  fav.games.unshift(gnbGroupGame({ id: 'fav-' + gameId, game: gameId }));
  fav.count += 1;
  gnbSaveFavorites();
  return true;
}
function gnbRemoveFavorite(gameId) {
  var fav = gnbFavoriteGroup();
  if (!fav) return;
  var before = fav.games.length;
  fav.games = fav.games.filter(function (g) { return g.game !== gameId && g.id !== 'fav-' + gameId; });
  fav.count -= before - fav.games.length;
  gnbSaveFavorites();
}

// id로 게임 하나 찾기 — 스토브게임/즐겨찾기 그룹을 가리지 않고 전체에서 검색
// (게임 상세 페이지가 자기 id로 어떤 게임인지 알아내는 데 씀).
function gnbFindGameById(id) {
  for (var i = 0; i < GNB_GAME_GROUPS.length; i++) {
    var games = GNB_GAME_GROUPS[i].games;
    for (var j = 0; j < games.length; j++) {
      if (games[j].id === id) return games[j];
    }
  }
  return null;
}

// 현재 페이지가 게임 상세 페이지(game-detail.html?id=...)일 때 그 id를 반환.
function gnbCurrentGameIdFromUrl() {
  var file = (location.pathname.split('/').pop() || '');
  if (file !== 'game-detail.html') return null;
  return new URLSearchParams(location.search).get('id');
}

// ── 호버/선택 인디케이터: 스프링 물리 (Figma Make 인터랙션 가이드 재현) ──
// 항목마다 배경을 넣는 대신, 인디케이터 엘리먼트 하나를 실제 항목 위치로
// 스프링 물리(stiffness/damping)로 이동시켜 "물 흐르듯" 슬라이딩하는 느낌을 낸다.
// (React/Framer Motion의 layoutId 공유 레이아웃 애니메이션과 동일한 개념을
// 프레임워크 없이 순수 JS로 재현한 것 — 매 프레임 위치를 스프링 방정식으로
// 적분해서 transform/width/height에 직접 반영)
// 호버 중 탐색할 때는 살짝 탄성 있게 흐르듯 슬라이딩(언더댐핑, 약간의 오버슈트).
var GNB_SPRING_STIFFNESS = 250;
var GNB_SPRING_DAMPING = 28;
// 클릭으로 확정될 때는 "탁 붙는" 느낌이어야 함 — 0ms 즉시 이동(텔레포트)은
// 오히려 "인터랙션이 아예 안 먹은 것" 같은 끊긴 느낌을 줘서 안 됨. 그렇다고
// 호버와 같은 정도로 느리게 흐르면 손맛이 없음. 그래서 뻣뻣할 정도로 빠르고
// 오버슈트가 거의 없는(임계감쇠에 가까운) 별도의 "스냅" 스프링을 씀 —
// 아주 짧지만 분명히 존재하는 모션이라 "부드럽게 탁 붙는" 느낌이 남.
var GNB_SNAP_STIFFNESS = 600;
var GNB_SNAP_DAMPING = 49;

// 컨텍스트 메뉴 공통 — 떠 있는 동안 바닥 화면(게임 항목 등)은 호버 · 클릭 · 휠에 반응하지 않는다 (사용자 11-04 공통 룰).
// 메뉴를 연 컴포넌트가 owner별로 html에 ctx-open-{owner}를 붙이면 foundations.css가 body 포인터를 끄고
// [data-context-menu]만 다시 받는다. 바깥 mousedown은 document(html)로 와서 각 컴포넌트가 닫는다 —
// 닫히는 즉시(sync) 풀어야 이어지는 우클릭이 그 자리 항목에 닿아 메뉴를 새로 연다
function contextMenuLock(owner, on) {
  document.documentElement.classList.toggle('ctx-open-' + owner, !!on);
}
// 잠긴 동안 바닥(html · body)에 떨어진 우클릭은 브라우저 기본 메뉴를 띄우지 않는다
document.addEventListener('contextmenu', function (e) {
  if (e.target === document.documentElement || e.target === document.body) e.preventDefault();
});

function createSpringBox(el) {
  var x = 0, y = 0, w = 0, h = 0;
  var vx = 0, vy = 0, vw = 0, vh = 0;
  var tx = 0, ty = 0, tw = 0, th = 0;
  var stiffness = GNB_SPRING_STIFFNESS, damping = GNB_SPRING_DAMPING;
  var raf = null;

  function apply() {
    el.style.transform = 'translate(' + x + 'px, ' + y + 'px)';
    el.style.width = w + 'px';
    el.style.height = h + 'px';
  }

  function step() {
    var dt = 1 / 60;
    var dx = tx - x, dy = ty - y, dw = tw - w, dh = th - h;
    vx += (stiffness * dx - damping * vx) * dt;
    vy += (stiffness * dy - damping * vy) * dt;
    vw += (stiffness * dw - damping * vw) * dt;
    vh += (stiffness * dh - damping * vh) * dt;
    x += vx * dt; y += vy * dt; w += vw * dt; h += vh * dt;
    apply();

    var settled = Math.abs(tx - x) < 0.5 && Math.abs(ty - y) < 0.5 &&
      Math.abs(tw - w) < 0.5 && Math.abs(th - h) < 0.5 &&
      Math.abs(vx) < 0.5 && Math.abs(vy) < 0.5 && Math.abs(vw) < 0.5 && Math.abs(vh) < 0.5;
    if (settled) {
      x = tx; y = ty; w = tw; h = th;
      vx = vy = vw = vh = 0;
      apply();
      raf = null;
    } else {
      raf = requestAnimationFrame(step);
    }
  }

  return {
    // rect: { left, top, width, height } — .gnb-menu 기준 좌표
    // mode: 'instant'면 스프링 없이 즉시 점프(최초 마운트/리사이즈처럼 애니메이션이
    // 아예 없어야 하는 경우). 'snap'이면 빠르고 뻣뻣한 스냅 스프링(클릭 확정용).
    // 생략하면 기본 호버용 흐르는 스프링.
    setTarget: function (rect, mode) {
      tx = rect.left; ty = rect.top; tw = rect.width; th = rect.height;
      if (mode === 'instant') {
        x = tx; y = ty; w = tw; h = th;
        vx = vy = vw = vh = 0;
        apply();
        if (raf) { cancelAnimationFrame(raf); raf = null; }
        return;
      }
      stiffness = mode === 'snap' ? GNB_SNAP_STIFFNESS : GNB_SPRING_STIFFNESS;
      damping = mode === 'snap' ? GNB_SNAP_DAMPING : GNB_SPRING_DAMPING;
      if (!raf) raf = requestAnimationFrame(step);
    },
    show: function () { el.style.opacity = '1'; },
    hide: function () { el.style.opacity = '0'; },
  };
}

var GnbComponent = {
  directives: { badgeGlass: GNB_BADGE_GLASS_DIRECTIVE },
  data: function () {
    return {
      menuItems: GNB_MENU_ITEMS,
      gameGroups: GNB_GAME_GROUPS,
      selectedId: gnbInferActiveMenuId(),
      selectedGameId: gnbCurrentGameIdFromUrl(),
      hoveredGameId: null,
      // 뱃지 툴팁: { gameId, text, left, top, tailLeft, measuring }
      badgeTip: null,
      tooltipLeft: 0,
      tooltipTop: 0,
      tooltipWidth: 0,
      collapsedGroups: gnbReadCollapsed(),
      showScrollbar: false,
      showTopBtn: false,
      thumbHeight: 0,
      thumbTop: 0,
      badgeIcon: GNB_BADGE_ICON,
      // 라운지 롤링 뱃지 — 지금 보이는 칸 · 방금 나간 칸(-1 = 없음) · 한 번이라도 넘겼나(첫 화면은 들어오는 모션 없이)
      loungeBadges: GNB_LOUNGE_BADGES,
      loungeBadgeIdx: 0,
      loungeBadgePrev: -1,
      loungeBadgeRolled: false,
      // 우클릭 컨텍스트 메뉴 (Figma Make 레퍼런스: 스토브게임="즐겨찾기 추가", 즐겨찾기="즐겨찾기에서 제거")
      contextMenu: { visible: false, x: 0, y: 0, game: null, isFavorite: false },
      // 즐겨찾기 롱프레스 드래그 순서변경 중인 항목 (진행 중엔 is-dragging 클래스로 시각 피드백)
      dragging: null,
      // 보기 옵션(js/proto-settings.js) — 업데이트 버튼·다운로드 뱃지·스튜디오·광고·즐겨찾기
      proto: protoSettingsRead(),
      // 다운로드 관리 옆 진행 애니메이션의 현재 레이어들 — 전환 중엔 들어오는 것과
      // 나가는 것 두 장이 겹친다 (보기 옵션 "다운로드 관리"를 켰을 때만)
      dlLayers: [],
      // 완료 체크 뒤로 퍼지는 링 — 목록(스크롤 영역)에 잘리지 않게 화면 기준 위치로 따로 그린다
      dlPulse: null,
    };
  },
  computed: {
    // 스튜디오 테스트는 보기 옵션으로 감출 수 있다
    visibleMenuItems: function () {
      var showStudio = this.proto.studio;
      return this.menuItems.filter(function (item) { return item.id !== 'studio' || showStudio; });
    },
    thumbStyle: function () {
      return { height: this.thumbHeight + 'px', top: this.thumbTop + 'px' };
    },
    tooltipStyle: function () {
      // 좌/너비는 "리스트의 텍스트 길이"(이름 라벨의 실제 렌더링 폭)에 고정 —
      // Figma 스펙: 박스 너비는 항상 라벨 폭과 동일하고, 그 안에서 텍스트는
      // (word-break: break-all로) 한 줄을 최대한 채우고 넘치는 부분만 다음 줄로.
      // 위쪽은 항목(li) 바닥이 아니라 텍스트 라벨 자체의 바닥에서 2px 밑 —
      // 라벨이 li 안에서 세로 중앙 정렬돼 있어 li 바닥과 라벨 바닥이 다르기 때문에
      // top:100%(li 기준) 대신 라벨 기준으로 직접 계산해야 정확함.
      return { left: this.tooltipLeft + 'px', top: this.tooltipTop + 'px', width: this.tooltipWidth + 'px' };
    },
  },
  methods: {
    badgeGlass: gameBadgeGlass, // 목록 뱃지를 유리로 그릴지(로드나인(test), 12-15)
    // ── S 로고 리퀴드 글라스 출렁임 (12-10) ──
    // 레퍼런스(liquid-glass, MIT — bilalgursen/liquid-glass glass-layer.tsx · engine.ts) 값에서 시작: 호버 1.04배 · 누름 1.08배(12-10 → 1.1 · 1.14로 키움),
    // 스프링 press ω16 ζ0.6 / hoverX ω17 ζ0.42 / hoverY ω12 ζ0.34 — 가로 · 세로가 엇박으로 튀어 물방울처럼 출렁임.
    // 손을 떼면 PULSE_KICK(x 24 · y 20 px/s)을 로고 크기(32)로 나눠 가로 +, 세로 − 로 한 번 차 줌 → 젤리처럼 출렁. 움직임 줄이기면 스프링 없이 바로
    logoSpring: function (mode, e) {
      var el = this.$refs.logoEl;
      if (!el || !this.proto.animatedLogo) return;
      if (mode === 'release' && !this._logoPressed) return;
      var L = this._logo || (this._logo = { x: 1, y: 1, vx: 0, vy: 0, t: 1, press: false, raf: 0, last: 0 });
      this._logoPressed = mode === 'press';
      L.press = mode === 'press';
      // 12-10 사용자 "호버할 때 좀 더 커지게" → 호버 1.04 → 1.1, 누름 1.08 → 1.14(레퍼런스처럼 누름이 호버보다 큼). 직전 = 1.08 : 1.04
      L.t = mode === 'rest' ? 1 : mode === 'press' ? 1.14 : 1.1;
      var sz = el.offsetWidth || 36; // 로고 크기(12-10 32 → 36)로 나눔. 직전 = 32 고정
      if (mode === 'release') { L.vx += 24 / sz; L.vy -= 20 / sz; }
      el.classList.toggle('is-lit', mode !== 'rest');
      if (e && mode !== 'rest') this.logoLight(e);
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        L.x = L.y = L.t; el.style.transform = L.t === 1 ? '' : 'scale(' + L.t + ')';
        return;
      }
      if (L.raf) return;
      L.last = 0;
      var step = function (now) {
        var dt = L.last ? Math.min(0.032, (now - L.last) / 1000) : 0.016;
        L.last = now;
        var px = L.press ? [16, 0.6] : [17, 0.42], py = L.press ? [16, 0.6] : [12, 0.34];
        L.vx += (-px[0] * px[0] * (L.x - L.t) - 2 * px[1] * px[0] * L.vx) * dt; L.x += L.vx * dt;
        L.vy += (-py[0] * py[0] * (L.y - L.t) - 2 * py[1] * py[0] * L.vy) * dt; L.y += L.vy * dt;
        var rest = Math.abs(L.x - L.t) < 5e-4 && Math.abs(L.y - L.t) < 5e-4 && Math.abs(L.vx) < 0.005 && Math.abs(L.vy) < 0.005;
        if (rest) { L.x = L.y = L.t; L.vx = L.vy = 0; }
        el.style.transform = (L.x === 1 && L.y === 1) ? '' : 'scale(' + L.x.toFixed(4) + ',' + L.y.toFixed(4) + ')';
        L.raf = rest ? 0 : requestAnimationFrame(step);
      };
      L.raf = requestAnimationFrame(step);
    },
    // ── S 로고 유리 질감 (12-10) — 레퍼런스 liquid-glass(bilalgursen, MIT) engine.ts FRAGMENT 셰이더의 Clear 유리 계산을 그대로 옮김.
    // 로고 뒤가 단색(사이드바)이라 굴절 · 주변 반사는 결과가 바탕색 그대로 → 빼고, 그 위 빛 계산만 한 번 그림(테마 바뀌면 다시).
    // 값(쉐이더 · glass-layer.tsx 기본값, 누르지 않은 상태): 높이 120 = 설계 단위, bevel 120×0.42, 틴트 0.6(밝은 바탕 흰 · 어두운 바탕 검정),
    //   윗면 반사 0.3 · 0.02, 안쪽 음영 0.1, 테두리 빛 0.55 · 폭 1, 프레넬 0.02, 아래 따뜻한 빛(caustic) 0.08, 그림자 0.12×0.55 · 퍼짐 34×0.6 · 아래로 22×0.5
    // opt(비교용, 선택): { canvas, host, tint, tintColor(0 검정 · 1 흰), innerScale(안쪽 음영 배수), lift(true = 음영 대신 그만큼 밝게), shadowScale(그림자 배수), shadowTop(가장 진한 곳 알파, 0 = 끔), spot(왼쪽 위 하이라이트 세기, 0 = 끔) } — 없으면 기본(레퍼런스 값)
    paintLogoGlass: function (opt) {
      opt = opt && !Array.isArray(opt) ? opt : {};
      var cv = opt.canvas || this.$refs.logoGlass, host = opt.host || this.$refs.logoEl;
      if (!cv || !host || !cv.getContext) return;
      var size = host.offsetWidth || 32, pad = 16, dpr = Math.max(1, Math.round((window.devicePixelRatio || 1) * 100) / 100);
      var W = Math.round((size + pad * 2) * dpr);
      cv.width = cv.height = W;
      var ctx = cv.getContext('2d'), img = ctx.createImageData(W, W), D = img.data;
      var bgEl = host.parentElement, bg = 'rgb(0,0,0)';
      while (bgEl) { var c = getComputedStyle(bgEl).backgroundColor; if (c && !/rgba\(\s*0,\s*0,\s*0,\s*0\s*\)|transparent/.test(c)) { bg = c; break; } bgEl = bgEl.parentElement; }
      var S = (bg.match(/[\d.]+/g) || [0, 0, 0]).slice(0, 3).map(function (v) { return v / 255; });
      // 12-10 사용자 "흰색 5%" — 다크(어두운 바탕)도 흰색을 5% 섞어 사이드바보다 살짝 밝은 유리로. 라이트는 레퍼런스 값(흰 60%) 그대로.
      // 직전 = 레퍼런스 값: 어두운 바탕엔 검정 60%(가운데 #0B0B0B). 비교한 값: 검정 30%(#131314) · 흰 8%(#2D2D2E)
      // 12-10 사용자 "1번" — 다크는 어두운 유리라 음영이 묻혀 심플해 보여서 안쪽 음영 0.1 → 2.5배(0.25). 라이트는 레퍼런스 0.1 그대로. 비교한 다른 안 = 음영 대신 밝은 띠(opt.lift)
      var lum = 0.2126 * S[0] + 0.7152 * S[1] + 0.0722 * S[2], dark = lum <= 0.5;
      // 12-10 검정 30% 테스트(가운데 #131313) → 사용자 "아니다 기존을 돌려줘"로 흰 12% 복원
      var C = opt.tintColor != null ? opt.tintColor : 1;
      var DH = 120, unit = size / DH, uUnit = unit * dpr, devPx = 1 / uUnit, R = DH / 2, bevel = DH * 0.42;
      // 12-10 사용자 "외곽은 그대로 두고 화이트를 좀 더 올려서 진회색처럼" → 다크 흰 5% → 12%(가운데 #262627 → 진회색). 안쪽 음영 2.5배는 그대로
      var TINT = opt.tint != null ? opt.tint : dark ? 0.12 : 0.6, TOPR = 0.3, TOPB = 0.02, INNER = 0.1 * (opt.innerScale || (dark ? 2.5 : 1)), RIM = 0.55, FRES = 0.02, CAUS = 0.08;
      // 12-10 라이트 그림자 1.6배 시험 → 사용자 "이 전이 낫다"로 복원(레퍼런스 값 0.066, 두 테마 같음). opt.shadowScale은 비교용으로 남김
      var SH = 0.12 * 0.55 * (opt.shadowScale || 1), SOFT = 34 * 0.6, OFF = 22 * 0.5, BOUNCE = 0.6;
      function sst(a, b, x) { var t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
      function dim(k) { return Math.pow(Math.min(1, Math.max(0, k)), 1 / 2.2); }
      function shape(x, y) { return Math.sqrt(x * x + y * y) - R; }
      function height(x, y) { var t = Math.pow(Math.min(1, Math.max(0, -shape(x, y) / bevel)), 1 / 1.4); return Math.sqrt(1 - (1 - t) * (1 - t)); }
      var sMax = Math.max(S[0], S[1], S[2]), bw = sst(0.08, 0.5, sMax);
      var bounce = S.map(function (v) { return 1 + (v / Math.max(sMax, 1e-3) - 1) * bw; });
      var rimW = Math.max(devPx * 1.1, 1), aa = devPx, e = 1.25, k = 0;
      // 12-10 사용자 "그림자 세기는 원래값으로 하고 진한 곳 컬러를 8%로" — 라이트만: 퍼짐 · 옅은 끝은 레퍼런스 그대로, 가장 진한 곳만 검정 8%가 되게
      //   진한 정도에 비례해 더 올림(oa × (1 + (8%/원래 최고 − 1) × (oa/원래 최고)²)) → 끝자락은 거의 그대로. 원래 최고 ≈ 5%. 다크는 그대로
      var shPeak = 0, SH_TOP = opt.shadowTop != null ? opt.shadowTop : 0; // 12-10 사용자 "라이트모드 그림자 원래대로" → 기본 끔(레퍼런스 그림자 그대로). 직전 = 라이트 0.08. 비교용 opt.shadowTop은 남김
      for (var py = R; py < R + 80; py += 0.5) {
        var pn = 1 - sst(-6, SOFT, shape(0, py - OFF)), pf = 1 - sst(-10, SOFT * 1.5, shape(0, py - OFF * 1.6));
        var psh = Math.min(0.85, Math.max(0, (pn + pf) * SH * (sst(-0.1, 0.9, py / R) * 0.92 + 0.08) * sst(-4, 14, shape(0, py))));
        shPeak = Math.max(shPeak, 1 - dim(1 - psh));
      }
      for (var j = 0; j < W; j++) {
        for (var i = 0; i < W; i++, k += 4) {
          var lx = (i + 0.5 - W / 2) / uUnit, ly = (j + 0.5 - W / 2) / uUnit;
          var dist = shape(lx, ly), ny = ly / R, nx = lx / R;
          // 바깥: 그림자(아래로 두 겹)
          var vFade = sst(-0.1, 0.9, ny) * 0.92 + 0.08, outside = sst(-4, 14, dist);
          var near = 1 - sst(-6, SOFT, shape(lx, ly - OFF)), far = 1 - sst(-10, SOFT * 1.5, shape(lx, ly - OFF * 1.6));
          var border = Math.min(i, j, W - i, W - j);
          var sh = Math.min(0.85, Math.max(0, (near + far) * SH * vFade * outside)) * sst(0, 14, border);
          var oa = 1 - dim(1 - sh);
          if (SH_TOP > 0 && shPeak > 0) oa = Math.min(1, oa * (1 + (SH_TOP / shPeak - 1) * Math.pow(Math.min(1, oa / shPeak), 2)));
          var mask = 1 - sst(-aa, aa, dist);
          if (mask <= 0) { D[k] = D[k + 1] = D[k + 2] = 0; D[k + 3] = Math.round(oa * 255); continue; }
          var h = height(lx, ly), depth = Math.min(1, Math.max(0, 1 - h));
          var gx = (height(lx + e, ly) - h) / e, gy = (height(lx, ly + e) - h) / e;
          var n0 = -gx * 42, n1 = -gy * 42, nz = 1 / Math.sqrt(n0 * n0 + n1 * n1 + 1);
          var len = Math.sqrt(lx * lx + ly * ly) || 1, dx = lx / len, dy = ly / len;
          var up = Math.max(0, -dy), right = Math.max(0, dx), left = Math.max(0, -dx), down = Math.max(0, dy);
          // 윗면 반사(살짝 어둡게) → 틴트
          var top = (1 - sst(-0.05, 0.75, ny)) * (1 - nx * 0.12) * TOPR * 0.6 + TOPB;
          var g = [S[0] * dim(1 - top), S[1] * dim(1 - top), S[2] * dim(1 - 0.72 * top)];
          g = g.map(function (v) { return v + (C - v) * TINT; });
          // 안쪽 음영: 테두리 바로 안 띠 · 왼쪽 깊은 띠 · 고리
          var f = dim(1 - sst(bevel * -0.19, bevel * -0.024, dist) * (up + left * 0.6 + right * 0.3 + down * 0.15) * INNER * 2.2);
          f *= dim(1 - sst(bevel * -0.73, bevel * -0.13, dist) * left * INNER * 2);
          var hx = (dist + bevel * 0.45) / (bevel * 0.26);
          f *= dim(1 - Math.exp(-hx * hx) * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * INNER * 1.5);
          // 테두리 빛 + 프레넬(오른쪽 제일 밝고 왼쪽 · 아래 약하게, 왼쪽은 주변 반사색 0.6)
          var fres = Math.pow(Math.min(1, Math.max(0, 1 - nz)), 6);
          var rimLine = 1 - sst(0, rimW * 1.6, Math.abs(dist + rimW * 1.8));
          var fall = Math.exp(-(ly / 30) * (ly / 30));
          var studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
          var add = rimLine * studio * RIM + fres * right * FRES;
          var caus = sst(0.72, 0.98, depth) * down * CAUS, cw = [1, 0.92, 0.86];
          // 12-10 사용자 "상단에 빛 하이라이트" — 왼쪽 위 타원 흰 반사(레퍼런스엔 없음, 추가). 중심 (−0.36R, −0.6R) · 반지름 0.24R × 0.12R · 테두리 곡선 따라 −28° 기울임,
          //   가장자리 없이 부드럽게(가우시안). 세기 다크 0.25(12-10 "다크에서 세기 좀 낮아도" 0.65 → 0.4 → "투명도 자체를 좀 낮춰" 0.25) · 라이트 0.7, 뒤 색을 흰쪽으로 끌어올림(screen)
          var hu = lx + R * 0.36, hv = ly + R * 0.6, hc = Math.cos(-0.49), hs = Math.sin(-0.49);
          var hx2 = (hu * hc + hv * hs) / (R * 0.24), hy2 = (-hu * hs + hv * hc) / (R * 0.12);
          var spot = (opt.spot != null ? opt.spot : dark ? 0.25 : 0.7) * Math.exp(-(hx2 * hx2 + hy2 * hy2) * 1.6);
          for (var q = 0; q < 3; q++) {
            var rc = 1 + (bounce[q] - 1) * down * 0.6;
            rc = rc + (bounce[q] * BOUNCE - rc) * left * 0.85;
            var v = (opt.lift ? g[q] + (1 - g[q]) * (1 - f) : g[q] * f) + rc * add + cw[q] * caus;
            v = v + (1 - Math.min(1, v)) * spot;
            v = Math.min(1, Math.max(0, v));
            D[k + q] = Math.round(v * mask * 255 / Math.max(mask + oa * (1 - mask), 1e-4));
          }
          D[k + 3] = Math.round((mask + oa * (1 - mask)) * 255);
        }
      }
      ctx.putImageData(img, 0, 0);
      if (!opt.canvas) host.classList.add('is-glass-ready');
    },
    // 포인터 아래 흰 빛(레퍼런스 LIGHT: 다크 0.16 · 라이트 0.3, 지름 36) — 위치만 CSS 변수로
    // ── 라운지 뱃지 유리 두께 (12-10) — 사용자 "뱃지 플랫 → 유리질감 두께, 레퍼런스 Button(Next) 소스 구현으로".
    // 레퍼런스 engine.ts FRAGMENT의 tinted 유리(자기 배경색으로 칠한 유리) 계산 그대로: 가운데 = 뱃지 그라데이션 색, 테두리 쪽으로 바탕(사이드바)색 20%까지 섞여 얇아짐
    // (edge = 1 − smoothstep(0, bevel×0.35, −dist), edgeClear 0.2) → 윗면 반사(살짝 어둡게) · 안쪽 음영 · 테두리 흰 빛(오른쪽 최대, 왼쪽은 0.6) · 아래 따뜻한 빛.
    // 값은 로고와 같은 기본값(높이 = 설계 120, bevel 50.4, 윗면 .3 · .02, 안쪽 음영 .1, 림 .55, 프레넬 .02, caustic .08). 알약 모양(반지름 = 높이 절반).
    // 그림자는 뱃지가 넘김 · 빛 띠 때문에 overflow hidden이라 생략. 그라데이션은 처음 한 번 CSS에서 읽어 둠(그린 뒤엔 CSS 배경을 끔)
    // opt(비교용, 선택): { root, sharp } — sharp = 작은 크기(20)용 선명 버전: 테두리 선 1 기기픽셀 · 세기 ↑, 가장자리 섞임 띠 좁게
    paintBadgeGlass: function (opt) {
      opt = opt && !Array.isArray(opt) && opt.root ? opt : {};
      var root = opt.root || this.$el;
      if (!root || !root.querySelectorAll) return;
      var dpr = Math.max(1, Math.round((window.devicePixelRatio || 1) * 100) / 100);
      function sst(a, b, x) { var t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
      function dim(k) { return Math.pow(Math.min(1, Math.max(0, k)), 1 / 2.2); }
      function rgbOf(str) { return (str.match(/[\d.]+/g) || [0, 0, 0]).slice(0, 3).map(function (v) { return v / 255; }); }
      root.querySelectorAll('.badge-menu-challenge').forEach(function (el) {
        var cv = el.querySelector('.badge-menu-challenge__glass');
        var w = el.offsetWidth, h = el.offsetHeight;
        if (!cv || !w || !h) return;
        if (!el._glassGrad) {
          var bgi = getComputedStyle(el).backgroundImage || '';
          var mm = bgi.match(/linear-gradient\(\s*([-\d.]+)deg\s*,(.*)\)\s*$/);
          if (!mm) return;
          var stops = [], re = /rgba?\(([^)]+)\)\s+([-\d.]+)%/g, sm;
          while ((sm = re.exec(mm[2]))) stops.push({ c: sm[1].split(',').slice(0, 3).map(function (v) { return parseFloat(v) / 255; }), p: parseFloat(sm[2]) / 100 });
          if (!stops.length) return;
          el._glassGrad = { a: parseFloat(mm[1]) * Math.PI / 180, stops: stops };
        }
        var G = el._glassGrad, sa = Math.sin(G.a), ca = Math.cos(G.a), glen = Math.abs(w * sa) + Math.abs(h * ca);
        function colorAt(x, y) { // CSS linear-gradient 위치(x, y: 뱃지 안 CSS px)
          var t = ((x - w / 2) * sa - (y - h / 2) * ca) / glen + 0.5, st = G.stops;
          if (t <= st[0].p) return st[0].c;
          for (var k = 1; k < st.length; k++) if (t <= st[k].p) { var u = (t - st[k - 1].p) / (st[k].p - st[k - 1].p); return [0, 1, 2].map(function (q) { return st[k - 1].c[q] + (st[k].c[q] - st[k - 1].c[q]) * u; }); }
          return st[st.length - 1].c;
        }
        var bgEl = el.parentElement, bg = 'rgb(0,0,0)';
        while (bgEl) { var c = getComputedStyle(bgEl).backgroundColor; if (c && !/rgba\(\s*0,\s*0,\s*0,\s*0\s*\)|transparent/.test(c)) { bg = c; break; } bgEl = bgEl.parentElement; }
        var S = rgbOf(bg);
        var W = Math.round(w * dpr), H = Math.round(h * dpr);
        cv.width = W; cv.height = H;
        var ctx = cv.getContext('2d'), img = ctx.createImageData(W, H), D = img.data;
        var DH = 120, unit = h / DH, uUnit = unit * dpr, devPx = 1 / uUnit, HY = DH / 2, HX = w / 2 / unit, R = HY, bevel = DH * 0.42;
        var SHARP = !!opt.sharp; // 12-10 선명 버전 배포 → 사용자 "날카롭네, 이 전을 해줘"로 레퍼런스 값 기본 복원. 선명 버전은 opt.sharp true로 비교용
        var TOPR = 0.3, TOPB = 0.02, INNER = 0.1, RIM = SHARP ? 0.85 : 0.55, FRES = 0.02, CAUS = 0.08, EDGE_CLEAR = SHARP ? 0.1 : 0.2, EDGE_BAND = SHARP ? 0.18 : 0.35;
        function shape(x, y) { var qx = Math.abs(x) - (HX - R), qy = Math.abs(y) - (HY - R); return Math.sqrt(Math.max(qx, 0) * Math.max(qx, 0) + Math.max(qy, 0) * Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - R; }
        function height(x, y) { var t = Math.pow(Math.min(1, Math.max(0, -shape(x, y) / bevel)), 1 / 1.4); return Math.sqrt(1 - (1 - t) * (1 - t)); }
        var rimW = SHARP ? devPx : Math.max(devPx * 1.1, 1), aa = devPx, e = 1.25, k = 0;
        for (var j = 0; j < H; j++) {
          for (var i = 0; i < W; i++, k += 4) {
            var lx = (i + 0.5 - W / 2) / uUnit, ly = (j + 0.5 - H / 2) / uUnit;
            var dist = shape(lx, ly), mask = 1 - sst(-aa, aa, dist);
            if (mask <= 0) { D[k + 3] = 0; continue; }
            var ny = ly / HY, nx = lx / HX;
            var hh = height(lx, ly), depth = Math.min(1, Math.max(0, 1 - hh));
            var gx = (height(lx + e, ly) - hh) / e, gy = (height(lx, ly + e) - hh) / e;
            var n0 = -gx * 42, n1 = -gy * 42, nz = 1 / Math.sqrt(n0 * n0 + n1 * n1 + 1);
            var dx = shape(lx + e, ly) - dist, dy = shape(lx, ly + e) - dist, dl = Math.sqrt(dx * dx + dy * dy) || 1; dx /= dl; dy /= dl;
            var up = Math.max(0, -dy), right = Math.max(0, dx), left = Math.max(0, -dx), down = Math.max(0, dy);
            var edge = 1 - sst(0, bevel * EDGE_BAND, -dist);
            var base = colorAt((i + 0.5) / dpr, (j + 0.5) / dpr), mixK = 1 - edge * EDGE_CLEAR;
            var top = (1 - sst(-0.05, 0.75, ny)) * (1 - nx * 0.12) * TOPR * 0.6 + TOPB;
            var td = [dim(1 - top), dim(1 - top), dim(1 - 0.72 * top)];
            var f = dim(1 - sst(bevel * -0.19, bevel * -0.024, dist) * (up + left * 0.6 + right * 0.3 + down * 0.15) * INNER * 2.2);
            f *= dim(1 - sst(bevel * -0.73, bevel * -0.13, dist) * left * INNER * 2);
            var hx = (dist + bevel * 0.45) / (bevel * 0.26);
            f *= dim(1 - Math.exp(-hx * hx) * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * INNER * 1.5);
            var fres = Math.pow(Math.min(1, Math.max(0, 1 - nz)), 6);
            var rimLine = SHARP ? 1 - sst(0, rimW * 0.9, Math.abs(dist + rimW * 1.1)) : 1 - sst(0, rimW * 1.6, Math.abs(dist + rimW * 1.8));
            var fall = Math.exp(-(ly / 30) * (ly / 30));
            var studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
            var rc = 1 + (0.6 - 1) * left * 0.85; // tinted = 주변 반사색 없음 → 흰 빛, 뒤쪽(왼쪽)만 0.6
            var add = rc * (rimLine * studio * RIM + fres * right * FRES);
            var caus = sst(0.72, 0.98, depth) * down * CAUS, cw = [1, 0.92, 0.86];
            for (var q = 0; q < 3; q++) {
              var v = (S[q] + (base[q] - S[q]) * mixK) * td[q] * f + add + cw[q] * caus;
              D[k + q] = Math.round(Math.min(1, Math.max(0, v)) * 255);
            }
            D[k + 3] = Math.round(mask * 255);
          }
        }
        ctx.putImageData(img, 0, 0);
        el.setAttribute('data-glass', 'ready'); // Vue가 class를 다시 쓰므로(롤링 상태) 속성으로 표시
      });
    },
    logoLight: function (e) {
      var el = this.$refs.logoEl;
      if (!el || !e || !this.proto.animatedLogo) return;
      var r = el.getBoundingClientRect();
      el.style.setProperty('--lx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
      el.style.setProperty('--ly', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
    },
    // 라운지 롤링 뱃지 — 2개 이상일 때만 돈다
    startLoungeBadgeRoll: function () {
      var self = this;
      if (this.loungeBadges.length < 2) return;
      this._loungeBadgeTimer = setInterval(function () {
        self.loungeBadgePrev = self.loungeBadgeIdx;
        self.loungeBadgeIdx = (self.loungeBadgeIdx + 1) % self.loungeBadges.length;
        self.loungeBadgeRolled = true;
      }, GNB_LOUNGE_BADGE_INTERVAL);
    },
    loungeBadgeState: function (i) {
      if (i === this.loungeBadgeIdx) return this.loungeBadgeRolled ? 'is-enter' : 'is-current';
      if (i === this.loungeBadgePrev) return 'is-leave';
      return 'is-idle';
    },
    blurTheme: function (b) { return typeof protoBlurTheme === 'function' ? protoBlurTheme(b) : (b ? 'dark' : null); }, // 컨테이너 블러 data-theme(js/proto-settings.js, 12-02 test는 앱 테마 따름)
    // 인디케이터(호버/선택 공용)를 targetEl 위치로 옮긴다. 좌표는 .gnb-menu
    // (스크롤 컨테이너) 기준으로 계산 — 그래야 인디케이터가 .gnb-menu의 자식으로
    // 스크롤과 함께 자연스럽게 움직인다. mode: 'instant'(스프링 없이 즉시 점프,
    // 최초 마운트/리사이즈용) | 'snap'(빠르고 뻣뻣한 스냅, 클릭 확정용) |
    // 생략(기본 호버용 흐르는 스프링).
    moveIndicatorTo: function (spring, targetEl, mode) {
      var container = this.$refs.scrollEl;
      if (!spring || !container || !targetEl) return;
      var cRect = container.getBoundingClientRect();
      var tRect = targetEl.getBoundingClientRect();
      spring.setTarget({
        left: tRect.left - cRect.left + container.scrollLeft,
        top: tRect.top - cRect.top + container.scrollTop,
        width: tRect.width,
        height: tRect.height,
      }, mode);
    },
    // GNB 전체에서 선택 상태는 항상 하나만 — 메뉴를 고르면 게임 선택은 풀리고, 반대도 마찬가지
    // 클릭은 항상 그 항목을 호버한 상태에서 일어나므로, 액티브 인디케이터를
    // 호버와 같은 느린 스프링으로 이전 위치에서 슬라이딩시키지 않고 빠른
    // "스냅" 스프링으로 확정 — 0ms 즉시 점프는 오히려 "인터랙션이 안 먹은"
    // 느낌이라 안 되고, 그렇다고 호버만큼 느긋하게 흐르면 손맛이 없어서
    // 빠르고 오버슈트 없는 별도 스프링을 씀(GNB_SNAP_STIFFNESS/DAMPING).
    selectMenu: function (item) {
      // 메뉴마다 실제 페이지(HTML 문서)가 따로 있으므로, 다른 메뉴를
      // 고르면 그 문서로 이동. 지금 보고 있는 페이지를 다시 누른
      // 경우에만 이동 없이 선택 상태만 갱신.
      if (item.pageUrl && gnbInferActiveMenuId() !== item.id) {
        location.href = gnbFreshUrl(item.pageUrl);
        return;
      }
      this.selectedId = item.id;
      this.selectedGameId = null;
      this.hideHoverIndicator();
      this.moveActiveIndicator('snap');
    },
    selectGame: function (game) {
      if (this._justDragged) { this._justDragged = false; return; }
      // 메뉴 항목처럼 게임도 각자 상세 페이지(game-detail.html?id=...)로
      // 이동 — 지금 보고 있는 바로 그 게임을 다시 누른 경우에만 이동 없이
      // 선택 상태만 갱신(같은 페이지 리로드 방지).
      if (gnbCurrentGameIdFromUrl() !== game.id) {
        location.href = gnbFreshUrl('game-detail.html?id=' + encodeURIComponent(game.id));
        return;
      }
      this.selectedGameId = game.id;
      this.selectedId = null;
      this.hideHoverIndicator();
      this.moveActiveIndicator('snap');
    },
    // 클릭해서 선택되는 순간 마우스는 아직 그 항목 위에 있는 채라 호버
    // 인디케이터가 남아있는데, 선택 인디케이터가 같은 자리로 오면서 잠깐
    // 겹쳐 보이는 문제 방지 — 선택 시 호버 인디케이터를 바로 치움.
    hideHoverIndicator: function () {
      clearTimeout(this._hoverLeaveTimer);
      this._hoverSpring.hide();
      // 이걸 안 하면: 클릭 직후 마우스가 (이제 선택된) 그 항목을 벗어나 다른
      // 항목으로 갈 때, "호버가 여전히 보이는 중"이라고 착각해서 스프링
      // 슬라이딩을 시도함 — 그런데 실제 위치는 방금 선택된 자리(active
      // 인디케이터와 같은 자리)에 멈춰있던 상태라, 거기서부터 슬라이딩을
      // 시작하는 첫 프레임에 또 겹쳐 보임.
      this._hoverVisible = false;
    },
    // 선택 인디케이터를 현재 선택된 항목(.is-selected) 위치로 이동 — DOM이
    // 갱신된 다음 프레임에 위치를 읽어야 하므로 $nextTick으로 한 틱 미룸.
    moveActiveIndicator: function (mode) {
      var self = this;
      this.$nextTick(function () {
        var container = self.$refs.scrollEl;
        var el = container && container.querySelector('.menu-item.is-selected, .game-group__list.is-selected');
        if (!el) { self._activeSpring && self._activeSpring.hide(); return; }
        self.moveIndicatorTo(self._activeSpring, el, mode);
        self._activeSpring.show();
      });
    },
    // 호버 인디케이터 노출: mouseenter 시 대기 중이던 50ms 소멸 타이머를 취소.
    // ※ 슬라이딩(스프링)은 "이미 보이는 상태에서 다른 항목으로 옮겨갈 때"만
    // 적용하고, "숨겨져 있다가 다시 나타날 때"는 슬라이딩 없이 그 자리에 바로
    // 나타나야 함(Figma 가이드의 "조건부 렌더링, entrance 애니메이션 없음"과
    // 동일한 원리) — 안 그러면 숨어있던 위치(예전 목표 자리, 혹은 선택된 항목
    // 자리)에서 잠깐 보였다가 슬라이딩해오는 것처럼 보여서, 그 자리에 있던
    // 다른 인디케이터(선택 등)와 한 프레임 겹쳐 보이는 버그가 생김.
    // 이미 선택된(active) 항목 위에서는 호버 인디케이터를 아예 띄우지 않음 —
    // 두 인디케이터 배경이 같은 자리에 겹쳐 그려져 색이 진해 보이는 문제 방지.
    handleHoverEnter: function (targetEl) {
      clearTimeout(this._hoverLeaveTimer);
      if (targetEl.classList.contains('is-selected')) {
        this._hoverSpring.hide();
        this._hoverVisible = false;
        return;
      }
      this.moveIndicatorTo(this._hoverSpring, targetEl, this._hoverVisible ? undefined : 'instant');
      this._hoverSpring.show();
      this._hoverVisible = true;
    },
    // 누르고 있는 동안 호버 배경을 pressed 값으로 (메뉴·게임 리스트 공통).
    // 이미 선택된 항목은 호버 인디케이터가 없어서 선택 배경 그대로다.
    setPressed: function (on) {
      var el = this.$refs.hoverIndicator;
      if (el) el.classList.toggle('is-pressed', !!on);
    },
    handleHoverLeave: function () {
      var self = this;
      this.setPressed(false);
      this._hoverLeaveTimer = setTimeout(function () {
        self._hoverSpring.hide();
        self._hoverVisible = false;
      }, 50);
    },
    handleMenuMouseEnter: function (e) {
      this.handleHoverEnter(e.currentTarget);
    },
    // 이름이 말줄임(ellipsis) 처리된 경우에만 툴팁 노출 (Figma: "해당 리스트 마우스 호버 시 툴팁 노출")
    // 컨텍스트 메뉴가 떠 있는 동안은 호버 인디케이터/툴팁 전부 비활성 — 메뉴 버튼
    // 쪽으로 마우스가 이동하면서 지나치는 다른 행이 반응하면 안 됨.
    handleListMouseEnter: function (e, game) {
      if (this.contextMenu.visible || this.dragging) return;
      var li = e.currentTarget;
      this.handleHoverEnter(li);
      var nameEl = li.querySelector('.game-group__list-name');
      if (nameEl && nameEl.scrollWidth > nameEl.clientWidth) {
        // 툴팁은 화면 기준(fixed) 좌표 — 스크롤 영역(.gnb-menu) 안에 absolute로
        // 두면 그 overflow에 그림자가 잘린다
        var nameRect = nameEl.getBoundingClientRect();
        this.hoveredGameId = game.id;
        this.tooltipLeft = nameRect.left;
        this.tooltipWidth = nameRect.width;
        this.tooltipTop = nameRect.bottom + 2; // 텍스트 라벨 바닥 + 2px
      }
    },
    handleListMouseLeave: function () {
      this.hoveredGameId = null;
      this.badgeTip = null;
      this.handleHoverLeave();
    },
    // 뱃지 툴팁은 뱃지 중앙에 맞추되 행 밖으로 나가면 행 끝에 붙인다 (iconTipPlace).
    // 폭은 문구 길이(다국어 포함)에 따라 달라서, 일단 숨긴 채 그려 실제 폭을
    // 잰 다음 자리를 정한다.
    showBadgeTip: function (e, game, badge) {
      if (this.contextMenu.visible || this.dragging) return;
      var badgeEl = e.currentTarget;
      var li = badgeEl.closest('.game-group__list');
      var self = this;
      this.badgeTip = {
        gameId: game.id,
        text: GNB_BADGE_TOOLTIP[badge],
        left: 0,
        right: null,
        top: li.getBoundingClientRect().bottom - 4, // 꼬리 4px가 행 안쪽, 몸통은 행 바닥부터 (화면 기준)
        tailLeft: 0,
        tailRight: null,
        measuring: true,
      };
      this.$nextTick(function () {
        var tip = li.querySelector('.game-group__badge-tooltip');
        if (!tip || !self.badgeTip || self.badgeTip.gameId !== game.id) return;
        iconTipPlace(self.badgeTip, tip, badgeEl.getBoundingClientRect(), li.getBoundingClientRect());
      });
    },
    iconTipStyle: iconTipStyle,
    iconTipTailStyle: iconTipTailStyle,
    hideBadgeTip: function () {
      this.badgeTip = null;
    },
    // 다운로드 진행 표시 — 켠 시각(proto.downloadStartedAt)을 시작으로 한 download-sim 상태를 따라간다.
    // 페이지를 옮겨 GNB가 새로 떠도 시작부터 지난 만큼 다시 계산하니 처음부터 다시 돌지 않고 이어진다.
    syncDownloadQueue: function () {
      this._dlTimers = (this._dlTimers || []).filter(function (id) { clearTimeout(id); return false; });
      clearTimeout(this._dlHoldTimer);
      if (this._dlSim) { this._dlSim.unsubscribe(this._onDlTick); this._dlSim = null; }
      this.dlPulse = null;
      var started = this.proto.downloadStartedAt;
      if (!this.proto.download || !started || typeof downloadSimFor !== 'function') { this.dlLayers = []; return; }
      this._dlSim = downloadSimFor(started, downloadErrorAt(this.proto));
      var info = this._dlSim.info();
      this._dlSeen = info.doneCount;           // 들어오기 전에 끝난 항목은 체크를 다시 보여 주지 않는다
      this._dlSeenErr = info.errorCount;       // 에러도 마찬가지
      this._dlFinalShown = info.finished;      // 이미 다 끝났으면 아무것도 안 띄움
      this._dlHoldUntil = 0;
      var self = this;
      // 다운로드 페이지 숫자가 바뀌는 순간(설치 한 걸음 = 2틱)에만 바꾼다 — 사이드바 진행률 = 페이지 진행률 (사용자 11-16)
      this._onDlTick = function (sim) { if (sim.state.tick % DOWNLOAD_RUN.stepTicks === 0) self.applyDownloadBadge(false); };
      this._dlSim.subscribe(this._onDlTick);
      this.dlLayers = [];
      this.applyDownloadBadge(true);
    },
    // 지금 단계가 머무는 시간이 지났으면 다음 단계로 — 지금 레이어는 위로 빠지고 새 것이 아래에서 올라온다.
    // 표시할 게 없어지면(마지막 체크 뒤) 제자리에서 투명도만 줄이며 사라진다.
    applyDownloadBadge: function (instant) {
      var sim = this._dlSim, self = this;
      if (!sim) return;
      var now = Date.now();
      if (now < this._dlHoldUntil - 100) return; // 머무는 동안은 그대로 — 끝나는 걸음 경계에서 다시 불린다
      var info = sim.info();
      var top = this.dlLayers.filter(function (l) { return l.phase !== 'out' && l.phase !== 'fade'; }).slice(-1)[0];
      var want = null, hold = GNB_DOWNLOAD_STEP;
      if (info.doneCount > this._dlSeen) {                 // 항목이 끝났다 — 완료 체크 (마지막 항목도 먼저 체크, 사용자 11-16)
        this._dlSeen = info.doneCount;
        want = { kind: 'check', value: null };
        // 실패 항목이 남은 채 끝나면 체크는 중간 체크 길이로 보여 주고 다음에 에러(!)로 남긴다
        if (info.finished && !info.errorCount) { this._dlFinalShown = true; hold = GNB_DOWNLOAD_FINAL_CHECK; } else hold = GNB_DOWNLOAD_CHECK;
      }
      // 실패한 항목이 남은 채로 끝나면 마지막은 에러(!)로 남는다 (사용자 11-16)
      else if (info.finished && info.errorCount) { want = { kind: 'error', value: null }; this._dlFinalShown = true; this._dlSeenErr = info.errorCount; }
      else if (info.errorCount > this._dlSeenErr) {       // 에러 — 잠깐(2초) ! 뒤 다시 진행 표시 (사용자 11-16)
        this._dlSeenErr = info.errorCount;
        want = { kind: 'error', value: null }; hold = GNB_DOWNLOAD_STEP; // 2초 — 다음 항목이 설치되는데 오래 떠 있으면 헷갈려서 (사용자 11-16)
      }
      else if (this._dlFinalShown) want = null; else if (!info.installing) want = { kind: 'count', value: info.remaining };
      else if (top && top.kind === 'pct') want = { kind: 'count', value: info.remaining }; // 설치 중 — 진행률 ↔ 남은 개수
      else want = { kind: 'pct', value: info.pct };
      var same = top && want && top.kind === want.kind && top.value === want.value;
      if (same || (!top && !want)) return;
      var leaving = want ? 'out' : 'fade';
      this.dlLayers.forEach(function (l) { if (l.phase !== 'out' && l.phase !== 'fade') l.phase = leaving; });
      this.dlPulse = null;
      if (want) {
        this._dlKey = (this._dlKey || 0) + 1;
        this.dlLayers.push({ key: this._dlKey, kind: want.kind, value: want.value, phase: instant ? 'static' : 'in' });
        if (want.kind === 'check') this.showDownloadPulse(instant ? 0 : GNB_DOWNLOAD_SLIDE, hold !== GNB_DOWNLOAD_FINAL_CHECK);
        // 머무는 시간은 걸음 경계(2초)에 맞춰 올림 — 중간 체크 5초 → 6초. 큐가 끝나 걸음이 멈춘 뒤를 위해 타이머도 둔다
        var stepMs = DOWNLOAD_RUN.stepTicks * DOWNLOAD_RUN.tick;
        this._dlHoldUntil = sim.startedAt + Math.ceil((now + hold - 100 - sim.startedAt) / stepMs) * stepMs;
        clearTimeout(this._dlHoldTimer);
        if (sim.isOver() || info.finished) {
          this._dlHoldTimer = setTimeout(function () { self.applyDownloadBadge(false); }, this._dlHoldUntil - now + 20);
        }
      }
      this._dlTimers.push(setTimeout(function () {
        self.dlLayers = self.dlLayers.filter(function (l) { return l.phase !== 'out' && l.phase !== 'fade'; });
      }, GNB_DOWNLOAD_SLIDE + 40));
    },
    // 체크가 다 올라온 뒤(delay) 그 자리에 링을 띄운다 — 위치는 체크 원의 화면 좌표
    showDownloadPulse: function (delay, mid) {
      var self = this;
      this._dlTimers.push(setTimeout(function () {
        var circle = self.$el.querySelector('.download-queue__check-circle');
        if (!circle) return;
        var r = circle.getBoundingClientRect();
        self._dlKey += 1;
        self.dlPulse = { key: self._dlKey, left: r.left, top: r.top, mid: !!mid };
      }, delay));
    },
    // 보기 옵션 "즐겨찾기"를 끄면 즐겨찾기가 하나도 없는 상태 — 그룹 제목만 남는다
    groupGames: function (group) {
      return group.id === 'favorites' && !this.proto.favorites ? [] : group.games;
    },
    groupCount: function (group) {
      return group.id === 'favorites' && !this.proto.favorites ? 0 : group.count;
    },
    // 대부분의 1뎁스 메뉴 항목은 "component/GNB/menu/basic" 심볼이지만
    // 다운로드 관리 항목만 Figma에서 별도 심볼("download_manage")을 씀
    menuItemSymbol: function (item) {
      return item.symbol || 'component/GNB/menu/basic';
    },
    // group.collapsed을 직접 mutate하는 대신 id로 관리 —
    // gameGroups가 모듈 스코프의 공유 배열(GNB_GAME_GROUPS)이라
    // 중첩 속성을 직접 바꾸면 프로덕션 빌드에서 리렌더가 누락되는
    // 경우가 있어(dev 빌드에서는 재현 안 됨) 이 방식으로 회피.
    isCollapsed: function (group) {
      return !!this.collapsedGroups[group.id];
    },
    toggleGroup: function (group) {
      this.collapsedGroups[group.id] = !this.collapsedGroups[group.id];
      gnbSaveCollapsed(this.collapsedGroups);
      this.$nextTick(this.updateThumb);
      // 접기/펼치기로 선택된 항목이 사라지거나 위치가 크게 바뀔 수 있어
      // 스프링 없이 즉시 재배치(또는 대상이 없으면 인디케이터 숨김)
      this.moveActiveIndicator('instant');
    },
    updateThumb: function () {
      var scrollEl = this.$refs.scrollEl;
      var track = this.$refs.track;
      if (!scrollEl || !track) return;
      var contentHeight = scrollEl.scrollHeight;
      var visibleHeight = scrollEl.clientHeight;
      if (contentHeight <= visibleHeight) {
        track.style.display = 'none';
        return;
      }
      track.style.display = 'block';
      var trackHeight = track.clientHeight;
      var h = Math.max((visibleHeight / contentHeight) * trackHeight, 24);
      var maxTop = trackHeight - h;
      var ratio = scrollEl.scrollTop / (contentHeight - visibleHeight);
      this.thumbHeight = h;
      this.thumbTop = maxTop * ratio;
    },
    handleGnbScroll: function () {
      var scrollEl = this.$refs.scrollEl;
      if (!scrollEl) return;
      // 툴팁은 화면 기준 고정 위치라 목록이 움직이면 행과 어긋난다 — 스크롤 중엔 닫는다
      this.hoveredGameId = null;
      this.badgeTip = null;
      this.dlPulse = null;
      // 탑 버튼은 "40px 스크롤되면"이 아니라, 상단 메뉴 6개(.menu-group)가
      // 완전히 가려지는 시점(그 바닥이 스크롤 영역 상단을 지나는 순간) 노출
      var menuGroupEl = scrollEl.querySelector('.menu-group');
      var threshold = menuGroupEl
        ? menuGroupEl.getBoundingClientRect().bottom - scrollEl.getBoundingClientRect().top + scrollEl.scrollTop
        : 40;
      this.showTopBtn = scrollEl.scrollTop >= threshold;
      this.updateThumb();
      // 컨텍스트 메뉴가 떠 있는 동안 스크롤하면 따라가지 않고 그냥 닫힘
      if (this.contextMenu.visible) this.closeContextMenu();
    },
    scrollToTop: function () {
      var scrollEl = this.$refs.scrollEl;
      if (scrollEl) scrollEl.scrollTo({ top: 0, behavior: 'smooth' });
    },
    handleDocumentMouseMove: function (e) {
      var el = this.$refs.gnbEl;
      if (!el) return;
      var r = el.getBoundingClientRect();
      this.showScrollbar = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    },
    handleDocumentMouseLeave: function () {
      // 이 페이지가 iframe으로 삽입된 경우 커서가 iframe 밖으로 나가면
      // mousemove가 더 안 들어와 스크롤바가 마지막 상태에 멈추는 문제 방지
      this.showScrollbar = false;
    },

    // ── 우클릭 컨텍스트 메뉴 (Figma Make 레퍼런스 재현) ──────────
    openGameContextMenu: function (e, game, group) {
      this.contextMenu = { visible: true, x: e.clientX, y: e.clientY, game: game, isFavorite: group.id === 'favorites' };
      // 우클릭한 행 자신의 호버 인디케이터/툴팁도 치움 — is-context-open 배경과
      // 겹쳐서 진해 보이는 것 방지, 그리고 메뉴가 뜬 동안은 호버 표시 자체를 안 함
      clearTimeout(this._hoverLeaveTimer);
      this._hoverSpring.hide();
      this._hoverVisible = false;
      this.hoveredGameId = null;
      var self = this;
      this.$nextTick(function () {
        var menuEl = self.$refs.contextMenuEl;
        // 사이드바 "컨테이너" = nav 전체(240폭, 패딩 포함) 기준 — 좌우 여백
        // 16은 거기서부터 고정 (리스트 컨텐츠 영역 기준 아님).
        var containerEl = self.$refs.gnbEl;
        if (!menuEl || !containerEl) return;
        var margin = 16;
        var containerRect = containerEl.getBoundingClientRect();
        var menuRect = menuEl.getBoundingClientRect();
        var minX = containerRect.left + margin;
        var maxX = containerRect.right - margin - menuRect.width;
        self.contextMenu.x = Math.max(minX, Math.min(e.clientX, maxX));
      });
    },
    closeContextMenu: function () {
      this.contextMenu.visible = false;
    },
    contextMenuAction: function () {
      if (this.contextMenu.isFavorite) this.removeFromFavorites(this.contextMenu.game);
      else this.addToFavorites(this.contextMenu.game);
      this.closeContextMenu();
    },
    addToFavorites: function (game) {
      var favGroup = this.gameGroups.find(function (g) { return g.id === 'favorites'; });
      if (!favGroup) return;
      var favId = 'fav-' + game.id;
      if (favGroup.games.some(function (g) { return g.id === favId; })) return; // 이미 즐겨찾기에 있음
      favGroup.games.unshift({ id: favId, game: game.game, name: game.name, thumb: game.thumb, badges: game.badges });
      favGroup.count = favGroup.games.length;
      gnbSaveFavorites();
    },
    removeFromFavorites: function (game) {
      var favGroup = this.gameGroups.find(function (g) { return g.id === 'favorites'; });
      if (!favGroup) return;
      favGroup.games = favGroup.games.filter(function (g) { return g.id !== game.id; });
      favGroup.count = favGroup.games.length;
      gnbSaveFavorites();
    },

    // ── 즐겨찾기 롱프레스 드래그 순서변경 ────────────────────────
    // 일반 드래그(누르자마자 이동)는 순서변경을 발동하지 않음 — 실제
    // Figma Make 레퍼런스도 꾹 누르고 있어야만 드래그가 활성화됨.
    // 짧게 움직이면(클릭/스크롤 의도) 타이머를 취소해 오동작을 막는다.
    onFavoriteMouseDown: function (e, group, index) {
      if (group.id !== 'favorites' || e.button !== 0) return;
      var self = this;
      var startX = e.clientX, startY = e.clientY;
      var rowEl = e.currentTarget;
      clearTimeout(this._longPressTimer);

      function cleanup() {
        clearTimeout(self._longPressTimer);
        document.removeEventListener('mouseup', onEarlyUp);
        document.removeEventListener('mousemove', onEarlyMove);
      }
      function onEarlyUp() { cleanup(); }
      function onEarlyMove(ev) {
        if (Math.abs(ev.clientX - startX) > 6 || Math.abs(ev.clientY - startY) > 6) cleanup();
      }
      document.addEventListener('mouseup', onEarlyUp);
      document.addEventListener('mousemove', onEarlyMove);

      this._longPressTimer = setTimeout(function () {
        document.removeEventListener('mouseup', onEarlyUp);
        document.removeEventListener('mousemove', onEarlyMove);
        self.beginFavoriteDrag(group, index, rowEl, startX, startY);
      }, 450);
    },
    // 드래그 중엔 배열을 바로 바꾸지 않음 — 원래 자리엔 30% 투명도 +
    // 점선 테두리 "고스트"만 남기고(Figma: 기존 위치), 실제 항목은 커서를
    // 따라다니는 별도 플로팅 프리뷰(Figma: 타겟 컴포넌트)로 보여주다가
    // 마우스를 떼는 순간에만 한 번 splice해서 최종 순서를 확정한다.
    beginFavoriteDrag: function (group, index, rowEl, startX, startY) {
      var self = this;
      var rect = rowEl.getBoundingClientRect();
      this.dragging = {
        groupId: group.id,
        gameId: group.games[index].id,
        game: group.games[index],
        fromIndex: index,
        targetIndex: index,
        rawIndex: index,
        grabOffsetX: startX - rect.left,
        grabOffsetY: startY - rect.top,
        width: rect.width,
        height: rect.height,
        x: rect.left,
        y: rect.top,
        lineTop: 0,
        lineVisible: false,
        lastClientX: startX,
        lastClientY: startY,
      };
      // 순서변경 컴포넌트(고스트/프리뷰/라인)가 떠 있는 동안은 기존 항목의
      // 선택/호버/컨텍스트메뉴 상태값이 전부 비쳐 보이면 안 됨
      clearTimeout(this._hoverLeaveTimer);
      this._hoverSpring.hide();
      this._hoverVisible = false;
      this._activeSpring.hide();
      this.closeContextMenu();
      function onMove(ev) {
        self.dragging.lastClientX = ev.clientX;
        self.dragging.lastClientY = ev.clientY;
        self.handleFavoriteDragMove(ev, group);
      }
      function onUp() {
        document.removeEventListener('mousemove', onMove);
        document.removeEventListener('mouseup', onUp);
        cancelAnimationFrame(self._autoScrollRaf);
        var d = self.dragging;
        if (d && d.targetIndex !== d.fromIndex) {
          var moved = group.games.splice(d.fromIndex, 1)[0];
          group.games.splice(d.targetIndex, 0, moved);
          gnbSaveFavorites();
        }
        self.dragging = null;
        self.moveActiveIndicator('instant');
        // mouseup 뒤에 브라우저가 같은 자리에서 click 이벤트를 한 번 더
        // 쏘는데, 전엔 selectGame이 로컬 선택 상태만 바꿔서 티가 안 났지만
        // 이제 selectGame이 실제 페이지 이동이라 드래그 직후 원치 않는
        // 상세 페이지 이동이 발생함 — 그 트레일링 click 한 번만 무시.
        self._justDragged = true;
      }
      document.addEventListener('mousemove', onMove);
      document.addEventListener('mouseup', onUp);
      // 드래그 중 리스트 스크롤 영역 위/아래 끝 근처에 머무르면 마우스가
      // 멈춰있어도 계속 자동 스크롤 — 커서 움직임 없이도 매 프레임 체크해야
      // 해서 mousemove가 아니라 rAF 루프로 돌림
      (function autoScrollTick() {
        if (!self.dragging) return;
        self.runFavoriteAutoScroll(group);
        self._autoScrollRaf = requestAnimationFrame(autoScrollTick);
      })();
    },
    runFavoriteAutoScroll: function (group) {
      var scrollEl = this.$refs.scrollEl;
      if (!scrollEl || !this.dragging) return;
      var rect = scrollEl.getBoundingClientRect();
      // 너무 빠르면 드롭 표시선이 행 사이를 한 프레임에 여러 칸씩 건너뛰면서
      // 잔상처럼 여러 개로 보이는 문제가 있어 속도를 전체적으로 낮춤
      var edge = 64, maxSpeed = 7;
      // 아래쪽 기준점은 스크롤 영역 바닥이 아니라 탑 버튼 상단 — 탑 버튼의
      // 80px 예약 영역 자체가 edge(64px)보다 넓어서, scrollEl 바닥 기준으로
      // 하면 트리거 구간이 통째로 "프리뷰가 더 못 내려가는" 클램프 구간과
      // 겹쳐버려 프리뷰가 바로 멈춰버리고 표시선만 계속 움직이는 문제가 있었음.
      var navEl = this.$refs.gnbEl;
      var topBtnEl = navEl && navEl.querySelector('.gnb-top-btn');
      var bottomBound = topBtnEl ? topBtnEl.getBoundingClientRect().top : rect.bottom;
      var y = this.dragging.lastClientY;
      var dir = 0, dist = 0;
      if (y < rect.top + edge) { dir = -1; dist = (rect.top + edge) - y; }
      else if (y > bottomBound - edge) { dir = 1; dist = y - (bottomBound - edge); }
      if (dir === 0) return;
      var speed = Math.min(maxSpeed, 1.5 + dist * 0.1);
      var prevTop = scrollEl.scrollTop;
      scrollEl.scrollTop += dir * speed;
      var delta = scrollEl.scrollTop - prevTop;
      if (delta !== 0) {
        this.handleFavoriteDragMove({ clientX: this.dragging.lastClientX, clientY: this.dragging.lastClientY }, group, delta);
      }
    },
    // scrollDelta가 있으면(자동 스크롤 중 호출) 커서 좌표 대신 "스크롤된
    // 만큼만" 프리뷰를 이동시켜 드롭 표시선(실제 행 위치 기준이라 스크롤과
    // 같은 속도로 움직임)과 정확히 같은 속도로 맞춤 — 커서 기준으로 다시
    // 계산하면 커서가 멈춰있는 동안 프리뷰도 멈춰 보여서 둘이 따로 노는
    // 것처럼 보이는 문제가 있었음.
    handleFavoriteDragMove: function (ev, group, scrollDelta) {
      if (!this.dragging) return;
      var groupIndex = this.gameGroups.indexOf(group);
      var listEl = this.$refs.listGroupEl && this.$refs.listGroupEl[groupIndex];
      if (!listEl) return;

      // 플로팅 프리뷰 / 드롭 표시선 공통 기준 — 사이드바 컨테이너(nav) 좌우
      // 최소 여백 16 (Figma: 컨텍스트메뉴와 동일한 규칙)
      var navEl = this.$refs.gnbEl;
      var margin = 16;
      var navRect = navEl ? navEl.getBoundingClientRect() : null;
      var listRect = listEl.getBoundingClientRect();
      var x = ev.clientX - this.dragging.grabOffsetX;
      var y = typeof scrollDelta === 'number'
        ? this.dragging.y + scrollDelta
        : ev.clientY - this.dragging.grabOffsetY;
      if (navRect) {
        var minX = navRect.left + margin;
        var maxX = navRect.right - margin - this.dragging.width;
        x = Math.max(minX, Math.min(x, maxX));
      }
      // 순서변경 컴포넌트가 이 그룹(즐겨찾기)의 리스트 영역 밖(제목 위/다음
      // 섹션 아래)으로 넘어가지 않게, 그리고 탑 버튼(.gnb-top-btn, 하단
      // 고정 오버레이) 영역도 침범하지 않게 세로로 클램프 — z-index로
      // 가리는 대신 애초에 그 자리에 못 들어가게 위치 자체를 막음
      var minY = listRect.top;
      var maxY = listRect.bottom - this.dragging.height;
      var topBtnEl = navEl && navEl.querySelector('.gnb-top-btn');
      if (topBtnEl) {
        var topBtnTop = topBtnEl.getBoundingClientRect().top;
        maxY = Math.min(maxY, topBtnTop - this.dragging.height);
      }
      y = Math.max(minY, Math.min(y, maxY));
      this.dragging.x = x;
      this.dragging.y = y;

      // 드롭 위치 계산 — (화면상 커서 위치가 아니라) 방금 클램프까지 끝낸
      // 프리뷰 자신의 세로 중심을 기준으로 어느 행의 중간선을 지났는지
      // 비교. 커서(ev.clientY) 기준으로 하면 프리뷰가 탑 버튼 클램프에
      // 걸려 멈춘 뒤에도 표시선만 계속 움직여서 둘이 따로 노는 것처럼
      // 보였음 — 프리뷰 기준으로 통일해서 항상 같은 속도로 움직이게 함.
      var refY = y + this.dragging.height / 2;
      var items = listEl.children;
      var rawIndex = items.length;
      for (var i = 0; i < items.length; i++) {
        var rect = items[i].getBoundingClientRect();
        if (refY < rect.top + rect.height / 2) { rawIndex = i; break; }
      }
      var fromIndex = this.dragging.fromIndex;
      this.dragging.rawIndex = rawIndex;
      this.dragging.targetIndex = rawIndex > fromIndex ? rawIndex - 1 : rawIndex;

      // 드롭 표시선(2px 흰 라인, position:fixed라 뷰포트 좌표 그대로 씀) —
      // rawIndex번째 행 바로 위(끝이면 마지막 행 아래). 좌우는 리스트
      // 컨텐츠 폭이 아니라 사이드바 컨테이너 기준 여백 16 (위 플로팅
      // 프리뷰와 동일한 규칙).
      var lineTop;
      if (rawIndex >= items.length) {
        var lastRect = items[items.length - 1].getBoundingClientRect();
        lineTop = lastRect.bottom + 1;
      } else {
        var targetRect = items[rawIndex].getBoundingClientRect();
        lineTop = targetRect.top - 1;
      }
      this.dragging.lineTop = lineTop;
      if (navRect) {
        this.dragging.lineLeft = navRect.left + margin;
        this.dragging.lineWidth = navRect.width - margin * 2;
      } else {
        this.dragging.lineLeft = listRect.left;
        this.dragging.lineWidth = listRect.width;
      }
      this.dragging.lineVisible = true;
    },
  },
  mounted: function () {
    var scrollEl = this.$refs.scrollEl;
    this.paintLogoGlass();
    this.$nextTick(this.paintBadgeGlass);
    var selfG = this;
    this._logoThemeObs = new MutationObserver(function () { selfG.paintLogoGlass(); selfG.paintBadgeGlass(); });
    this._logoThemeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    this.startLoungeBadgeRoll();
    if (scrollEl) scrollEl.addEventListener('scroll', this.handleGnbScroll);
    document.addEventListener('mousemove', this.handleDocumentMouseMove);
    document.addEventListener('mouseleave', this.handleDocumentMouseLeave);
    document.addEventListener('click', this.closeContextMenu);
    // 메뉴 밖 mousedown(우클릭 포함)이면 닫는다 — 잠금 중엔 바닥 클릭이 html로 온다
    this._onCtxDown = function (e) {
      if (this.contextMenu.visible && !(this.$refs.contextMenuEl && this.$refs.contextMenuEl.contains(e.target))) this.closeContextMenu();
    }.bind(this);
    document.addEventListener('mousedown', this._onCtxDown);
    this.$watch(function () { return this.contextMenu.visible; }, function (v) { contextMenuLock('gnb', v); }, { flush: 'sync' });
    window.addEventListener('resize', this.updateThumb);
    this.updateThumb();

    this._hoverSpring = createSpringBox(this.$refs.hoverIndicator);
    // 어디서 손을 떼든 pressed는 풀린다
    this._onPressRelease = this.setPressed.bind(this, false);
    document.addEventListener('mouseup', this._onPressRelease);
    this._activeSpring = createSpringBox(this.$refs.activeIndicator);
    // 최초 진입 시엔 "어디선가 날아오는" 느낌 없이 바로 기본 선택 위치(스토어)에
    // 있어야 하므로 immediate=true로 스프링 없이 즉시 배치.
    this.moveActiveIndicator('instant');
    var self = this;
    this._onIndicatorResize = function () { self.moveActiveIndicator('instant'); };
    window.addEventListener('resize', this._onIndicatorResize);

    // 보기 옵션이 바뀌면 메뉴/목록 높이가 달라지므로 인디케이터·스크롤바를 다시 맞춘다
    this.syncDownloadQueue();
    protoSettingsSubscribe(function (s) {
      var dlChanged = s.download !== self.proto.download || s.downloadStartedAt !== self.proto.downloadStartedAt || s.downloadError !== self.proto.downloadError || s.downloadErrorAt !== self.proto.downloadErrorAt;
      var logoChanged = s.animatedLogo !== self.proto.animatedLogo;
      self.proto = s;
      if (dlChanged) self.syncDownloadQueue();
      if (logoChanged) self.$nextTick(function () {
        var el = self.$refs.logoEl;
        if (self._logo) { cancelAnimationFrame(self._logo.raf); self._logo = null; }
        if (el) { el.style.transform = ''; el.classList.remove('is-lit'); }
        if (s.animatedLogo) self.paintLogoGlass();
      });
      self.$nextTick(function () {
        self.paintBadgeGlass(); // 메뉴 강조 바뀌면 뱃지가 새로 그려질 수 있음
        self.moveActiveIndicator('instant');
        self.updateThumb();
      });
    });

    this._resizeObserver = new MutationObserver(function () { self.updateThumb(); });
    if (scrollEl) {
      this._resizeObserver.observe(scrollEl, {
        childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style'],
      });
    }
  },
  unmounted: function () {
    clearInterval(this._loungeBadgeTimer);
    if (this._logoThemeObs) this._logoThemeObs.disconnect();
    document.removeEventListener('mouseup', this._onPressRelease);
    (this._dlTimers || []).forEach(function (id) { clearTimeout(id); });
    if (this._dlSim) this._dlSim.unsubscribe(this._onDlTick);
    clearTimeout(this._dlHoldTimer);
    var scrollEl = this.$refs.scrollEl;
    if (scrollEl) scrollEl.removeEventListener('scroll', this.handleGnbScroll);
    document.removeEventListener('mousemove', this.handleDocumentMouseMove);
    document.removeEventListener('mouseleave', this.handleDocumentMouseLeave);
    document.removeEventListener('click', this.closeContextMenu);
    document.removeEventListener('mousedown', this._onCtxDown);
    contextMenuLock('gnb', false);
    window.removeEventListener('resize', this.updateThumb);
    if (this._onIndicatorResize) window.removeEventListener('resize', this._onIndicatorResize);
    clearTimeout(this._hoverLeaveTimer);
    clearTimeout(this._longPressTimer);
    if (this._logo && this._logo.raf) cancelAnimationFrame(this._logo.raf);
    if (this._resizeObserver) this._resizeObserver.disconnect();
  },
  template:
    '<nav ref="gnbEl" class="gnb" aria-label="주요 메뉴" data-name="layout/GNB">' +
      '<header class="gnb-header" data-name="component/GNB/header">' +
        // 12-10 S 로고 리퀴드 글라스(사용자 "liquidglass.onemorethink.dev 버튼의 컬러 · 블러 · 빛 블루 오렌지 · 클릭 출렁임 참고, 로고 사이즈 유지, S 모양만 시스템에서"):
        // S = Figma 클라이언트 Library img/logo/stove(32, 원 안에 S가 뚫린 벡터)에서 S 부분 패스만. 직전: stove_dark/light.png 이미지 2장
        '<button ref="logoEl" class="gnb-logo" :class="{ \'gnb-logo--flat\': !proto.animatedLogo }" type="button" aria-label="스토어 홈" @click="selectMenu(menuItems[0])"' +
          ' @pointerenter="logoSpring(\'hover\', $event)" @pointerleave="logoSpring(\'rest\', $event)" @pointerdown="logoSpring(\'press\', $event)" @pointerup="logoSpring(\'release\', $event)" @pointermove="logoLight($event)" data-name="img/logo/stove">' +
          // 12-10 GNB 설정 '애니메이션 로고' 끄면 원래 플랫 로고(이미지 2장, 다크/라이트) — 3d6d938 직전 마크업 그대로
          '<template v-if="!proto.animatedLogo"><img class="logo-dark" src="assets/logo/stove_dark.png" alt="STOVE" /><img class="logo-light" src="assets/logo/stove_light.png" alt="STOVE" /></template><template v-else>' +
          '<canvas ref="logoGlass" class="gnb-logo__glass" aria-hidden="true"></canvas>' +
          '<span class="gnb-logo__rim" aria-hidden="true"></span>' +
          '<span class="gnb-logo__light" aria-hidden="true"></span>' +
          // 12-14 사용자 "프로토타입도 아이콘으로" → S = 디자인시스템 아이콘 ic-v2-stove-s-fill(18px 가운데). 직전 = Library img/logo/stove에서 뺀 S 패스 인라인 SVG(36, 같은 모양)
          '<i class="gnb-logo__s ic-v2-stove-s-fill" aria-hidden="true"></i></template>' +
        '</button>' +
        '<button v-if="proto.updateBtn" class="update-badge" type="button" aria-label="업데이트" data-name="img/badge/luncher_update">' +
          '<img class="update-badge__img update-badge__img--default" src="assets/update-btn/luncher_update_enabled.png" alt="" />' +
          '<img class="update-badge__img update-badge__img--active" src="assets/update-btn/luncher_update_hover_pressed.png" alt="" />' +
        '</button>' +
      '</header>' +

      '<div ref="scrollEl" class="gnb-menu">' +
        '<div ref="hoverIndicator" class="gnb-hover-indicator" aria-hidden="true"></div>' +
        '<div ref="activeIndicator" class="gnb-active-indicator" aria-hidden="true"></div>' +
        '<div>' +
          '<ul class="menu-group" data-name="component/GNB/menu_group">' +
            '<li v-for="item in visibleMenuItems" :key="item.id" class="menu-item" :class="{ \'is-selected\': selectedId === item.id }" @click="selectMenu(item)" @mousedown.left="setPressed(true)" @mouseenter="handleMenuMouseEnter" @mouseleave="handleHoverLeave" :data-name="menuItemSymbol(item)">' +
              '<i :class="item.icon"></i>' +
              '<span class="menu-item__label stds-title8">{{ item.label }}</span>' +
              '<img v-if="item.badge === \'new\' && proto.menuNew" class="badge-new" src="assets/gnb-badge/badge-new@2x.png" alt="NEW" data-name="component/badge/menu_title" />' +
              // 메뉴 강조 > 뱃지 — 라운지 롤링 뱃지 2개 (사용자 12-08): "챌린지"(Figma img_badge_lounge 68267:393384) ↔ "퀴즈 타임"(68616:459675)
              // 3초마다 위로 한 칸(0.45초). 번개 = ic-v2-media-image-flash-on-fill, 선물상자 = ic-v2-navigation-community-event-fill(GNB 이벤트 메뉴와 같은 아이콘) Figma 벡터
              // 롤링 없이 챌린지 하나로 되돌리려면 GNB_LOUNGE_BADGES에서 quiz 항목만 지우면 됨(1개면 안 돎)
              '<span v-if="item.id === \'lounge\' && proto.menuBadge" class="badge-menu-roll" data-name="img_badge_lounge">' +
                '<span v-for="(b, bi) in loungeBadges" :key="b.key" class="badge-menu-challenge" :class="[\'badge-menu-challenge--\' + b.key, loungeBadgeState(bi)]" :aria-hidden="bi !== loungeBadgeIdx">' +
                  '<canvas class="badge-menu-challenge__glass" aria-hidden="true"></canvas>' +
                  '<span class="badge-menu-challenge__label">{{ b.label }}</span>' +
                  '<svg v-if="b.icon === \'flash\'" class="badge-menu-challenge__icon" viewBox="-5 -2 24 24" aria-hidden="true"><path fill="currentColor" d="M8.88235 1.00009C8.88235 0.552201 8.58455 0.15894 8.15343 0.0375285C7.72232 -0.0838831 7.26305 0.0961692 7.02932 0.47823L0.146967 11.7282C-0.0418469 12.0369 -0.0492193 12.4234 0.127688 12.739C0.304596 13.0546 0.638189 13.2501 1 13.2501H5.35294V19.0001C5.35294 19.4391 5.63926 19.8268 6.05886 19.9559C6.47845 20.085 6.93318 19.9253 7.17997 19.5622L14.827 8.31225C15.0353 8.00591 15.0571 7.60956 14.8838 7.2822C14.7105 6.95483 14.3704 6.75009 14 6.75009H8.88235V1.00009Z"/></svg>' +
                  '<svg v-else class="badge-menu-challenge__icon" viewBox="0 0 12 12" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" d="M1 6C1 3.23858 3.23858 1 6 1C8.76142 1 11 3.23858 11 6C11 8.76142 8.76142 11 6 11C3.23858 11 1 8.76142 1 6ZM6.5 3C6.5 2.72386 6.27614 2.5 6 2.5C5.72386 2.5 5.5 2.72386 5.5 3V6C5.5 6.17563 5.59215 6.33838 5.74275 6.42875L7.61775 7.55375C7.85454 7.69582 8.16167 7.61904 8.30375 7.38225C8.44582 7.14546 8.36904 6.83833 8.13225 6.69625L6.5 5.7169V3Z"/></svg>' +
                '</span>' +
              '</span>' +
              // 다운로드 관리 — 남은 개수(파랑) · 진행률 · 완료 체크 · 에러(빨간 !) 레이어. 데이터는 js/download-sim.js
              // 에러는 난 순간 잠깐, 실패 항목이 남은 채 끝나면 마지막에 계속 (사용자 11-16)
              '<span v-if="item.id === \'download\' && proto.download" class="download-queue">' +
                '<span v-for="layer in dlLayers" :key="layer.key" class="download-queue__layer" :class="\'is-\' + layer.phase">' +
                  '<span v-if="layer.kind === \'count\'" class="badge-download">{{ layer.value }}</span>' +
                  '<span v-else-if="layer.kind === \'error\'" class="badge-download badge-download--error" aria-label="다운로드 오류">!</span>' +
                  '<span v-else-if="layer.kind === \'pct\'" class="download-queue__pct">{{ layer.value }}%</span>' +
                  '<span v-else class="download-queue__check" aria-label="다운로드 완료">' +
                    '<span class="download-queue__check-circle">' +
                      '<svg viewBox="0 0 9 6.5" fill="none" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" d="M8.78034 0.21967C9.07324 0.512563 9.07324 0.987437 8.78034 1.28033L3.78034 6.28033C3.63262 6.42805 3.42999 6.50746 3.22123 6.49945C3.01248 6.49143 2.81653 6.39671 2.68057 6.23809L0.180571 3.32143C-0.0889955 3.00693 -0.0525743 2.53346 0.26192 2.26389C0.576414 1.99432 1.04989 2.03075 1.31946 2.34524L3.29238 4.64698L7.71968 0.21967C8.01258 -0.0732233 8.48745 -0.0732233 8.78034 0.21967Z"/></svg>' +
                    '</span>' +
                  '</span>' +
                '</span>' +
              '</span>' +
            '</li>' +
          '</ul>' +
          '<a v-if="proto.ad" class="gnb-ad" style="margin-top: var(--stds-glob-spacing-12);" role="link" data-name="img/GNB/AD">' +
            // 리소스 이름 그대로 — 원본 400 x 80(2배수)을 200 x 40으로 표시. 파일명의 공백은 %20
            '<img src="assets/pr/Client3.0_PR영역_GNB%20배너_미스테리기획전.png" alt="미스테리 기획전 · 3월 26일 할인 종료!" />' +
          '</a>' +
        '</div>' +

        '<div class="gnb-divider" data-name="element/div"></div>' +

        '<section v-for="group in gameGroups" :key="group.id" class="game-group" :class="{ \'is-collapsed\': isCollapsed(group), \'is-empty\': !groupCount(group) }">' +
          '<div class="game-group__title" data-name="component/game_group/title">' +
            '<button class="game-group__btn-left-arrow" type="button" aria-label="펼치기/접기" @click="toggleGroup(group)" data-name="component/game_group/title/btn_left_arrow">' +
              '<i class="ic-v2-control-select-arrow-down-fill"></i>' +
            '</button>' +
            '<span class="game-group__title-inner">' +
              '<span class="game-group__name stds-title8 fw-medium">{{ group.title }}</span>' +
              '<span v-if="groupCount(group)" class="badge-menu-title" data-name="component/badge/menu_title">{{ groupCount(group) }}</span>' +
            '</span>' +
          '</div>' +
          '<ul ref="listGroupEl" class="game-group__list-group" data-name="component/game_group/list_group">' +
            '<li v-for="(game, gameIndex) in groupGames(group)" :key="game.id" class="game-group__list" ' +
              ':class="{ \'is-selected\': selectedGameId === game.id, \'is-dragging\': dragging && dragging.gameId === game.id, \'is-context-open\': contextMenu.visible && contextMenu.game && contextMenu.game.id === game.id }" ' +
              '@click="selectGame(game)" @mouseenter="handleListMouseEnter($event, game)" @mouseleave="handleListMouseLeave" ' +
              '@contextmenu.prevent="openGameContextMenu($event, game, group)" @mousedown="onFavoriteMouseDown($event, group, gameIndex); if ($event.button === 0) setPressed(true)" ' +
              'data-name="component/game_group/list">' +
              '<span class="game-group__thumbnail" :style="{ backgroundImage: \'url(\' + game.thumb + \')\' }" data-name="component/thumbnail/game"></span>' +
              '<span class="game-group__list-name stds-cap1 fw-medium">{{ game.name }}</span>' +
              '<span v-if="game.badges && game.badges.length" class="game-group__badges">' +
                '<span v-for="b in game.badges" :key="b" class="badge-game-list" :class="\'badge-game-list--\' + b" data-name="component/badge/game_list" ' +
                  '@mouseenter="showBadgeTip($event, game, b)" @mouseleave="hideBadgeTip">' +
                  '<canvas v-if="badgeGlass(game)" v-badge-glass="b" class="badge-game-list__glass"></canvas><img v-else :src="badgeIcon[b]" alt="" />' +
                '</span>' +
              '</span>' +
              // 뱃지 툴팁이 떠 있는 동안에는 게임명 툴팁을 감춘다 — 둘이 겹쳐 뜨면 안 된다
              '<div v-if="hoveredGameId === game.id && !(badgeTip && badgeTip.gameId === game.id)" ' +
                'class="game-group__list-tooltip stds-cap2" :style="tooltipStyle" data-name="menu">{{ game.name }}</div>' +
              '<div v-if="badgeTip && badgeTip.gameId === game.id" class="game-group__badge-tooltip" ' +
                ':class="{ \'is-measuring\': badgeTip.measuring }" ' +
                ':style="iconTipStyle(badgeTip)" data-name="Tooltip/iconbtn">' +
                '<span class="game-group__badge-tooltip-tail" :style="iconTipTailStyle(badgeTip)"></span>' +
                '<span class="game-group__badge-tooltip-body stds-cap1 fw-medium">{{ badgeTip.text }}</span>' +
              '</div>' +
            '</li>' +
          '</ul>' +
        '</section>' +
      '</div>' +

      '<span v-if="dlPulse" :key="dlPulse.key" class="download-queue__pulse" :class="{ \'is-mid\': dlPulse.mid }" aria-hidden="true" ' +
        ':style="{ left: dlPulse.left + \'px\', top: dlPulse.top + \'px\' }"></span>' +
      '<div ref="track" class="gnb-scrollbar" :class="{ \'is-visible\': showScrollbar }" @wheel.prevent="$refs.scrollEl.scrollTop += $event.deltaY" aria-hidden="true">' +
        '<div class="gnb-scrollbar__thumb" :style="thumbStyle"></div>' +
      '</div>' +

      '<button class="gnb-top-btn" :class="{ \'is-visible\': showTopBtn }" type="button" aria-label="맨 위로" @click="scrollToTop" data-name="component/GNB/bottom">' +
        '<img class="gnb-top-btn__img gnb-top-btn__img--dark" src="assets/top-btn/TOP_dark.png" alt="" />' +
        '<img class="gnb-top-btn__img gnb-top-btn__img--light" src="assets/top-btn/TOP_light.png" alt="" />' +
      '</button>' +

      '<div v-if="contextMenu.visible" ref="contextMenuEl" class="gnb-context-menu" :class="{ \'is-blur\': proto.containerBlur }" :data-theme="blurTheme(proto.containerBlur)" :style="{ left: contextMenu.x + \'px\', top: contextMenu.y + \'px\' }" data-context-menu data-name="component/GNB/context_menu">' +
        '<button class="gnb-context-menu__item stds-cap1" type="button" @click="contextMenuAction">' +
          '{{ contextMenu.isFavorite ? \'즐겨찾기에서 제거\' : \'즐겨찾기 추가\' }}' +
        '</button>' +
      '</div>' +

      // 즐겨찾기 순서변경 드래그 중에만 노출 (Figma 4-4 GNB 즐겨찾기 순서 변경 스펙:
      // 드롭 위치 표시선 + 커서를 따라다니는 플로팅 프리뷰. 원래 자리는
      // .game-group__list.is-dragging(점선/30% 투명도)가 그대로 담당.
      '<div v-if="dragging && dragging.lineVisible" class="game-group__drop-line" ' +
        ':style="{ top: dragging.lineTop + \'px\', left: dragging.lineLeft + \'px\', width: dragging.lineWidth + \'px\' }" aria-hidden="true"></div>' +
      '<div v-if="dragging" class="game-group__drag-preview" ' +
        ':style="{ top: dragging.y + \'px\', left: dragging.x + \'px\', width: dragging.width + \'px\' }" aria-hidden="true">' +
        '<i class="ic-v2-navigation-menu-line game-group__drag-handle"></i>' +
        '<span class="game-group__thumbnail" :style="{ backgroundImage: \'url(\' + dragging.game.thumb + \')\' }"></span>' +
        '<span class="game-group__list-name stds-cap1 fw-medium">{{ dragging.game.name }}</span>' +
        '<span v-if="dragging.game.badges && dragging.game.badges.length" class="game-group__badges">' +
          '<span v-for="b in dragging.game.badges" :key="b" class="badge-game-list" :class="\'badge-game-list--\' + b">' +
            '<canvas v-if="badgeGlass(dragging.game)" v-badge-glass="b" class="badge-game-list__glass"></canvas><img v-else :src="badgeIcon[b]" alt="" />' +
          '</span>' +
        '</span>' +
      '</div>' +
    '</nav>',
};

function mountGnb(selector) {
  return Vue.createApp(GnbComponent).mount(selector);
}
