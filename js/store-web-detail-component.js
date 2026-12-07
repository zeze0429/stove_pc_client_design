/**
 * 스토어 상세 — 온스토브 웹 그대로 (game-detail.html?id=ghostrunner)
 * -------------------------------------------------------------
 * 원본: store.onstove.com/ko/games/1064 (고스트러너: 컴플리트 에디션) — 사용자 12-01 "온스토브처럼 구현해. 모든 값도 동일하게"
 * 스토어는 타팀 웹이라(보여주기만) 웹의 구조 · 값 · 반응형을 그대로 따른다. 푸터는 뺌(사용자 12-01 "푸터는 빼").
 * 웹 구간(viewport) → 클라이언트는 콘텐츠 영역(.main, @container page) 폭으로 바꿔 읽는다:
 *   md 1024~ (클라이언트 최소 1040이라 늘 md) · min-[1280] · min-[1281] · lg 1440~ (css/store-web-detail.css)
 * 이미지: STOVE 공개 CDN에서 받음(사용자 12-01 허락) → assets/game-detail/ghostrunner-ce/. 영상 2개는 유튜브를 그대로 띄움.
 * 직전 = Figma 시안 스토어형 상세(js/store-detail-component.js, 68436:427674). 되돌리려면 mountGameDetail의 이 분기만 빼면 됨.
 *
 *   mountStoreWebDetail('#game-detail-mount', 'ghostrunner')
 */
var STORE_WEB_DETAIL_DIR = 'assets/game-detail/';
// AI 아이콘(별) · Beta 글자 — 웹 상품 브리핑 · AI 후기 요약 SVG 그대로 (12-01 나흘벅)
function storeWebAiIcon(id) {
  var f = 'swd-ai-' + id;
  return '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<path d="M20.6157 12.6222L17.9311 13.9642C16.2143 14.8229 14.8223 16.2149 13.9637 17.9316L12.6216 20.6163C12.3654 21.1287 11.6346 21.1287 11.3784 20.6163L10.0363 17.9316C9.17768 16.2149 7.78569 14.8229 6.06894 13.9642L3.38431 12.6222C2.8719 12.366 2.8719 11.6352 3.38431 11.3789L6.06894 10.0369C7.78569 9.17826 9.17768 7.78627 10.0363 6.06952L11.3784 3.38431C11.6346 2.8719 12.3654 2.8719 12.6216 3.38431L13.9637 6.06894C14.8223 7.78569 16.2143 9.17768 17.9311 10.0363L20.6157 11.3784C21.1281 11.6346 21.1281 12.366 20.6157 12.6222Z" fill="url(#' + f + '-fill)"/>' +
    '<mask id="' + f + '-mask" maskUnits="userSpaceOnUse" x="3" y="3" width="18" height="18" style="mask-type:alpha"><path d="M20.6157 12.6222L17.9311 13.9642C16.2143 14.8229 14.8223 16.2149 13.9637 17.9316L12.6216 20.6163C12.3654 21.1287 11.6346 21.1287 11.3784 20.6163L10.0363 17.9316C9.17768 16.2149 7.78569 14.8229 6.06894 13.9642L3.38431 12.6222C2.8719 12.366 2.8719 11.6352 3.38431 11.3789L6.06894 10.0369C7.78569 9.17826 9.17768 7.78627 10.0363 6.06952L11.3784 3.38431C11.6346 2.8719 12.3654 2.8719 12.6216 3.38431L13.9637 6.06894C14.8223 7.78569 16.2143 9.17768 17.9311 10.0363L20.6157 11.3784C21.1281 11.6346 21.1281 12.366 20.6157 12.6222Z" fill="#3363D9"/></mask>' +
    '<g mask="url(#' + f + '-mask)"><ellipse cx="7.6544" cy="8.5847" rx="10.7478" ry="6.10012" transform="rotate(-40 7.6544 8.5847)" fill="url(#' + f + '-shine)" fill-opacity="0.6"/></g>' +
    '<defs><linearGradient id="' + f + '-fill" x1="7.5" y1="6.75" x2="19.7906" y2="19.5004" gradientUnits="userSpaceOnUse"><stop stop-color="#FC4420"/><stop offset="0.324687" stop-color="#FF8CA8"/><stop offset="0.572115" stop-color="#A9BEF5"/></linearGradient>' +
    '<linearGradient id="' + f + '-shine" x1="14.7141" y1="11.3268" x2="8.48945" y2="10.1925" gradientUnits="userSpaceOnUse"><stop stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient></defs></svg>';
}
var STORE_WEB_BETA = '<svg viewBox="0 0.18 24 12" overflow="visible" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Beta"><path d="M7.22954 0.18C8.06208 0.180093 8.61499 0.423004 8.88872 0.911445C9.16248 1.39713 9.20987 1.93063 9.02349 2.50813C8.84292 3.07367 8.52462 3.52691 8.06744 3.87336C7.61038 4.21967 7.14746 4.43307 6.6729 4.51301C7.37161 4.58409 7.84331 4.84724 8.09087 5.30305C8.33845 5.75914 8.35621 6.31933 8.14361 6.98566C7.91648 7.70226 7.47954 8.34484 6.83892 8.91047C6.19533 9.47605 5.43814 9.76004 4.56451 9.76008C3.67335 9.75708 3.09318 9.42258 2.82525 8.75324L1.73345 12.18H0.621146L3.46392 3.24543C3.69108 2.53467 3.96191 1.97436 4.27935 1.5716C4.59676 1.16901 5.02786 0.837042 5.56939 0.573555C6.11384 0.310098 6.66759 0.18 7.22954 0.18ZM21.6231 3.48957C23.3936 3.48957 23.5423 4.71819 23.2745 5.8968L22.7735 8.09699C22.657 8.60637 22.5673 9.10739 22.5499 9.50715H21.5967L21.6817 8.76691H21.6465C21.2184 9.22882 20.5019 9.64289 19.6778 9.64289C18.5072 9.64281 18.0999 8.80532 18.292 7.95246C18.6153 6.531 20.036 5.75224 22.2667 5.76398L22.293 5.64191C22.4036 5.15617 22.4702 4.27961 21.2881 4.27961C20.7495 4.27967 20.1495 4.44865 19.6836 4.71809L19.6055 4.01398C20.1559 3.69718 20.8952 3.48961 21.6231 3.48957ZM12.5899 3.48957C14.4798 3.48957 14.5962 5.18014 14.3516 6.26105C14.3021 6.48025 14.2382 6.64953 14.2032 6.7591H10.1377C9.83208 8.20413 10.607 8.80207 11.6583 8.80207C12.4124 8.80204 12.8962 8.66913 13.3301 8.49738L13.336 9.26398C12.9283 9.43573 12.2493 9.62821 11.3292 9.62824C9.54695 9.62824 8.75456 8.43817 9.1563 6.66145C9.55817 4.88757 10.9037 3.48962 12.5899 3.48957ZM17.2793 3.62434H18.7852L18.6016 4.43879H17.0958L16.3741 7.61066C16.2082 8.33904 16.3191 8.75324 16.9043 8.75324C17.1779 8.75321 17.3906 8.71748 17.5303 8.67902L17.3965 9.48176C17.1752 9.56762 16.8365 9.62727 16.4317 9.62727C15.9427 9.62716 15.5848 9.47007 15.3985 9.17707C15.1713 8.86017 15.1826 8.33882 15.3399 7.64582L16.0684 4.43586H15.171L15.3545 3.62141H16.252L16.5723 2.21125L17.6641 1.93293L17.2793 3.62434ZM6.87798 1.11555C6.49366 1.11558 6.12387 1.21884 5.77447 1.42609C5.42499 1.6334 5.17788 1.86183 5.03228 2.11652C4.8867 2.36823 4.71461 2.81211 4.51372 3.4427L3.70415 5.98957C3.47408 6.71514 3.35448 7.24861 3.34283 7.58918C3.33414 7.92968 3.44783 8.23763 3.68951 8.51301C3.9283 8.78835 4.26343 8.92414 4.69146 8.92414C5.20959 8.92405 5.67556 8.74423 6.09185 8.38313C6.50828 8.02186 6.79988 7.57727 6.9688 7.04426C7.10857 6.60592 7.12243 6.21202 7.01177 5.86555C6.90107 5.51902 6.70342 5.28192 6.41802 5.15754C6.13269 5.0332 5.71925 4.97104 5.18072 4.97102H5.01763L5.27935 4.14484C6.04234 4.14484 6.63934 4.00809 7.07329 3.73859C7.50705 3.46914 7.80474 3.07885 7.96783 2.56965C8.09888 2.158 8.06035 1.81092 7.85357 1.53254C7.64683 1.25431 7.32053 1.11555 6.87798 1.11555ZM21.9229 6.50617C20.8295 6.51176 19.618 6.75826 19.3741 7.83137C19.2169 8.52425 19.5961 8.85285 20.1348 8.85285C20.8889 8.85265 21.4774 8.3669 21.7569 7.86652C21.818 7.75705 21.8703 7.63516 21.8936 7.5257L22.126 6.50715L21.9229 6.50617ZM12.336 4.25324C11.2731 4.25332 10.5797 5.25119 10.3262 5.99152H13.3995L13.4249 5.87141C13.5556 5.19308 13.4507 4.25324 12.336 4.25324Z" fill="currentColor" stroke="currentColor" stroke-width="0.36"/></svg>';

