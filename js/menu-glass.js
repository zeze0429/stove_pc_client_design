/**
 * 메뉴용 글라스 굴절 (12-02, 라이브러리 test 전용 — library-test.html에서만 로드)
 * -------------------------------------------------------------
 * 사용자 "크롬 메뉴는 굴절도 살짝 있다": 하단 글라스 패널 굴절(js/game-panel-component.js gamePanelGlassMap ·
 * feDisplacementMap)과 같은 방식 — 가장자리에서 안쪽으로 밀어 뒤 화면이 휘어 보이게. 메뉴는 열릴 때 크기가 정해지므로
 * 메뉴가 뜰 때마다(크기가 바뀔 때마다) 그 크기로 지도를 만들어 그 메뉴 전용 <filter>를 붙인다.
 *   패널: 굴절 폭 30 · 세기 42(가장자리 최대 21px) · 분산 ±10%
 *   메뉴: "살짝" → 굴절 폭 12 · 세기 12(최대 6px) · 분산 없음
 * 블러 · 채도 값은 css/library-test.css 메뉴 글라스(blur 2rem · saturate 1.8)와 같게 — 여기서 backdrop-filter를 통째로 덮어씀.
 * 원복 = library-test.html에서 이 파일 줄 삭제(CSS 블러만 남음)
 *
 * 12-02 2차(사용자 "가장자리 굴절 한번 시험"): 1차는 backdrop-filter: url(#굴절) blur(2rem) saturate(1.8) — 실제 Chrome(레티나 2배)에서
 *   CSS blur가 빠져 뒤 화면이 또렷하게 비침(미리보기에서 메뉴를 zoom 2로 키우면 재현). → 블러 · 채도도 SVG 필터 안에서 한 번에:
 *   feGaussianBlur(20 = CSS blur 2rem) → feDisplacementMap(가장자리 12 띠만, 가운데는 128 중립이라 안 밀림) → feColorMatrix saturate 1.8,
 *   backdrop-filter는 url(#…) 하나만.
 */
