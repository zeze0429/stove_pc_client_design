/**
 * 라운지 홈 (챌린지) — Vue 3 CDN 컴포넌트
 * -------------------------------------------------------------
 * 실제 lounge.onstove.com/ko 홈을 다시 실측해 옮긴 것 (2026-12-08, 사용자 "라운지 페이지 업데이트됨, 달라진 부분 반영 · 우측도").
 * 홈이 "챌린지" 이벤트 화면으로 바뀜: 1단 맨 위 챌린지(EVENT) + 진행 중 챌린지 4개, 2단 챌린지 태그 줄 · 히어로 ·
 * 주목받는 글 · 결과 발표 · 최신/인기/수상작/내 참여작 탭 + 챌린지 글 피드, 3단 프로필(부스트 줄) · 미션 · 챌린지 참여글 · 수상작 다시보기.
 * 1단 "오늘의 1등 [다시보기]"는 웹에 다시 생겨 넣음(사용자 12-08 "웹대로 넣어" — 11-17 전부 빼기 규칙의 예외, 라운지 메뉴만).
 * 글 · 작성자 · 썸네일 · 배너는 12-08 웹에서 받아 온 고정 데이터(assets/lounge/v3-*, STOVE 공개 CDN, 사용자 허락).
 * 구글 광고 자리(피드 중간)는 뺐다. 예전 트렌드 피드 · 지난 인기글 · 미니 배너(v2-*)는 웹에서 없어져 뺐다(파일은 남김).
 *
 * 반응형은 라운지 웹 그대로 — 기준은 라운지 화면 폭(= 클라이언트 콘텐츠 영역 .main):
 *   1280 미만: 1단 아이콘 레일 72 / 2단 남는 폭(최대 812, 안쪽 여백 32) / 3단 328 / 피드 글은 작은 모양(제목 16 · 썸네일 111×74)
 *   1280 이상: 1단 글자 메뉴 248 / 3단 364 / 피드 글은 큰 모양(제목 20 Bold · 썸네일 178×120)
 *   1380 이상: 2단 · 3단 사이 48, 가운데 정렬
 * 스타일은 css/lounge.css.
 */

// 진행 중 챌린지 — 1단 하위 메뉴 · 2단 태그 줄 공용 (img = 태그 줄 썸네일)
var LOUNGE_CHALLENGES = [
  { tag: '덤벼라월요일', img: 'v3-tag-1.webp' },
  { tag: '계좌가울고있다', img: 'v3-tag-2.webp' },
  { tag: '내가주인공이라면', img: 'v3-tag-3.webp' },
  { tag: '캐스팅은내가한다', img: 'v3-tag-4.webp' },
];

// 1단 — 아이콘 레일(좁을 때) · 글자 메뉴(넓을 때) 공용. chip: event(EVENT 반짝임) · replay(다시보기)
var LOUNGE_MENU = [
  { id: 'challenge', label: '챌린지', icon: 'ic-v2-media-image-flash-on-fill', chip: 'event', challenges: true },
  { id: 'explore', label: '탐색', icon: 'ic-v2-control-long-arrow-up-circle-line', rotate: true },
  { id: 'tags', label: '인기 태그', icon: 'ic-v2-control-preview-line', fold: true },
  { id: 'following', label: '팔로잉', icon: 'ic-v2-community-officialtag-line', edit: true, fold: true },
  { id: 'game-feed', label: '게임 피드', icon: 'ic-v2-object-game-line', fold: true },
  { id: 'today', label: '오늘의 1등', icon: 'ic-v2-object-fire-line', chip: 'replay' },
  { id: 'notice', label: '공지', icon: 'ic-v2-object-notice-line' },
];

var LOUNGE_TICKER = '주제는 라운지가, 상금은 여러분이! 챌린지 OPEN🔥';

