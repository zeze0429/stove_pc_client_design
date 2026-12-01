/**
 * STOVE 유틸리티 바 — 공통 Vue 컴포넌트 (빌드 없이 CDN Vue로 동작)
 * -------------------------------------------------------------
 * Figma: layout/utility_bar (3031:50773)
 * GNB(js/gnb-component.js)와 같은 방식 — 구조를 바꿀 일이 생기면
 * 여기 template 한 곳만 고치면 모든 페이지에 반영된다.
 *
 * 색상/치수는 css/utility-bar.css의 토큰만 참조하고 이 파일에는
 * 직접 넣지 않는다.
 */

/* 뒤로/앞으로 = 클라이언트가 직접 세는 "페이지 기록" (12-01 사용자 "페이지 개념으로", "로드나인 → 로스트아크 → 로드나인으로 움직이면 앞으로가 켜져야").
   브라우저 기록(history)은 클릭 이동을 전부 새 칸으로 쌓아서, 방금 있던 페이지를 메뉴 · 게임 항목으로 다시 눌러도 앞으로가 켜지지 않는다.
   그래서 탭 세션에 페이지 목록(pages)과 지금 위치(pos)를 두고:
   - 지금 페이지가 목록의 바로 앞 칸과 같으면 = 뒤로 간 것(pos − 1) → 앞으로 켜짐
   - 바로 뒤 칸과 같으면 = 앞으로 간 것(pos + 1)
   - 지금 칸과 같으면 = 새로고침 · 같은 페이지(그대로)
   - 그 밖 = 새 페이지 → 지금 칸 뒤를 자르고 붙임
   유틸 바 뒤로 · 앞으로 버튼은 목록의 그 칸 주소로 이동하며 갈 위치(go)를 남긴다.
   페이지 = 파일 + 게임 id(즐겨찾기의 fav- 는 같은 게임). 직전 = history.state에 번호를 박아 브라우저 기록대로 세던 방식(뒤로를 눌러야만 앞으로가 켜짐) */
var UTILITY_NAV_KEY = 'stove-nav-pages';
function utilityBarPage() {
  var file = location.pathname.split('/').pop() || 'app-shell.html';
  var q = new URLSearchParams(location.search);
  q.delete('_'); q.delete('t');
  var id = q.get('id');
  var rest = q.toString();
  return { key: file + (id ? '?id=' + id.replace(/^fav-/, '') : ''), url: file + (rest ? '?' + rest : '') };
}
function utilityBarNavRead() {
  try {
    var v = JSON.parse(sessionStorage.getItem(UTILITY_NAV_KEY) || 'null');
    if (v && Array.isArray(v.pages) && typeof v.pos === 'number') return v;
  } catch (e) { /* 깨진 값이면 새로 */ }
  return { pages: [], pos: -1 };
}
function utilityBarNavState() {
  var nav = utilityBarNavRead();
  var cur = utilityBarPage();
  var at = function (i) { return nav.pages[i] && nav.pages[i].key === cur.key; };
  if (typeof nav.go === 'number' && at(nav.go)) nav.pos = nav.go;   // 유틸 바 뒤로 · 앞으로로 온 것
  else if (at(nav.pos)) { /* 같은 페이지 — 그대로 */ }
  else if (at(nav.pos - 1)) nav.pos -= 1;                             // 방금 전 페이지를 다시 누름 = 뒤로
  else if (at(nav.pos + 1)) nav.pos += 1;                             // 다음 페이지를 다시 누름 = 앞으로
  else { nav.pages = nav.pages.slice(0, nav.pos + 1); nav.pages.push(cur); nav.pos = nav.pages.length - 1; }
  delete nav.go;
  try { sessionStorage.setItem(UTILITY_NAV_KEY, JSON.stringify(nav)); } catch (e) { /* 저장 못 하면 이 페이지에서만 */ }
  return { canGoBack: nav.pos > 0, canGoForward: nav.pos < nav.pages.length - 1 };
}
// 목록의 한 칸(앞 −1 / 뒤 +1)으로 이동
function utilityBarNavGo(step) {
  var nav = utilityBarNavRead();
  var target = nav.pages[nav.pos + step];
  if (!target) return;
  nav.go = nav.pos + step;
  try { sessionStorage.setItem(UTILITY_NAV_KEY, JSON.stringify(nav)); } catch (e) { /* 그래도 이동은 함 — 도착 페이지가 바로 앞 · 뒤 칸 규칙으로 맞춤 */ }
  location.href = typeof gnbFreshUrl === 'function' ? gnbFreshUrl(target.url) : target.url;
}