(function () {
  var SEL = '.library-filter.is-blur, .library-filter.is-blur .library-filter__menu, .gnb-context-menu.is-blur, .library-panel-menu.is-blur, .game-menu.is-blur .game-menu__face';
  // 12-02 3차(사용자 "가장자리 굴절 티가 안 나"): 2차는 블러 20 뒤에 6px만 밀어 안 보였음 →
  //   가운데 = 블러 20 그대로 / 가장자리 16 띠 = 덜 흐리게(3) + 최대 15px 휘게(scale 30), 띠 마스크로 부드럽게 겹침. 직전 = 폭 12 · scale 12 · 블러 뒤 굴절
  var EDGE = 16, SCALE = 30, BLUR = 20, EDGE_BLUR = 3, REST = 'blur(2rem) saturate(1.8)';
  var seq = 0, items = []; // { el, svg, img, w, h }

  function map(w, h) {
    var e = Math.min(EDGE, w / 2, h / 2);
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

  // 가장자리 띠 마스크 — 바깥 흰색(=보임) · 안쪽 EDGE만큼 들어간 둥근 사각은 검정(=안 보임), 경계는 EDGE/2 흐림으로 부드럽게
  function edgeMask(w, h) {
    var r = 12, e = EDGE;
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '"><defs><filter id="f" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="' + (e / 2.5) + '"/></filter></defs>' +
      '<rect width="100%" height="100%" fill="#fff"/>' +
      '<rect x="' + e + '" y="' + e + '" width="' + Math.max(0, w - 2 * e) + '" height="' + Math.max(0, h - 2 * e) + '" rx="' + r + '" fill="#000" filter="url(#f)"/></svg>';
    return 'data:image/svg+xml,' + encodeURIComponent(svg);
  }

  // 12-02 4차(사용자 "약하게 둥근 느낌 — 지금 화이트 라인이 딱딱해" + "하이라이트 컬러도"): 빛 테두리 마스크.
  //   둥근 사각 테두리를 따라 바깥 끝 1px이 가장 밝고 안쪽 ~5px에 걸쳐 사라짐(안쪽 사각 inset 1.5 · 흐림 2) ×
  //   세로 밝기(위 100% → 25% 지점 35% → 가운데 10% → 아래 30% = 하단 글라스 패널 하이라이트 곡선)
  function hlMask(w, h) {
    var r = 12, k = 3; // 6차: 안쪽 검은 사각 inset 3 · 흐림 2 → 바깥 끝 거의 100%, 안쪽 ~6px에 걸쳐 사라짐. 직전(inset 1~1.5)은 흐림이 바깥 끝까지 번져 띠가 거의 검정이었음
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '"><defs>' +
      '<filter id="s" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2"/></filter>' +
      '<linearGradient id="v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset="0.25" stop-color="#fff" stop-opacity="0.35"/><stop offset="0.5" stop-color="#fff" stop-opacity="0.1"/><stop offset="1" stop-color="#fff" stop-opacity="0.3"/></linearGradient>' +
      '<mask id="m"><rect width="100%" height="100%" fill="url(#v)"/></mask></defs>' +
      '<g mask="url(#m)"><rect width="100%" height="100%" fill="#fff"/>' +
      '<rect x="' + k + '" y="' + k + '" width="' + Math.max(0, w - 2 * k) + '" height="' + Math.max(0, h - 2 * k) + '" rx="' + (r - k) + '" fill="#000" filter="url(#s)"/></g></svg>';
    return 'data:image/svg+xml,' + encodeURIComponent(svg);
  }

  function fit(it) {
    var w = Math.round(it.el.offsetWidth), h = Math.round(it.el.offsetHeight);
    if (!w || !h || (w === it.w && h === it.h)) return;
    it.w = w; it.h = h;
    it.img.setAttribute('width', w); it.img.setAttribute('height', h);
    it.img.setAttribute('href', map(w, h));
    it.mask.setAttribute('width', w); it.mask.setAttribute('height', h);
    it.mask.setAttribute('href', edgeMask(w, h));
    it.hl.setAttribute('width', w); it.hl.setAttribute('height', h);
    it.hl.setAttribute('href', hlMask(w, h));
  }

  function attach(el) {
    if (el.__menuGlass) return;
    var id = 'menu-glass-' + (++seq), ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('width', '0'); svg.setAttribute('height', '0'); svg.setAttribute('aria-hidden', 'true');
    svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    svg.innerHTML = '<filter id="' + id + '" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">' +
      '<feGaussianBlur in="SourceGraphic" stdDeviation="' + BLUR + '" edgeMode="duplicate" result="blur"/>' +
      '<feImage class="mg-map" x="0" y="0" preserveAspectRatio="none" result="map"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="map" scale="' + SCALE + '" xChannelSelector="R" yChannelSelector="G" result="bent"/>' +
      '<feGaussianBlur in="bent" stdDeviation="' + EDGE_BLUR + '" edgeMode="duplicate" result="bentb"/>' +
      '<feImage class="mg-mask" x="0" y="0" preserveAspectRatio="none" result="maskimg"/>' +
      '<feColorMatrix in="maskimg" type="luminanceToAlpha" result="mask"/>' +
      '<feComposite in="bentb" in2="mask" operator="in" result="edge"/>' +
      // 빛 테두리 — 뒤 화면 색을 밝기 1.8 · 채도 250%로(하단 글라스 패널 .game-panel-edge 값 = 배경색 하이라이트), 빛 마스크 모양으로만
      //   밝기 1.8은 패널처럼 '바탕 위'에서의 값 — 여기선 필터 결과 위에 회색 50% 바탕이 덮여 절반이 되므로 필터 안에선 ×2 = 3.6
      //   5차: + 흰빛 10%(intercept 0.1) — 어두운 페이지 위에선 밝힐 색이 없어 선이 안 보였음
      '<feComponentTransfer in="blur" result="lit"><feFuncR type="linear" slope="3.6" intercept="0.1"/><feFuncG type="linear" slope="3.6" intercept="0.1"/><feFuncB type="linear" slope="3.6" intercept="0.1"/></feComponentTransfer>' +
      '<feColorMatrix in="lit" type="saturate" values="2.5" result="litc"/>' +
      '<feImage class="mg-hl" x="0" y="0" preserveAspectRatio="none" result="hlimg"/>' +
      '<feColorMatrix in="hlimg" type="luminanceToAlpha" result="hlmask"/>' +
      '<feComposite in="litc" in2="hlmask" operator="in" result="hl"/>' +
      '<feMerge result="glass"><feMergeNode in="blur"/><feMergeNode in="edge"/><feMergeNode in="hl"/></feMerge>' +
      '<feColorMatrix in="glass" type="saturate" values="1.8"/></filter>';
    document.body.appendChild(svg);
    var it = { el: el, svg: svg, img: svg.querySelector('.mg-map'), mask: svg.querySelector('.mg-mask'), hl: svg.querySelector('.mg-hl'), w: 0, h: 0 };
    el.__menuGlass = it;
    items.push(it);
    fit(it);
    var f = 'url(#' + id + ')'; // 1차 = 'url(#…) ' + REST
    el.style.webkitBackdropFilter = f;
    el.style.backdropFilter = f;
    if (typeof ResizeObserver === 'function') { it.ro = new ResizeObserver(function () { fit(it); }); it.ro.observe(el); }
  }

  function scan() {
    document.querySelectorAll(SEL).forEach(attach);
    items = items.filter(function (it) {
      if (it.el.isConnected && it.el.matches(SEL)) return true;
      if (it.ro) it.ro.disconnect();
      it.svg.remove();
      if (it.el.isConnected) { it.el.style.backdropFilter = ''; it.el.style.webkitBackdropFilter = ''; delete it.el.__menuGlass; }
      return false;
    });
  }

  function start() {
    new MutationObserver(scan).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    scan();
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