var STORE_WEB_DETAIL_DATA = {
  ghostrunner: {
    dir: 'ghostrunner-ce/',
    breadcrumb: ['전체', '게임', '액션'],
    title: '고스트러너: 컴플리트 에디션',
    reviews: '0 후기',
    purchased: true, // 12-01 이미 구매한 게임(사용자 스크린샷) → In Library 뱃지, 구매 버튼 · 추천 상품 숨김. false = 구매 전 화면
    price: '₩46,000',
    // 커버 — 영상 2(유튜브) + 스크린샷 6. 큰 그림은 4K 원본을 1720 폭으로 줄임
    cover: [
      { video: 'ycRo3-qFSU4', thumb: 'video-1.jpg' },
      { video: '7Id7Jqf7GXo', thumb: 'video-2.jpg' },
      { src: 'cover-1.jpg' }, { src: 'cover-2.jpg' }, { src: 'cover-3.jpg' },
      { src: 'cover-4.jpg' }, { src: 'cover-5.jpg' }, { src: 'cover-7.jpg' },
    ],
    info: [
      { dt: '장르', link: '액션' },
      { dt: '창작자', link: 'One More Level' },
      { dt: '배급사', link: '505 Games' },
      { dt: '출시일', text: '2022.07.12' },
      { dt: '이용 등급', more: '청소년이용불가' },
      { dt: '지원 언어', more: '한국어 외 11개' },
    ],
    shareTip: '', // 12-01 사용자 "이건 제거해줘" — 공유 말풍선 숨김. 웹 문구 = '친구와 함께 플레이하세요!'
    recommend: [
      { name: '더 게스트 (The Guest)', price: '₩10,500', thumb: 'rec-guest.png' },
      { name: '오브젝트 인 스페이스 (Objects In Space)', price: '₩26,000', thumb: 'rec-space.png' },
      { name: '저니 투 더 새비지 플래닛 (Journey to the Savage Planet)', price: '₩31,000', thumb: 'rec-journey.png' },
    ],
    // 상품 설명 — 웹 에디터 내용 그대로(이미지 파일명만 로컬로)
    descHtml:
      '<p><em><strong>* 본 컴플리트 에디션에는 <u>고스트러너 본 게임이 포함</u>되어 있습니다.</strong></em></p><p><br></p>' +
      '<p><img src="{dir}desc-main.png" alt=""></p><p><span><br></span></p>' +
      '<p><strong><span style="font-size: 18px;">주요 특징</span></strong></p><p><br></p>' +
      '<p><img src="{dir}desc-g1.gif" alt=""></p><p><br></p>' +
      '<p><strong>번개처럼 빠른 액션</strong></p><p>당신의 칼로 쉴새없이 덤벼드는 적들을 처치하고, 속도감 넘치는 액션을 경험하세요.</p><p><br></p>' +
      '<p><img src="{dir}desc-g2.gif" alt=""></p><p><br></p>' +
      '<p><strong>초감각과 특수기술</strong></p><p>간단한 조작만으로 스타일리쉬한 플레이를 경험할 수 있습니다. 스킬트리를 사용해 매번 색다른 전투를 느껴보세요.</p><p><br></p>' +
      '<p><img src="{dir}desc-g3.gif" alt=""></p><p><br></p>' +
      '<p><strong>난이도 선택</strong></p><p>일반 플레이가 너무 쉬워졌다면, 하드코어 모드에 도전해 보세요. 과연 당신은 살아남을 수 있을까요?</p><p><br></p>' +
      '<p><u><strong>고스트러너: 컴플리트 에디션에는 본 게임 및 다음 DLC가 모두 포함되어 있습니다:</strong></u></p>' +
      '<p>- Ghostrunner&nbsp;</p><p>- Ghostrunner - Digital Artbook&nbsp;</p><p>- Ghostrunner - Halloween Pack&nbsp;</p>' +
      '<p>- Ghostrunner - Metal OX Pack&nbsp;</p><p>- Ghostrunner - Neon Pack&nbsp;</p><p>- Ghostrunner - Project_Hel&nbsp;</p>' +
      '<p>- Ghostrunner - Soundtrack</p><p>- Ghostrunner - Winter Pack &nbsp;</p>',
    tags: ['#3D', '#높은 난이도', '#조작중심'],
    news: [
      {
        title: '[이벤트] 담당자를 이겨라! 고스트러너 킬 런 특별 이벤트',
        body: '안녕하세요 스토브 인디입니다.고스트러너 출시 기념 특별 이벤트!신규 콘텐츠 \'킬 런\' 타임어택 이벤트를 개최합니다.§ 킬 런이란? §정해진 코스를 빠르게 달려 목적지까지 도달하는 타임어택 모드로,통과 경로와 처치하는 적, 이동 방식 등 가능한 모든 요소를 활용해시간 단축을 노리는 고스트러너의 신규 모드입니다.',
        author: 'STOVE인디',
        date: '2021.08.31 19:24(UTC+9)',
      },
    ],
    // 창작자/배급사의 다른 상품 — 웹 순서 그대로 28개 (그림 300×375 webp)
    others: [
      ['더 게스트 (The Guest)', '공포', '₩10,500', '', '92%'],
      ['오브젝트 인 스페이스 (Objects In Space)', '시뮬레이션', '₩26,000', '', '100%'],
      ['저니 투 더 새비지 플래닛 (Journey to the Savage Planet)', '어드벤처', '₩31,000', '', '92%'],
      ['인디비지블 (Indivisible)', 'RPG', '₩21,500', '', '97%'],
      ['고스트러너 (Ghostrunner)', '슈팅', '₩35,000', '', '81%'],
      ['블러드스테인드: 리추얼 오브 더 나이트 (Bloodstained: Ritual of the Night)', '액션', '₩49,800', '', '100%'],
      ['엠버 (Ember)', 'RPG', '₩10,500', '', '85%'],
      ['라스트 데이 오브 준 (Last Day of June)', '어드벤처', '₩21,000', '', '93%'],
      ['브라더스 - 테일 오브 투 선즈 (Brothers - A Tale of Two Sons)', '어드벤처', '₩16,000', '', '100%'],
      ['백영웅전 라이징 (Eiyuden Chronicle: Rising)', 'RPG', '₩16,500', '', '90%'],
      ['연쇄청소부들 (Serial Cleaners)', '시뮬레이션', '₩27,000', '', '92%'],
      ['미아스마 크로니클 (Miasma Chronicles)', '전략', '₩51,200', '', '94%'],
      ['그로우: 에버트리의 노래 (Grow: Song of the Evertree)', '어드벤처, 액션', '₩27,000', '', '100%'],
      ['고스트러너 2 (Ghostrunner 2)', '액션', '₩42,000', '', '97%'],
      ['고스트러너 2 디럭스 에디션 (Ghostrunner 2 Deluxe Edition)', '액션', '₩51,200', '', '100%'],
      ['고스트러너 2 브루탈 에디션 (Ghostrunner 2 Brutal Edition)', '액션', '₩71,600', '', '83%'],
      ['브라더스: 두 아들 이야기 리메이크 (Brothers: A Tale of Two Sons Remake)', '어드벤처, 캐주얼', '₩20,400', '', '100%'],
      ['백영웅전 - 디지털 디럭스 에디션', 'RPG', '₩84,000', '', '100%'],
      ['백영웅전 (Eiyuden Chronicle: Hundred Heroes)', 'RPG', '₩51,200', '', '80%'],
      ['고스트러너 2 사운드트랙 (Ghostrunner 2 Soundtrack)', '', '₩5,600', '', ''],
      ['브라더스: 두 아들 이야기 리메이크 - 사운드 트랙', '', '₩5,600', '', '100%'],
      ['백영웅전 - 올란 예술 패키지', '', '₩11,000', '', ''],
      ['연쇄 청소부들 컬렉션 (Serial Cleaners Collection)', '시뮬레이션', '₩33,480', '-10%', ''],
      ['고스트러너 게임 번들', '액션', '₩69,300', '-10%', ''],
      ['브라더스: 두 아들 이야기 컬렉션', '어드벤처, 캐주얼', '₩29,120', '-20%', ''],
      ['백영웅전 컬렉션', 'RPG', '₩60,930', '-10%', ''],
      ['백영웅전 디지털 디럭스 컬렉션', 'RPG', '₩90,450', '-10%', ''],
      ['블러드스테인드: 리추얼 오브 더 나이트 - 미리암의 전체 의상 번들', '액션', '₩6,720', '-34%', ''],
    ],
    othersExt: { 16: 'jpg', 24: 'jpg' }, // 받은 원본이 jfif라 jpg (나머지 webp)
    links: [{ icon: 'ic-v2-object-help-center-fill', label: '고객센터' }],
    system: {
      min: [
        ['OS', 'Windows 7, 8.1, 10 x64'],
        ['Processor', 'Intel Core i5-2500K (4 * 3300) AMD Phenom II X4 965 (4 * 3400)'],
        ['Memory', '8 GB RAM'],
        ['Graphics', 'GeForce GTX 1050 (2048 MB) / Radeon RX 550 (4096 MB)'],
        ['Storage', '22 GB available space'],
        ['Other', '(60FPS, Low settings, 720p)'],
      ],
      rec: [
        ['OS', 'Windows 7, 8.1, 10 x64'],
        ['Processor', 'Intel Core i7-6700K (4 * 4000) or AMD Ryzen 5 1500X (4 * 3500)'],
        ['Memory', '8 GB RAM'],
        ['Graphics', 'GeForce GTX 970 (4096 MB) or Radeon RX 5700 (8192 MB)'],
        ['Storage', '22 GB available space'],
        ['Other', '(60FPS, High settings, 1080p)'],
      ],
      notice: '2026년 6월 29일부터 스토브 PC 클라이언트는 Windows 10 이상 및 64bit 운영체제 환경만 지원합니다.',
    },
    reviewsList: [
      {
        title: '[IGN 웹진 리뷰] 고스트러너 - 달릴수록 상쾌해진다',
        body: '고스트러너 - 리뷰달릴수록 상쾌해진다By Mitchell Saltzman※ 이 게임은 한국어 자막을 지원합니다.‘닌자 가이덴’을 시작으로 ‘메탈기어 라이징’을 거쳐 ‘카타나 제로’까지 훌륭한 닌자 게임들은 계속 등장했고, 이 같은 게임들과 나란히 할 자격이 있는 ‘고스트러너’는 매우 빠르고 치명적인 암살자가 되는 것에 집중한 설계가 두드러진다.',
        author: 'IGN',
        date: '2022.03.28 14:25(UTC+9)',
        thumb: 'review-1.png',
      },
      { title: 'dfsdfsd', body: 'sdfdf', author: '', date: '2022.09.16 17:31(UTC+9)', thumb: 'review-2.jpg' }, // 웹에 올라가 있는 글 그대로
    ],
  },
};

