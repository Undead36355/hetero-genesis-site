'use strict';
const languageCodes = {english:'en',schinese:'zh-CN',tchinese:'zh-TW',japanese:'ja',koreana:'ko'};
const catalogCodes = {english:'en',schinese:'zh-Hans',tchinese:'zh-Hant',japanese:'ja',koreana:'ko'};
const en = {
skip:'Skip to content',language:'Language',trailerNav:'Trailer',featuresNav:'Gameplay',demoNav:'Demo',galleryNav:'Screenshots',genre:'2D DEEP-SEA ACTION ROGUELITE',hero:'Hetero-\nGenesis',store:'View on Steam ↗',watch:'Watch trailer',platform:'PC · Windows · Single-player',trailerKicker:'SEE IT IN MOTION',trailerTitle:'One body. Many ways to fight.',trailerSummary:'Melee impacts, ranged fire, organ grafting and transformation — captured from the PC version.',trailerLabel:'GAMEPLAY TRAILER · 1:40',mediaNote:'Footage shows the PC game. The demo offers a curated selection of its content.',featuresKicker:'GRAFT / FIGHT / EVOLVE',featuresTitle:'Every organ changes the next fight.',demoKicker:'YOUR FIRST DIVE',demoTitle:'A complete dive.\nA body of your own.',demoDescription:'Start as an octopus, jellyfish or sea snake. Graft organs, survive ten waves and discover new ways to evolve. Unlock a hermit crab for your next dive.',demoDate:'Free demo available now on Steam',demoCta:'Play the free demo ↗',waves:'waves per dive',organs:'graftable organs',synergies:'organ synergies',species:'starting species + unlock',demoLine1:'Three bosses and choices that reshape your body.',demoLine2:'A0 difficulty, with A1 unlocked after a successful dive.',demoLine3:'Three unlockable contracts. No playtime countdown.',demoLine4:'English, Simplified Chinese, Traditional Chinese, Japanese and Korean.',demoScope:'The full game is available on Steam with more species and organs to discover.',galleryKicker:'FROM THE DEEP',galleryTitle:'Meet the ocean that fights back.',gallerySummary:'Combat, organ choices, body assembly and evolution. Select a frame to see it up close.',atlasKicker:'PLAN YOUR NEXT BODY',atlasTitle:'Explore demo species, organs and synergies',atlasNote:'Browse the organs and synergies in the demo. Search by name or effect.',category:'Category',search:'Search',atlasSpecies:'Species',atlasOrgans:'Organs',atlasSynergies:'Synergies',noResults:'No matching entries.',contactTitle:'Bring your strange builds back.',contactDescription:'Share a build, tell us where your dive went wrong, or get in touch about covering the game.',community:'Steam community ↗',email:'Feedback & press enquiries ↗',finalKicker:'THE NEXT DIVE STARTS WITH A CHOICE.',finalTitle:'What will your body become?',privacy:'Privacy policy',pause:'Pause clip',play:'Play clip',close:'Close screenshot',enlarge:'Enlarge screenshot',loadError:'Some content could not load. Please refresh, or visit our Steam page.',unlock:'Unlockable in the demo',tagline:'Graft weapons onto a living body. Strike with a claw, lash out with a tentacle and protect the organs that keep you alive.',freeDemo:'Free demo',prev:'Previous screenshot',next:'Next screenshot',gallery:['Boss organ weakpoints','A living body in combat','Choose an organ','Attach it to your body','Organ connections and synergies','Choose a starting species','Close-range pressure','The story of your dive','Choose an evolutionary path']};
const dictionaries = {
english:en,
schinese:{skip:'跳到正文',language:'语言',trailerNav:'预告片',featuresNav:'玩法',demoNav:'试玩版',galleryNav:'截图',genre:'2D 深海动作 ROGUELITE',hero:'异构进化',store:'在 Steam 查看 ↗',watch:'观看预告片',platform:'PC · Windows · 单人游戏',trailerKicker:'亲眼看见身体的变化',trailerTitle:'一具身体，不止一种打法。',trailerSummary:'近战冲击、远程发射、器官挂载与物种演化——来自 PC 版本的实机画面。',trailerLabel:'实机预告片 · 1 分 40 秒',mediaNote:'画面来自 PC 版游戏。试玩版收录了其中部分内容。',featuresKicker:'嫁接 / 战斗 / 演化',featuresTitle:'每个器官，都改变下一场战斗。',demoKicker:'你的第一次下潜',demoTitle:'一次完整深潜。\n一具自己的身体。',demoDescription:'从章鱼、水母或海蛇出发，嫁接器官，迎战十波敌人，探索新的演化方向。解锁寄居蟹，让下一次下潜有不同的起点。',demoDate:'免费 Demo 已在 Steam 开放',demoCta:'免费试玩 Demo ↗',waves:'单局战斗波次',organs:'可嫁接器官',synergies:'器官协同',species:'默认物种 + 可解锁物种',demoLine1:'三场 Boss 战，以及改变身体的演化选择。',demoLine2:'从 A0 开始，成功通关后解锁 A1。',demoLine3:'三个可解锁契约，不设试玩倒计时。',demoLine4:'支持简体中文、繁体中文、英语、日语与韩语。',demoScope:'以上为试玩版内容。完整版现已在 Steam 发售，包含更多物种与器官。',galleryKicker:'来自深海',galleryTitle:'认识这片会反击的海洋。',gallerySummary:'战斗、器官选择、身体装配与演化。选择截图，查看细节。',atlasKicker:'计划下一具身体',atlasTitle:'探索 Demo 的物种、器官与协同',atlasNote:'按名称或效果搜索，看看试玩版里有哪些器官可以搭配。',category:'分类',search:'搜索',atlasSpecies:'物种',atlasOrgans:'器官',atlasSynergies:'协同',noResults:'没有匹配的条目。',contactTitle:'带着你的奇异构筑回来。',contactDescription:'分享构筑，告诉我们下潜在哪里出了问题，或联系工作室报道这款游戏。',community:'Steam 社区 ↗',email:'反馈与媒体联系 ↗',finalKicker:'下一次下潜，从一个选择开始。',finalTitle:'你的身体会变成什么？',privacy:'隐私政策',pause:'暂停片段',play:'播放片段',close:'关闭截图',enlarge:'放大截图',loadError:'部分内容加载失败，请刷新页面或访问 Steam 商店。',unlock:'可在 Demo 中解锁',tagline:'嫁接螯钳迎面重击，伸出腕足拉近猎物。迎战一波波深海生物，护住赖以生存的器官。',freeDemo:'免费试玩',prev:'上一张截图',next:'下一张截图',gallery:['Boss 的器官弱点','活着的身体与战斗','选择新的器官','把器官接入身体','器官连接与协同','选择物种起点','近距离战斗压力','这次下潜的身体履历','选择演化方向']},
tchinese:{skip:'跳到正文',language:'語言',trailerNav:'預告片',featuresNav:'玩法',demoNav:'試玩版',galleryNav:'截圖',genre:'2D 深海動作 ROGUELITE',hero:'異構進化',store:'在 Steam 查看 ↗',watch:'觀看預告片',platform:'PC · Windows · 單人遊戲',trailerKicker:'親眼看見身體的變化',trailerTitle:'一具身體，不只一種打法。',trailerSummary:'近戰衝擊、遠程發射、器官掛載與物種演化——來自 PC 版本的實機畫面。',trailerLabel:'實機預告片 · 1 分 40 秒',mediaNote:'畫面來自 PC 版遊戲。試玩版收錄了其中部分內容。',featuresKicker:'嫁接 / 戰鬥 / 演化',featuresTitle:'每個器官，都改變下一場戰鬥。',demoKicker:'你的第一次下潛',demoTitle:'一次完整深潛。\n一具自己的身體。',demoDescription:'從章魚、水母或海蛇出發，嫁接器官，迎戰十波敵人，探索新的演化方向。解鎖寄居蟹，讓下一次下潛有不同的起點。',demoDate:'免費 Demo 已在 Steam 開放',demoCta:'免費試玩 Demo ↗',waves:'單局戰鬥波次',organs:'可嫁接器官',synergies:'器官協同',species:'預設物種 + 可解鎖物種',demoLine1:'三場 Boss 戰，以及改變身體的演化選擇。',demoLine2:'從 A0 開始，成功通關後解鎖 A1。',demoLine3:'三個可解鎖契約，不設試玩倒數計時。',demoLine4:'支援繁體中文、簡體中文、英語、日語與韓語。',demoScope:'以上為試玩版內容。完整版已在 Steam 發售，包含更多物種與器官。',galleryKicker:'來自深海',galleryTitle:'認識這片會反擊的海洋。',gallerySummary:'戰鬥、器官選擇、身體裝配與演化。選擇截圖，查看細節。',atlasKicker:'計畫下一具身體',atlasTitle:'探索 Demo 的物種、器官與協同',atlasNote:'依名稱或效果搜尋，看看試玩版裡有哪些器官可以搭配。',category:'分類',search:'搜尋',atlasSpecies:'物種',atlasOrgans:'器官',atlasSynergies:'協同',noResults:'沒有符合的條目。',contactTitle:'帶著你的奇異構築回來。',contactDescription:'分享構築，告訴我們下潛在哪裡出了問題，或聯絡工作室報導這款遊戲。',community:'Steam 社群 ↗',email:'回饋與媒體聯絡 ↗',finalKicker:'下一次下潛，從一個選擇開始。',finalTitle:'你的身體會變成什麼？',privacy:'隱私政策',pause:'暫停片段',play:'播放片段',close:'關閉截圖',enlarge:'放大截圖',loadError:'部分內容載入失敗，請重新整理頁面或前往 Steam 商店。',unlock:'可在 Demo 中解鎖',tagline:'嫁接螯鉗迎面重擊，伸出腕足拉近獵物。迎戰一波波深海生物，護住賴以生存的器官。',freeDemo:'免費試玩',prev:'上一張截圖',next:'下一張截圖',gallery:['Boss 的器官弱點','活著的身體與戰鬥','選擇新的器官','把器官接入身體','器官連接與協同','選擇物種起點','近距離戰鬥壓力','這次下潛的身體履歷','選擇演化方向']},
japanese:{skip:'本文へ',language:'言語',trailerNav:'トレーラー',featuresNav:'ゲームプレイ',demoNav:'体験版',galleryNav:'スクリーンショット',genre:'2D 深海アクション・ローグライト',hero:'Hetero-\nGenesis',store:'Steam で見る ↗',watch:'トレーラーを見る',platform:'PC · Windows · シングルプレイ',trailerKicker:'動きで見るゲームプレイ',trailerTitle:'ひとつの身体。多彩な戦い方。',trailerSummary:'近接攻撃、遠距離射撃、器官の接続、種の変化。PC 版の実際のゲームプレイをご覧ください。',trailerLabel:'ゲームプレイトレーラー · 1 分 40 秒',mediaNote:'映像は PC 版のゲームです。体験版では、その中から厳選した内容を遊べます。',featuresKicker:'接ぎ木 / 戦闘 / 進化',featuresTitle:'器官が変われば、次の戦いも変わる。',demoKicker:'はじめての潜航',demoTitle:'ひとつの潜航。\n自分だけの身体。',demoDescription:'タコ、クラゲ、ウミヘビから選び、器官を接続して 10 ウェーブを生き抜きましょう。進化の道を探り、ヤドカリを解放して次の潜航へ。',demoDate:'無料体験版を Steam で配信中',demoCta:'無料体験版をプレイ ↗',waves:'潜航あたりのウェーブ',organs:'接続できる器官',synergies:'器官のシナジー',species:'初期の種 ＋ 解放できる種',demoLine1:'3 体のボスと、身体を変える進化の選択。',demoLine2:'A0 から始め、クリアすると A1 が解放。',demoLine3:'解放できる契約は 3 種類。プレイ時間の制限なし。',demoLine4:'日本語、英語、簡体字中国語、繁体字中国語、韓国語に対応。',demoScope:'製品版は Steam で発売中です。さらに多くの種や器官を選べます。',galleryKicker:'深海の風景',galleryTitle:'この海は、襲いかかってくる。',gallerySummary:'戦闘、器官の選択、身体の組み立て、進化。画像を選ぶと拡大できます。',atlasKicker:'次の身体を考える',atlasTitle:'体験版の種・器官・シナジーを調べる',atlasNote:'体験版の器官やシナジーを名前や効果で検索できます。',category:'分類',search:'検索',atlasSpecies:'種',atlasOrgans:'器官',atlasSynergies:'シナジー',noResults:'一致する項目がありません。',contactTitle:'不思議なビルドを、聞かせてください。',contactDescription:'ビルドの紹介、不具合の報告、ゲームの取材について、お気軽にご連絡ください。',community:'Steam コミュニティ ↗',email:'フィードバック・取材のお問い合わせ ↗',finalKicker:'次の潜航は、ひとつの選択から。',finalTitle:'その身体は、何になる？',privacy:'プライバシーポリシー',pause:'動画を一時停止',play:'動画を再生',close:'画像を閉じる',enlarge:'画像を拡大',loadError:'一部の内容を読み込めませんでした。再読み込みするか、Steam ページをご覧ください。',unlock:'体験版で解放可能',tagline:'ハサミを移植して強烈な一撃を放ち、触手を伸ばして獲物を引き寄せよう。押し寄せる敵の群れから、命をつなぐ器官を守り抜け。',freeDemo:'無料体験版',prev:'前の画像',next:'次の画像',gallery:['ボスの弱点となる器官','生きた身体で戦う','新たな器官を選ぶ','器官を身体に接続','器官の接続とシナジー','最初の種を選ぶ','近距離での攻防','潜航で辿った身体の記録','進化の道を選ぶ']},
koreana:{skip:'본문으로 이동',language:'언어',trailerNav:'트레일러',featuresNav:'게임플레이',demoNav:'체험판',galleryNav:'스크린샷',genre:'2D 심해 액션 로그라이트',hero:'Hetero-\nGenesis',store:'Steam에서 보기 ↗',watch:'트레일러 보기',platform:'PC · Windows · 싱글 플레이',trailerKicker:'움직임으로 보는 게임',trailerTitle:'하나의 몸, 다양한 전투 방식.',trailerSummary:'근접 타격, 원거리 발사, 기관 장착과 종의 변화. PC 버전의 실제 게임플레이를 확인하세요.',trailerLabel:'게임플레이 트레일러 · 1분 40초',mediaNote:'영상은 PC 게임을 보여 줍니다. 체험판에는 그중 엄선한 콘텐츠가 포함됩니다.',featuresKicker:'접목 / 전투 / 진화',featuresTitle:'기관 하나가 다음 전투를 바꿉니다.',demoKicker:'첫 번째 잠수',demoTitle:'한 번의 완전한 잠수.\n나만의 몸.',demoDescription:'문어, 해파리, 바다뱀 중 하나로 시작하세요. 기관을 장착하고 10개 웨이브를 견디며 새로운 진화 방향을 탐색하세요. 소라게를 해금해 다음 잠수를 다르게 시작할 수도 있습니다.',demoDate:'Steam에서 무료 체험판 플레이 가능',demoCta:'무료 체험판 플레이 ↗',waves:'잠수당 웨이브',organs:'장착할 수 있는 기관',synergies:'기관 시너지',species:'시작 종 + 해금 종',demoLine1:'세 보스와 몸을 바꾸는 진화 선택.',demoLine2:'A0에서 시작하고, 클리어하면 A1 해금.',demoLine3:'해금할 수 있는 계약 세 가지. 플레이 시간 제한 없음.',demoLine4:'한국어, 영어, 중국어 간체·번체, 일본어 지원.',demoScope:'Steam에서 출시된 정식 버전에는 더 많은 종과 기관이 있습니다.',galleryKicker:'심해의 모습',galleryTitle:'반격하는 바다를 만나 보세요.',gallerySummary:'전투, 기관 선택, 몸 조립과 진화. 스크린샷을 선택해 자세히 살펴보세요.',atlasKicker:'다음 몸을 계획하세요',atlasTitle:'체험판의 종, 기관, 시너지 탐색',atlasNote:'체험판의 기관과 시너지를 이름이나 효과로 검색해 보세요.',category:'분류',search:'검색',atlasSpecies:'종',atlasOrgans:'기관',atlasSynergies:'시너지',noResults:'일치하는 항목이 없습니다.',contactTitle:'당신의 독특한 빌드를 들려주세요.',contactDescription:'빌드를 공유하거나 잠수 중 발생한 문제를 알려 주세요. 게임 취재 문의도 환영합니다.',community:'Steam 커뮤니티 ↗',email:'피드백 및 취재 문의 ↗',finalKicker:'다음 잠수는 하나의 선택에서 시작됩니다.',finalTitle:'당신의 몸은 무엇이 될까요?',privacy:'개인정보 처리방침',pause:'영상 일시 정지',play:'영상 재생',close:'스크린샷 닫기',enlarge:'스크린샷 확대',loadError:'일부 콘텐츠를 불러오지 못했습니다. 새로고침하거나 Steam 페이지를 방문하세요.',unlock:'체험판에서 해금 가능',tagline:'집게발을 이식해 강타하고 촉수를 뻗어 먹이를 끌어당기세요. 밀려드는 적을 상대하며 생명에 꼭 필요한 기관을 지키세요.',freeDemo:'무료 체험판',prev:'이전 스크린샷',next:'다음 스크린샷',gallery:['보스의 약점 기관','살아 있는 몸으로 전투','새로운 기관 선택','몸에 기관 장착','기관 연결과 시너지','시작 종 선택','근거리 전투의 압박','잠수 중 몸의 기록','진화 방향 선택']}
};
function initialLanguage() {
  const query = new URLSearchParams(location.search).get('lang');
  if (Object.hasOwn(dictionaries,query)) return query;
  try {
    const saved = localStorage.getItem('hg-language');
    if (Object.hasOwn(dictionaries,saved)) return saved;
    const studio = localStorage.getItem('tys-language');
    if (studio === 'zh') return 'schinese';
    if (studio === 'en') return 'english';
  } catch {}
  if (/^zh-(TW|HK|MO|Hant)/i.test(navigator.language)) return 'tchinese';
  return ({zh:'schinese',ja:'japanese',ko:'koreana'})[navigator.language.slice(0,2)] || 'english';
}
let lang = initialLanguage();
let media = [], store = {}, atlas = null;
const t = key => dictionaries[lang][key] ?? en[key];
const $ = selector => document.querySelector(selector);
const $$ = selector => document.querySelectorAll(selector);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const allowClipMotion = () => !reducedMotion.matches && document.documentElement.dataset.motion !== 'off' && !navigator.connection?.saveData;