// 주목받는 글 (09:00 기준)
var LOUNGE_SPOTLIGHT = [
  { title: '월요일은 피곤해 ☠️💩 하지만 사야할게 있는자는 출근합니다!', temp: '1,007' },
  { title: '스토브 보유게임 3040 유저의 야근하다가 미녀와 갇혀 버렸습니다입니다.', temp: '786' },
  { title: '월요일 버티는 나만의 소소한 루틴 (feat. 구내식당 & 배달앱)', temp: '1,187' },
];
var LOUNGE_RESULT = { tag: '#장르취향공개', text: ' 챌린지 당선작 공개🎉' };
var LOUNGE_TABS = ['최신', '인기', '🏆수상작 모아보기', '내 참여작'];

// 챌린지 글 피드 (최신) — avatar · thumb는 assets/lounge/ 파일 이름
var LOUNGE_FEED = [
  { tag: '계좌가울고있다', temp: 0, avatar: 'v3-avatar-01.webp', name: '빙롤로호', time: '3분 전', title: '주제가...내가 생각하는 그건가?',
    body: '그 삐에로 아저씨 짤 나오는거', boost: 0, reply: 0 },
  { tag: '계좌가울고있다', temp: 0, avatar: 'v3-avatar-02.webp', name: 'Sitou', time: '12분 전', title: '코스피가 9천 갈때',
    body: '박스피를 믿고 투자했던 나는 레버러지, 인버스는 신중하게 사용합니다. 변동성에 다 녹아뿟으요~~ㅠㅜ 흙흙 주식의 제 1,2원칙 잘 지키겟습니다. 미장만 할게요 ㅠㅜ', boost: 0, reply: 0, thumb: 'v3-feed-02.webp' },
  { tag: '계좌가울고있다', temp: 0, avatar: 'v3-avatar-default03.png', name: '간G쟁이', time: '13분 전', title: '로스트아크에 현질 너무많이한거에비해',
    body: '감가가 너무심하긴하다ㅠ....', boost: 0, reply: 0 },
  { tag: '계좌가울고있다', temp: 3, avatar: 'v3-avatar-04.webp', name: '거제야호', time: '40분 전', title: '인간이 쾌락을 느끼는 순위',
    body: '6월 12일 낌새가 안좋아 다 팔고 2시간 뒤 폭락 도파민 터진다!!', boost: 0, reply: 1, thumb: 'v3-feed-04.webp', count: 2 },
  { tag: '캐스팅은내가한다', temp: 0, avatar: 'v3-avatar-default02.png', name: '로드맨11', time: '1시간 전', title: '스케치 코미디 개그맨들 모아서 영화 만들어보고 싶네요',
    body: '유튜브 보면 스케치 코미디하는 분들 연기력도 훌륭하고 재미있던데 이 사람들 캐스팅해서 영화 제작해봐도 재밌을 것 같습니다', boost: 0, reply: 0 },
  { tag: '계좌가울고있다', temp: 0, avatar: 'v3-avatar-default02.png', name: '로드맨11', time: '1시간 전', title: '나는 주식도 안하는데...',
    body: '주식도 안하는데 왜 계좌는 울고 있느냔 말이야!!!', boost: 0, reply: 0 },
  { tag: '계좌가울고있다', temp: 0, avatar: 'v3-avatar-06.webp', name: '멍멍이가귀여운', time: '1시간 전', title: '국장은 하지 말지어다',
    body: '근데 왜 미장도 녹고있니 끼야아아아악', boost: 0, reply: 0 },
  { tag: '계좌가울고있다', temp: 40, avatar: 'v3-avatar-07.webp', name: '맛초킹에햇반', time: '7시간 전', title: '2025년 화제의 주식밈을 아시나요?',
    body: "해당 밈을 알고 계신가요? 해당 사진의 광대는 공포영화 '그것'에 등장하는 광대 페니와이즈입니다. 주식과 아무 상관없는 공포영화속 광대 캐릭터가 주식밈에 쓰인 이유는", boost: 4, reply: 0, thumb: 'v3-feed-08.webp', count: 8 },
  { tag: '계좌가울고있다', temp: 33, avatar: 'v3-avatar-08.webp', name: 'STOVE58937372795960', time: '7시간 전', title: '제가 이번에 손절을 했는데요.....',
    body: '이계좌는 아니고 못버티겠어서 손절을 했는데 그때 하닉이 1050000원인가 그랬거든요??? 근데 지금 또 올랐네요????', boost: 3, reply: 1, thumb: 'v3-feed-09.webp' },
  { tag: '계좌가울고있다', temp: 30, avatar: 'v3-avatar-default02.png', name: '246810', time: '8시간 전', title: '하이닉스는 다들 동지 아닌가?',
    body: '올해 제 심장을 들었다 놨다 한 SK하이닉스와 제 계좌의 파란만장한 일대기를 풀면 다들 공감하실 것 같아서요. 📉', boost: 3, reply: 0 },
  { tag: '덤벼라월요일', temp: 30, avatar: 'v3-avatar-09.webp', name: '은보배', time: '8시간 전', title: '이것으로 월요병 극복합시다 !',
    body: '그것은 바로... 백수가 되는 것입니다! 아앗.. 때리지 마세요... 사람은 아무리 힘든 일도 반복적으로 하다보면 습관이 되고 힘들지 않게 되기도 하잖아요?!', boost: 3, reply: 0 },
];

