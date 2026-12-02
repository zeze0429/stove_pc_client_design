/**
 * 메뉴용 글라스 — 가장자리 하이라이트 층 (12-02, 라이브러리 test 전용 — library-test.html에서만 로드)
 * -------------------------------------------------------------
 * 12-02 8차(사용자 "부자연스러워, 글라스 하단 패널처럼 자연스러운 걸 원해"):
 *   1~7차는 SVG 필터(backdrop-filter: url(#…)) 하나에 블러 · 굴절 · 색 하이라이트를 다 넣었는데, 가장자리에 무지개빛 번짐이 생겨 부자연스러웠음.
 *   → 하단 글라스 패널 구조 그대로: 바탕 · 블러는 메뉴의 ::before(css/library-test.css), 하이라이트는 별도 얇은 층(.glass-edge,
 *     css/game-panel.css .game-panel-edge와 같은 값 — 뒤 화면을 밝기 1.8 · 채도 250%로, 위 · 아래 4px 띠 · 모서리 곡선까지 0).
 *   이 파일은 그 하이라이트 층(<span class="glass-edge">)을 메뉴가 뜰 때마다 안에 넣기만 한다(메뉴 컴포넌트 템플릿은 그대로 두려고).
 *   굴절 필터 코드(1~7차)는 git 이력.
 */
(function () {
  // 12-02 게임 메뉴(사용자 "하단 하이라이트 약해, 필터랑 같은 값 맞아?"): 뒤집히는 면(.game-menu__flip 안)은 바탕 · 블러를 면에 직접 걸어야 해서
  //   면 안에 넣으면 하이라이트가 회색 바탕만 밝혀 약했음 → 메뉴 맨 바깥 상자(.game-menu, 3D 아님 · 면과 같은 크기)에 넣어 뒤 화면을 보게.
  //   펼침 2뎁스(.game-menu__sub)는 3D 밖이라 다른 메뉴와 같이 안에. 직전 = '.game-menu.is-blur .game-menu__face'
  // 12-02 2차(사용자 "필터랑 같으면 되는데 안 돼?"): 카드에서 연 메뉴(2뎁스를 옆에 띄움 = 뒷면 없음)는 3D를 꺼서(css) 필터와 같은 구조 —
  //   하이라이트도 앞면 안에. 뒤집히는 메뉴(우측패널 게임 메뉴 = 뒷면 있음)만 바깥 상자(.game-menu)에.
  var SEL = '.library-filter.is-blur, .library-filter.is-blur .library-filter__menu, .gnb-context-menu.is-blur, .library-panel-menu.is-blur, ' +
    '.game-menu.is-blur:has(.game-menu__face--back), .game-menu.is-blur:not(:has(.game-menu__face--back)) .game-menu__face--front, .game-menu.is-blur .game-menu__sub';

  function attach(el) {
    if (el.querySelector(':scope > .glass-edge')) return;
    var s = document.createElement('span');
    s.className = 'glass-edge';
    s.setAttribute('aria-hidden', 'true');
    el.appendChild(s);
  }

  function scan() { document.querySelectorAll(SEL).forEach(attach); }

  function start() {
    new MutationObserver(scan).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    scan();
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