function playClip(video) {
  if (!video.src) video.src = video.dataset.src;
  video.play().catch(() => {});
}
function syncClip(video) {
  if (document.hidden || video.dataset.visible !== 'true') video.pause();
  else if (!video.dataset.userPaused && allowClipMotion()) playClip(video);
}
const visibility = new IntersectionObserver(entries => {
  for (const {target, intersectionRatio} of entries) {
    target.dataset.visible = String(intersectionRatio >= .15);
    syncClip(target);
  }
}, {threshold: [.15]});
function renderFeatures() {
  media.forEach((item,index) => {
    const article = document.createElement('article');
    article.className = 'feature';
    article.innerHTML = '<div class="feature-media"><video class="clip" loop muted playsinline preload="none"></video><button type="button" class="clip-toggle">▶</button></div><div class="feature-text"><span class="feature-number" aria-hidden="true"></span><div><h3></h3><p></p></div></div>';
    article.querySelector('.feature-number').textContent = String(index+1).padStart(2,'0');
    const video = article.querySelector('video');
    video.muted = true;
    video.dataset.src = 'assets/v3/' + item.media + '.mp4';
    video.poster = 'assets/v3/' + item.media + '.jpg';
    const toggle = article.querySelector('button');
    toggle.addEventListener('click', () => {
      if (video.paused) {
        delete video.dataset.userPaused;
        playClip(video);
      } else {
        video.dataset.userPaused = 'true';
        video.pause();
      }
    });
    const sync = () => {
      toggle.textContent = video.paused ? '▶' : 'Ⅱ';
      toggle.setAttribute('aria-label', t(video.paused ? 'play' : 'pause'));
    };
    video.addEventListener('play', sync);
    video.addEventListener('pause', sync);
    $('#featuresGrid').append(article);
    visibility.observe(video);
  });
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) $('#trailerVideo').pause();
  $$('.clip').forEach(syncClip);
});
document.body.addEventListener('studio-motion', event => {
  $$('.clip').forEach(video => event.detail.enabled ? syncClip(video) : video.pause());
});
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) $$('.clip').forEach(video => video.pause());
});

