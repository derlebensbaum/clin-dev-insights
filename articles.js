// 解説記事のデータ。記事を増やすときは、この配列に1件足すだけ。
// トップページの「最新の解説」「海外の動向」と、解説一覧ページ（articles.html）の両方へ自動で反映される。
// 配列は新しい順に並べておくこと。
//
// cat:   'kaisetsu'（解説）または 'kaigai'（海外動向）
// chars: 記事本文の文字数。読了時間の自動計算に使う（500文字＝1分）
// date:  '2026-12-20' の形式で書くと「2026年12月20日」と表示される
// sample: サンプル記事のとき true（「サンプル」バッジが付く）
var ARTICLES = [
  {
    cat: 'kaisetsu', slug: 'cra-investigator-relations', keyword: 'CRA',
    title: '現場の人間関係は、国でこんなに違う ― CRA、CRC、医師の距離感',
    summary: '国際共同治験のインベスティゲーターズミーティングで気づく、CRAと医師の距離感の国ごとの違い。日本（施設ぐるみ・CRCが要）、米国（ビジネスパートナー）、欧州（国ごとに多様）、中国・台湾・韓国（スピードと階層）の一般的傾向と、違いを生む4つの要因、実務への活かし方を整理した経験知の記事です。',
    date: '2026-12-13', chars: 2707, level: '実務者向け', point: '経験知・国別比較', sample: false
  },
  {
    cat: 'kaisetsu', slug: 'e6r3-gcp-part4', series: 'E6(R3)と日本のGCP省令改正', part: 4,
    title: 'E6(R3)とGCP省令改正【第4回】移行への備え ― チェックリスト',
    summary: '連載の最終回。施行予定（2027年4月1日）と経過措置3年を踏まえ、手順・審査体制・システムと電子化・契約と様式・教育の5領域で、条文の確定を待たずに進められる移行準備をチェックリスト形式で整理します。',
    date: '2026-12-12', chars: 2354, level: '実務者向け', point: 'チェックリスト', sample: false
  },
  {
    cat: 'kaisetsu', slug: 'e6r3-gcp-part3', series: 'E6(R3)と日本のGCP省令改正', part: 3,
    title: 'E6(R3)とGCP省令改正【第3回】Single IRB（一括審査）の原則化',
    summary: '連載の第3回。多施設共同治験で、治験依頼者等が一つの治験審査委員会へ直接、一括した審査を依頼することが原則になる変更を、従来との対比図とともに解説。PMDAの運用イメージと、依頼者・医療機関・IRBへの影響も整理します。',
    date: '2026-12-12', chars: 2307, level: '実務者向け', point: '対比図あり', sample: false
  },
  {
    cat: 'kaisetsu', slug: 'e6r3-gcp-part2', series: 'E6(R3)と日本のGCP省令改正', part: 2,
    title: 'E6(R3)とGCP省令改正【第2回】基本原則とデータガバナンス',
    summary: '連載の第2回。省令に新設される治験の基本原則（11項目）と、「被験者」から「治験参加者」への呼称変更、E6(R3)で独立した柱となったデータガバナンス（データのライフサイクル全体で信頼性を担保する考え方）を解説します。',
    date: '2026-12-12', chars: 2261, level: '実務者向け', point: 'データの流れ図あり', sample: false
  },
  {
    cat: 'kaisetsu', slug: 'e6r3-gcp-part1', series: 'E6(R3)と日本のGCP省令改正', part: 1,
    title: 'E6(R3)とGCP省令改正【第1回】全体像 ― GCPは「原則」で考える時代へ',
    summary: '連載の第1回。ICH E6(R3)の採択（2025年1月）から日本のGCP省令改正案（施行は2027年4月1日の予定、経過措置3年）まで、改正の全体像と「原則ベース」「品質の作り込み」「データガバナンス」という考え方の転換を整理します。',
    date: '2026-12-12', chars: 2871, level: '初級〜実務者', point: '連載・全体像', sample: false
  },
  {
    cat: 'kaisetsu',
    title: 'ここに解説記事のタイトルが入ります',
    summary: '記事の要約が入ります。何が変わるのか、日本の臨床開発の現場にどう影響するのかを、2〜3行で示します。',
    date: '2026年○月○日', chars: 2400, level: '実務者向け', point: '実務ポイントあり', sample: true
  },
  {
    cat: 'kaisetsu',
    title: 'ここに解説記事のタイトルが入ります',
    summary: '記事の要約が入ります。一次情報へのリンクとあわせて、実務上のポイントを整理します。',
    date: '2026年○月○日', chars: 3300, level: '初級〜実務者', point: '一次情報リンクあり', sample: true
  },
  {
    cat: 'kaisetsu',
    title: 'ここに解説記事のタイトルが入ります',
    summary: '記事の要約が入ります。',
    date: '2026年○月○日', chars: 1400, level: '初級', point: '用語解説あり', sample: true
  },
  {
    cat: 'kaigai', slug: 'fda-ai-guidance',
    title: 'FDA初のAIガイダンスを読み解く ― 治験で問われる「使用文脈」と「信頼性」',
    summary: '2025年1月に公表されたFDA初のAIガイダンス（ドラフト）は、治験を含む医薬品ライフサイクル全体が対象です。使用文脈（COU）とモデルリスクに応じた7ステップの信頼性評価、ガイダンス内の臨床試験事例、2026年1月のFDA・EMA共同原則と日本の実務への示唆まで整理します。',
    date: '2026-12-12', chars: 3622, level: '実務者向け', point: '一次情報リンクあり', sample: false
  },
  {
    cat: 'kaigai', slug: 'eu-biotech-act', keyword: '報告加盟国',
    title: '欧州が治験のスピードで巻き返す ― EUバイオテック法案と承認期間「106日→75日」',
    summary: '欧州委員会が2025年12月に提案したバイオテック法案は、治験承認期間の大幅短縮（106日→75日、実質的変更は96日→47日）と、報告加盟国を軸とした評価の統合を柱に、臨床試験規則の改正を含んでいます。内容と難航する審議の現状、日本への示唆を整理します。',
    date: '2026-12-13', chars: 1949, level: '実務者向け', point: '対比図あり', sample: false
  },
  {
    cat: 'kaigai', slug: 'ich-m11-cesharp', keyword: 'CeSHarP',
    title: 'プロトコールが「国際標準フォーマット」になる ― ICH M11（CeSHarP）の現在地',
    summary: '治験実施計画書（プロトコール）の構造と内容を国際標準化するICH M11（CeSHarP）。ガイドライン・テンプレート・技術仕様の3点セットの内容、2025年11月のStep 4採択からFDA最終ガイダンス化・EU発効までの歩み、地域ごとの義務の温度差と実務への影響を整理します。',
    date: '2026-12-13', chars: 2135, level: '実務者向け', point: '年表あり', sample: false
  },
  {
    cat: 'kaigai',
    title: 'ここに海外動向の記事タイトルが入ります',
    summary: '海外で起きている変化と、日本への波及の見立てを要約します。',
    date: '2026年○月○日', chars: 2900, level: '実務者向け', point: '日本への影響あり', sample: true
  },
  {
    cat: 'kaigai',
    title: 'ここに海外動向の記事タイトルが入ります',
    summary: '記事の要約が入ります。',
    date: '2026年○月○日', chars: 2300, level: '中級', point: '比較表あり', sample: true
  }
];

