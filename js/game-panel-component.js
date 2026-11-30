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

var GAME_PANEL_INSTALL_SIZE = '504.64MB'; // 설치 툴팁 용량 — 시안 값(게임별 실제 용량 데이터 없음). 게임 데이터 installSize가 있으면 그 값

function gamePanelInfo(id) {
  var key = typeof gameDetailKey === 'function' ? gameDetailKey(id) : id;
  var g = typeof gameInfo === 'function' ? gameInfo(key) : null;
  if (!g) return null;
  var stove = typeof GAME_DETAIL_DATA !== 'undefined' ? GAME_DETAIL_DATA[key] : null;
  var store = typeof STORE_DETAIL_DATA !== 'undefined' ? STORE_DETAIL_DATA[key] : null;
  var type = stove ? 'owned' : store ? (g.badges.indexOf('multiplay') >= 0 ? 'pcbang' : 'cart') : null;
  if (!type) return null;
  return {
    type: type,
    name: g.name,
    thumb: g.thumb,
    link: type === 'owned' && g.badges.indexOf('link') >= 0,
    installSize: (stove && stove.installSize) || GAME_PANEL_INSTALL_SIZE,
    price: store && store.panelPrice ? store.panelPrice : null, // cart: { label: '쿠폰 적용가', value: '₩8,000' } — 없으면 가격 줄 숨김
  };
}

var GamePanel = {
  props: { gameId: { type: String, default: '' } },
  data: function () { return { tipOpen: true }; },
  computed: {
    p: function () { return gamePanelInfo(this.gameId); },
  },
  template:
    '<div v-if="p" class="game-panel" data-theme="dark">' + // 바탕이 늘 검정(gray940)이라 안의 시멘틱은 테마와 상관없이 다크 값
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
          '<button class="stds-button stds-button-primary game-panel__play" type="button"><i class="ic-v2-navigation-cart-fill"></i>장바구니</button>' +
        '</template>' +
        '<template v-else>' +
          '<button v-if="p.link" class="stds-button stds-button-tertiary game-panel__link" type="button" aria-label="링크 플레이 ON"><img src="assets/game-panel/component-toggle-link.svg" width="46" height="36" alt="" /></button>' +
          // 구매 후 — 설치(파랑) + 설치 용량 툴팁
          '<div v-if="p.type === \'owned\'" class="game-panel__play-wrap">' +
            '<div v-if="tipOpen" class="game-panel__tip">' +
              '<div class="game-panel__tip-body stds-cap1 fw-regular">' +
                '<span>게임 설치에 필요한 공간</span><span class="game-panel__tip-divider"></span><span>{{ p.installSize }}</span>' +
                '<button class="game-panel__tip-close" type="button" aria-label="닫기" @click="tipOpen = false"><i class="ic-v2-control-close-circle-fill"></i></button>' +
              '</div>' +
              '<span class="game-panel__tip-tail"></span>' +
            '</div>' +
            '<button class="stds-button stds-button-blue game-panel__play" type="button"><i class="ic-v2-object-download-line"></i>설치</button>' +
          '</div>' +
          // PC방 무료 플레이(그린)
          '<button v-else class="stds-button stds-button-pcbang game-panel__play" type="button"><i class="ic-v2-media-av-play-round-fill"></i>PC방 무료 플레이</button>' +
          '<button class="stds-button stds-button-tertiary is-icon-only game-panel__setting" type="button" aria-label="게임 설정"><i class="ic-v2-navigation-setting-fill"></i></button>' +
        '</template>' +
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