// Preview files stay small. Only the selected shot uses the original capture.
const screenshots = ['01-boss-weakpoints','02-living-body-combat','03-organ-choices-and-synergies','04-body-slot-assembly','05-synergy-connections','06-starting-species','07-close-range-pressure','08-body-timeline','09-evolution-choice'];
const lightbox = $('#lightbox');
const thumbnails = $('#galleryThumbs');
let selectedScreenshot = 0;
function renderGallery(next = selectedScreenshot) {
  selectedScreenshot = (next + screenshots.length) % screenshots.length;
  const file = 'assets/v3/' + screenshots[selectedScreenshot] + '.png';
  const title = t('gallery')[selectedScreenshot];
  const index = String(selectedScreenshot+1).padStart(2,'0') + ' / ' + String(screenshots.length).padStart(2,'0');
  const image = $('#galleryImage');
  image.src = file;
  image.alt = title;
  $('#galleryTitle').textContent = title;
  $('#galleryIndex').textContent = index;
  $('#galleryOpen').setAttribute('aria-label', t('enlarge') + ' · ' + title);
  if (lightbox.open) {
    $('#lightboxImage').src = file;
    $('#lightboxImage').alt = title;
    $('#lightboxCaption').textContent = title + ' · ' + index;
  }
  thumbnails.setAttribute('aria-label', t('galleryNav'));
  thumbnails.querySelectorAll('button').forEach((button,i) => {
    button.setAttribute('aria-pressed', String(i === selectedScreenshot));
    button.setAttribute('aria-label', t('gallery')[i]);
  });
}
screenshots.forEach((file,index) => {
  const button = document.createElement('button');
  const image = document.createElement('img');
  button.type = 'button';
  image.src = 'assets/hg1/' + file + '.webp';
  image.loading = 'lazy';
  image.width = 320;
  image.height = 180;
  image.alt = '';
  button.append(image);
  button.addEventListener('click', () => renderGallery(index));
  thumbnails.append(button);
});
$$('[data-step]').forEach(button => {
  button.addEventListener('click', () => renderGallery(selectedScreenshot + Number(button.dataset.step)));
});
for (const scope of [$('#gallery'),lightbox]) {
  scope.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    renderGallery(selectedScreenshot + (event.key === 'ArrowLeft' ? -1 : 1));
    if (thumbnails.contains(event.target)) thumbnails.children[selectedScreenshot].focus();
  });
}
for (const target of [$('#galleryOpen'),$('#lightboxImage')]) {
  let start;
  target.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive:true});
  target.addEventListener('touchend', event => {
    if (!start || event.touches.length) return;
    const x = event.changedTouches[0].clientX - start.clientX;
    const y = event.changedTouches[0].clientY - start.clientY;
    if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y)*1.4) {
      if (event.cancelable) event.preventDefault();
      renderGallery(selectedScreenshot + (x < 0 ? 1 : -1));
    }
    start = null;
  }, {passive:false});
}
$('#galleryOpen').addEventListener('click', () => {
  lightbox.showModal();
  renderGallery();
});
$('#lightboxClose').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => {
  if (event.target !== lightbox) return;
  const r = lightbox.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) lightbox.close();
});