// 3단 — 챌린지 참여글 · 수상작 다시보기 (temp = 숫자 글자 그대로, 색 단계는 loungeTempTier)
var LOUNGE_JOINED = [
  { title: '오란고교 사교클럽 실사 캐스팅', temp: '675', reply: 11, thumb: 'v3-side-1.webp' },
  { title: '월요일을 극복하는 방법 뉴스 오피셜', temp: '707', reply: 35, thumb: 'v3-side-2.webp' },
  { title: '링크 스따또가 된다면 동물의 숲에 가고싶네요', temp: '414', reply: 10, thumb: 'v3-side-3.webp' },
];
var LOUNGE_WINNERS = [
  { title: '인생은 우사기처럼 (살고싶은..)', temp: '1,491', reply: 49, thumb: 'v3-win-1.webp', count: 7 },
  { title: "전체적으로 '나'를 표절한 캐릭터임", temp: '721', reply: 29, thumb: 'v3-win-2.webp' },
  { title: '보유 게임 3,005개가 추천하는 STOVE STORE 실사 FMV 게임!', temp: '1,255', reply: 55, thumb: 'v3-win-3.webp', count: 16 },
];

// 미션 — done: 끝난 항목(글자 줄 긋기 · 체크 brand-primary)
var LOUNGE_MISSION = {
  title: '챌린지 이벤트에 참여하고 3,000 플레이크 받으세요',
  items: [
    { label: '챌린지에 글 써보기', icon: 'ic-v2-community-pencil-fill', fill: 'pencil' },
    { label: '챌린지 글에 댓글 쓰기', icon: 'ic-v2-community-reply-fill', done: true },
    { label: '마음에 드는 글 부스트하기', icon: 'ic-v2-object-fire-fill', fill: 'fire' },
  ],
};

var LOUNGE_FOOTER = ['회사 소개', '이용 약관', '개인정보처리방침', '청소년보호정책', '운영정책', '이벤트 규약', '고객센터'];

function loungeAsset(name) { return 'assets/lounge/' + name; }
// 온도 칩 색 단계 (웹 고정 헥스): 100 미만 회색 #858EB4 / 1,000 미만 주황 #FF7B00 / 1,000 이상 빨강 #FF4D00
function loungeTempTier(t) {
  var n = typeof t === 'number' ? t : parseInt(String(t).replace(/,/g, ''), 10);
  return n >= 1000 ? 'lounge-temp--hot' : n >= 100 ? 'lounge-temp--warm' : '';
}