// 아이콘 버튼 + 툴팁 한 벌을 매번 똑같이 쓰므로 템플릿 조각으로 뺐다.
function utilityBarTooltip(label) {
  return (
    '<span class="utility-bar-tooltip stds-cap1 fw-medium" aria-hidden="true">' +
      '<span class="utility-bar-tooltip__tail"></span>' +
      '<span class="utility-bar-tooltip__body">' + label + '</span>' +
    '</span>'
  );
}

var UtilityBarComponent = {
  components: {
    PcbangBenefitsDialog: PcbangBenefitsDialog,
    NotificationPopup: NotificationPopup,
    ProfilePopup: ProfilePopup,
    StoveAppDialog: StoveAppDialog,
    UtilityNotice: UtilityNotice,
    NoticeDialog: NoticeDialog,
  },
  data: function () {
    return {
      // 창 최대화 여부 — 최대화 상태에서는 "이전 크기로 복원" 버튼으로 바뀐다.
      // 페이지를 옮겨도 유지되게 보기 옵션(frameMax)에 두고, 데스크톱 미리보기 창(js/os-window.js)이 따라 커진다.
      maximized: protoSettingsRead().frameMax,
      // 팝업을 띄우는 버튼들(스토브챗/알림/내 정보/PC방)은 팝업이 열려 있는
      // 동안 selected 상태로 남는다 — Figma 주석 "팝업 노출되는 아이콘 버튼에 사용"
      openPopupId: null,
      // 버튼에 붙는 팝업과 달리 창 가운데 뜨는 레이어 팝업 — 다른 팝업에서
      // 띄우는 경우가 있어 따로 들고 있는다.
      openDialogId: null,
      // 유틸리티 바 아래 공지 띠 — 닫으면 콘텐츠가 그만큼 다시 올라온다.
      // 노출 여부와 긴급 여부는 보기 옵션(js/proto-settings.js)을 따른다.
      notice: Object.assign({}, UTILITY_NOTICE, {
        level: protoSettingsRead().noticeUrgent ? 'urgent' : 'normal',
      }),
      noticeVisible: protoSettingsRead().notice,
      // 신규 내용 유무 — 한 번 열어보면 점이 사라진다
      newBadges: { chat: true, alarm: true, pcCafe: true },
      // 콘텐츠가 바 밑으로 지나가기 시작했는지 (배경 70% + 블러로 전환)
      scrolled: false,
      // 오갈 기록이 있는지 (첫 진입에서는 둘 다 꺼진 채로 시작).
      // 새로고침은 첫 화면에서도 쓸 수 있으니 항상 활성이다.
      canGoBack: false,
      canGoForward: false,
    };
  },
  mounted: function () {
    this.syncNav();
    var self = this;
    protoSettingsSubscribe(function (s) {
      self.noticeVisible = s.notice;
      self.maximized = s.frameMax;
      self.notice.level = s.noticeUrgent ? 'urgent' : 'normal';
    });
    // 뒤로가기로 돌아온 페이지는 bfcache에서 통째로 복원돼 mounted가 다시
    // 돌지 않는다 — 그 사이 달라진 앞으로가기 상태를 여기서 다시 맞춘다.
    this.onPageShow = this.syncNav.bind(this);
    window.addEventListener('pageshow', this.onPageShow);

    // 바는 .main 바깥에 떠 있어서 자기 스크롤이 없다 — 실제 스크롤 컨테이너인
    // .main을 직접 구독해야 상태를 알 수 있다.
    this.scroller = document.querySelector('.app > .main');
    if (!this.scroller) return;
    this.onScroll = function () { this.scrolled = this.scroller.scrollTop > 0; }.bind(this);
    this.scroller.addEventListener('scroll', this.onScroll, { passive: true });
    this.onScroll();
  },
  beforeUnmount: function () {
    window.removeEventListener('pageshow', this.onPageShow);
    if (this.scroller) this.scroller.removeEventListener('scroll', this.onScroll);
  },
  methods: {
    syncNav: function () {
      var nav = utilityBarNavState();
      this.canGoBack = nav.canGoBack;
      this.canGoForward = nav.canGoForward;
    },
    goBack: function () { if (this.canGoBack) utilityBarNavGo(-1); },    // 직전 = history.back()
    goForward: function () { if (this.canGoForward) utilityBarNavGo(1); }, // 직전 = history.forward()
    reload: function () { location.reload(); },
    // 최소화 — 데스크톱 미리보기(main.html)에 알려 창을 작업표시줄로 내린다(js/os-window.js).
    // 미리보기 밖에서 페이지만 열었을 때는 아무 일도 없다.
    minimize: function () {
      if (window.parent !== window) window.parent.postMessage({ type: 'stove-window', action: 'minimize' }, location.origin);
    },
    toggleMaximize: function () {
      this.maximized = !this.maximized;
      protoSettingsWrite({ frameMax: this.maximized });
    },
    // 팝업 안의 메뉴가 센터 레이어 팝업을 띄울 때 — 띄우던 팝업은 닫는다.
    openDialog: function (id) {
      this.openPopupId = null;
      this.openDialogId = id;
    },
    togglePopup: function (id) {
      this.openPopupId = this.openPopupId === id ? null : id;
      if (this.openPopupId && this.newBadges[id]) this.newBadges[id] = false;
    },
  },
  template:
    '<div class="utility-bar" :class="{ \'is-scrolled\': scrolled, \'has-popup\': openPopupId || openDialogId }" ' +
      'data-name="layout/utility_bar">' +

      '<div class="utility-bar__group utility-bar__left" data-name="left_btn">' +
        '<button class="utility-bar-icon-btn" type="button" aria-label="뒤로" @click="goBack" ' +
          ':class="{ \'is-disabled\': !canGoBack }" :aria-disabled="!canGoBack">' +
          '<i class="ic-v2-control-long-arrow-left-line"></i>' + utilityBarTooltip('뒤로') +
        '</button>' +
        '<button class="utility-bar-icon-btn" type="button" aria-label="앞으로" @click="goForward" ' +
          ':class="{ \'is-disabled\': !canGoForward }" :aria-disabled="!canGoForward">' +
          '<i class="ic-v2-control-long-arrow-right-line"></i>' + utilityBarTooltip('앞으로') +
        '</button>' +
        '<button class="utility-bar-icon-btn" type="button" aria-label="새로고침" @click="reload">' +
          '<i class="ic-v2-control-refresh-line"></i>' + utilityBarTooltip('새로고침') +
        '</button>' +
      '</div>' +

      '<div class="utility-bar__group utility-bar__right" data-name="right">' +

        '<button class="utility-bar-pc-cafe" type="button" aria-label="PC방 혜택 안내" ' +
          ':class="{ \'is-selected\': openPopupId === \'pcCafe\' }" @click="togglePopup(\'pcCafe\')" ' +
          'data-name="component/btn/pc_cafe">' +
          // "PC방" 글자는 on-surface-elevation-1 — 라이트에선 어두운 글자 버전으로 바꾼다
          '<img class="utility-bar-pc-cafe__badge utility-bar-pc-cafe__badge--dark" src="assets/utility-bar/pc-cafe-on-ko.svg" alt="PC방 ON" />' +
          '<img class="utility-bar-pc-cafe__badge utility-bar-pc-cafe__badge--light" src="assets/utility-bar/pc-cafe-on-ko-light.svg" alt="PC방 ON" />' +
          '<span v-if="newBadges.pcCafe" class="utility-bar-pc-cafe__new"></span>' +
          utilityBarTooltip('PC방 혜택 안내') +
        '</button>' +

        '<span class="utility-bar__divider" aria-hidden="true"></span>' +

        '<div class="utility-bar__group utility-bar__account" data-name="btn">' +
          '<button class="utility-bar-icon-btn utility-bar-icon-btn--lg" type="button" aria-label="스토브챗" ' +
            ':class="{ \'is-selected\': openPopupId === \'chat\' }" @click="togglePopup(\'chat\')">' +
            '<i class="ic-v2-community-comment-fill"></i>' +
            '<span v-if="newBadges.chat" class="utility-bar-icon-btn__new"></span>' +
            utilityBarTooltip('스토브챗') +
          '</button>' +
          // 알림 팝업은 센터가 아니라 이 버튼에 붙어서 뜬다 — 앵커가 버튼만
          // 감싸고 있어서 팝업의 right:0이 곧 버튼 오른쪽 끝 맞춤이 된다.
          '<span class="utility-bar__popup-anchor">' +
            '<button class="utility-bar-icon-btn utility-bar-icon-btn--lg" type="button" aria-label="알림" ' +
              ':class="{ \'is-selected\': openPopupId === \'alarm\' }" @click="togglePopup(\'alarm\')">' +
              '<i class="ic-v2-navigation-alarm-fill"></i>' +
              '<span v-if="newBadges.alarm" class="utility-bar-icon-btn__new"></span>' +
              utilityBarTooltip('알림') +
            '</button>' +
            '<notification-popup v-if="openPopupId === \'alarm\'" @close="openPopupId = null" />' +
          '</span>' +
          '<span class="utility-bar__popup-anchor">' +
            '<button class="utility-bar-profile" type="button" aria-label="내 정보" ' +
              ':class="{ \'is-selected\': openPopupId === \'profile\' }" @click="togglePopup(\'profile\')" ' +
              'data-name="component/btn/profile">' +
              '<img class="utility-bar-profile__thumb" src="assets/utility-bar/profile-thumb.png?v=2" alt="" />' +
              utilityBarTooltip('내 정보') +
            '</button>' +
            '<profile-popup v-if="openPopupId === \'profile\'" @close="openPopupId = null" ' +
              '@select="openDialog" />' +
          '</span>' +
        '</div>' +

        '<span class="utility-bar__divider" aria-hidden="true"></span>' +

        '<div class="utility-bar__group utility-bar__window" data-name="btn">' +
          '<button class="utility-bar-icon-btn" type="button" aria-label="최소화" @click="minimize">' +
            '<i class="ic-v2-control-minimize-line"></i>' + utilityBarTooltip('최소화') +
          '</button>' +
          '<button class="utility-bar-icon-btn" type="button" @click="toggleMaximize" ' +
            ':aria-label="maximized ? \'이전 크기로 복원\' : \'최대화\'">' +
            '<i :class="maximized ? \'ic-v2-control-recover-line\' : \'ic-v2-control-maximize-line\'"></i>' +
            '<span class="utility-bar-tooltip stds-cap1 fw-medium" aria-hidden="true">' +
              '<span class="utility-bar-tooltip__tail"></span>' +
              '<span class="utility-bar-tooltip__body">{{ maximized ? \'이전 크기로 복원\' : \'최대화\' }}</span>' +
            '</span>' +
          '</button>' +
          '<button class="utility-bar-icon-btn" type="button" aria-label="닫기">' +
            '<i class="ic-v2-control-close-line"></i>' + utilityBarTooltip('닫기') +
          '</button>' +
        '</div>' +

      '</div>' +
    '</div>' +

    // PC방 혜택은 바에 붙는 드롭다운이 아니라 창 전체를 덮는 레이어 팝업이라
    // 바 밖(루트 형제)에 둔다.
    '<utility-notice v-if="noticeVisible" :notice="notice" @close="noticeVisible = false" ' +
      '@open="openDialogId = \'notice\'" />' +
    '<pcbang-benefits-dialog v-if="openPopupId === \'pcCafe\'" @close="openPopupId = null" />' +
    '<stove-app-dialog v-if="openDialogId === \'stoveApp\'" @close="openDialogId = null" />' +
    '<notice-dialog v-if="openDialogId === \'notice\'" :notice="notice" @close="openDialogId = null" />',
};

function mountUtilityBar(selector) {
  return Vue.createApp(UtilityBarComponent).mount(selector);
}
