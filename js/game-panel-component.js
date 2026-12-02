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
    price: store && store.panelPrice ? store.panelPrice : null, // cart: { label: '쿠폰 적용가', value: '₩8,000' } — 없으면 가격 줄 숨김
  };
}

var GamePanel = {
  props: { gameId: { type: String, default: '' } },
  data: function () { return { tipOpen: true, glassW: 0, glassH: 0, playW: 0 }; },
  computed: {
    p: function () { return gamePanelInfo(this.gameId); },
    glass: function () { return !!(this.p && this.p.glass); },
    glassMap: function () { return this.glassW ? gamePanelGlassMap(this.glassW, this.glassH) : ''; },
  },
  mounted: function () {
    var self = this;
    if (!this.glass || !this.$refs.panel || typeof ResizeObserver === 'undefined') return;
    this._ro = new ResizeObserver(function () {
      var el = self.$refs.panel; if (!el) return;
      self.glassW = Math.round(el.offsetWidth); self.glassH = Math.round(el.offsetHeight);
      self.fitPlay();
    });
    this._ro.observe(this.$refs.panel);
    this.$nextTick(this.fitPlay);
    this._fitT = setTimeout(this.fitPlay, 600); // 상세 콘텐츠(오른쪽 열)가 패널보다 늦게 그려질 때
    window.addEventListener('resize', this.fitPlay); // 창 크기 — 오른쪽 열 폭이 바뀜(패널 감시가 늦게 올 때 대비)
  },
  beforeUnmount: function () { if (this._ro) this._ro.disconnect(); clearTimeout(this._fitT); window.removeEventListener('resize', this.fitPlay); },
  methods: {
    // 12-02 사용자 "설치 버튼 너비를 커뮤니티 버튼 정렬에 맞게 키워줘 · 이 사이즈는 스토브게임 글라스패널에도 동일하게" (글라스 패널만):
    //   큰 버튼 폭 = 페이지 오른쪽 열 폭 − 패널 오른쪽 여백 − 설정 버튼 − 사이 간격 → 설치 + 설정 묶음이 오른쪽 열과 같은 폭.
    //   오른쪽 열 = 스토어형 .store-web-info__actions(커뮤니티 · 공유하기 줄) / 런처형 .game-detail__right — 둘 다 300 → 392(창 따라).
    //   1280: 300 − 18 − 48 − 8 = 226(커뮤니티 왼쪽 끝과 맞음). 콘텐츠가 최대 폭(1300)에 닿은 큰 창에선 열이 가운데로 모여 끝선은 안 맞고 폭만 따라감.
    //   열을 못 찾으면 원래 200(css). 직전 = 200 고정
    fitPlay: function () {
      var panel = this.$refs.panel; if (!panel) return;
      var col = document.querySelector('.store-web-info__actions') || document.querySelector('.game-detail__right');
      var set = panel.querySelector('.game-panel__setting'), acts = panel.querySelector('.game-panel__actions');
      if (!col || !set || !acts) { this.playW = 0; return; }
      var pad = parseFloat(getComputedStyle(panel).paddingRight) || 0, gap = parseFloat(getComputedStyle(acts).columnGap) || 0;
      var w = Math.round(col.getBoundingClientRect().width - pad - set.offsetWidth - gap);
      this.playW = w > 0 ? w : 0;
    },
  },
  template:
    // (12-01) 페이드 = 그 게임 배경 그대로 (사용자 "중요한 건 해당 게임 배경을 그대로"): test 게임은 배경에 검정 30%가 깔려 있어 페이드에도 검정 + 테마 색,
    //   스토어게임(테마 색 없음)은 페이지 바탕 background-variant-1만 → .game-panel-fade--page (검정 레이어 없음)
    // (12-01) 테마 색 없는 게임(고스트러너)도 그림 — 색은 CSS 기본값 background-variant-1(콘텐츠 바탕과 같은 규칙). 직전 = v-if에 && p.theme
    // 글라스(test) 밑 테마 색 그라데이션 — 콘텐츠 영역 바닥 → 패널 가운데까지 (11-30 사용자 "패널 밑 하단이 보여 복잡 · 테마색이 밑에서 컨테이너 중간까지")
    '<div v-if="p && glass" class="game-panel-fade" :class="{ \'game-panel-fade--page\': !p.theme }" :style="p.theme ? { \'--game-panel-theme\': p.theme } : null"></div>' +
    '<div v-if="p" ref="panel" class="game-panel" :class="{ \'game-panel--glass\': glass, \'game-panel--page\': glass && !p.theme }" :data-theme="glass ? \'dark\' : null">' + // 글라스(test)는 다크 고정 — 라이트 숨김(11-30 사용자 "라이트테마는 숨겨줘")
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
          '<button v-if="p.type !== \'cart\'" class="game-panel__favorite" type="button" aria-label="즐겨찾기"><i class="ic-v2-community-star-fill"></i></button>' +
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
          '<button class="stds-button stds-button-primary game-panel__play" type="button" :style="glass && playW ? { width: playW + \'px\' } : null"><i class="ic-v2-navigation-cart-fill"></i>장바구니</button>' +
        '</template>' +
        '<template v-else>' +
          '<button v-if="p.link" class="stds-button stds-button-tertiary game-panel__link" type="button" aria-label="링크 플레이 ON"><svg class="game-panel__link-icon" width="46" height="36" viewBox="0 0 46 36" fill="none" aria-hidden="true"><path d="M20 26C20 21.5817 23.5817 18 28 18H36C40.4183 18 44 21.5817 44 26C44 30.4183 40.4183 34 36 34H28C23.5817 34 20 30.4183 20 26Z" fill="var(--stds-sem-color-brand-blue)"/><g fill="currentColor"><path d="M3 11.703C3 7.82713 5.95092 4.5 9.81148 4.5H26.1885C30.0491 4.5 33 7.82713 33 11.703V15.1C33 15.3209 32.8209 15.5 32.6 15.5H30.4C30.1791 15.5 30 15.3209 30 15.1V11.703C30 9.27948 28.1949 7.5 26.1885 7.5H9.81148C7.80514 7.5 6 9.27948 6 11.703V12.8005C6 13.6289 5.32843 14.3005 4.5 14.3005C3.67157 14.3005 3 13.6289 3 12.8005V11.703Z"/><path d="M17.4862 21.9904C17.6655 22.3097 18.1728 22.2755 18.3146 21.9379C19.8243 18.3427 23.2774 15.7649 27.3594 15.5192C27.5763 15.5062 27.75 15.3294 27.75 15.1122V12.5C27.75 10.9812 26.5859 9.75 25.15 9.75H10.85C9.41406 9.75 8.25 10.9812 8.25 12.5V14.22C8.25 14.9004 8.72285 15.4711 9.34834 15.6301C12.803 16.5081 15.7206 18.8451 17.4862 21.9904Z"/><path d="M6.11538 18C5.22323 18 4.5 18.7232 4.5 19.6154C4.5 20.5075 5.22323 21.2308 6.11538 21.2308C10.0663 21.2308 13.2692 24.4337 13.2692 28.3846C13.2692 29.2768 13.9925 30 14.8846 30C15.7768 30 16.5 29.2768 16.5 28.3846C16.5 22.6494 11.8506 18 6.11538 18Z"/><path d="M6.11538 23.7692C5.22323 23.7692 4.5 24.4925 4.5 25.3846C4.5 26.2768 5.22323 27 6.11538 27C6.88009 27 7.5 27.6199 7.5 28.3846C7.5 29.2768 8.22323 30 9.11538 30C10.0075 30 10.7308 29.2768 10.7308 28.3846C10.7308 25.8356 8.66439 23.7692 6.11538 23.7692Z"/></g><g fill="var(--stds-glob-color-white)"><path fill-rule="evenodd" clip-rule="evenodd" d="M25 25.924C25 27.9 26.496 29.348 28.52 29.348C30.544 29.348 32.04 27.9 32.04 25.924C32.04 23.948 30.544 22.5 28.52 22.5C26.496 22.5 25 23.948 25 25.924ZM30.584 25.924C30.584 27.148 29.704 28.036 28.52 28.036C27.336 28.036 26.456 27.148 26.456 25.924C26.456 24.692 27.336 23.812 28.52 23.812C29.704 23.812 30.584 24.692 30.584 25.924Z"/><path d="M32.665 22.6679V29.1879H34.121V25.1879L37.377 29.1079H38.593V22.5879H37.137V26.5879L33.881 22.6679H32.665Z"/></g></svg></button>' +
          // 구매 후 — 설치(파랑) + 설치 용량 툴팁
          '<div v-if="p.type === \'owned\'" class="game-panel__play-wrap">' +
            '<div v-if="tipOpen && !glass" class="game-panel__tip">' + // 11-30 사용자 "이건 일단 숨겨줘" — test(글라스)에서만 숨김. 되살리려면 && !glass 빼기
              '<div class="game-panel__tip-body stds-cap1 fw-regular">' +
                '<span>게임 설치에 필요한 공간</span><span class="game-panel__tip-divider"></span><span>{{ p.installSize }}</span>' +
                '<button class="game-panel__tip-close" type="button" aria-label="닫기" @click="tipOpen = false"><i class="ic-v2-control-close-circle-fill"></i></button>' +
              '</div>' +
              '<span class="game-panel__tip-tail"></span>' +
            '</div>' +
            '<button class="stds-button stds-button-blue game-panel__play" type="button" :style="glass && playW ? { width: playW + \'px\' } : null"><i class="ic-v2-object-download-line"></i>설치</button>' +
          '</div>' +
          // PC방 무료 플레이(그린)
          '<button v-else class="stds-button stds-button-pcbang game-panel__play" type="button" :style="glass && playW ? { width: playW + \'px\' } : null"><i class="ic-v2-media-av-play-round-fill"></i>PC방 무료 플레이</button>' +
          '<button class="stds-button stds-button-tertiary is-icon-only game-panel__setting" type="button" aria-label="게임 설정"><i class="ic-v2-navigation-setting-fill"></i></button>' +
        '</template>' +
      '</div>' +
    '</div>' +
    // 12-01 가장자리 빛(사용자 "보라 색면 위에 하이라이트가 닿으면 채도 높은 보랏빛") — 흰 하이라이트 선과 같은 모양 · 자리에서 흰색 대신 뒤를 밝게 · 진하게.
    // 패널 안에 두면 패널 뒤 배경을 못 봄(패널 자체가 뒤 흐림을 가져서) → 패널 바깥 형제로 겹침 (css/game-panel.css .game-panel-edge)
    // 12-01 기존 게임 바에도 넣어 봤다가 사용자 "여기선 하이라이트 없앨게"로 뺌 — 글라스 패널만. 바 시험(.game-panel-edge--bar, 위 선 한 줄 · 밝기 1.4)은 git 이력
    '<div v-if="p && glass" class="game-panel-edge" aria-hidden="true"></div>',
};

function mountGamePanel(selector, gameId) {
  return Vue.createApp({
    components: { GamePanel: GamePanel },
    data: function () { return { gameId: gameId || '' }; },
    template: '<game-panel :game-id="gameId" />',
  }).mount(selector);
}