function mountStoreWebDetail(selector, key) {
  var data = STORE_WEB_DETAIL_DATA[key];
  document.documentElement.classList.add('store-web-detail-page'); // 게임 상세용 유틸리티 바 흰 아이콘 규칙 제외 (css/game-detail.css, 12-01)

  var app = Vue.createApp({
    data: function () {
      return {
        d: data,
        cover: 0,
        thumbStart: 0, // 썸네일 줄 첫 칸 (md 4칸 · 1281~ 5칸 보임)
        infoOpen: true,
        recOpen: true,
        descOpen: false,
        otherPage: 0,
        otherCols: 4,
        rows: { brief: { prev: false, next: false }, dlc: { prev: false, next: false }, cols: { prev: false, next: false } }, // 가로 줄(브리핑 카드 · DLC · 컬렉션) 화살표
        colRoll: [], // 컬렉션 카드 포함 상품 롤링 — 칸마다 { k: 몇 칸 올렸나, anim }
        colHover: false,
        briefIn: false, // 상품 브리핑 등장 모션(웹 is-shining · is-revealed)
        anchorFixed: false, // 왼쪽 상단 탭(소개 · 연관 상품 · 후기) — 위치 표시줄이 머리 아래로 들어가면 보임
        anchorActive: 'info',
        // 웹 섹션 키(rn) 그대로. idx = 왼쪽 본문 섹션 순서(.store-web-detail__section). 2번(관련 링크 · 시스템 · 판매자 = achievement)은 웹에서도 탭 없음
        anchorTabs: [{ key: 'info', label: '소개', idx: 0 }, { key: 'relate', label: '연관 상품', idx: 1 }, { key: 'review', label: '후기', idx: 3 }],
      };
    },
    computed: {
      descHtml: function () { return this.d.descHtml.split('{dir}').join(STORE_WEB_DETAIL_DIR + this.d.dir); },
      otherPages: function () { return Math.ceil(this.d.others.length / this.otherCols); },
      // 시스템 요구 사항 칸 — 데이터 cols(나흘벅: 최소만) 또는 min · rec(고스트러너)
      sysCols: function () { var y = this.d.system; return y.cols || [['최소', y.min], ['권장', y.rec]]; },
      pr: function () { return this.d.productReviews; },
      imgDir: function () { return STORE_WEB_DETAIL_DIR + this.d.dir; },
      // 점 — 웹(swiper dynamic bullets)처럼 3개만 꽉 찬 크기, 바로 옆 0.8333, 나머지 0.6667, 창 5칸(50)
      dotStart: function () { return Math.max(0, Math.min(this.otherPage - 1, this.otherPages - 3)); },
    },
    mounted: function () {
      var self = this;
      this.measure();
      this._onResize = function () { self.measure(); };
      window.addEventListener('resize', this._onResize);
      // 영상 끝남 감지 — 유튜브 embed가 보내는 상태 메시지(playerState 0 = 끝)
      this._onMessage = function (e) {
        if (!/youtube\.com$/.test((e.origin || '').replace(/^https?:\/\//, ''))) return;
        var m; try { m = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (err) { return; }
        if (!m) return;
        var ended = (m.event === 'onStateChange' && m.info === 0) || (m.event === 'infoDelivery' && m.info && m.info.playerState === 0);
        if (!ended || !self.d.cover[self.cover].video) return;
        // 지금 보이는 영상이 보낸 것만 — 끝남 신호가 onStateChange · infoDelivery로 두 번 와서 다음 영상을 건너뛰던 것 막음
        var f = self.$el.querySelector('.store-web-cover__slide.is-active iframe');
        if (f && e.source === f.contentWindow) self.coverNext();
      };
      window.addEventListener('message', this._onMessage);
      this.coverSchedule();
      this._scroller = this.$el.closest('.main') || document.scrollingElement;
      this._onScroll = function () { self.anchorUpdate(); }; // 스크롤마다 바로 (rAF는 창이 가려지면 멈춰서 안 씀)
      this._scroller.addEventListener('scroll', this._onScroll, { passive: true });
      this.anchorUpdate();
      this.$nextTick(function () { self.rowUpdate('brief'); self.rowUpdate('dlc'); self.rowUpdate('cols'); });
      // 컬렉션 포함 상품 롤링 — 웹 ROLLING_INTERVAL 3450 · ROLLING_DURATION 450, 3개 이상일 때만, 컬렉션 줄에 마우스가 있으면 멈춤
      if (this.d.collections) {
        this.colRoll = this.d.collections.map(function () { return { k: 0, anim: false }; });
        this._colTimer = setInterval(function () { if (!self.colHover) self.colRoll.forEach(function (r, i) { if (self.d.collections[i].items.length > 2) { r.anim = true; r.k += 1; } }); }, 3450);
      }
      setTimeout(function () { self.briefIn = true; }, 50);
    },
    methods: {
      img: function (file) { return STORE_WEB_DETAIL_DIR + this.d.dir + file; },
      // 12-01 사용자 "영상은 자동재생" → autoplay=1 (음소거라 브라우저가 허용). 직전 = '?mute=1&rel=0'
      // enablejsapi = 끝났는지 알려 받으려고 (다음 슬라이드로)
      ytSrc: function (id) { return 'https://www.youtube.com/embed/' + id + '?autoplay=1&mute=1&rel=0&playsinline=1&enablejsapi=1&origin=' + encodeURIComponent(location.origin); },
      ytListen: function (e) {
        var w = e.target && e.target.contentWindow;
        if (!w) return;
        w.postMessage(JSON.stringify({ event: 'listening', id: 'store-web-cover', channel: 'widget' }), '*');
        w.postMessage(JSON.stringify({ event: 'command', func: 'addEventListener', args: ['onStateChange'], id: 'store-web-cover', channel: 'widget' }), '*');
      },
      // 12-01 사용자 "일정 시간 지나면 다음 영상 · 이미지로 계속 롤링" — 웹(IndieProductCoverPlayerScreen) 그대로:
      // 이미지는 5초(autoplay delay 5000, 버튼 · 썸네일을 눌러도 멈추지 않음) / 영상은 끝까지 재생한 뒤 다음, 마지막 다음은 처음으로
      coverSchedule: function () {
        var self = this;
        clearTimeout(this._coverTimer);
        if (this.d.cover[this.cover].video) return; // 영상은 끝날 때 넘어감
        this._coverTimer = setTimeout(function () { self.coverNext(); }, 5000);
      },
      // ---- 상단 탭 — 웹 ProductDetail(updateAnchorFixed · updateActiveSection · moveToSection) 그대로 ----
      // 머리 높이(웹 gnbHeight) = 유틸리티 바 48 (+ 공지) + 스토어 네비 68(숨으면 0)
      gnbHeight: function () {
        var notice = parseFloat(getComputedStyle(this.$el).getPropertyValue('--utility-notice-h')) || 0;
        var nav = this.$el.querySelector('.store-nav');
        return 48 + notice + (nav && nav.classList.contains('is-hidden') ? 0 : 68);
      },
      anchorUpdate: function () {
        var main = this._scroller, crumb = this.$refs.crumb;
        if (!main || !crumb) return;
        var top = main.getBoundingClientRect().top, c = crumb.getBoundingClientRect();
        // 12-01 사용자 "나타나는 시점 다시" — 웹은 머리 바탕이 꽉 차서 머리 아래끝 기준이지만, 클라이언트 스토어 네비는 알약(52) 아래 8이 비어
        // 위치 표시줄이 그 틈으로 보이는데 탭이 먼저 떴음 → 위치 표시줄이 알약 뒤로 다 숨었을 때(알약 아래끝 = 머리 - 8) 보이게. 네비가 숨으면 유틸리티 바 아래끝.
        // 직전 = c.bottom - top <= this.gnbHeight()
        // 네비가 숨든 말든 같은 자리(네비 보일 때 알약 아래끝 108)를 기준으로 — 네비가 탭과 같은 시점에 숨으므로 (12-01)
        var notice = parseFloat(getComputedStyle(this.$el).getPropertyValue('--utility-notice-h')) || 0;
        var edge = 48 + notice + 68 - 8;
        this.anchorFixed = c.height > 0 && c.bottom - top <= edge;
        var line = edge + 40 + 20 + 2; // 웹: 머리 최대 높이 + 탭 40 + 섹션 사이 20 + 2 (탭이 알약 아래끝 108에 붙으므로 108 기준, 12-01)
        if (main.scrollHeight - main.scrollTop - main.clientHeight <= 2) { this.anchorActive = this.anchorTabs[this.anchorTabs.length - 1].key; return; }
        var secs = this.$el.querySelectorAll('.store-web-detail__section'), act = this.anchorTabs[0].key;
        this.anchorTabs.forEach(function (t) { var el = secs[t.idx]; if (el && el.getBoundingClientRect().top - top <= line) act = t.key; });
        this.anchorActive = act;
      },
      anchorGo: function (key) {
        var self = this, main = this._scroller;
        this.anchorActive = key;
        clearTimeout(this._anchorTimer);
        if (key === this.anchorTabs[0].key) { main.scrollTo({ top: 0 }); return; } // 소개 = 맨 위
        var t = this.anchorTabs.filter(function (x) { return x.key === key; })[0];
        var go = function () {
          var el = self.$el.querySelectorAll('.store-web-detail__section')[t.idx];
          if (!el) return;
          var nav = self.$el.querySelector('.store-nav'), barTop = self.gnbHeight() - (nav && !nav.classList.contains('is-hidden') ? 8 : 0); // 탭 붙는 자리
          var y = main.scrollTop + el.getBoundingClientRect().top - main.getBoundingClientRect().top - (barTop + 40 + 20); // 탭 아래 20
          main.scrollTo({ top: y, behavior: 'smooth' });
          return y;
        };
        var gnb = this.gnbHeight();
        go();
        // 내려가면서 스토어 네비가 숨어 머리 높이가 바뀌면 한 번 더 맞춤 (웹 onGnbHeightChange · pending 1초)
        this._anchorTimer = setTimeout(function () { if (self.gnbHeight() !== gnb) go(); }, 700);
      },
      aiIcon: function (id) { return storeWebAiIcon(id); },
      betaIcon: function () { return STORE_WEB_BETA; },
      // ---- 가로 줄 화살표 (웹 IndieSwiperArrowButton: 처음엔 이전 숨김, 끝엔 다음 숨김, 줄에 마우스를 올려야 보임) ----
      rowEl: function (k) { var r = this.$refs['row-' + k]; return Array.isArray(r) ? r[0] : r; },
      rowUpdate: function (k) {
        var el = this.rowEl(k); if (!el) return;
        this.rows[k] = { prev: el.scrollLeft > 1, next: el.scrollLeft + el.clientWidth < el.scrollWidth - 1 };
      },
      rowGo: function (k, dir) {
        var el = this.rowEl(k); if (!el) return;
        var li = el.querySelector('li'), gap = { brief: 12, dlc: 8, cols: 16 }[k];
        el.scrollBy({ left: dir * ((li ? li.offsetWidth : 240) + gap), behavior: 'smooth' });
      },
      // 컬렉션 포함 상품 — 목록 + 앞 2개 복제(끝에서 이어 보이게), 한 칸 = 68 + 12
      colItems: function (c) { return c.items.length > 2 ? c.items.concat(c.items.slice(0, 2)) : c.items.slice(0, 2); },
      colStyle: function (i) {
        var r = this.colRoll[i]; if (!r) return null;
        return { transform: 'translateY(' + (-r.k * 8) + 'rem)', transition: r.anim ? 'transform 450ms ease-in-out' : 'none' };
      },
      colEnd: function (i) {
        var r = this.colRoll[i]; if (r && r.k >= this.d.collections[i].items.length) { r.anim = false; r.k = 0; }
      },
      // 다른 상품 그림 — other-01.webp … (고스트러너 17 · 25번만 jpg)
      otherImg: function (i) { var ext = (this.d.othersExt && this.d.othersExt[i]) || 'webp'; return this.img('other-' + (i < 9 ? '0' : '') + (i + 1) + '.' + ext); },
      coverNext: function () { this.coverGo(this.cover === this.d.cover.length - 1 ? 0 : this.cover + 1); },
      visibleThumbs: function () {
        var el = this.$refs.thumbs;
        return el && el.clientWidth > 500 ? 5 : 4; // 썸네일 칸 100 + 사이 12 → 442 = 4칸, 554 = 5칸
      },
      measure: function () {
        var el = this.$refs.others;
        if (el) {
          var cols = parseInt(getComputedStyle(el).getPropertyValue('--store-web-cols'), 10) || 4;
          this.otherCols = cols;
          this.otherPage = Math.min(this.otherPage, this.otherPages - 1);
        }
        this.keepThumb();
      },
      coverGo: function (i) {
        this.cover = Math.max(0, Math.min(this.d.cover.length - 1, i));
        this.keepThumb();
        this.coverSchedule();
      },
      keepThumb: function () {
        var n = this.visibleThumbs();
        var max = Math.max(0, this.d.cover.length - n);
        if (this.cover < this.thumbStart) this.thumbStart = this.cover;
        else if (this.cover > this.thumbStart + n - 1) this.thumbStart = this.cover - n + 1;
        this.thumbStart = Math.min(this.thumbStart, max);
      },
      // 다른 상품 — 한 화면(보이는 칸 수)씩, 끝에서 다시 처음으로 (웹 버튼은 끝에서도 꺼지지 않음)
      otherGo: function (dir) {
        var n = this.otherPages;
        this.otherPage = (this.otherPage + dir + n) % n;
      },
      otherShift: function () {
        // 마지막 화면은 끝 칸이 오른쪽에 붙게
        var first = Math.min(this.otherPage * this.otherCols, this.d.others.length - this.otherCols);
        return 'translateX(calc(' + (-first) + ' * (var(--store-web-slide) + var(--store-web-gap))))';
      },
      dotScale: function (i) {
        var s = this.dotStart;
        if (i >= s && i <= s + 2) return 1;
        if (i === s - 1 || i === s + 3) return 0.8333;
        return 0.6667;
      },
    },
    beforeUnmount: function () {
      window.removeEventListener('resize', this._onResize);
      window.removeEventListener('message', this._onMessage);
      clearTimeout(this._coverTimer);
      if (this._scroller) this._scroller.removeEventListener('scroll', this._onScroll);
      clearTimeout(this._anchorTimer);
      clearInterval(this._colTimer);
    },
    template:
      '<div class="store-web-detail">' +
        // 12-01 사용자 "콘텐츠가 올라갈 때 위 내용이 가려져야" — 유틸리티 바 밑(0~48)을 페이지 바탕으로 덮는 막 (웹 머리 바탕처럼)
        '<div class="store-web-detail__cover-top" aria-hidden="true"></div>' +
        // 12-01 사용자 "네비가 더 빨리 사라지고, 사라지면서 탭이 그 위를 덮어야" → 탭이 나타나는 스크롤(46)부터 내리면 네비 숨김 (스토어 메인은 132 그대로)
        '<store-nav-bar class="store-web-detail__nav" :selected="null" overlay :hide-from="46"></store-nav-bar>' +
        // 상단 탭 — 머리 바로 아래 붙음(높이 0 자리에서 sticky), 왼쪽 열 폭만 바탕
        '<div v-show="anchorFixed" class="store-web-anchor"><div class="store-web-anchor__grid"><div class="store-web-anchor__bar"><ul>' +
          '<li v-for="t in anchorTabs" :key="t.key"><button type="button" :data-text="t.label" :class="{ \'is-active\': anchorActive === t.key }" @click="anchorGo(t.key)">{{ t.label }}</button></li>' +
        '</ul></div></div></div>' +
        '<div class="store-web-detail__inner">' +
          // breadcrumb — text-sm(13/22) elevation-3, 마지막 elevation-2, 화살표 16 elevation-4, 사이 4
          '<nav ref="crumb" class="store-web-detail__crumb" aria-label="위치">' +
            '<template v-for="b in d.breadcrumb"><a href="#" @click.prevent>{{ b }}</a><i class="ic-v2-control-arrow-right-line" aria-hidden="true"></i></template>' +
            '<span>{{ d.title }}</span>' +
          '</nav>' +
          '<div class="store-web-detail__grid">' +
            // ======== 커버 ========
            '<div class="store-web-detail__top">' +
              '<div class="store-web-cover">' +
                '<div class="store-web-cover__main">' +
                  '<div v-for="(c, i) in d.cover" :key="i" class="store-web-cover__slide" :class="{ \'is-active\': i === cover }">' +
                    '<iframe v-if="c.video && i === cover" :src="ytSrc(c.video)" @load="ytListen" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>' +
                    '<img v-else-if="c.src" :src="img(c.src)" alt="" />' +
                  '</div>' +
                '</div>' +
                '<div class="store-web-cover__nav">' +
                  '<button type="button" class="store-web-round" :class="{ \'is-disabled\': cover === 0 }" @click="coverGo(cover - 1)"><i class="ic-v2-control-arrow-left-line"></i><span class="sr-only">이전</span></button>' +
                  '<div ref="thumbs" class="store-web-cover__thumbs">' +
                    '<div class="store-web-cover__track" :style="{ transform: \'translateX(\' + (-thumbStart * 11.2) + \'rem)\' }">' +
                      '<div v-for="(c, i) in d.cover" :key="i" class="store-web-cover__thumb" :class="{ \'is-active\': i === cover }" @click="coverGo(i)">' +
                        '<div class="store-web-cover__thumb-img"><img :src="img(c.thumb || c.src)" alt="" />' +
                          '<i v-if="c.video" class="store-web-cover__play ic-v2-media-av-play-round-fill" aria-hidden="true"></i>' +
                        '</div>' +
                      '</div>' +
                    '</div>' +
                  '</div>' +
                  '<button type="button" class="store-web-round" :class="{ \'is-disabled\': cover === d.cover.length - 1 }" @click="coverGo(cover + 1)"><i class="ic-v2-control-arrow-right-line"></i><span class="sr-only">다음</span></button>' +
                '</div>' +
              '</div>' +
              // ======== 상품 브리핑 (AI 요약) — 커버 아래 40, 나흘벅 ========
              '<div v-if="d.brief" class="store-web-brief" :class="{ \'is-in\': briefIn }">' +
                '<div class="store-web-brief__head"><span class="store-web-ai-icon" v-html="aiIcon(\'brief\')"></span><h3>상품 브리핑</h3><span class="store-web-beta" v-html="betaIcon()"></span><button type="button" class="store-web-info-btn"><i class="ic-v2-state-info-circle-line"></i><span class="sr-only">About AI summary</span></button></div>' +
                '<div class="store-web-brief__body">' +
                  '<div class="store-web-brief__main">' +
                    '<ul class="store-web-brief__points store-web-reveal"><li v-for="p in d.brief.points" :key="p"><span class="store-web-brief__bullet"><span></span></span><span>{{ p }}</span></li></ul>' +
                    '<div class="store-web-brief__row store-web-group store-web-reveal" style="--reveal-index: 1">' +
                      '<div ref="row-brief" class="store-web-brief__scroll" @scroll="rowUpdate(\'brief\')"><ul>' +
                        '<li v-for="c in d.brief.cards" :key="c.label"><div class="store-web-brief__card" :class="{ \'is-stat\': c.bars }">' +
                          '<p class="store-web-brief__label">{{ c.label }}</p>' +
                          '<div v-if="c.bars" class="store-web-brief__stat"><p><span>{{ c.sub }}</span><strong>{{ c.avg }}</strong></p><div class="store-web-brief__bars" aria-hidden="true"><span v-for="(h, j) in c.bars" :key="j"><span :style="{ height: briefIn ? h : 0, transitionDelay: (0.25 + 0.12 * j) + \'s\' }"></span></span></div></div>' +
                          '<p v-else class="store-web-brief__text">{{ c.text }}</p>' +
                        '</div></li>' +
                      '</ul></div>' +
                      '<div class="store-web-brief__fade" aria-hidden="true"><span></span><span></span></div>' +
'<button type="button" class="store-web-arrow store-web-arrow--prev" :class="{ \'is-off\': !rows.brief.prev }" @click="rowGo(\'brief\', -1)"><i class="ic-v2-control-arrow-left-line"></i><span class="sr-only">이전</span></button>' +
'<button type="button" class="store-web-arrow store-web-arrow--next" :class="{ \'is-off\': !rows.brief.next }" @click="rowGo(\'brief\', 1)"><i class="ic-v2-control-arrow-right-line"></i><span class="sr-only">다음</span></button>' +
                    '</div>' +
                  '</div>' +
                  '<div class="store-web-feedback store-web-reveal" style="--reveal-index: 2"><p>AI 요약 정보가 도움이 되었나요?</p><div><button type="button"><i class="ic-v2-community-thumbs-up-line"></i><span class="sr-only">Helpful</span></button><button type="button"><i class="ic-v2-community-thumbs-down-line"></i><span class="sr-only">Not helpful</span></button></div></div>' +
                '</div>' +
              '</div>' +
            '</div>' +

            // ======== 오른쪽 (구매 · 기본 정보 · 추천 상품) — 화면 위 140에 붙어 따라옴 ========
            '<aside class="store-web-detail__aside">' +
              '<div class="store-web-detail__sticky">' +
                '<div class="store-web-buy">' +
                  '<div class="store-web-buy__head">' +
                    '<div class="store-web-buy__title">' +
                      // 보유 뱃지 — 웹 IndieProductCardBadge(ownershipFirst, variant inline): 높이 20 · 좌우 6 · brand-blue · Inter 11 Bold
                      '<div v-if="d.purchased" class="store-web-buy__badges"><div><span class="store-web-owned"><span>In Library</span></span></div></div>' +
                      '<h3>{{ d.title }}</h3>' +
                      // 평가가 있으면 추천율 · 후기 수 (웹 IndieProductPurchaseEvaluation, 나흘벅), 없으면 후기 수만(비활성, 고스트러너)
                      '<p v-if="d.evaluation" class="store-web-buy__reviews store-web-buy__reviews--eval"><button type="button"><i class="ic-v2-community-thumbs-up-fill"></i><span>{{ d.evaluation.rate }}</span></button><i class="store-web-buy__dot" aria-hidden="true"></i><button type="button"><i class="ic-v2-community-reply-line"></i><span>{{ d.evaluation.reviews }}</span></button></p>' +
                      '<p v-else class="store-web-buy__reviews"><span><i class="ic-v2-community-reply-line"></i><span>{{ d.reviews }}</span></span></p>' +
                    '</div>' +
                    // 12-07 쿠폰(사용자 스크린샷, 웹 1027 가격 줄 그대로): 정가 · 아래 쿠폰 적용가(빨강) + 정보 버튼, 오른쪽 쿠폰 받기 — 데이터 coupon 있을 때만
                    '<div v-if="d.coupon" class="store-web-buy__price-row">' +
                      '<div class="store-web-buy__prices">' +
                        '<span class="store-web-buy__price">{{ d.price }}</span>' +
                        '<div class="store-web-buy__coupon-price"><span class="store-web-buy__sale">{{ d.coupon.price }}</span>' +
                          '<div class="store-web-buy__coupon-label"><span>쿠폰 적용가</span><button type="button"><i class="ic-v2-state-info-circle-line"></i><span class="sr-only">쿠폰 적용가 안내</span></button></div>' +
                        '</div>' +
                      '</div>' +
                      '<button type="button" class="store-web-coupon"><span>쿠폰 받기</span><i class="ic-v2-object-download-line"></i></button>' +
                    '</div>' +
                    '<div v-else class="store-web-buy__price">{{ d.price }}</div>' +
                  '</div>' +
                  '<div v-if="!d.purchased" class="store-web-buy__btns">' + // 구매한 게임은 버튼 없음
                    '<button type="button" class="stds-button stds-button-primary store-web-buy__now"><span>바로구매</span></button>' +
                    '<div class="store-web-buy__sub store-web-tertiary-light">' +
                      '<button type="button" class="stds-button stds-button-tertiary"><span><i class="ic-v2-community-like-line"></i>찜하기</span></button>' +
                      '<button type="button" class="stds-button stds-button-tertiary"><span><i class="ic-v2-navigation-cart-fill"></i>장바구니</span></button>' +
                    '</div>' +
                  '</div>' +
                '</div>' +

                '<div class="store-web-detail__extra">' + // 기본 정보 + 추천 상품 (위 48)
                '<div class="store-web-info">' +
                  '<h3 class="store-web-fold"><button type="button" @click="infoOpen = !infoOpen"><span>기본 정보</span><i :class="infoOpen ? \'ic-v2-control-arrow-up-line\' : \'ic-v2-control-arrow-down-line\'"></i></button></h3>' +
                  '<div v-show="infoOpen" class="store-web-info__body">' +
                    '<div class="store-web-info__list">' +
                      '<dl v-for="r in d.info" :key="r.dt"><dt>{{ r.dt }}</dt>' +
                        '<dd>' +
                          '<a v-if="r.link" href="#" @click.prevent>{{ r.link }}</a>' +
                          '<button v-else-if="r.more" type="button" class="store-web-info__more"><span>{{ r.more }}</span><span class="store-web-info__arrow"><i class="ic-v2-control-arrow-right-line"></i></span></button>' +
                          '<template v-else>{{ r.text }}</template>' +
                        '</dd>' +
                      '</dl>' +
                    '</div>' +
                    '<div class="store-web-info__actions">' +
                      '<button type="button" class="stds-button stds-button-tertiary"><i class="ic-v2-navigation-community-line"></i><span>커뮤니티</span></button>' +
                      '<div class="store-web-info__share">' +
                        '<button type="button" class="stds-button stds-button-tertiary"><i class="ic-v2-community-share-line"></i><span>공유하기</span></button>' +
                        '<div v-if="d.shareTip" class="store-web-tip">' +
                          '<div class="store-web-tip__body">{{ d.shareTip }}</div>' +
                          '<svg class="store-web-tip__tail" xmlns="http://www.w3.org/2000/svg" width="20" height="12" viewBox="0 0 20 12" fill="none" aria-hidden="true"><path d="M15.134 0H0.045013L1.29573e-05 9.491C-0.00398704 10.291 0.919013 10.74 1.54601 10.243C1.54601 10.243 10.142 5.016 14.294 0.959L14.609 0.627L15.135 0L15.134 0Z" fill="currentColor"></path></svg>' +
                        '</div>' +
                      '</div>' +
                    '</div>' +
                  '</div>' +

                '</div>' +
                  '<div v-if="!d.purchased" class="store-web-rec">' + // 구매한 게임은 추천 상품 없음(사용자 스크린샷)
                    '<h3 class="store-web-fold"><button type="button" @click="recOpen = !recOpen"><span>추천 상품</span><i class="ic-v2-control-arrow-down-line" :class="{ \'is-up\': recOpen }"></i></button></h3>' +
                    '<ul v-show="recOpen" class="store-web-rec__list">' +
                      '<li v-for="r in d.recommend" :key="r.name">' +
                        '<a href="#" class="store-web-rec__link" @click.prevent></a>' +
                        '<div class="store-web-thumb store-web-rec__thumb"><span></span><img :src="img(r.thumb)" alt="" /></div>' +
                        '<div class="store-web-rec__text">' + '<div v-if="r.badge" class="store-web-badges"><span class="store-web-badge">{{ r.badge }}</span></div>' + '<div><p class="store-web-rec__name">{{ r.name }}</p><p class="store-web-rec__price">{{ r.price }}</p></div></div>' +
                        '<div class="store-web-rec__btns">' +
                          '<button type="button"><i class="ic-v2-community-like-line"></i><span class="sr-only">찜</span></button>' +
                          '<button type="button"><i class="ic-v2-navigation-cart-fill"></i><span class="sr-only">장바구니</span></button>' +
                        '</div>' +
                      '</li>' +
                    '</ul>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</aside>' +

            // ======== 왼쪽 본문 ========
            '<main class="store-web-detail__main">' +
              '<div class="store-web-detail__sections">' +
                // 상품 설명 · 새소식
                '<section class="store-web-detail__section">' +
                  '<div>' +
                    '<div class="store-web-head"><h3>상품 설명</h3></div>' +
                    '<div class="store-web-box store-web-desc">' +
                      '<div class="store-web-desc__wrap">' +
                        '<div class="store-web-desc__view" :class="{ \'is-folded\': !descOpen }" v-html="descHtml"></div>' +
                        '<button type="button" class="store-web-desc__toggle" @click="descOpen = !descOpen">{{ descOpen ? \'접기\' : \'펼쳐서 보기\' }}<i :class="descOpen ? \'ic-v2-control-arrow-up-line\' : \'ic-v2-control-arrow-down-line\'"></i></button>' +
                      '</div>' +
                      '<div class="store-web-desc__tags"><a v-for="t in d.tags" :key="t" href="#" @click.prevent><span>{{ t }}</span></a></div>' +
                    '</div>' +
                  '</div>' +
                  '<div>' +
                    '<div class="store-web-head"><h3>새소식</h3><button type="button" class="store-web-more"><span>전체보기</span><i class="ic-v2-control-arrow-right-line"></i></button></div>' +
                    '<ul class="store-web-posts">' +
                      '<li v-for="n in d.news" :key="n.title"><a href="#" @click.prevent>' +
                        '<div v-if="n.thumb" class="store-web-thumb store-web-posts__thumb"><span></span><img :src="img(n.thumb)" alt="" /></div>' +
                        '<div class="store-web-posts__text">' +
                          '<div class="store-web-posts__main"><p class="store-web-posts__title">{{ n.title }}</p><p class="store-web-posts__body">{{ n.body }}</p></div>' +
                          '<div class="store-web-posts__meta"><span v-if="n.author">{{ n.author }}</span><span>{{ n.date }}</span></div>' +
                        '</div>' +
                      '</a></li>' +
                    '</ul>' +
                  '</div>' +
                '</section>' +

                // 창작자/배급사의 다른 상품
                '<section class="store-web-detail__section">' +
                  // DLC 및 추가 상품 — 세 줄씩 한 장(386 · 사이 8), 나흘벅
                  '<div v-if="d.dlc">' +
                    '<div class="store-web-head"><h3>DLC 및 추가 상품</h3></div>' +
                    '<div class="store-web-dlc store-web-group">' +
                      '<div ref="row-dlc" class="store-web-dlc__scroll" @scroll="rowUpdate(\'dlc\')"><ul>' +
                        '<li v-for="(page, pi) in d.dlc" :key="pi" class="store-web-dlc__page"><ul>' +
                          '<li v-for="x in page" :key="x.name" class="store-web-row">' +
                            '<a href="#" class="store-web-row__link" @click.prevent></a>' +
                            '<div class="store-web-thumb store-web-row__thumb"><span></span><img :src="img(x.thumb)" alt="" /></div>' +
                            '<div class="store-web-rec__text">' + '<div v-if="x.badge" class="store-web-badges"><span class="store-web-badge">{{ x.badge }}</span></div>' + '<div><p class="store-web-rec__name">{{ x.name }}</p><p class="store-web-rec__price">{{ x.price }}</p></div></div>' +
                            '<div class="store-web-rec__btns"><button type="button"><i class="ic-v2-community-like-line"></i><span class="sr-only">찜</span></button><button type="button"><i class="ic-v2-navigation-cart-fill"></i><span class="sr-only">장바구니</span></button></div>' +
                          '</li>' +
                        '</ul></li>' +
                      '</ul></div>' +
'<button type="button" class="store-web-arrow store-web-arrow--prev" :class="{ \'is-off\': !rows.dlc.prev }" @click="rowGo(\'dlc\', -1)"><i class="ic-v2-control-arrow-left-line"></i><span class="sr-only">이전</span></button>' +
'<button type="button" class="store-web-arrow store-web-arrow--next" :class="{ \'is-off\': !rows.dlc.next }" @click="rowGo(\'dlc\', 1)"><i class="ic-v2-control-arrow-right-line"></i><span class="sr-only">다음</span></button>' +
                    '</div>' +
                  '</div>' +
                  // 이 상품이 포함된 컬렉션 — 카드 398(사이 16), 포함 상품 3개 이상이면 3.45초마다 한 칸씩 위로 (웹 롤링)
                  '<div v-if="d.collections">' +
                    '<div class="store-web-head"><div class="store-web-head__row"><h3>이 상품이 포함된 컬렉션</h3><button type="button" class="store-web-head__help"><i class="ic-v2-state-info-circle-fill"></i><span class="sr-only">Help</span></button></div></div>' +
                    '<div class="store-web-cols store-web-group" @mouseenter="colHover = true" @mouseleave="colHover = false">' +
                      '<div ref="row-cols" class="store-web-cols__scroll" @scroll="rowUpdate(\'cols\')"><ul>' +
                        '<li v-for="(c, ci) in d.collections" :key="c.name" class="store-web-col"><div class="store-web-col__box">' +
                          '<div class="store-web-col__top">' +
                            '<div class="store-web-col__media"><a href="#" class="store-web-col__thumb" @click.prevent><span></span><img :src="img(c.img)" alt="" /></a>' +
                              '<button v-if="c.items.length > 2" type="button" class="store-web-col__chip"><i class="ic-v2-object-game-fill"></i><span>총 {{ c.items.length }}개 상품<i class="ic-v2-control-arrow-right-line"></i></span></button>' +
                            '</div>' +
                            '<div class="store-web-col__row">' +
                              '<div class="store-web-col__text"><a href="#" @click.prevent></a><p class="store-web-col__name">{{ c.name }}</p><p class="store-web-col__price"><span v-if="c.disc" class="store-web-card__disc">{{ c.disc }}</span><span>{{ c.price }}</span></p></div>' +
                              '<div class="store-web-col__btns"><button type="button" class="store-web-col__like" aria-label="찜"><i class="ic-v2-community-like-line"></i></button><button type="button" class="store-web-col__cart"><i class="ic-v2-navigation-cart-fill"></i><span>장바구니</span></button></div>' +
                            '</div>' +
                          '</div>' +
                          '<div class="store-web-col__items"><ul :style="colStyle(ci)" @transitionend.self="colEnd(ci)">' +
                            '<li v-for="(x, xi) in colItems(c)" :key="xi" class="store-web-col__item"><div class="store-web-thumb store-web-col__item-thumb"><span></span><img :src="img(x.thumb)" alt="" /></div>' +
                              '<div class="store-web-col__item-text">' + '<div v-if="x.badge" class="store-web-badges"><span class="store-web-badge">{{ x.badge }}</span></div>' + '<p>{{ x.name }}</p></div></li>' +
                          '</ul></div>' +
                        '</div></li>' +
                      '</ul></div>' +
'<button type="button" class="store-web-arrow store-web-arrow--prev" :class="{ \'is-off\': !rows.cols.prev }" @click="rowGo(\'cols\', -1)"><i class="ic-v2-control-arrow-left-line"></i><span class="sr-only">이전</span></button>' +
'<button type="button" class="store-web-arrow store-web-arrow--next" :class="{ \'is-off\': !rows.cols.next }" @click="rowGo(\'cols\', 1)"><i class="ic-v2-control-arrow-right-line"></i><span class="sr-only">다음</span></button>' +
                    '</div>' +
                  '</div>' +
                  '<div>' +
                    '<div class="store-web-head"><h3>창작자/배급사의 다른 상품</h3></div>' +
                    '<div ref="others" class="store-web-others">' +
                      '<ul class="store-web-others__track" :style="{ transform: otherShift() }">' +
                        '<li v-for="(o, i) in d.others" :key="i" class="store-web-card">' +
                          '<div class="store-web-thumb store-web-card__img"><span></span><img :src="otherImg(i)" alt="" loading="lazy" /></div>' +
                          '<div class="store-web-card__info"><div class="store-web-card__clip">' +
                            '<p class="store-web-card__name">{{ o[0] }}</p>' +
                            '<div class="store-web-card__slide"><div class="store-web-card__move">' +
                              '<p v-if="o[1]" class="store-web-card__genre">{{ o[1] }}</p>' +
                              '<p class="store-web-card__price"><span v-if="o[3]" class="store-web-card__disc">{{ o[3] }}</span><span>{{ o[2] }}</span></p>' +
                              '<div class="store-web-card__hover">' +
                                '<p v-if="o[4]" class="store-web-card__rate"><i class="ic-v2-community-thumbs-up-fill"></i><span>{{ o[4] }} 추천</span></p>' +
                                '<div class="store-web-card__btns store-web-tertiary-light">' +
                                  '<button type="button" class="stds-button stds-button-tertiary store-web-card__like"><i class="ic-v2-community-like-line"></i></button>' +
                                  '<button type="button" class="stds-button stds-button-tertiary store-web-card__cart"><span><i class="ic-v2-navigation-cart-fill"></i><span>장바구니</span></span></button>' +
                                '</div>' +
                              '</div>' +
                            '</div></div>' +
                          '</div></div>' +
                          '<a href="#" class="store-web-card__link" @click.prevent></a>' +
                        '</li>' +
                      '</ul>' +
                    '</div>' +
                    '<div class="store-web-others__nav">' +
                      '<button type="button" class="store-web-round" @click="otherGo(-1)"><i class="ic-v2-control-arrow-left-line"></i><span class="sr-only">이전</span></button>' +
                      '<div class="store-web-dots"><div class="store-web-dots__track" :style="{ transform: \'translateX(\' + (-Math.max(0, dotStart - 1) * 1.1) + \'rem)\' }">' +
                        '<button v-for="p in otherPages" :key="p" type="button" :class="{ \'is-active\': p - 1 === otherPage }" :style="{ transform: \'scale(\' + dotScale(p - 1) + \')\' }" @click="otherPage = p - 1"></button>' +
                      '</div></div>' +
                      '<button type="button" class="store-web-round" @click="otherGo(1)"><i class="ic-v2-control-arrow-right-line"></i><span class="sr-only">다음</span></button>' +
                    '</div>' +
                  '</div>' +
                '</section>' +

                // 관련 링크 · 시스템 요구 사항 · 판매자 정보
                '<section class="store-web-detail__section">' +
                  '<section>' +
                    '<div class="store-web-head"><h3>관련 링크</h3></div>' +
                    '<div class="store-web-links"><ul>' +
                      '<li v-for="l in d.links" :key="l.label"><a href="#" @click.prevent><span class="store-web-links__icon"><i :class="l.icon"></i></span><span class="store-web-links__label">{{ l.label }}</span></a></li>' +
                    '</ul></div>' +
                  '</section>' +
                  '<div>' +
                    '<div class="store-web-head"><h3>시스템 요구 사항</h3></div>' +
                    '<div class="store-web-box store-web-sys">' +
                      '<div class="store-web-sys__cols">' +
                        '<div v-for="col in sysCols" :key="col[0]" class="store-web-sys__col">' +
                          '<h4>{{ col[0] }}</h4>' +
                          '<dl><div v-for="r in col[1]" :key="r[0]"><dt>{{ r[0] }}</dt><dd>{{ r[1] }}</dd></div></dl>' +
                        '</div>' +
                      '</div>' +
                      '<p class="store-web-sys__notice">{{ d.system.notice }}</p>' +
                    '</div>' +
                  '</div>' +
                  '<section>' +
                    '<ul class="store-web-seller"><li><button type="button"><span>판매자 정보</span><i class="ic-v2-control-arrow-right-line"></i></button></li></ul>' +
                  '</section>' +
                '</section>' +

                // 추천 리뷰&공략 · 상품 후기
                '<section class="store-web-detail__section">' +
                  '<div>' +
                    '<div class="store-web-head"><h3>추천 리뷰&amp;공략</h3><button type="button" class="store-web-more"><span>전체보기</span><i class="ic-v2-control-arrow-right-line"></i></button></div>' +
                    '<ul class="store-web-posts">' +
                      '<li v-for="r in d.reviewsList" :key="r.date"><a href="#" @click.prevent>' +
                        '<div v-if="r.thumb" class="store-web-thumb store-web-posts__thumb"><span></span><img :src="img(r.thumb)" alt="" /></div>' +
                        '<div class="store-web-posts__text">' +
                          '<div class="store-web-posts__main"><p class="store-web-posts__title">{{ r.title }}</p><p class="store-web-posts__body">{{ r.body }}</p></div>' +
                          '<div class="store-web-posts__meta"><span v-if="r.author">{{ r.author }}</span><span>{{ r.date }}</span></div>' +
                        '</div>' +
                      '</a></li>' +
                    '</ul>' +
                  '</div>' +
                  '<section>' +
                    '<div class="store-web-head"><div class="store-web-head__row"><h3>상품 후기</h3><a href="#" class="store-web-head__link" @click.prevent><span>상품 후기 제공 기준</span><i class="ic-v2-control-web-link-line"></i></a></div></div>' +
                    // 후기가 있으면 요약 + AI 후기 요약 + 목록(웹 첫 10개) + 더보기 (나흘벅)
                    '<div v-if="pr" class="store-web-box store-web-reviews">' +
                      '<div class="store-web-reviews__summary">' +
                        '<div class="store-web-reviews__rate"><span class="store-web-reviews__rate-icon"><i class="ic-v2-community-thumbs-up-fill"></i></span><strong>{{ pr.rate }}</strong><p>{{ pr.count }}</p></div>' +
                        '<span class="store-web-reviews__divider" aria-hidden="true"></span>' +
                        '<div class="store-web-reviews__bytime"><p>플레이 시간별 추천 비율</p><dl><template v-for="t in pr.byTime" :key="t[0]"><dt>{{ t[0] }}</dt><dd class="store-web-reviews__bar" aria-hidden="true"><span :style="{ width: t[1] }"></span></dd><dd class="store-web-reviews__pct">{{ t[1] }}</dd></template></dl></div>' +
                      '</div>' +
                      '<div class="store-web-reviews__wrap">' +
                        '<div class="store-web-reviews__title"><h4>후기 <span>{{ pr.total }}</span></h4><button type="button" class="store-web-reviews__sort">{{ pr.sort }}<i class="ic-v2-control-arrow-down-line"></i></button></div>' +
                        '<div class="store-web-reviews__ai">' +
                          '<div class="store-web-reviews__ai-head"><span class="store-web-ai-icon store-web-ai-icon--sm" v-html="aiIcon(\'review\')"></span><h5>AI 후기 요약</h5><span class="store-web-beta store-web-beta--sm" v-html="betaIcon()"></span><button type="button" class="store-web-info-btn"><i class="ic-v2-state-info-circle-line"></i><span class="sr-only">About AI summary</span></button></div>' +
                          '<div class="store-web-reviews__ai-body"><ul class="store-web-reviews__chips"><li v-for="c in pr.chips" :key="c"><button type="button" class="store-web-chip">{{ c }}</button></li></ul>' +
                          '<div class="store-web-feedback"><p>AI 요약 정보가 도움이 되었나요?</p><div><button type="button"><i class="ic-v2-community-thumbs-up-line"></i><span class="sr-only">Helpful</span></button><button type="button"><i class="ic-v2-community-thumbs-down-line"></i><span class="sr-only">Not helpful</span></button></div></div>' +
                          '</div>' +
                        '</div>' +
                        '<div class="store-web-reviews__list"><ul>' +
                          '<li v-for="(r, ri) in pr.list" :key="ri" class="store-web-review"><span class="store-web-review__avatar"><img :src="img(r.avatar)" alt="" /></span>' +
                            '<div class="store-web-review__main"><div class="store-web-review__top">' +
                              '<div class="store-web-review__headrow"><div class="store-web-review__who"><p><button type="button">{{ r.nick }}</button></p><p class="store-web-review__meta"><template v-if="r.play"><span>{{ r.play }}</span><span class="store-web-review__dot" aria-hidden="true"></span></template><span>{{ r.date }}</span></p></div>' +
                                '<button type="button" class="store-web-review__more"><i class="ic-v2-navigation-option-vertical-fill"></i><span class="sr-only">더보기</span></button></div>' +
                              '<div class="store-web-review__body" v-html="r.html.split(\'{dir}\').join(imgDir)"></div>' +
                            '</div>' +
                            '<div class="store-web-review__actions"><button type="button" class="store-web-review__reply"><i class="ic-v2-community-reply-line"></i>댓글</button><div><button type="button"><i class="ic-v2-community-thumbs-up-line"></i><span class="sr-only">Helpful</span>0</button><button type="button"><i class="ic-v2-community-thumbs-down-line"></i><span class="sr-only">Not helpful</span>0</button></div></div>' +
                            '</div>' +
                          '</li>' +
                        '</ul>' +
                        '<button type="button" class="store-web-reviews__more">더보기<i class="ic-v2-control-arrow-down-line"></i></button></div>' +
                      '</div>' +
                    '</div>' +
                    '<div v-else class="store-web-box store-web-empty"><div class="store-web-empty__in"><div>' +
                      '<span class="store-web-empty__icon"><i class="ic-v2-community-thumbs-up-fill"></i></span>' +
                      '<p>아직 상품 평가와 후기가 없어요.<br>상품 이용 후 첫 번째 후기를 남겨보세요!</p>' +
                    '</div></div></div>' +
                  '</section>' +
                '</section>' +
              '</div>' +
              '<p class="store-web-detail__report"><span>상품에 문제가 있나요?</span><button type="button">신고하기</button></p>' +
            '</main>' +
          '</div>' +
        '</div>' +
      '</div>',
  });

  if (typeof StoreNavBar !== 'undefined') app.component('store-nav-bar', StoreNavBar);
  app.mount(selector);
  return app;
}