const list = $('#atlasList');
const search = $('#atlasSearch');
const category = $('#atlasCategory');
let selectedEntry = null;
const itemText = (item,key) => item[key]?.[catalogCodes[lang]] || item[key]?.en || '';
function showDetail(item) {
  selectedEntry = item?.id;
  for (const button of list.children) button.setAttribute('aria-pressed',String(button.dataset.id === selectedEntry));
  const detail = $('#atlasDetail');
  detail.replaceChildren();
  if (!item) {
    detail.textContent = t('noResults');
    return;
  }
  const title = document.createElement('h3');
  title.textContent = itemText(item,'name');
  const description = document.createElement('p');
  description.textContent = itemText(item,'description');
  detail.append(title,description);
  if (item.id === 'hermit_crab') {
    const note = document.createElement('p');
    note.textContent = t('unlock');
    detail.append(note);
  }
}
function renderAtlas() {
  if (!atlas) return;
  const query = search.value.trim().toLowerCase();
  const all = atlas[category.value];
  const items = all.filter(item => (itemText(item,'name') + ' ' + itemText(item,'description')).toLowerCase().includes(query));
  list.replaceChildren();
  items.forEach(item => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = itemText(item,'name');
    button.dataset.id = item.id;
    button.addEventListener('click', () => showDetail(item));
    list.append(button);
  });
  $('#atlasCount').textContent = items.length + ' / ' + all.length;
  showDetail(items.find(item => item.id === selectedEntry) || items[0]);
}
search.addEventListener('input', renderAtlas);
category.addEventListener('change', () => {
  selectedEntry = null;
  list.scrollTop = 0;
  renderAtlas();
});

