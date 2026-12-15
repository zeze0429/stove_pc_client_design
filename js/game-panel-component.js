/* =============================================================
   게임 패널 — 게임 상세 하단에 붙어 있는 실행 · 구매 바 (Figma 클라이언트_v3.1 68524:417248, 사용자 11-30)
   -------------------------------------------------------------
   스크롤 영역(.main) 바닥에 계속 붙어 있다(#game-panel-mount = position: sticky, css/game-panel.css).
   버튼 색 = 플로우: 파랑(brand-blue) 구매 후(설치 · 업데이트 · 다운로드) · 오렌지(brand-primary) 구매 전(장바구니 · 라이브러리에 추가)
     · 그린(brand-pcbang) PC방 무료 플레이.
   종류는 데이터로 정한다 —
     owned  : 스토브게임(GAME_DETAIL_DATA에 있는 게임) — 설치 버튼 + 설정. 카탈로그 badges에 'link'가 있으면 링크 ON 버튼 하나 더(로드나인)
     pcbang : 스토어게임(STORE_DETAIL_DATA) 중 카탈로그 badges에 'multiplay'(PC방 무료)가 있는 게임(지금은 고스트러너) — PC방 무료 플레이 + 설정
     cart   : 나머지 스토어게임 — 가격 + 장바구니 (지금 상세가 있는 스토어게임은 고스트러너뿐이라 화면엔 아직 안 나옴)
   썸네일 · 이름은 카탈로그(gameInfo) 그대로. 상세가 없는 게임(준비 중)엔 패널 없음.
   ============================================================= */

// 링크 ON 아이콘 = Figma component/toggle/link SVG 그대로 인라인 — 링크 그림만 currentColor(테마 글자색), 파란 알약 · ON 글자는 시안 고정색
// 디자인 테스트(11-30 사용자, 애플뮤직 하단 바처럼) = 글라스 컨테이너(.game-panel--glass) — test 게임만(GAME_DETAIL_TEST_LAYOUT.glassPanel, 사용자 11-30 "테스트 게임 항목에만").
// 나머지 게임은 시안대로 바닥에 붙은 바. false = test 게임도 전부 끔
var GAME_PANEL_GLASS = true;
var GAME_PANEL_INSTALL_SIZE = '504.64MB'; // 설치 툴팁 용량 — 시안 값(게임별 실제 용량 데이터 없음). 게임 데이터 installSize가 있으면 그 값

// 글라스 굴절 맵 — 패널 크기 그대로의 변위 지도(SVG). 빨강 = 가로, 초록 = 세로 밀기(128 = 그대로).
// 가장자리 30 안에서만(Apple Dock depth 30) 안쪽으로 당겨 뒤 그림이 렌즈처럼 휘어 보이게(애플 Liquid Glass 흉내). 크롬 계열만 적용(backdrop-filter url).
function gamePanelGlassMap(w, h) {
  var e = Math.min(30, h / 2); // 굴절 폭 = Apple Dock Glass depth 30 (4차 40 · 3차 28)
  function stops(len, ch) {
    var c = function (v) { return ch === 'r' ? 'rgb(' + v + ',0,0)' : 'rgb(0,' + v + ',0)'; };
    var a = e / len;
    return '<stop offset="0" stop-color="' + c(255) + '"/><stop offset="' + (a * 0.35) + '" stop-color="' + c(196) + '"/><stop offset="' + a + '" stop-color="' + c(128) + '"/>' +
      '<stop offset="' + (1 - a) + '" stop-color="' + c(128) + '"/><stop offset="' + (1 - a * 0.35) + '" stop-color="' + c(60) + '"/><stop offset="1" stop-color="' + c(0) + '"/>';
  }
  var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '"><defs>' +
    '<linearGradient id="x" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="' + w + '" y2="0">' + stops(w, 'r') + '</linearGradient>' +
    '<linearGradient id="y" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="' + h + '">' + stops(h, 'g') + '</linearGradient></defs>' +
    '<rect width="100%" height="100%" fill="url(#x)"/><rect width="100%" height="100%" fill="url(#y)" style="mix-blend-mode:screen"/></svg>';
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}

// (12-01) 콘텐츠 시작 자동 맞춤(gamePanelFitContents) 뺌 — 사용자 "고정으로 해줘" → css/game-detail.css --game-detail-contents-shift 10.8rem 고정. 자동 코드는 git 이력(커밋 cbbe7cc)

function gamePanelInfo(id) {
  var key = typeof gameDetailKey === 'function' ? gameDetailKey(id) : id;
  var g = typeof gameInfo === 'function' ? gameInfo(key) : null;
  if (!g) return null;
  var stove = typeof GAME_DETAIL_DATA !== 'undefined' ? GAME_DETAIL_DATA[key] : null;
  var store = (typeof STORE_DETAIL_DATA !== 'undefined' && STORE_DETAIL_DATA[key]) ||
    (typeof STORE_WEB_DETAIL_DATA !== 'undefined' && STORE_WEB_DETAIL_DATA[key]) || null; // 12-01 온스토브 재현 상세(나흘벅)도 스토어게임
  // 12-01 사용자 "스토어게임에서 장바구니 · PC방 무료 플레이는 미노출, 설치 관련만" → 스토어게임도 설치(owned).
  // 직전 = store ? (g.badges.indexOf('multiplay') >= 0 ? 'pcbang' : 'cart') — pcbang · cart 템플릿은 남겨 둠
  // 12-01 사용자 "바로구매일 때는 하단 글라스 패널 안 떠" — 온스토브 재현 상세에서 구매 전(purchased: false, 나흘벅)이면 패널 없음
  var web = typeof STORE_WEB_DETAIL_DATA !== 'undefined' ? STORE_WEB_DETAIL_DATA[key] : null;
  if (web && !web.purchased) return null;
  var type = stove || store ? 'owned' : null;
  if (!type) return null;
  return {
    type: type,
    name: g.name,
    thumb: g.thumb,
    link: !!stove && g.badges.indexOf('link') >= 0, // 링크 ON은 스토브게임만 (12-01 스토어게임 설치로 바뀌며)
    glass: GAME_PANEL_GLASS && !!((stove && stove.glassPanel) || (store && store.glassPanel)), // 12-01 스토어게임(PC방 무료 플레이 패널)도 데이터 glassPanel로 켬
    theme: (stove && stove.backgroundGradient) || null, // 게임 테마 색 — 글라스 패널 밑 그라데이션(.game-panel-fade)
    installSize: (stove && stove.installSize) || GAME_PANEL_INSTALL_SIZE,
    // 12-03 큰 버튼 상태 — 게임 데이터 panelAction('play' = 설치된 게임 → 플레이 버튼). 없으면 설치 (사용자 "로드나인은 플레이로", rodnine-test)
    action: (stove && stove.panelAction) || 'install',
    price: store && store.panelPrice ? store.panelPrice : null, // cart: { label: '쿠폰 적용가', value: '₩8,000' } — 없으면 가격 줄 숨김
  };
}