var LoungeMain = {
  data: function () {
    return {
      menu: LOUNGE_MENU,
      challenges: LOUNGE_CHALLENGES,
      selectedMenu: 'challenge',
      selectedChallenge: '',
      ticker: LOUNGE_TICKER,
      spotlight: LOUNGE_SPOTLIGHT,
      result: LOUNGE_RESULT,
      tabs: LOUNGE_TABS,
      selectedTab: '최신',
      feed: LOUNGE_FEED,
      joined: LOUNGE_JOINED,
      winners: LOUNGE_WINNERS,
      mission: LOUNGE_MISSION,
      footer: LOUNGE_FOOTER,
    };
  },
  methods: { asset: loungeAsset, tier: loungeTempTier },
  template:
    '<div class="lounge">' +

      // ---- 1단 (좁을 때): 아이콘 레일 ----
      '<nav class="lounge-rail" aria-label="라운지 메뉴">' +
        '<button v-for="m in menu" :key="m.id" class="lounge-rail__item" :class="{ \'is-selected\': selectedMenu === m.id }" type="button" @click="selectedMenu = m.id">' +
          '<span class="lounge-rail__icon"><i :class="[m.icon, { \'is-rotated\': m.rotate }]" aria-hidden="true"></i></span>' +
          '<span class="lounge-rail__text">' +
            '<span class="lounge-rail__label">{{ m.label }}</span>' +
            '<span v-if="m.chip === \'event\'" class="lounge-chip lounge-chip--shine">EVENT</span>' +
            '<span v-else-if="m.chip === \'replay\'" class="lounge-chip lounge-chip--replay">다시보기</span>' +
          '</span>' +
        '</button>' +
      '</nav>' +

      // ---- 1단 (넓을 때): 글자 메뉴 200 ----
      '<nav class="lounge-nav" aria-label="라운지 메뉴">' +
        '<div v-for="m in menu" :key="m.id" class="lounge-nav__group">' +
          '<button class="lounge-nav__item" :class="{ \'is-selected\': selectedMenu === m.id }" type="button" @click="selectedMenu = m.id">' +
            '<span class="lounge-nav__main">' +
              '<i :class="[m.icon, { \'is-rotated\': m.rotate }]" aria-hidden="true"></i>' +
              '<span class="lounge-nav__label">{{ m.label }}<span v-if="m.edit" class="lounge-nav__edit"><i class="ic-v2-community-pencil-fill" aria-hidden="true"></i></span></span>' +
              '<span v-if="m.chip === \'event\'" class="lounge-chip lounge-chip--shine">EVENT</span>' +
              '<span v-else-if="m.chip === \'replay\'" class="lounge-chip lounge-chip--replay">다시보기</span>' +
            '</span>' +
            '<i v-if="m.fold" class="ic-v2-control-select-arrow-up-fill lounge-nav__fold" aria-hidden="true"></i>' +
          '</button>' +
          // 챌린지 하위 — 진행 중 챌린지 + 전체보기 (웹은 펼쳐진 채)
          '<div v-if="m.challenges" class="lounge-nav__subs">' +
            '<a v-for="c in challenges" :key="c.tag" class="lounge-nav__sub" href="#" @click.prevent>' +
              '<i class="ic-v2-community-hashtag-line" aria-hidden="true"></i><span>{{ c.tag }}</span>' +
            '</a>' +
            '<a class="lounge-nav__more" href="#" @click.prevent><i class="ic-v2-control-add-line" aria-hidden="true"></i>전체보기</a>' +
          '</div>' +
        '</div>' +
        // 챌린지 참여 방법 배너 — 200 폭, 모서리 12, 메뉴 아래 12
        '<a class="lounge-nav__banner" href="#" @click.prevent><img :src="asset(\'v3-banner-challenge-guide.webp\')" alt="주제별 챌린지 참여 방법" /></a>' +
      '</nav>' +

      // ---- 2단 + 3단 ----
      '<div class="lounge-wrap">' +
        '<div class="lounge-row">' +
          '<section class="lounge-center">' +
            // 이벤트 소식 한 줄 — 좌우 화살표로 넘김
            '<div class="lounge-ticker">' +
              '<a class="lounge-ticker__link" href="#" @click.prevent>' +
                '<span class="lounge-chip lounge-chip--event">이벤트</span>' +
                '<span class="lounge-ticker__text">{{ ticker }}</span>' +
              '</a>' +
              '<span class="lounge-ticker__nav">' +
                '<button class="lounge-ticker__arrow" type="button" aria-label="이전 소식"><i class="ic-v2-control-arrow-left-line"></i></button>' +
                '<i class="lounge-ticker__div" aria-hidden="true"></i>' +
                '<button class="lounge-ticker__arrow" type="button" aria-label="다음 소식"><i class="ic-v2-control-arrow-right-line"></i></button>' +
              '</span>' +
            '</div>' +

            '<div class="lounge-challenge">' +
              // 챌린지 태그 줄 — 모아보기 버튼 42 + 전체 · 태그 칩(가로 스크롤, 오른쪽 끝 페이드 + 화살표)
              '<div class="lounge-tagrow">' +
                '<a class="lounge-tagrow__grid" href="#" @click.prevent aria-label="챌린지 모아보기"><i class="ic-v2-community-view-card-fill" aria-hidden="true"></i></a>' +
                '<div class="lounge-tagrow__scroll">' +
                  '<div class="lounge-tagrow__list">' +
                    '<button class="lounge-tagchip lounge-tagchip--all" :class="{ \'is-selected\': !selectedChallenge }" type="button" @click="selectedChallenge = \'\'">전체</button>' +
                    '<button v-for="c in challenges" :key="c.tag" class="lounge-tagchip" :class="{ \'is-selected\': selectedChallenge === c.tag }" type="button" @click="selectedChallenge = c.tag">' +
                      '<img :src="asset(c.img)" alt="" /><span>#{{ c.tag }}</span>' +
                    '</button>' +
                  '</div>' +
                  '<span class="lounge-tagrow__fade" aria-hidden="true"></span>' +
                  '<button class="lounge-tagrow__arrow" type="button" aria-label="다음 챌린지"><span><i class="ic-v2-control-arrow-right-line"></i></span></button>' +
                '</div>' +
              '</div>' +

              '<div class="lounge-challenge__body">' +
                // 히어로 — 배경 그림 + 로고 + 문구 2줄 + 흰 버튼 2개
                '<div class="lounge-hero">' +
                  '<div class="lounge-hero__bg"><img :src="asset(\'v3-hero-bg.webp\')" alt="" /></div>' +
                  '<div class="lounge-hero__inner">' +
                    '<div class="lounge-hero__head">' +
                      '<h2 class="lounge-hero__logo"><img :src="asset(\'v3-hero-logo.webp\')" alt="챌린지 참여작 모두보기" /></h2>' +
                      '<div class="lounge-hero__copy"><p class="lounge-hero__lead">주제만 골라 썰 풀면, 나도 상금의 주인공?</p><p class="lounge-hero__sub">지금 끌리는 챌린지부터 찾아봐!👇👇👇</p></div>' +
                    '</div>' +
                    '<div class="lounge-hero__btns">' +
                      '<button class="lounge-hero__btn" type="button"><i class="ic-v2-state-help-circle-fill" aria-hidden="true"></i><span>챌린지 참여 방법</span></button>' +
                      '<a class="lounge-hero__btn" href="#" @click.prevent><i class="ic-v2-community-view-card-fill" aria-hidden="true"></i><span>참여할 챌린지 찾기</span></a>' +
                    '</div>' +
                  '</div>' +
                '</div>' +

                // 주목받는 글 + 결과 발표
                '<div class="lounge-spot">' +
                  '<div class="lounge-spot__block">' +
                    '<div class="lounge-spot__head"><strong>주목받는 글</strong><span class="lounge-spot__time">09:00 기준<i class="ic-v2-object-clock-line" aria-hidden="true"></i></span></div>' +
                    '<ul class="lounge-spot__list">' +
                      '<li v-for="(s, i) in spotlight" :key="i"><a href="#" @click.prevent><span class="lounge-spot__title">{{ s.title }}</span><span class="lounge-chip lounge-chip--shine lounge-spot__temp">{{ s.temp }}℃</span></a></li>' +
                    '</ul>' +
                  '</div>' +
                  '<a class="lounge-result" href="#" @click.prevent>' +
                    '<span class="lounge-result__chip">챌린지 결과 발표</span>' +
                    '<strong class="lounge-result__text"><span>{{ result.tag }}</span>{{ result.text }}</strong>' +
                    '<span class="lounge-result__go">결과 보기<i class="ic-v2-control-long-arrow-right-circle-fill" aria-hidden="true"></i></span>' +
                  '</a>' +
                '</div>' +

                // 탭 + 피드
                '<div class="lounge-list">' +
                  '<div class="lounge-tabs">' +
                    '<button v-for="t in tabs" :key="t" class="lounge-tabs__tab" :class="{ \'is-selected\': selectedTab === t }" type="button" @click="selectedTab = t">{{ t }}</button>' +
                  '</div>' +
                  '<div class="lounge-feed">' +
                    '<article v-for="(p, i) in feed" :key="i" class="lounge-post">' +
                      '<div class="lounge-post__top">' +
                        '<p class="lounge-post__tag"><a href="#" @click.prevent>#{{ p.tag }}</a> 챌린지</p>' +
                        '<span class="lounge-temp lounge-post__temp" :class="tier(p.temp)">{{ p.temp }}℃</span>' +
                      '</div>' +
                      '<div class="lounge-post__content">' +
                        '<div class="lounge-post__text">' +
                          '<div class="lounge-post__head">' +
                            '<span class="lounge-post__author">' +
                              '<span class="lounge-post__author-in"><img class="lounge-post__avatar" :src="asset(p.avatar)" alt="" /><span class="lounge-post__name">{{ p.name }}</span></span>' +
                              '<i class="lounge-post__dot" aria-hidden="true"></i>' +
                              '<span class="lounge-post__time">{{ p.time }}</span>' +
                            '</span>' +
                            '<span class="lounge-post__body-wrap"><strong class="lounge-post__title">{{ p.title }}</strong><span class="lounge-post__body">{{ p.body }}</span></span>' +
                          '</div>' +
                          '<div class="lounge-post__actions">' +
                            '<button class="lounge-post__action" type="button"><i class="ic-v2-object-fire-line"></i><span>부스트 {{ p.boost }}</span></button>' +
                            '<button class="lounge-post__action" type="button"><i class="ic-v2-community-reply-line"></i><span>댓글 {{ p.reply }}</span></button>' +
                          '</div>' +
                        '</div>' +
                        '<span v-if="p.thumb" class="lounge-thumb lounge-thumb--feed">' +
                          '<img :src="asset(p.thumb)" alt="" />' +
                          '<span v-if="p.count" class="lounge-thumb__count lounge-thumb__count--feed">{{ p.count }}</span>' +
                        '</span>' +
                      '</div>' +
                    '</article>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</section>' +

          '<aside class="lounge-aside">' +
            '<div class="lounge-search">' +
              '<span class="lounge-search__placeholder">라운지에서 검색하기</span>' +
              '<i class="ic-v2-navigation-search-line" aria-hidden="true"></i>' +
            '</div>' +
            // 로그인 후 내 프로필 카드 — 이름 · 글/댓글 수 + 프로필 62, 버튼 2개, 구분선 아래 부스트 · 누적 참여 보상
            '<div class="lounge-card lounge-profile">' +
              '<div class="lounge-profile__head">' +
                '<div class="lounge-profile__info">' +
                  '<strong class="lounge-profile__name">휴먼메이드</strong>' +
                  '<div class="lounge-profile__stats"><span>글 11</span><i aria-hidden="true"></i><span>댓글 41</span></div>' +
                '</div>' +
                '<span class="lounge-profile__avatar"><img :src="asset(\'profile-me.png\')" alt="" /></span>' +
              '</div>' +
              '<div class="lounge-profile__btns">' +
                '<button class="lounge-btn lounge-btn--primary" type="button">글쓰기<i class="ic-v2-community-pencil-fill"></i></button>' +
                '<button class="lounge-btn lounge-btn--neutral" type="button">MY홈</button>' +
              '</div>' +
              '<div class="lounge-profile__extra">' +
                '<div class="lounge-profile__row">' +
                  '<span class="lounge-profile__label">부스트<button type="button" aria-label="부스트 안내"><i class="ic-v2-state-info-circle-line"></i></button></span>' +
                  '<span class="lounge-profile__boosts"><i v-for="n in 5" :key="n" class="ic-v2-object-fire-fill" aria-hidden="true"></i></span>' +
                '</div>' +
                '<a class="lounge-profile__row" href="#" @click.prevent>' +
                  '<span class="lounge-profile__label">누적 참여 보상</span>' +
                  '<span class="lounge-profile__reward-value"><strong>500원</strong><i class="ic-v2-control-arrow-right-line" aria-hidden="true"></i></span>' +
                '</a>' +
              '</div>' +
            '</div>' +
            // 미션 카드 — 주황 1px 안쪽 테두리
            '<div class="lounge-card lounge-mission">' +
              '<div class="lounge-mission__head"><span class="lounge-mission__chip">미션</span><strong>{{ mission.title }}</strong></div>' +
              '<ul class="lounge-mission__list">' +
                '<li v-for="m in mission.items" :key="m.label" :class="{ \'is-done\': m.done }">' +
                  '<i class="lounge-mission__icon" :class="[m.icon, m.fill ? \'lounge-mission__icon--\' + m.fill : \'\']" aria-hidden="true"></i>' +
                  '<span class="lounge-mission__label">{{ m.label }}</span>' +
                  '<i class="ic-v2-control-check-line lounge-mission__check" aria-hidden="true"></i>' +
                '</li>' +
              '</ul>' +
            '</div>' +
            // 챌린지 참여글 · 수상작 다시보기 — 같은 목록 모양
            '<div v-for="sec in [{ title: \'챌린지 참여글\', list: joined }, { title: \'챌린지 수상작 다시보기\', list: winners }]" :key="sec.title" class="lounge-recs">' +
              '<strong class="lounge-recs__title">{{ sec.title }}</strong>' +
              '<div class="lounge-recs__list">' +
                '<a v-for="(r, i) in sec.list" :key="i" class="lounge-rec" href="#" @click.prevent>' +
                  '<span class="lounge-rec__text">' +
                    '<strong class="lounge-rec__title">{{ r.title }}</strong>' +
                    '<span class="lounge-rec__meta"><span class="lounge-temp" :class="tier(r.temp)">{{ r.temp }}℃</span><span>댓글 {{ r.reply }}</span></span>' +
                  '</span>' +
                  '<span class="lounge-thumb lounge-thumb--rec">' +
                    '<img :src="asset(r.thumb)" alt="" />' +
                    '<span v-if="r.count" class="lounge-thumb__count">{{ r.count }}</span>' +
                  '</span>' +
                '</a>' +
              '</div>' +
            '</div>' +
            '<footer class="lounge-footer">' +
              '<nav class="lounge-footer__links"><a v-for="f in footer" :key="f" href="#" :class="{ \'is-strong\': f === \'개인정보처리방침\' }" @click.prevent>{{ f }}</a></nav>' +
              '<div class="lounge-footer__bottom">' +
                '<small class="lounge-footer__copy">© Smilegate. All Rights Reserved.</small>' +
                '<span class="lounge-footer__logo">Smilegate</span>' +
              '</div>' +
            '</footer>' +
          '</aside>' +
        '</div>' +
      '</div>' +

    '</div>',
};

function mountLoungeMain(selector) {
  return Vue.createApp(LoungeMain).mount(selector);
}