function applyLanguage() {
  document.documentElement.lang = languageCodes[lang];
  $('#language').value = lang;
  $$('[data-text]').forEach(el => {
    el.textContent = t(el.dataset.text);
    if (el.dataset.text === 'demoTitle') el.style.whiteSpace = 'pre-line';
  });
  if (store[lang]) {
    $('#intro').textContent = store[lang].intro.split('\n\n')[0];
    $('meta[name="description"]').content = store[lang].short;
  }
  $$('.feature').forEach((article,index) => {
    const localized = media[index].localizations[lang];
    article.querySelector('h3').textContent = localized.title;
    article.querySelector('p').textContent = localized.description;
    const video = article.querySelector('video');
    video.setAttribute('aria-label', localized.title);
    article.querySelector('button').setAttribute('aria-label', t(video.paused ? 'play' : 'pause'));
  });
  search.placeholder = t('search');
  search.setAttribute('aria-label',t('search'));
  $('#language').setAttribute('aria-label',t('language'));
  $('#trailerVideo').setAttribute('aria-label',t('trailerNav'));
  $('#lightboxClose').setAttribute('aria-label',t('close'));
  $$('[data-step]').forEach(button => button.setAttribute('aria-label', t(button.dataset.step === '1' ? 'next' : 'prev')));
  $('#loadError').textContent = t('loadError');
  document.title = t('hero').replace('\n','') + ' — Tianyang Studio';
  renderGallery();
  renderAtlas();
}
$('#language').addEventListener('change', event => {
  lang = event.target.value;
  try { localStorage.setItem('hg-language',lang); } catch {}
  applyLanguage();
});
$$('[data-steam]').forEach(link => {
  const app = link.dataset.steam === 'demo' ? '5446350' : '5014650';
  link.href = 'https://store.steampowered.com/app/' + app + '/?utm_source=official_site&utm_medium=web&utm_campaign=launch&utm_content=' + link.dataset.steam;
});
applyLanguage();
async function loadData(file, assign) {
  try {
    const response = await fetch('assets/v3/' + file + '.json?v=20261231');
    if (!response.ok) throw Error(file);
    assign(await response.json());
    applyLanguage();
  } catch (error) {
    console.error(error);
    $('#loadError').hidden = false;
  }
}
loadData('store-copy', data => { store = data; });
loadData('media-copy', data => { media = data; renderFeatures(); });
loadData('demo-atlas', data => { atlas = data; });