var GamePanel = {
  props: { gameId: { type: String, default: '' } },
  data: function () {
    return {
      tipOpen: true, glassW: 0, glassH: 0,
      // 12-03 설정 버튼 메뉴 — 라이브러리 게임 우클릭 메뉴와 같은 항목 · 규칙(js/game-menu-data.js, 사용자 "룰은 같은데 설정 버튼 클릭할 때도 뜸")
      gameMenu: null, // { gameId, left, top, width, depth, back, measuring }
      gameToggles: {}, // 게임 id → { autoUpdate, cloud }
      menuBlur: typeof protoSettingsRead === 'function' ? protoSettingsRead().containerBlur : false, // 보기 옵션 "컨테이너 블러" — 라이브러리 메뉴와 같이
    };
  },
  computed: {
    p: function () { return gamePanelInfo(this.gameId); },
    menuGameId: function () { return typeof gameDetailKey === 'function' ? gameDetailKey(this.gameId) : this.gameId; },
    // 그룹 — 라이브러리 화면에서만 있는 데이터(LIBRARY_STORE). 게임 상세에선 없음 → 2뎁스는 "그룹 없음" 상태
    groups: function () { return typeof LIBRARY_STORE !== 'undefined' ? LIBRARY_STORE.groups : []; },
    canCreate: function () { return true; },
    // 1뎁스 — 라이브러리 gameMenuItems와 같은 규칙: 즐겨찾기면 "즐겨찾기에서 제거", 그룹에 없으면 "그룹에서 제거" 뺌,
    //   설치 전(패널 버튼이 설치 · PC방 무료 플레이)이면 play 항목 비활성
    gameMenuItems: function () {
      var id = this.menuGameId;
      var isFav = typeof gnbIsFavorite === 'function' && gnbIsFavorite(id);
      var notInstalled = !this.p || this.p.action !== 'play'; // 큰 버튼이 설치(또는 PC방 무료 플레이)면 설치 전 게임, 플레이면 설치된 게임
      var inGroup = this.groups.some(function (g) { return g.gameIds.indexOf(id) >= 0; });
      return LIBRARY_GAME_MENU.filter(function (item) { return item.sub !== 'remove' || inGroup; }).map(function (item) {
        if (item.fav && isFav) return { label: '즐겨찾기에서 제거', fav: true };
        if (item.play && notInstalled) return Object.assign({}, item, { disabled: true });
        return item;
      });
    },
    glass: function () { return !!(this.p && this.p.glass); },
    isFav: function () { return typeof gnbIsFavorite === 'function' && gnbIsFavorite(this.menuGameId); },
    glassMap: function () { return this.glassW ? gamePanelGlassMap(this.glassW, this.glassH) : ''; },
  },
  created: function () {
    // 12-03 테스트 게임(글라스 하단 패널)은 설정 메뉴도 글라스 메뉴(라이브러리 test와 같은 스타일 — css/menu-glass.css, js/menu-glass.js)
    //   (사용자 "테스트 항목에서는 이것도 글라스 스타일로"): <html>.menu-glass-on + 메뉴 컨테이너 블러 켬, 테마는 앱 테마를 따름(라이브러리 test와 같이)
    if (this.glass) { document.documentElement.classList.add('menu-glass-on'); this.menuBlur = true; }
  },
  mounted: function () {
    var self = this;
    this._onDocDown = function (e) {
      if (!self.gameMenu) return;
      var m = self.$refs.gameMenuEl, b = self.$refs.settingBtn;
      if ((m && m.contains(e.target)) || (b && b.contains(e.target))) return;
      self.closeGameMenu();
    };
    this._onKey = function (e) { if (e.key === 'Escape' && self.gameMenu) self.closeGameMenu(); };
    this._onResize = function () { if (self.gameMenu) self.closeGameMenu(); };
    document.addEventListener('mousedown', this._onDocDown, true);
    document.addEventListener('keydown', this._onKey);
    window.addEventListener('resize', this._onResize);
    if (typeof protoSettingsSubscribe === 'function') protoSettingsSubscribe(function (st) { if (!self.glass) self.menuBlur = st.containerBlur; });
    if (!this.glass || !this.$refs.panel || typeof ResizeObserver === 'undefined') return;
    this._ro = new ResizeObserver(function () {
      var el = self.$refs.panel; if (!el) return;
      self.glassW = Math.round(el.offsetWidth); self.glassH = Math.round(el.offsetHeight);
      self.$nextTick(self.paintActionGlass); // 12-10 패널 폭이 바뀌면 큰 버튼 자리도 바뀜 → 옆 버튼 반사 다시
    });
    this.$nextTick(this.paintActionGlass);
    // 12-10 버튼 호버 · 누름 출렁임(레퍼런스 스프링) — 패널 버튼 묶음에 한 번만 걸어 둠(버튼이 다시 그려져도 됨)
    var acts = this.$refs.panel.querySelector('.game-panel__actions');
    if (acts) {
      var pick = function (e) { var b = e.target.closest && e.target.closest('.stds-button'); return b && acts.contains(b) ? b : null; };
      acts.addEventListener('pointerover', function (e) { var b = pick(e); if (b && !(e.relatedTarget && b.contains(e.relatedTarget))) self.buttonSpring(b, 'hover'); });
      acts.addEventListener('pointerout', function (e) { var b = pick(e); if (b && !(e.relatedTarget && b.contains(e.relatedTarget))) self.buttonSpring(b, 'rest'); });
      acts.addEventListener('pointerdown', function (e) { var b = pick(e); if (b) self.buttonSpring(b, 'press'); });
      acts.addEventListener('pointerup', function (e) { var b = pick(e); if (b) self.buttonSpring(b, 'release'); });
    }
    // 12-11 별(즐겨찾기) 버튼도 같은 출렁임 — 글라스 패널만(설정 버튼과 같은 스타일)
    var info = this.$refs.panel.querySelector('.game-panel__info');
    if (info) {
      var pickFav = function (e) { var b = self.glass && e.target.closest && e.target.closest('.game-panel__favorite'); return b && info.contains(b) ? b : null; };
      info.addEventListener('pointerover', function (e) { var b = pickFav(e); if (b && !(e.relatedTarget && b.contains(e.relatedTarget))) self.buttonSpring(b, 'hover'); });
      info.addEventListener('pointerout', function (e) { var b = pickFav(e); if (b && !(e.relatedTarget && b.contains(e.relatedTarget))) self.buttonSpring(b, 'rest'); });
      info.addEventListener('pointerdown', function (e) { var b = pickFav(e); if (b) self.buttonSpring(b, 'press'); });
      info.addEventListener('pointerup', function (e) { var b = pickFav(e); if (b) self.buttonSpring(b, 'release'); });
    }
    this._ro.observe(this.$refs.panel);
  },
  beforeUnmount: function () {
    if (this._ro) this._ro.disconnect();
    document.removeEventListener('mousedown', this._onDocDown, true);
    document.removeEventListener('keydown', this._onKey);
    window.removeEventListener('resize', this._onResize);
  },
  methods: {
    // ── 12-10 글라스 패널 옆 버튼(링크 · 설정) 유리 질감 + 주변 색 반사 — 사용자 "레퍼런스처럼 주변 컬러 반영되게, 질감도 같이".
    // 레퍼런스 liquid-glass(bilalgursen, MIT) engine.ts FRAGMENT의 clear 유리 계산:
    //   · 질감: 윗면 반사(.3 · .02) · 안쪽 음영(.1) · 테두리 빛(.55, 오른쪽 최대 · 반대쪽은 주변색 0.6) · 프레넬(.02) · 아래 따뜻한 빛(.08) — 로고와 같은 값
    //   · 주변 반사(MIRROR): 테두리 각 점이 바깥을 봄(reach = 높이 × 0.55, 24~96px) → 거기 있는 색(옆 큰 버튼 등)이 바탕과 다르면
    //     테두리 선 + 안쪽 띠(깊이 = 짧은 쪽 절반 × 0.58, 세기 0.7)에 그 색이 비침. 차이 × 1.8, 어두운 이웃은 0.65만큼 어둡게. 보는 자리 3곳(0.25 · 0.35 · 0.4), 부드럽게(soft = reach)
    // 버튼 바탕(흰 투명 + 패널 블러)은 CSS 그대로 두고, 그 위 canvas에 "바탕을 얼마나 어둡게 · 무슨 색을 얼마나 덮을지"만 그림(겹침 합성으로 같은 결과).
    // 패널 뒤 그림은 알 수 없어 바탕색(under)은 어두운 회색 #404040으로 둠. 굴절 · 그림자는 생략
    // 12-10 2차(사용자 "레퍼런스랑 달라, 너무 어색해" + "파란색 버튼도 같은 느낌으로"):
    //   · 큰 버튼(플레이 · 설치 · PC방 · 장바구니) = 레퍼런스 Next와 같은 tinted 유리(자기 색 유리, 테두리 쪽 바탕색 20% · 윗면 · 음영 · 림 · caustic)
    //   · 옆 버튼 반사: 레퍼런스는 버튼 간격 ~24라 테두리에 얇게만 비치는데 우리 패널은 8이라 두껍게 비침 → 간격에 맞춰 얇게
    //     (보는 거리 높이×.55 → 14px, 띠 깊이 짧은 쪽 절반×.58 → 6px, 띠 세기 .7 → .5, 부드러움 reach → 8px), 흰 투명 바탕 위 회색 음영은 절반(.1 → .05)
    //   opt(비교용): { root(.game-panel__actions), v1: true = 1차 값 }
    // 12-10 버튼 출렁임 — 레퍼런스 liquid-glass(MIT) 스프링 값 그대로(로고 logoSpring과 같은 계산): 호버 1.04 · 누름 1.08,
    //   누름 ω16 ζ0.6 / 호버 가로 ω17 ζ0.42 · 세로 ω12 ζ0.34(엇박으로 출렁) · 뗄 때 가로 +24 · 세로 −20 px/s를 버튼 높이로 나눠 한 번 차 줌. 움직임 줄이기면 바로
    buttonSpring: function (el, mode) {
      var L = el._spring || (el._spring = { x: 1, y: 1, vx: 0, vy: 0, t: 1, press: false, raf: 0, last: 0, pressed: false });
      if (mode === 'release' && !L.pressed) return;
      L.pressed = mode === 'press';
      L.press = mode === 'press';
      L.t = mode === 'rest' ? 1 : mode === 'press' ? 1.08 : 1.04;
      if (mode === 'release') { var sz = el.offsetHeight || 48; L.vx += 24 / sz; L.vy -= 20 / sz; }
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        L.x = L.y = L.t; el.style.transform = L.t === 1 ? '' : 'scale(' + L.t + ')';
        if (el._rimLight) el._rimLight.style.transform = el.style.transform;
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
        if (el._rimLight) el._rimLight.style.transform = el.style.transform; // 12-10 패널 바깥 테두리 빛 층도 같이 커짐
        L.raf = rest ? 0 : requestAnimationFrame(step);
      };
      L.raf = requestAnimationFrame(step);
    },
    paintActionGlass: function (opt) {
      opt = opt && !Array.isArray(opt) && (opt.root || opt.v1 != null || opt.whiteRim) ? opt : {};
      var panel = this.$refs && this.$refs.panel;
      if (!opt.root && (!this.glass || !panel)) return;
      var self0 = this;
      var acts = opt.root || panel.querySelector('.game-panel__actions');
      if (!acts) return;
      var dpr = Math.max(1, Math.round((window.devicePixelRatio || 1) * 100) / 100);
      function sst(a, b, x) { var t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
      function dim(k) { return Math.pow(Math.min(1, Math.max(0, k)), 1 / 2.2); }
      function colorOf(el) {
        var cs = getComputedStyle(el), m = (cs.backgroundColor.match(/[\d.]+/g) || []).map(Number);
        if (m.length >= 3 && (m.length < 4 || m[3] > 0.5)) return [m[0] / 255, m[1] / 255, m[2] / 255];
        var g = (cs.backgroundImage.match(/rgba?\(([^)]+)\)/) || [])[1];
        return g ? g.split(',').slice(0, 3).map(function (v) { return parseFloat(v) / 255; }) : null;
      }
      var UNDER = [0.23, 0.2, 0.19], BASE = 0.3; // 12-10 4차: 바탕 = 패널 실제 색(캡처 #3A3330 근처). 직전 회색 #404040(테두리가 뿌옇게 보인 원인) // 바탕(패널) · 버튼 평균 밝기 추정 — 패널 뒤 그림은 알 수 없음
      // 12-11 사용자 "설정 버튼이 레퍼런스 Clear처럼 맑게 · 파란 설치 버튼이 탁해" (라이트 스토어게임 패널): 레퍼런스 소스는 바탕(uSurface) = 부모 실제 색,
      //   유리 틴트 = 밝은 바탕이면 흰 60%. 우리는 다크 패널 값(갈색 · 0.3)만 써서 라이트에선 버튼이 회색으로 눌리고, 큰 버튼 가장자리가 갈색 쪽으로 섞여 탁했음 →
      //   라이트 패널(스토어게임 · 앱 라이트)은 바탕 = 실측 패널 색(#F1F1F1), BASE = 버튼 바탕(흰 60%)을 그 위에 겹친 밝기. 다크는 그대로
      var panelEl = acts.closest('.game-panel');
      var lightPanel = document.documentElement.getAttribute('data-theme') === 'light' && !!panelEl && panelEl.classList.contains('game-panel--page') && !panelEl.classList.contains('game-panel--dark-only'); // 12-15 다크 고정 테스트면 다크 값
      if (lightPanel) UNDER = [0.945, 0.945, 0.945];
      var btns = [].slice.call(acts.querySelectorAll('.stds-button'));
      var others = btns.map(function (b) {
        var c = colorOf(b); if (!c) return null;
        var bs = getComputedStyle(b), a = (bs.backgroundColor.match(/[\d.]+/g) || [0, 0, 0, 1]).map(Number);
        if (a.length >= 4 && a[3] < 0.5) c = UNDER.map(function (u, q) { return u + (c[q] - u) * a[3]; }); // 반투명(옆 흰 버튼) = 바탕 위에 겹친 색
        var r = b.getBoundingClientRect(), br = parseFloat(bs.borderTopLeftRadius) || 0;
        return { el: b, c: c, x: r.left + r.width / 2, y: r.top + r.height / 2, hx: r.width / 2, hy: r.height / 2, r: Math.min(br, r.width / 2, r.height / 2) };
      }).filter(Boolean);
      function rrect(px, py, o) { // 이웃 버튼까지의 부호 거리(px)
        var qx = Math.abs(px - o.x) - (o.hx - o.r), qy = Math.abs(py - o.y) - (o.hy - o.r);
        return Math.sqrt(Math.max(qx, 0) * Math.max(qx, 0) + Math.max(qy, 0) * Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - o.r;
      }
      (opt.root ? acts : panel).querySelectorAll('.game-panel__glass-canvas').forEach(function (cv) { // 12-11 패널 전체(별 버튼 포함). 직전 = 버튼 묶음 안만
        var host = cv.parentElement, hr = host.getBoundingClientRect(), w = hr.width, h = hr.height;
        if (!w || !h) return;
        var rad = Math.min(parseFloat(getComputedStyle(host).borderTopLeftRadius) || 0, w / 2, h / 2);
        var W = Math.round(w * dpr), H = Math.round(h * dpr);
        cv.width = W; cv.height = H;
        var ctx = cv.getContext('2d'), img = ctx.createImageData(W, H), D = img.data;
        // 12-10 11차(사용자 "이 상태에서 스타일은 그대로 고정하고 컬러만 반영"): 링크 · 설정 버튼은 흰 테두리 빛을 canvas에 더하지 않고,
        //   같은 자리 · 같은 세기(흰 빛 양 ÷ 0.5)를 마스크로 만들어 .game-panel__glass-light(뒤 배경을 밝히는 층)에 씌움 → 빛 색 = 배경 색.
        //   빛 층은 버튼 흰 바탕보다 먼저 그림(CSS: 버튼 바탕은 canvas로 옮김) → 흰 바탕이 아닌 패널 색을 밝힘. opt.whiteRim true = 직전(흰 빛) 비교용
        var lightEl = null, holder = !opt.root && self0.$refs && self0.$refs.btnLights;
        if (holder && (host.classList.contains('stds-button-tertiary') || host.classList.contains('game-panel__favorite'))) { // 12-11 별 버튼도
          lightEl = host._rimLight;
          if (!lightEl || lightEl.parentNode !== holder) { lightEl = document.createElement('div'); lightEl.className = 'game-panel-btn-light'; holder.appendChild(lightEl); host._rimLight = lightEl; }
          var pr = holder.getBoundingClientRect();
          lightEl.style.left = (hr.left - pr.left) + 'px'; lightEl.style.top = (hr.top - pr.top) + 'px';
          lightEl.style.width = w + 'px'; lightEl.style.height = h + 'px'; lightEl.style.borderRadius = rad + 'px';
        }
        var colorRim = !!lightEl && !opt.whiteRim;
        var LD = null, lightCv = null, lctx = null, limg = null;
        if (colorRim) { lightCv = document.createElement('canvas'); lightCv.width = W; lightCv.height = H; lctx = lightCv.getContext('2d'); limg = lctx.createImageData(W, H); LD = limg.data; }
        var DH = 120, unit = h / DH, uUnit = unit * dpr, devPx = 1 / uUnit, HY = DH / 2, HX = w / 2 / unit, R = rad / unit;
        var bevel = Math.min(DH * 0.42, R * 1.2);
        // 12-10 4차(사용자 "느낌이 너무 다른데" → "소스로 확인해"): 레퍼런스 데모 실측 · 소스 확인 결과 Clear–Save 간격 10px(우리 8과 거의 같음) → 반사 · 질감은 소스 값(1차 값)이 맞음. 2차의 얇게 줄인 값은 opt.v1 false로만
        if (lightPanel) { var hc = colorOf(host), ha = (getComputedStyle(host).backgroundColor.match(/[\d.]+/g) || [0, 0, 0, 1]).map(Number), al = ha.length >= 4 ? ha[3] : 1;
          BASE = hc ? [0, 1, 2].reduce(function (sum, q) { return sum + [0.2126, 0.7152, 0.0722][q] * (UNDER[q] + (hc[q] - UNDER[q]) * al); }, 0) : UNDER[1]; }
        var V1 = opt.v1 != null ? !!opt.v1 : true, isPlay = host.classList.contains('game-panel__play'), playC = isPlay ? colorOf(host) : null;
        var TOPR = 0.3, TOPB = 0.02, INNER = isPlay || V1 ? 0.1 : 0.05, RIM = 0.55, FRES = 0.02, CAUS = 0.08;
        var REACH = V1 ? Math.min(96, Math.max(24, h * 0.55)) : 14, DEPTH = V1 ? Math.min(w, h) / 2 * 0.58 : 6, SOFT = V1 ? REACH : 8, BAND = V1 ? 0.7 : 0.5, GAIN = 1.8, DIMN = 0.65;
        var near = others.filter(function (o) { return o.el !== host; });
        function shape(x, y) { var qx = Math.abs(x) - (HX - R), qy = Math.abs(y) - (HY - R); return Math.sqrt(Math.max(qx, 0) * Math.max(qx, 0) + Math.max(qy, 0) * Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - R; }
        function height(x, y) { var t = Math.pow(Math.min(1, Math.max(0, -shape(x, y) / bevel)), 1 / 1.4); return Math.sqrt(1 - (1 - t) * (1 - t)); }
        function around(px, py) { // 화면 좌표 한 점 주변(SOFT 폭)에 보이는 색
          var col = UNDER.slice(), k2;
          for (k2 = 0; k2 < near.length; k2++) {
            var cov = Math.min(1, Math.max(0, 0.5 - rrect(px, py, near[k2]) / SOFT));
            if (cov > 0) for (var q = 0; q < 3; q++) col[q] += (near[k2].c[q] - col[q]) * cov;
          }
          return col;
        }
        var rimW = Math.max(devPx * 1.1, 1), aa = devPx, e = 1.25, k = 0;
        var cx = hr.left + w / 2, cy = hr.top + h / 2;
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
            // 12-10 6차(사용자 "레퍼런스를 뒤집어서 비교, 하이라이트가 너무 강해"): 5차의 회전(위 전체에 림 .9)은 긴 윗변 전체가 밝아져 과함 →
            //   레퍼런스 계산식을 위아래만 뒤집음: 어둡게 하는 면 = 아랫면, 안쪽 음영 띠는 아래 쪽, 림 = 오른쪽 끝 .9(가운데 높이에서만) · 왼쪽 끝 .55 · 윗변 .2,
            //   반대쪽 반사색 = 위, 따뜻한 빛(caustic) = 위 안쪽. 직전 5차 = 위 .9 · 좌우 .2 · 아래 .3
            var top = (1 - sst(-0.05, 0.75, -ny)) * (1 - nx * 0.12) * TOPR * 0.6 + TOPB;
            var f = dim(1 - sst(bevel * -0.19, bevel * -0.024, dist) * (down + left * 0.6 + right * 0.3 + up * 0.15) * INNER * 2.2);
            f *= dim(1 - sst(bevel * -0.73, bevel * -0.13, dist) * left * INNER * 2);
            var hxr = (dist + bevel * 0.45) / (bevel * 0.26);
            f *= dim(1 - Math.exp(-hxr * hxr) * (right * 0.9 + down * 0.5 + left * 0.4 + up * 0.3) * INNER * 1.5);
            var F = f * dim(1 - top * 0.91);
            // 주변 반사: 테두리 점에서 바깥으로 본 색(화면 px 기준)
            var distPx = dist * unit, into = Math.min(1, Math.max(0, -distPx / DEPTH)), look = REACH * (1 - into);
            var rx = cx + lx * unit - dx * distPx, ry = cy + ly * unit - dy * distPx;
            var seen = [0, 0, 0], wts = [0.25, 0.35, 0.4];
            // 12-11 사용자 "비치는 모양이 버튼 모양(설정 원형)을 따라가게": 레퍼런스 소스는 한 점에서 바깥을 볼 때 테두리를 따라 양옆(±0.7 × 번짐 폭)도 같이 봄(가운데 .4 · 양옆 .3씩) —
            //   빠뜨려서 원 위 · 아래 테두리는 옆 버튼을 못 보고 정면에만 반사가 몰려 세로 덩어리처럼 보였음. 직전 = 가운데 한 곳만
            var acx = -dy * SOFT * 0.7, acy = dx * SOFT * 0.7;
            for (var s3 = 0; s3 < 3; s3++) {
              var ah = look * (0.4 + 0.3 * s3), ax = rx + dx * ah, ay = ry + dy * ah;
              var sc = around(ax, ay), sa = around(ax + acx, ay + acy), sb = around(ax - acx, ay - acy);
              for (var q1 = 0; q1 < 3; q1++) seen[q1] += (sc[q1] * 0.4 + sa[q1] * 0.3 + sb[q1] * 0.3) * wts[s3];
            }
            var diff = [0, 1, 2].map(function (q) { return (seen[q] - UNDER[q]) * GAIN; });
            var much = Math.max(Math.abs(diff[0]), Math.abs(diff[1]), Math.abs(diff[2]));
            var hue = diff.map(function (v) { return v / Math.max(much, 1e-4); }); much = Math.min(much, 1);
            var rimLine = 1 - sst(0, rimW * 1.6, Math.abs(dist + rimW * 1.8));
            var band = (1 - into) * BAND * sst(0, rimW * 1.8, -dist);
            var M = isPlay ? 0 : Math.min(Math.max(rimLine * 1, band), 1) * much; // tinted(큰 버튼)는 반사 없음(레퍼런스와 같음)
            var darkM = Math.max(0, -Math.min(hue[0], hue[1], hue[2])) * M * DIMN;
            var T = [0, 1, 2].map(function (q) { return Math.min(1, Math.max(0, UNDER[q] + hue[q])); });
            // 테두리 빛(더하기): 흰 빛, 반대쪽 · 아래는 주변색(bounce)
            var sMax = Math.max(seen[0], seen[1], seen[2]), bw = sst(0.08, 0.5, sMax);
            var fres = Math.pow(Math.min(1, Math.max(0, 1 - nz)), 6);
            var fall = Math.exp(-(ly / 30) * (ly / 30));
            var studio = right * right * fall * 0.9 + up * up * 0.2 + left * left * 0.55; // 6차: 레퍼런스 위아래 뒤집음(아래 .2 → 위 .2)
            var caus = sst(0.72, 0.98, depth) * up * CAUS, cw = [1, 0.92, 0.86]; // 6차: 뒤집어 위 안쪽
            var add = [0, 0, 0];
            for (var q2 = 0; q2 < 3; q2++) {
              var bnc = isPlay ? 1 : 1 + (seen[q2] / Math.max(sMax, 1e-3) - 1) * bw;
              var rc = 1 + (bnc - 1) * up * 0.6; rc = rc + (bnc * 0.6 - rc) * left * 0.85; // 6차: 위아래 뒤집음
              var rimAdd = rc * (rimLine * studio * RIM + fres * right * FRES);
              add[q2] = (colorRim ? 0 : rimAdd) + cw[q2] * caus;
              if (colorRim && q2 === 1) { LD[k + 3] = Math.round(Math.min(1, rimAdd / 0.5) * mask * 255); }
            }
            // 겹침 합성: 목표 = 바탕 × keep + num (keep = 어둡게 남는 비율, num = 비친 색 + 더한 빛).
            //   canvas는 "바탕 × (1 − a) + C × a"만 되므로, 바탕을 버튼 평균 밝기(BASE ≈ 0.3)로 보고 a · C를 풀어 씀(더한 빛이 큰 곳은 a를 키움)
            if (isPlay && playC) { // tinted: 결과 색을 알고 있으니(버튼 색) 그 색 위에 덮을 C · a를 바로 풂
              // 12-10 4차: 소스(레퍼런스 Save = tinted · bg-blue-500) 그대로로 되돌림 — 데모 실측도 위쪽이 살짝 어둡고(윗면 반사) 아래로 밝아지며 1px 테두리 빛은 오른쪽이 가장 밝음.
              //   3차(위 하이라이트 · 아래 어둡게 · 림 .3)는 레퍼런스와 반대라 뺌
              var edgeT = 1 - sst(0, bevel * 0.35, -dist), mixT = 1 - edgeT * 0.2, Rr = [], need = 0;
              for (var qp = 0; qp < 3; qp++) {
                var tdq = qp === 2 ? dim(1 - 0.72 * top) : dim(1 - top);
                Rr[qp] = Math.min(1, Math.max(0, (UNDER[qp] + (playC[qp] - UNDER[qp]) * mixT) * tdq * f + add[qp]));
                var Bq = playC[qp], aq = Rr[qp] < Bq ? (Bq - Rr[qp]) / Math.max(Bq, 1e-3) : (Rr[qp] - Bq) / Math.max(1 - Bq, 1e-3);
                need = Math.max(need, aq);
              }
              need = Math.min(1, need);
              for (var qq = 0; qq < 3; qq++) D[k + qq] = Math.round(Math.min(1, Math.max(0, need > 1e-3 ? (Rr[qq] - playC[qq] * (1 - need)) / need : 0)) * 255);
              D[k + 3] = Math.round(need * mask * 255);
              continue;
            }
            if (lightPanel && hc) { // 12-11 라이트: 레퍼런스 clear 순서 그대로 — 바탕 × 윗면 어둡게 → 흰 틴트(버튼 바탕 흰 60%) 덮기 → 안쪽 음영 곱 → 반사 → 테두리 빛 · caustic 더하기.
              //   (틴트가 윗면 어둡게 뒤에 덮여서 어둡게 된 양이 40%만 남음 = 레퍼런스 Clear 가운데가 바탕보다 살짝 밝은 이유). canvas는 버튼 바탕(BASE) 위에 겹칠 색 · 알파를 풂
              var Gq = [], needL = 0, ML = M * 0.5; // 반사 세기 ×0.5 = 레퍼런스 Clear 실측(옆 Save 쪽 끝 빨강 239 → 183~190 ≈ 세기 .35, 우리 계산 .7). 레퍼런스는 주변을 줄인 그림에서 흐리게 읽어 파랑이 덜 섞임
              for (var ql = 0; ql < 3; ql++) {
                var g = UNDER[ql] * dim(1 - (ql === 2 ? 0.72 : 1) * top);
                g = g * (1 - al) + hc[ql] * al;
                g *= f;
                g *= 1 - Math.max(-hue[ql], 0) * ML * DIMN;
                g += Math.max(T[ql] - g, 0) * ML;
                g = Math.min(1, Math.max(0, g + add[ql]));
                var Bl = UNDER[ql] + (hc[ql] - UNDER[ql]) * al;
                Gq[ql] = g; needL = Math.max(needL, g < Bl ? (Bl - g) / Math.max(Bl, 1e-3) : (g - Bl) / Math.max(1 - Bl, 1e-3));
              }
              needL = Math.min(1, needL);
              for (var ql2 = 0; ql2 < 3; ql2++) { var Bl2 = UNDER[ql2] + (hc[ql2] - UNDER[ql2]) * al; D[k + ql2] = Math.round(Math.min(1, Math.max(0, needL > 1e-3 ? (Gq[ql2] - Bl2 * (1 - needL)) / needL : 0)) * 255); }
              D[k + 3] = Math.round(needL * mask * 255);
              continue;
            }
            var keep = F * (1 - darkM) * (1 - M);
            var numMax = 0, num = [0, 0, 0];
            for (var q3 = 0; q3 < 3; q3++) { num[q3] = T[q3] * M + add[q3]; numMax = Math.max(numMax, num[q3]); }
            var a = Math.min(1, Math.max(1 - keep, numMax));
            for (var q4 = 0; q4 < 3; q4++) {
              var want = BASE * keep + num[q4];
              D[k + q4] = Math.round(Math.min(1, Math.max(0, a > 1e-3 ? (want - BASE * (1 - a)) / a : 0)) * 255);
            }
            D[k + 3] = Math.round(a * mask * 255);
          }
        }
        ctx.putImageData(img, 0, 0);
        if (lightEl) {
          if (colorRim) { lctx.putImageData(limg, 0, 0); var url = 'url(' + lightCv.toDataURL() + ')'; lightEl.style.webkitMaskImage = url; lightEl.style.maskImage = url; lightEl.style.display = ''; }
          else lightEl.style.display = 'none';
        }
      });
    },
    toggleFav: function () {
      if (typeof gnbIsFavorite !== 'function') return;
      var id = this.menuGameId;
      if (gnbIsFavorite(id)) gnbRemoveFavorite(id); else gnbAddFavorite(id);
    },
    blurTheme: function (blur) { return this.glass ? null : typeof protoBlurTheme === 'function' ? protoBlurTheme(blur) : null; },
    // 12-03 설정 버튼 → 게임 메뉴 (사용자 "버튼을 셀렉티드 상태로, 4 간격 두고 위로"):
    //   폭 = 큰 버튼(설치 · PC방 무료 플레이) 폭 그대로(2차 사용자 "너비는 설치 버튼 사이즈로" — 직전 = 큰 버튼 왼쪽 끝 ~ 설정 버튼 오른쪽 끝), 오른쪽 끝 = 설정 버튼 오른쪽 끝(3차),
    //   아래 끝 = 버튼 윗변 − 8(4차, 직전 4). 다시 누르면 닫힘
    toggleGameMenu: function () {
      if (this.gameMenu) { this.closeGameMenu(); return; }
      var id = this.menuGameId;
      if (!this.gameToggles[id]) this.gameToggles[id] = Object.assign({}, LIBRARY_GAME_TOGGLE_DEFAULT);
      // 12-03 2차(사용자 "게임 상세에서는 플립 애니메이션 말고 1뎁스 2뎁스로") — 콘텐츠 카드 메뉴처럼 2뎁스를 옆에 띄움(cascade).
      //   box = 콘텐츠 영역(.main) 안쪽 40 — 2뎁스가 오른쪽에 못 들어가면 1뎁스 왼쪽 4에 (라이브러리 openGameSub와 같은 규칙)
      var main = document.querySelector('.app > .main');
      var a = main ? main.getBoundingClientRect() : { left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight };
      this.gameMenu = { gameId: id, left: 0, top: 0, width: 0, depth: 1, back: 'add', multi: false, cascade: true, measuring: true,
        box: { left: a.left + 40, top: a.top + 40, right: a.right - 40, bottom: a.bottom - 40 }, subLeft: 0, subTop: 0, subMeasuring: false };
      this.$nextTick(this.placeGameMenu);
    },
    placeGameMenu: function () {
      var el = this.$refs.gameMenuEl, btn = this.$refs.settingBtn, panel = this.$refs.panel;
      if (!el || !btn || !panel || !this.gameMenu) return;
      var play = panel.querySelector('.game-panel__play') || btn;
      var pr = play.getBoundingClientRect(), br = btn.getBoundingClientRect();
      this.gameMenu.width = Math.round(pr.width);
      this.gameMenu.left = Math.round(br.right - pr.width); // 3차(사용자 "정렬은 설정에 붙어야지") — 오른쪽 끝 = 설정 버튼 오른쪽 끝. 직전 = 설치 왼쪽 끝에 맞춤
      this.$nextTick(function () {
        if (!this.gameMenu) return;
        var h = el.querySelector('.game-menu__face--front').getBoundingClientRect().height;
        this.gameMenu.top = Math.round(Math.min(pr.top, br.top) - 8 - h); // 4차(사용자 "간격 4 말고 8로") — 버튼 윗변과 메뉴 사이 8. 직전 = 4
        this.gameMenu.measuring = false;
      });
    },
    closeGameMenu: function () { clearTimeout(this._subTimer); this.gameMenu = null; },
    flipBack: function () { if (this.gameMenu) this.gameMenu.depth = 1; },
    // 항목에 마우스를 올리면 2뎁스가 열리고 다른 항목으로 옮기면 닫힘 — 대각선으로 옮겨 갈 때 깜빡이지 않게 120ms 늦춤 (라이브러리 onGameItemEnter와 같음)
    onGameItemEnter: function (e, item) {
      if (!this.gameMenu) return;
      clearTimeout(this._subTimer);
      var el = e.currentTarget;
      this._subTimer = setTimeout(function () {
        if (!this.gameMenu) return;
        if (item.sub) this.openGameSub(el, item.sub);
        else if (this.gameMenu.depth === 2) this.flipBack();
      }.bind(this), 120);
    },
    cancelSubTimer: function () { clearTimeout(this._subTimer); },
    // 위치: 1뎁스 오른쪽 + 4, 위는 그 항목과 맞춤. 콘텐츠 영역 40 여백을 넘으면 왼쪽 + 4, 아래가 넘으면 그 안까지 올림 (라이브러리 openGameSub와 같음)
    openGameSub: function (itemEl, sub) {
      var m = this.gameMenu;
      if (m.depth === 2 && m.back === sub) return;
      m.back = sub; m.depth = 2; m.subMeasuring = true;
      this.$nextTick(function () {
        var subEl = this.$refs.gameSubEl;
        if (!subEl || !this.gameMenu) return;
        var face = itemEl.closest('.game-menu__face').getBoundingClientRect();
        var ir = itemEl.getBoundingClientRect();
        var w = subEl.offsetWidth, h = subEl.offsetHeight, box = m.box;
        var left = face.right + 4;
        if (left + w > box.right) left = face.left - 4 - w;
        var top = Math.max(box.top, Math.min(ir.top, box.bottom - h));
        m.subLeft = Math.round(left - m.left);
        m.subTop = Math.round(top - m.top);
        m.subMeasuring = false;
      });
    },
    onGameMenuItem: function (item, e) {
      var m = this.gameMenu;
      if (item.sub) { clearTimeout(this._subTimer); this.openGameSub(e.currentTarget, item.sub); }
      else if (item.toggle) { var t = this.gameToggles[m.gameId]; t[item.toggle] = !t[item.toggle]; }
      else if (item.disabled) return;
      else if (item.fav) {
        if (gnbIsFavorite(m.gameId)) gnbRemoveFavorite(m.gameId); else gnbAddFavorite(m.gameId);
        this.closeGameMenu();
      }
      else this.closeGameMenu(); // 숨기기 등 나머지 — 게임 상세엔 라이브러리 목록이 없어 닫기만 (라이브러리도 대부분 동작 없음)
    },
    openCreateFromMenu: function () { this.closeGameMenu(); }, // 그룹 만들기 창은 라이브러리 화면에만 — 여기선 닫기만

    // 12-02 사용자 "글라스 패널에 마우스가 있어도 콘텐츠 영역 스크롤이 되게": 패널은 스크롤 영역(.app > .main) 밖에 떠 있어 휠이 안 먹음 → 휠 양만큼 .main을 스크롤
    onWheel: function (e) {
      var main = document.querySelector('.app > .main');
      if (!main || e.ctrlKey) return; // ctrl + 휠(확대)은 그대로
      var k = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? main.clientHeight : 1;
      main.scrollBy({ top: e.deltaY * k, left: 0 });
    },
  },
  template:
    // (12-01) 페이드 = 그 게임 배경 그대로 (사용자 "중요한 건 해당 게임 배경을 그대로"): test 게임은 배경에 검정 30%가 깔려 있어 페이드에도 검정 + 테마 색,
    //   스토어게임(테마 색 없음)은 페이지 바탕 background-variant-1만 → .game-panel-fade--page (검정 레이어 없음)
    // (12-01) 테마 색 없는 게임(고스트러너)도 그림 — 색은 CSS 기본값 background-variant-1(콘텐츠 바탕과 같은 규칙). 직전 = v-if에 && p.theme
    // 글라스(test) 밑 테마 색 그라데이션 — 콘텐츠 영역 바닥 → 패널 가운데까지 (11-30 사용자 "패널 밑 하단이 보여 복잡 · 테마색이 밑에서 컨테이너 중간까지")
    '<div v-if="p && glass" class="game-panel-fade" @wheel.passive="onWheel" :class="{ \'game-panel-fade--page\': !p.theme }" :style="p.theme ? { \'--game-panel-theme\': p.theme } : null"></div>' + // 페이드 = 배경색 그대로(앱 테마 따름) — 12-15 다크 고정 테스트에서도 바꾸지 않음(사용자 "배경 컬러와 동일하게")
    '<div v-if="p" ref="panel" class="game-panel" @wheel.passive="onWheel" :class="{ \'game-panel--glass\': glass, \'game-panel--page\': glass && !p.theme, \'game-panel--dark-only\': glass }" data-theme="dark">' + // 글라스(test)는 다크 고정 — 라이트 숨김(11-30 사용자 "라이트테마는 숨겨줘"). 12-15 기존 게임 패널(글라스 아님)도 다크 고정(사용자 "이것도 다크버전만") — 설치 용량 툴팁 포함. 직전 = :data-theme="glass ? 'dark' : null"(기존 패널은 앱 테마 따름)
      // 글라스 굴절 필터(.game-panel--glass의 backdrop-filter: url(#game-panel-glass)) — 크기 0 숨김
      // 12-01 바깥 테두리 링 — 방향마다 진하기가 다름(사용자 "왼쪽 · 오른쪽 · 위 · 아래 진하기가 달라"), css/game-panel.css .game-panel__rim
      '<span v-if="glass" class="game-panel__rim" aria-hidden="true"></span>' +
      '<svg v-if="glass" class="game-panel__glass-svg" width="0" height="0" aria-hidden="true"><filter id="game-panel-glass" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">' +
        '<feImage v-if="glassMap" :href="glassMap" x="0" y="0" :width="glassW" :height="glassH" preserveAspectRatio="none" result="map"/>' +
        // 굴절 세기 = Dock refraction 0.7 × depth 30 = 가장자리 최대 21px 밀기 → scale 42(최대 밀기 = scale ÷ 2). 14차에 64 해 봤다가 사용자 "그전으로"(11-30) 42 복귀
        // 분산(dispersion 0.2) = 빨강 · 파랑 채널만 굴절을 ±10% 다르게 → 가장자리에 살짝 색 번짐
        '<feDisplacementMap in="SourceGraphic" in2="map" scale="46" xChannelSelector="R" yChannelSelector="G" result="dr"/>' +
        '<feColorMatrix in="dr" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r"/>' +
        '<feDisplacementMap in="SourceGraphic" in2="map" scale="42" xChannelSelector="R" yChannelSelector="G" result="dg"/>' +
        '<feColorMatrix in="dg" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="g"/>' +
        '<feDisplacementMap in="SourceGraphic" in2="map" scale="38" xChannelSelector="R" yChannelSelector="G" result="db"/>' +
        '<feColorMatrix in="db" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="b"/>' +
        '<feBlend in="r" in2="g" mode="screen" result="rg"/>' +
        '<feBlend in="rg" in2="b" mode="screen"/>' +
      '</filter></svg>' + // 콘텐츠 영역 위에 뜬 레이어 — 앱 테마(다크 · 라이트)를 따름 (11-30 사용자, 그 전 = data-theme="dark" 고정)
      '<div class="game-panel__info">' +
        '<span class="game-panel__thumb"><img :src="p.thumb" alt="" /></span>' +
        '<div class="game-panel__title">' +
          '<button v-if="p.type !== \'cart\'" class="game-panel__favorite" :class="{ \'is-on\': isFav }" type="button" :aria-pressed="isFav ? \'true\' : \'false\'" :aria-label="isFav ? \'즐겨찾기에서 제거\' : \'즐겨찾기\'" @click="toggleFav">' + // 12-11 사용자 "클릭하면 별이 오렌지로" — 사이드바 즐겨찾기 목록과 같은 데이터(gnbAddFavorite)
            '<canvas v-if="glass" class="game-panel__glass-canvas" aria-hidden="true"></canvas>' + // 12-11 사용자 "별 버튼도 설정처럼" — 같은 유리(js paintActionGlass)
            '<i class="ic-v2-community-star-fill"></i></button>' +
          '<strong class="game-panel__name stds-title6 fw-bold">{{ p.name }}</strong>' +
        '</div>' +
      '</div>' +
      '<div class="game-panel__actions" :class="{ \'game-panel__actions--cart\': p.type === \'cart\' }">' +
        // 구매 전 — 가격 + 장바구니(오렌지)
        '<template v-if="p.type === \'cart\'">' +
          '<div v-if="p.price" class="game-panel__price">' +
            '<i class="ic-v2-state-info-circle-fill"></i>' +
            '<span class="game-panel__price-label stds-btn2 fw-medium">{{ p.price.label }}</span>' +
            '<strong class="game-panel__price-value stds-title6 fw-bold">{{ p.price.value }}</strong>' +
          '</div>' +
          '<button class="stds-button stds-button-primary game-panel__play" type="button"><canvas v-if="glass" class="game-panel__glass-canvas" aria-hidden="true"></canvas><i class="ic-v2-navigation-cart-fill"></i>장바구니</button>' +
        '</template>' +
        '<template v-else>' +
          '<button v-if="p.link" class="stds-button stds-button-tertiary game-panel__link" type="button" aria-label="링크 플레이 ON"><canvas v-if="glass" class="game-panel__glass-canvas" aria-hidden="true"></canvas><svg class="game-panel__link-icon" width="46" height="36" viewBox="0 0 46 36" fill="none" aria-hidden="true"><path d="M20 26C20 21.5817 23.5817 18 28 18H36C40.4183 18 44 21.5817 44 26C44 30.4183 40.4183 34 36 34H28C23.5817 34 20 30.4183 20 26Z" fill="var(--stds-sem-color-brand-blue)"/><g fill="currentColor"><path d="M3 11.703C3 7.82713 5.95092 4.5 9.81148 4.5H26.1885C30.0491 4.5 33 7.82713 33 11.703V15.1C33 15.3209 32.8209 15.5 32.6 15.5H30.4C30.1791 15.5 30 15.3209 30 15.1V11.703C30 9.27948 28.1949 7.5 26.1885 7.5H9.81148C7.80514 7.5 6 9.27948 6 11.703V12.8005C6 13.6289 5.32843 14.3005 4.5 14.3005C3.67157 14.3005 3 13.6289 3 12.8005V11.703Z"/><path d="M17.4862 21.9904C17.6655 22.3097 18.1728 22.2755 18.3146 21.9379C19.8243 18.3427 23.2774 15.7649 27.3594 15.5192C27.5763 15.5062 27.75 15.3294 27.75 15.1122V12.5C27.75 10.9812 26.5859 9.75 25.15 9.75H10.85C9.41406 9.75 8.25 10.9812 8.25 12.5V14.22C8.25 14.9004 8.72285 15.4711 9.34834 15.6301C12.803 16.5081 15.7206 18.8451 17.4862 21.9904Z"/><path d="M6.11538 18C5.22323 18 4.5 18.7232 4.5 19.6154C4.5 20.5075 5.22323 21.2308 6.11538 21.2308C10.0663 21.2308 13.2692 24.4337 13.2692 28.3846C13.2692 29.2768 13.9925 30 14.8846 30C15.7768 30 16.5 29.2768 16.5 28.3846C16.5 22.6494 11.8506 18 6.11538 18Z"/><path d="M6.11538 23.7692C5.22323 23.7692 4.5 24.4925 4.5 25.3846C4.5 26.2768 5.22323 27 6.11538 27C6.88009 27 7.5 27.6199 7.5 28.3846C7.5 29.2768 8.22323 30 9.11538 30C10.0075 30 10.7308 29.2768 10.7308 28.3846C10.7308 25.8356 8.66439 23.7692 6.11538 23.7692Z"/></g><g fill="var(--stds-glob-color-white)"><path fill-rule="evenodd" clip-rule="evenodd" d="M25 25.924C25 27.9 26.496 29.348 28.52 29.348C30.544 29.348 32.04 27.9 32.04 25.924C32.04 23.948 30.544 22.5 28.52 22.5C26.496 22.5 25 23.948 25 25.924ZM30.584 25.924C30.584 27.148 29.704 28.036 28.52 28.036C27.336 28.036 26.456 27.148 26.456 25.924C26.456 24.692 27.336 23.812 28.52 23.812C29.704 23.812 30.584 24.692 30.584 25.924Z"/><path d="M32.665 22.6679V29.1879H34.121V25.1879L37.377 29.1079H38.593V22.5879H37.137V26.5879L33.881 22.6679H32.665Z"/></g></svg></button>' +
          // 구매 후 — 설치(파랑) + 설치 용량 툴팁
          '<div v-if="p.type === \'owned\'" class="game-panel__play-wrap">' +
            '<div v-if="tipOpen && !glass && p.action !== \'play\'" class="game-panel__tip">' + // 설치 용량 툴팁 — 설치 전만 // 11-30 사용자 "이건 일단 숨겨줘" — test(글라스)에서만 숨김. 되살리려면 && !glass 빼기
              '<div class="game-panel__tip-body stds-cap1 fw-regular">' +
                '<span>게임 설치에 필요한 공간</span><span class="game-panel__tip-divider"></span><span>{{ p.installSize }}</span>' +
                '<button class="game-panel__tip-close" type="button" aria-label="닫기" @click="tipOpen = false"><i class="ic-v2-control-close-circle-fill"></i></button>' +
              '</div>' +
              '<span class="game-panel__tip-tail"></span>' +
            '</div>' +
            '<button v-if="p.action === \'play\'" class="stds-button stds-button-blue game-panel__play" type="button"><canvas v-if="glass" class="game-panel__glass-canvas" aria-hidden="true"></canvas><i class="ic-v2-media-av-play-round-fill"></i>플레이</button>' + // 12-03 설치된 게임 — 아이콘은 라이브러리 플레이(LIBRARY_ACTION_ICON.play)와 같음
            '<button v-else class="stds-button stds-button-blue game-panel__play" type="button"><canvas v-if="glass" class="game-panel__glass-canvas" aria-hidden="true"></canvas><i class="ic-v2-object-download-line"></i>설치</button>' +
          '</div>' +
          // PC방 무료 플레이(그린)
          '<button v-else class="stds-button stds-button-pcbang game-panel__play" type="button"><canvas v-if="glass" class="game-panel__glass-canvas" aria-hidden="true"></canvas><i class="ic-v2-media-av-play-round-fill"></i>PC방 무료 플레이</button>' +
          '<button ref="settingBtn" class="stds-button stds-button-tertiary is-icon-only game-panel__setting" :class="{ \'is-pressed\': !!gameMenu }" type="button" aria-label="게임 설정" :aria-expanded="String(!!gameMenu)" @click="toggleGameMenu"><canvas v-if="glass" class="game-panel__glass-canvas" aria-hidden="true"></canvas><i class="ic-v2-navigation-setting-fill"></i></button>' + // 12-03 메뉴가 열려 있으면 선택 상태(눌림 색 is-pressed)
        '</template>' +
      '</div>' +
    '</div>' +
    // 12-01 가장자리 빛(사용자 "보라 색면 위에 하이라이트가 닿으면 채도 높은 보랏빛") — 흰 하이라이트 선과 같은 모양 · 자리에서 흰색 대신 뒤를 밝게 · 진하게.
    // 패널 안에 두면 패널 뒤 배경을 못 봄(패널 자체가 뒤 흐림을 가져서) → 패널 바깥 형제로 겹침 (css/game-panel.css .game-panel-edge)
    // 12-01 기존 게임 바에도 넣어 봤다가 사용자 "여기선 하이라이트 없앨게"로 뺌 — 글라스 패널만. 바 시험(.game-panel-edge--bar, 위 선 한 줄 · 밝기 1.4)은 git 이력
    '<div v-if="p && glass" class="game-panel-edge" aria-hidden="true"></div>' +
    // 12-10 11차: 링크 · 설정 버튼 테두리 빛도 패널 바깥 형제 층으로(패널 안에선 뒤 배경을 못 봄 — 위 .game-panel-edge와 같은 이유). js paintActionGlass가 버튼 자리에 겹침
    '<div v-if="p && glass" ref="btnLights" class="game-panel-btn-lights" aria-hidden="true"></div>' +
    // 12-03 설정 버튼 메뉴 — 라이브러리 게임 메뉴(js/library-panel-component.js)와 같은 마크업 · 클래스(css/game-menu.css), 2뎁스는 옆에 띄움(카드 메뉴와 같은 cascade).
    //   패널(글라스는 backdrop-filter라 fixed 기준이 됨) 밖 형제로 둠. 위치 · 폭은 placeGameMenu
    '<div v-if="gameMenu" ref="gameMenuEl" class="game-menu game-menu--panel" :class="{ \'is-measuring\': gameMenu.measuring, \'is-blur\': menuBlur }" :data-theme="blurTheme(menuBlur)" ' +
      ':style="{ left: gameMenu.left + \'px\', top: gameMenu.top + \'px\', width: gameMenu.width + \'px\' }" @contextmenu.prevent data-context-menu data-name="컨텍스트메뉴">' +
      '<div class="game-menu__flip">' +
        '<div class="game-menu__face game-menu__face--front" role="menu">' +
          '<button v-for="item in gameMenuItems" :key="item.label" class="game-menu__item stds-btn3 fw-medium" ' +
            ':class="{ \'has-sub\': item.sub, \'has-toggle\': item.toggle, \'is-open\': gameMenu.depth === 2 && gameMenu.back === item.sub }" type="button" role="menuitem" :disabled="item.disabled" ' +
            '@click="onGameMenuItem(item, $event)" @mouseenter="onGameItemEnter($event, item)" data-name="menu">' +
            '<span class="game-menu__label">{{ item.label }}</span>' +
            '<span v-if="item.sub" class="game-menu__icon" aria-hidden="true"><i class="ic-v2-control-arrow-right-line"></i></span>' +
            '<span v-if="item.toggle" class="game-menu__toggle" :class="{ \'is-on\': gameToggles[gameMenu.gameId][item.toggle] && !item.disabled }" ' +
              'role="switch" :aria-checked="String(gameToggles[gameMenu.gameId][item.toggle])" data-name="Toggle"></span>' +
          '</button>' +
        '</div>' +
      '</div>' +
      // 옆에 띄운 2뎁스(cascade) — 머리(←) · 구분선 없이 내용만 (라이브러리 카드 메뉴와 같음)
      '<div v-if="gameMenu.depth === 2" ref="gameSubEl" class="game-menu__face game-menu__sub" role="menu" ' +
        ':class="{ \'is-measuring\': gameMenu.subMeasuring }" :style="{ left: gameMenu.subLeft + \'px\', top: gameMenu.subTop + \'px\' }" @mouseenter="cancelSubTimer">' +
        GAME_MENU_SUB_TPL +
      '</div>' +
    '</div>',
};

function mountGamePanel(selector, gameId) {
  return Vue.createApp({
    components: { GamePanel: GamePanel },
    data: function () { return { gameId: gameId || '' }; },
    template: '<game-panel :game-id="gameId" />',
  }).mount(selector);
}
