/* =============================================================
   게임 메뉴 공용 데이터 (12-03 js/library-panel-component.js에서 옮김)
   -------------------------------------------------------------
   라이브러리 게임 우클릭 메뉴(library-panel-component.js)와 게임 상세 하단 패널 설정 버튼 메뉴(game-panel-component.js)가
   같은 항목 · 규칙을 쓴다 (사용자 12-03 "게임 우클릭 메뉴와 룰은 같은데, 게임 상세 설정 버튼 클릭할 때도 뜸").
   GAME_MENU_SUB_TPL은 쓰는 컴포넌트에 gameMenu · groups · canCreate 등 같은 이름의 상태 · 메서드가 있어야 한다.
   ============================================================= */

// 게임 우클릭 메뉴 1뎁스 (Figma 3-5-2) — sub: 2뎁스로 플립, toggle: 토글(메뉴 유지), 나머지는 누르면 닫힌다(동작은 아직 없음)
var LIBRARY_GAME_MENU = [
  { label: '즐겨찾기 추가', fav: true }, // 이미 즐겨찾기면 "즐겨찾기에서 제거" (Figma 1217:18832)
  { label: '그룹에 추가', sub: 'add' },
  { label: '그룹에서 제거', sub: 'remove' },
  { label: '자동업데이트', toggle: 'autoUpdate', play: true },
  { label: '클라우드 저장 사용', toggle: 'cloud', play: true },
  { label: '실행옵션', play: true },
  { label: '게임 파일 검사 및 복구', play: true },
  { label: '바탕화면 바로가기 만들기', play: true },
  { label: 'DLC' },
  { label: '게임 옵션 설정', play: true },
  { label: '로컬 파일 보기', play: true },
  { label: '이 게임 숨기기', hide: true }, // 게임 삭제 바로 위 (사용자 11-09)
  { label: '게임 삭제', play: true },
];
// play: 플레이(설치) 관련 — 미설치(action install) 게임이면 비활성 (사용자 11-09)
// 숨겨진 게임 화면의 카드 우클릭 (사용자 11-09 캡처) — 즐겨찾기 · 숨김 목록에서 제거만 동작. play 항목은 미설치면 비활성
var LIBRARY_GAME_MENU_HIDDEN = [
  { label: '즐겨찾기 추가', fav: true },
  { label: '바탕화면 바로가기 만들기', play: true },
  { label: '게임 파일 검사 및 복구', play: true },
  { label: '필수 프로그램 관리' },
  { label: '숨김 목록에서 제거', unhide: true },
  { label: '게임 삭제', play: true },
];
var LIBRARY_GAME_TOGGLE_DEFAULT = { autoUpdate: false, cloud: true }; // Figma 1뎁스 예시값
// 여러 개 선택 후 우클릭 (Figma 3-5-3)
var LIBRARY_GAME_MENU_MULTI = [
  { label: '선택한 게임 즐겨찾기 추가', fav: true },
  { label: '선택한 게임 그룹에 추가', sub: 'add' },
  { label: '선택한 게임 숨기기', hide: true },
];

// 2뎁스 내용 (그룹에 추가 · 그룹에서 제거) — 패널은 뒷면(플립)에, 콘텐츠 영역은 옆에 띄운 서브메뉴에 같은 내용을 넣는다
var GAME_MENU_SUB_TPL =
    '<template v-if="gameMenu.back === \'add\'">' +
      // 그룹 있음 — 5개까지 보이고 그 이상은 스크롤. 이미 들어 있는 그룹은 비활성
      // 목록 + 오버레이 스크롤바 — 넘칠 때(5개 초과)만, 목록 영역에 마우스가 있을 때만 (Figma 12151:66110, 사용자 11-09)
      '<div v-if="groups.length" class="game-menu__scroll" @mouseenter="onMenuScrollEnter">' +
      '<div class="game-menu__groups" @scroll="onMenuGroupsScroll">' +
        '<button v-for="g in groups" :key="g.id" class="game-menu__item stds-btn3 fw-medium" type="button" ' +
          ':disabled="gameInGroup(g)" @click="addMenuGameTo(g)" @mouseenter="showNameTip" @mouseleave="hideMenuTip" data-name="menu">' +
          '<span class="game-menu__label game-menu__name">{{ g.title }}</span>' +
        '</button>' +
      '</div>' +
      '<span class="game-menu__thumb" aria-hidden="true" @mousedown.prevent.stop="onMenuThumbDown"></span>' +
      '</div>' +
      // 그룹 없음 (최초 생성)
      '<div v-else class="game-menu__empty">' +
        '<i class="ic-v2-content-folder-add-fill" aria-hidden="true"></i>' +
        '<p class="stds-cap1 fw-medium">그룹으로<br />나만의 라이브러리를<br />만들어 보세요.</p>' +
      '</div>' +
      '<div class="game-menu__create-wrap" :class="{ \'is-empty\': !groups.length }">' +
        '<button class="game-menu__create stds-btn3 fw-medium" type="button" :disabled="!canCreate" @click="openCreateFromMenu" data-name="Button">' +
          '<i class="ic-v2-control-add-line" aria-hidden="true"></i>그룹 만들기' +
        '</button>' +
      '</div>' +
    '</template>' +
    '<div v-else class="game-menu__scroll" @mouseenter="onMenuScrollEnter">' +
    '<div class="game-menu__groups" @scroll="onMenuGroupsScroll">' +
      '<div v-for="g in menuGameGroups" :key="g.id" class="game-menu__item game-menu__item--remove stds-btn3 fw-medium" role="button" tabindex="0" ' +
        '@click="removeMenuGameFrom(g)" @keydown.enter="removeMenuGameFrom(g)" @mouseenter="showNameTip" @mouseleave="hideMenuTip" data-name="menu">' +
        '<span class="game-menu__label game-menu__name">{{ g.title }}</span>' +
        '<button class="game-menu__icon game-menu__remove" type="button" aria-label="이 그룹에서 제거" ' +
          '@click.stop="removeMenuGameFrom(g)" @mouseenter.stop="showRemoveTip" @mouseleave="hideMenuTip" data-name="component/game_group/title/btn_right">' +
          '<i class="ic-v2-control-close-circle-fill"></i>' +
        '</button>' +
      '</div>' +
    '</div>' +
    '<span class="game-menu__thumb" aria-hidden="true" @mousedown.prevent.stop="onMenuThumbDown"></span>' +
    '</div>';