// 並び順：執筆日（date）の新しい順。同日の記事はデータの並び順（後に書かれたものが前）を維持する。
// サンプル（ISO形式でない日付）は実記事の後ろに回す。
ARTICLES.sort(function(a, b){
  var ka = /^\d{4}-\d{2}-\d{2}$/.test(a.date) ? a.date : '';
  var kb = /^\d{4}-\d{2}-\d{2}$/.test(b.date) ? b.date : '';
  if (ka && kb) return ka < kb ? 1 : (ka > kb ? -1 : 0);
  if (ka) return -1;
  if (kb) return 1;
  return 0;
});

function articleReadingTime(chars) {
  return Math.max(1, Math.ceil(chars / 500));
}

function formatArticleDate(a) {
  if (a.sample) return a.date;
  var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(a.date);
  if (!m) return a.date;
  return m[1] + '年' + parseInt(m[2], 10) + '月' + parseInt(m[3], 10) + '日';
}

function escHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function articleCardHtml(a) {
  var catLabel = a.cat === 'kaigai' ? '海外動向' : '解説';
  var catClass = a.cat === 'kaigai' ? 'cat overseas' : 'cat';
  var badge = a.sample ? ' <span class="badge sample">サンプル</span>' : '';
  if (a.series) badge += ' <span class="badge series">連載 第' + a.part + '回</span>';
  return '<article class="card">'
    + '<div class="' + catClass + '">' + catLabel + badge + '</div>'
    + '<h3>' + (a.slug ? '<a href="articles/' + a.slug + '.html">' + escHtml(a.title) + '</a>' : escHtml(a.title)) + '</h3>'
    + '<div class="hooks">'
    + '<span class="hook">' + articleReadingTime(a.chars) + '分で読める</span>'
    + '<span class="hook level">' + escHtml(a.level) + '</span>'
    + '<span class="hook point">' + escHtml(a.point) + '</span>'
    + '</div>'
    + '<p>' + escHtml(a.summary) + '</p>'
    + '<div class="meta">' + escHtml(formatArticleDate(a)) + '</div>'
    + '</article>';
}

function renderArticleCards(container, list) {
  if (!container) return;
  container.innerHTML = list.map(articleCardHtml).join('');
}
