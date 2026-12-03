/**
 * 메뉴용 글라스 — 가장자리 하이라이트 층 (12-02 라이브러리 test, 12-03부터 게임 상세 테스트 게임 설정 메뉴도 — library-test.html · game-detail.html에서 로드,
 *   스타일은 <html>.menu-glass-on일 때만 css/menu-glass.css가 입힘)
 * -------------------------------------------------------------
 * 12-02 8차(사용자 "부자연스러워, 글라스 하단 패널처럼 자연스러운 걸 원해"):
 *   1~7차는 SVG 필터(backdrop-filter: url(#…)) 하나에 블러 · 굴절 · 색 하이라이트를 다 넣었는데, 가장자리에 무지개빛 번짐이 생겨 부자연스러웠음.
 *   → 하단 글라스 패널 구조 그대로: 바탕 · 블러는 메뉴의 ::before(css/menu-glass.css), 하이라이트는 별도 얇은 층(.glass-edge,
 *     css/game-panel.css .game-panel-edge와 같은 값 — 뒤 화면을 밝기 1.8 · 채도 250%로, 위 · 아래 4px 띠 · 모서리 곡선까지 0).
 *   이 파일은 그 하이라이트 층(<span class="glass-edge">)을 메뉴가 뜰 때마다 안에 넣기만 한다(메뉴 컴포넌트 템플릿은 그대로 두려고).
 *   굴절 필터 코드(1~7차)는 git 이력.
 */
(function () {
  // 12-02 3차(사용자 "필터랑 같게" → 뒤집히는 메뉴도): 게임 메뉴는 평소 3D를 끄고(css) 필터와 같은 구조 — 하이라이트는 면 안에.
  //   뒤집히는 동안 · 2뎁스(뒷면)가 떠 있는 동안만 3D(.is-flipped / .mg-3d) — 그때는 면 자체에 블러(css). 직전 = 루트 · 앞면에 나눠 넣음
  var SEL = '.library-filter.is-blur, .library-filter.is-blur .library-filter__menu, .gnb-context-menu.is-blur, .library-panel-menu.is-blur, .game-menu.is-blur .game-menu__face';
  var FLIP_MS = 650; // .game-menu__flip transition 600ms + 여유

  // 뒤집기 시작(is-flipped 붙거나 빠짐) → 애니메이션 동안 3D 유지(mg-3d). 빠질 때(1뎁스로 돌아옴)도 돌아오는 동안 3D가 있어야 앞면이 거울로 안 보임
  function watchFlip(flip) {
    if (flip.__mgWatch) return;
    var was = flip.classList.contains('is-flipped');
    flip.__mgWatch = new MutationObserver(function () {
      var now = flip.classList.contains('is-flipped');
      if (now === was) return;
      was = now;
      flip.classList.add('mg-3d');
      clearTimeout(flip.__mgT);
      flip.__mgT = setTimeout(function () { flip.classList.remove('mg-3d'); }, FLIP_MS);
    });
    flip.__mgWatch.observe(flip, { attributes: true, attributeFilter: ['class'] });
  }

  // 12-02 필터 목록 스크롤 끝 페이드(사용자 "뚝 끊기게 말고 그라디언트로"): 아래에 더 있으면 .mg-more(아래 끝 페이드),
  //   위로 스크롤돼 있으면 .mg-scrolled(위 끝 페이드) — css/menu-glass.css
  function watchScroll(body) {
    if (body.__mgScroll) return;
    var upd = function () {
      body.classList.toggle('mg-more', body.scrollTop + body.clientHeight < body.scrollHeight - 1);
      body.classList.toggle('mg-scrolled', body.scrollTop > 1);
    };
    body.__mgScroll = upd;
    body.addEventListener('scroll', upd, { passive: true });
    if (typeof ResizeObserver === 'function') new ResizeObserver(upd).observe(body);
    upd();
  }

  function attach(el) {
    if (el.querySelector(':scope > .glass-edge')) return;
    var s = document.createElement('span');
    s.className = 'glass-edge';
    s.setAttribute('aria-hidden', 'true');
    el.appendChild(s);
  }

  function scan() {
    document.querySelectorAll(SEL).forEach(attach);
    document.querySelectorAll('.game-menu.is-blur .game-menu__flip').forEach(watchFlip);
    document.querySelectorAll('.library-filter.is-blur .library-filter__body').forEach(watchScroll);
  }

  function start() {
    new MutationObserver(scan).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    scan();
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
