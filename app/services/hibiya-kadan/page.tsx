import Header from "@/app/components/Header";
import PageHero from "@/app/components/PageHero";

// 2026-12-15 新設（A8 日比谷花壇 s00000027946001 の承認を受けた紹介ページ）。
// 定期便ハナノヒ（店頭受け取り）の解約手順は /services/hananohi/ にあり、このページは通販（hibiyakadan.com）のフラワーギフトの紹介。
// 内容は 2026-12-15 に hibiyakadan.com の次のページで確認した事実だけ（robots.txt は /admin.html 等のみ拒否＝取得可）：
//   安心お買い物ガイド /ext/guide.html（配送料・お届け日数・配送不可地域・寒冷地・支払い・キャンセル）
//   よくあるご質問 /ext/faq.html（時間帯・メッセージカード・ラッピング・同梱・海外）
//   ご利用ガイド /ext/beginner.html（1872年創業・約100店舗・品質保証カード）
//   特定商取引法に基づく表示 /ext/asct.html（販売業者・所在地・支払い方法）
//   お知らせ info_id=635（年末年始のお届け不可期間）・info_id=634（コールセンター休業）
// 配送不可地域は guide と faq で一部の記載が異なる（guide：西之表市・熊毛郡あり／faq：壱岐市あり）。両方を載せる。
// ASP の案件説明は使っていない。★・aggregateRating は載せない。
// 2026-12-16 口コミ・評判の節を追加：公式の商品ページのレビュー欄（トップページ掲載の51商品で0件）と、胡蝶蘭の比較サイト2つの要約。
// みん評・楽天市場のレビューは規約などの都合で使わない。
// 2026-12-29 公式6ページを再確認。クイック配送は公式メニューに「停止中」の表示（再開日の記載なし）。
const V = "2026年12月29日";
const UPD = "2026年12月29日";
const V2 = "2026年12月16日";
const REV1 = "https://kochorangift.tokyo/hibiyakadan/";
const REV2 = "https://xs475206.xsrv.jp/hibiyakadan-review/";
const TOP = "https://www.hibiyakadan.com/";
const GUIDE = "https://www.hibiyakadan.com/ext/guide.html";
const FAQ = "https://www.hibiyakadan.com/ext/faq.html";
const BEGIN = "https://www.hibiyakadan.com/ext/beginner.html";
const LAW = "https://www.hibiyakadan.com/ext/asct.html";
const NEWS_DELIV = "https://www.hibiyakadan.com/topics_detail.html?info_id=635";
const NEWS_CALL = "https://www.hibiyakadan.com/topics_detail.html?info_id=634";
const URL = "https://ohana-delivery.com/services/hibiya-kadan/";

// A8 発行コード（href・rel・計測画像はそのまま。<a> の中身だけ書き換え）
const A8_TEXT =
  '<a href="https://px.a8.net/svt/ejp?a8mat=4BIQIA+7Q2+5ZMS+5YRHE" rel="nofollow">日比谷花壇オンラインショップ（公式）を見る</a> <img border="0" width="1" height="1" src="https://www11.a8.net/0.gif?a8mat=4BIQIA+7Q2+5ZMS+5YRHE" alt="">';
const A8_BANNER =
  '<a href="https://px.a8.net/svt/ejp?a8mat=4BIQIA+7Q2+5ZMS+5Z6WX" rel="nofollow"> <img border="0" width="300" height="250" alt="" src="https://www20.a8.net/svt/bgt?aid=261214642000&wid=010&eno=01&mid=s00000027946001004000&mc=1"></a> <img border="0" width="1" height="1" src="https://www13.a8.net/0.gif?a8mat=4BIQIA+7Q2+5ZMS+5Z6WX" alt="">';

const h2 = "text-xl md:text-2xl font-bold text-[#1F2420] mb-6 pb-3 border-b-2 border-[#2F5B43]";
const a = "text-[#2F5B43] underline";
const ext = { target: "_blank", rel: "noopener noreferrer nofollow" } as const;

const faq = [
  { q: "日比谷花壇の通販の口コミ・評判は良いですか？悪いですか？", a: "良い声と気になる声の両方があります。口コミを紹介している2つのサイトでは、老舗の安心感、花の状態の良さ、丁寧な梱包が良い声でした。気になる声は、写真との違い、花の折れや傷み、値段の高さです（2026年12月16日確認）。公式の商品ページのレビュー欄は、トップページに載っていた51商品すべてで0件でした。" },
  { q: "届いた花が写真と違うことはありますか？", a: "あります。公式の商品ページには、商品の色・形態は多少写真と異なる場合があり、お花の開花状況には個体差があると書かれています（2026年12月16日確認）。口コミでも、つぼみが多かった、花の数が少なく見えたという声が紹介されています。" },
  { q: "届いた花が折れていたり傷んでいたりしたら、交換できますか？", a: "お届けの際に商品の劣化や破損があった場合は、同等の商品を再度届けると案内されています。お問い合わせフォームか電話（0120-15-4487、9:30〜17:30）で、注文番号を伝えて連絡します。注文した側の都合による返品・交換は、原則として受け付けていません（特定商取引法に基づく表示・2026年12月16日確認）。" },
  { q: "日比谷花壇の通販の配送料はいくらですか？", a: "宅配便は本州・四国・九州が1,210円（税込）、北海道が1,540円（税込）、沖縄が2,750円（税込）です。手渡しでのお届けは全国1,210円（税込）です。大型商品は、どちらも550円（税込）が加わります。配送料は商品1点ごとにかかり、同じお届け先でも点数分が必要です（安心お買い物ガイド・2026年12月29日確認）。" },
  { q: "注文してから何日で届きますか？", a: "生花（アレンジメント・花束）とプリザーブドフラワーは3日後以降、鉢物は5日後以降のお届けです。クイック配送（11時までの注文で翌日）は、2026年12月29日の時点で公式サイトのメニューに「停止中」と表示されています。再開日の記載はありません。母の日やクリスマスなどのイベント商品は、決められた期間内のお届けになります（安心お買い物ガイド・2026年12月29日確認）。" },
  { q: "お届けの時間帯は指定できますか？", a: "午前中・午後（14〜18時）・夜間（18〜21時）から指定できます。一部の商品は対象外で、状況によって希望の時間帯に届かない場合があると案内されています（よくあるご質問・2026年12月29日確認）。" },
  { q: "メッセージカードは付けられますか？", a: "付けられます。商品をカートに入れたあと、表示されるメッセージカードから1つを選んで内容を入力します。半角カナ・絵文字・特殊記号は使えません。カードを付けられない商品もあります（よくあるご質問・2026年12月29日確認）。" },
  { q: "贈答用のラッピングはしてもらえますか？", a: "配送中の商品保護などの理由から、セロファンラッピングや贈答用の包装はしていないと案内されています。また、別々の商品を同梱して1か所に送ることもできません（よくあるご質問・2026年12月29日確認）。" },
  { q: "年末年始は届きますか？", a: "公式のお知らせによると、市場休業などの理由で2026年12月30日（水）〜2027年1月8日（金）はお届けができません。商品によってお届けできる日が異なるため、購入時にレジページで選べる日付を確認するよう案内されています（2026年12月29日確認）。" },
  { q: "北海道や東北にも届けられますか？", a: "生花や観葉植物などは凍結による品質劣化のため、北海道は12月1日〜翌年3月31日、青森県・岩手県・秋田県は12月15日〜翌年3月15日に宅配便でのお届けをしていません。この期間はプリザーブドフラワーの商品がすすめられています（よくあるご質問・2026年12月29日確認）。" },
  { q: "支払い方法は何が使えますか？", a: "クレジットカード（VISA・MASTER・JCB・AMEX・ダイナース、1回払いのみ）、Amazon Pay、後払い（コンビニ・銀行・郵便局・LINE Pay）です。後払いには手数料250円（税込）がかかります（特定商取引法に基づく表示・安心お買い物ガイド・2026年12月29日確認）。" },
  { q: "海外に花を贈れますか？", a: "hibiyakadan.comでは海外へのお届けをしていません。海外へは、日比谷花壇グループのイーフローラが運営する「イーフローラ海外フラワーサービス」が案内されています（よくあるご質問・2026年12月29日確認）。" },
  { q: "ハナノヒとは何が違いますか？", a: "ハナノヒは日比谷花壇の店舗で切り花を受け取る定額制のサービスで、宅配には対応していません。このページで紹介しているのは、花束やアレンジメントを選んで相手に届けるオンラインショップ（hibiyakadan.com）です。ハナノヒの料金や解約の方法は、ハナノヒのページにまとめています。" },
];

const ld = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "ホーム", item: "https://ohana-delivery.com" },
      { "@type": "ListItem", position: 2, name: "日比谷花壇の口コミ・評判と配送料・お届け日数", item: URL },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "日比谷花壇の口コミ・評判｜通販の良い声・気になる声と配送料・お届け日数",
    description: "日比谷花壇のフラワーギフト通販の口コミ・評判の傾向と、配送料・お届け日数・届けられない地域・支払い方法をまとめました。",
    datePublished: "2026-12-15T00:00:00+09:00",
    dateModified: "2026-12-29T00:00:00+09:00",
    author: { "@type": "Organization", name: "flowerデリ", url: "https://ohana-delivery.com/about/" },
    publisher: { "@type": "Organization", name: "flowerデリ", url: "https://ohana-delivery.com" },
    mainEntityOfPage: { "@type": "WebPage", "@id": URL },
  },
  { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
];

function PrBox({ banner = false }: { banner?: boolean }) {
  return (
    <div className="rounded-md border border-[#DEDAD2] bg-white p-5 text-center">
      <p className="text-xs text-[#6B6F68] mb-2"><span className="inline-block border border-[#6B6F68] rounded px-1.5 mr-1">PR</span>広告リンク（A8.net）です</p>
      <div className="text-base font-bold [&_a]:text-[#2F5B43] [&_a]:underline" dangerouslySetInnerHTML={{ __html: A8_TEXT }} />
      {banner && <div className="mt-4 flex justify-center" dangerouslySetInnerHTML={{ __html: A8_BANNER }} />}
    </div>
  );
}

export default function HibiyaKadanPage() {
  return (
    <>
      {ld.map((o, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(o) }} />
      ))}
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1">
          <div className="bg-[#F6F4EF] border-b border-[#DEDAD2]">
            <div className="max-w-5xl mx-auto px-4 py-3">
              <nav className="text-xs text-[#6B6F6A]" aria-label="パンくずリスト">
                <ol className="flex items-center gap-1.5 flex-wrap">
                  <li><a href="/" className="hover:text-[#2F5B43] transition-colors">ホーム</a></li>
                  <li aria-hidden="true">/</li>
                  <li><span className="text-[#4A4F49]">サービス一覧</span></li>
                  <li aria-hidden="true">/</li>
                  <li><span className="text-[#1F2420] font-medium">日比谷花壇オンラインショップ</span></li>
                </ol>
              </nav>
            </div>
          </div>

          <PageHero path="/services/hibiya-kadan/">
            <div className="max-w-5xl mx-auto px-4 text-center">
              <p className="text-sm text-[#2F5B43] font-medium mb-3 tracking-wide">花を贈る通販｜{UPD}更新</p>
              <h1 className="text-2xl md:text-4xl font-bold text-[#1F2420] mb-4 leading-tight">
                日比谷花壇の口コミ・評判<br className="hidden md:block" />
                通販の良い声・気になる声と配送料・お届け日数
              </h1>
              <p className="text-sm md:text-base text-[#4A4F49] mb-6 max-w-2xl mx-auto leading-relaxed">
                日比谷花壇の通販の口コミには、老舗の安心感や花の状態を評価する声と、写真との違いや花の傷みを指摘する声の両方があります（{V2}確認）。オンラインショップ（hibiyakadan.com）は、花束やアレンジメント、プリザーブドフラワー、鉢物などを相手に届けられるフラワーギフトの通販です。運営する株式会社日比谷花壇は1872年（明治5年）の創業で、全国の主要駅や百貨店、ホテルなどに約100店舗を展開しています（公式のご利用ガイド）。口コミの傾向に続けて、配送料やお届けまでの日数、届けられない地域と時期を、{V}に公式サイトで確認した内容でまとめました。
              </p>
              <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-6">
                {[
                  ["宅配便の配送料（本州・四国・九州）", "1,210円（税込）"],
                  ["生花のお届け", "3日後以降"],
                  ["クイック配送（翌日お届け）", "停止中（12/29時点）"],
                  ["年末年始のお届け不可", "12/30〜1/8"],
                ].map(([l, v]) => (
                  <div key={l} className="bg-white rounded-md px-5 py-3">
                    <p className="text-xs text-[#6B6F6A] mb-1">{l}</p>
                    <p className="text-xl font-bold text-[#2F5B43]">{v}</p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-[#6B6F6A]">
                公式サイトは <a href={TOP} {...ext} className={a}>hibiyakadan.com</a> です（当サイトは比較・情報サイトであり、公式サイトではありません。本ページには広告リンクがあります）。
              </p>
            </div>
          </PageHero>

          <section className="bg-white py-8 border-b border-[#DEDAD2]">
            <div className="max-w-3xl mx-auto px-4">
              <div className="rounded-md border-2 border-[#2F5B43] bg-[#F3F6F2] p-5 md:p-6">
                <p className="text-xs text-[#2F5B43] font-bold mb-1">最終更新：{UPD}（配送料・条件は{V}に公式サイトで確認）</p>
                <h2 className="text-lg md:text-xl font-bold text-[#1F2420] mb-3">日比谷花壇の通販で、注文前に確かめておきたいこと</h2>
                <ul className="text-sm md:text-base text-[#444] leading-relaxed space-y-2">
                  <li>・口コミでは、<strong>届いた花が写真と違った</strong>という声があります。公式の商品ページにも、色・形態は多少写真と異なる場合があると書かれています。</li>
                  <li>・配送料は<strong>商品1点ごと</strong>にかかります。宅配便は本州・四国・九州で1,210円（税込）、手渡しは全国1,210円（税込）です。</li>
                  <li>・生花は<strong>3日後以降</strong>、鉢物は5日後以降のお届けです。翌日に届く<strong>クイック配送は、2026年12月29日の時点で停止中</strong>です（公式サイトのメニューの表示。再開日の記載なし）。</li>
                  <li>・<strong>2026年12月30日〜2027年1月8日はお届けができません</strong>（公式のお知らせ）。</li>
                  <li>・冬は、北海道（12月1日〜3月31日）と青森県・岩手県・秋田県（12月15日〜3月15日）へ、生花や観葉植物を宅配便で届けられません。</li>
                  <li>・セロファンラッピングや<strong>贈答用の包装はしていない</strong>と案内されています。メッセージカードは、多くの商品で付けられます。</li>
                </ul>
              </div>
              <div className="mt-6"><PrBox /></div>
            </div>
          </section>

          <section id="reviews" className="py-12 md:py-16 bg-[#F6F4EF]">
            <div className="max-w-3xl mx-auto px-4">
              <h2 className={h2}>日比谷花壇の口コミ・評判（{V2}確認）</h2>
              <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-6">
                通販の口コミを、掲載元ごとに整理しました。紹介サイトの口コミは掲載した側が選んだもので、胡蝶蘭についての声が中心です。利用者全体の評価を示すものではありません。
              </p>
              <div className="overflow-x-auto mb-8">
                <table className="w-full text-sm border-collapse bg-white">
                  <thead>
                    <tr className="bg-[#2F5B43] text-white">
                      <th className="px-4 py-3 font-medium text-left">掲載元</th>
                      <th className="px-4 py-3 font-medium text-left">件数・点数</th>
                      <th className="px-4 py-3 font-medium text-left">口コミの出どころ</th>
                    </tr>
                  </thead>
                  <tbody className="text-[#4A4F49] align-top">
                    <tr className="border-b border-[#DEDAD2]">
                      <td className="px-4 py-3"><a href={TOP} {...ext} className={a}>公式オンラインショップ</a>の「購入者レビュー」</td>
                      <td className="px-4 py-3">0件（トップページに載っていた51商品を確認）</td>
                      <td className="px-4 py-3">会員が商品ページに投稿する欄</td>
                    </tr>
                    <tr className="border-b border-[#DEDAD2]">
                      <td className="px-4 py-3"><a href={REV1} {...ext} className={a}>胡蝶蘭の通販おすすめランキング！</a>（2025年12月4日）</td>
                      <td className="px-4 py-3">良い口コミ4件・悪い口コミ4件。利用者の点数はなし（サイト運営者の評価は2.5）</td>
                      <td className="px-4 py-3">「購入者レビュー」とあり、投稿元の記載なし</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3"><a href={REV2} {...ext} className={a}>母の日胡蝶蘭おすすめ5サイトを比較！</a>（2023年9月24日更新・広告あり）</td>
                      <td className="px-4 py-3">良い口コミ9件・中立〜悪い口コミ3件。点数はなし</td>
                      <td className="px-4 py-3">X（旧Twitter）3件、Instagram 3件、ほかは投稿元の記載なし。店舗やハナノヒの声も含む</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="grid md:grid-cols-2 gap-4 mb-8">
                <div className="bg-white rounded-md p-5 border border-[#DEDAD2]">
                  <h3 className="text-base font-bold text-[#1F2420] mb-3">良い口コミの傾向</h3>
                  <ul className="text-sm text-[#4A4F49] leading-relaxed space-y-2">
                    <li>・有名な老舗なので安心して注文できた（<a href={REV1} {...ext} className={a}>胡蝶蘭の通販おすすめランキング！</a>が、良い口コミで最も多かったと紹介）</li>
                    <li>・花びらが厚く、元気な胡蝶蘭が届いた（同上）</li>
                    <li>・母の日に贈って喜ばれ、また利用した（同上）</li>
                    <li>・希望した日に届き、梱包も丁寧だった（<a href={REV2} {...ext} className={a}>母の日胡蝶蘭おすすめ5サイトを比較！</a>）</li>
                  </ul>
                </div>
                <div className="bg-white rounded-md p-5 border border-[#DEDAD2]">
                  <h3 className="text-base font-bold text-[#1F2420] mb-3">気になる口コミの傾向</h3>
                  <ul className="text-sm text-[#4A4F49] leading-relaxed space-y-2">
                    <li>・画像より花の数が少なく、寂しい印象だった（<a href={REV1} {...ext} className={a}>胡蝶蘭の通販おすすめランキング！</a>）</li>
                    <li>・母の日に届いた花は、つぼみがとても多かった（同上）</li>
                    <li>・値段のわりに小ぶりで、ほかの店の花より見劣りした（同上）</li>
                    <li>・花が折れていた、枯れかけた花が混ざっていた（<a href={REV2} {...ext} className={a}>母の日胡蝶蘭おすすめ5サイトを比較！</a>）</li>
                    <li>・箱に送り状が直接貼られていて、贈り物には向かないと感じた（同上）</li>
                  </ul>
                </div>
              </div>
              <h3 className="text-base font-bold text-[#1F2420] mb-3">気になる口コミと、公式サイトの記載</h3>
              <div className="overflow-x-auto mb-4">
                <table className="w-full text-sm border-collapse bg-white">
                  <thead>
                    <tr className="bg-[#2F5B43] text-white">
                      <th className="px-4 py-3 font-medium text-left">気になる点</th>
                      <th className="px-4 py-3 font-medium text-left">公式サイトの記載</th>
                      <th className="px-4 py-3 font-medium text-left">注文前にできること</th>
                    </tr>
                  </thead>
                  <tbody className="text-[#4A4F49] align-top">
                    {[
                      ["写真との違い・つぼみの多さ", "商品の色・形態は多少写真と異なる場合があり、開花状況には個体差がある（商品ページ）", "商品ページの高さ・幅と、公式のサイズイメージ表で大きさを確かめる"],
                      ["花の折れ・傷み", "劣化や破損があれば、同等の商品を再度届ける（特定商取引法に基づく表示）", "贈る相手に、傷みがあれば知らせてもらうよう伝えておく"],
                      ["箱や包装の見た目", "セロファンラッピングや贈答用の包装はしていない（よくあるご質問）", "見た目を重視するなら、手渡しのアイコンがある商品も候補にする"],
                      ["値段の高さ", "配送料は商品1点ごとに必要。宅配便は本州・四国・九州で1,210円（税込）", "商品代に配送料を足した総額で、ほかの店と比べる"],
                    ].map((r, i) => (
                      <tr key={r[0]} className={`border-b border-[#DEDAD2] ${i % 2 === 1 ? "bg-[#F6F4EF]" : ""}`}>
                        <td className="px-4 py-3 font-bold text-[#1F2420]">{r[0]}</td>
                        <td className="px-4 py-3">{r[1]}</td>
                        <td className="px-4 py-3">{r[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-[#6B6F68]">口コミは要約で、原文の転載ではありません。紹介サイトに載っている日比谷花壇の送料や店舗数は、いまの公式サイトの記載と違うため使っていません。みん評と楽天市場のレビューは、件数と点数を確認していないため掲載していません。公式の記載は{V2}に確認しました。</p>
            </div>
          </section>

          <section id="overview" className="py-12 md:py-16 bg-white">
            <div className="max-w-3xl mx-auto px-4">
              <h2 className={h2}>日比谷花壇オンラインショップの概要</h2>
              <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-6">
                公式のご利用ガイドでは、季節やイベントにあわせたフラワーギフトを販売しており、どの商品も日比谷花壇のデザイナーが監修していると説明されています。カジュアルなものからフォーマルなものまで、個人向け・法人向けの両方を扱っています。サイトのメニューには誕生日・お歳暮・クリスマス・お正月・ビジネス・お急ぎ・お供えが並び、贈る目的や季節のテーマから商品を探せます。
              </p>
              <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-6">
                届けた商品にはすべて、品質を約束する「QUALITY CARD」と「お手入れのしおり」が付きます。お届けの際に商品の劣化や破損があった場合は、同等の商品をあらためて届けると案内されています。また、相手の住所を知らなくても、LINEやSNSで受け取りURLを送って贈れるeギフトの商品もあります。
              </p>
              <div className="bg-[#F6F4EF] rounded-md p-5">
                <h3 className="text-sm font-bold text-[#1F2420] mb-3">基本情報（{V} 公式確認）</h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  {[
                    ["販売業者", "株式会社 日比谷花壇 リテール事業統括部（特定商取引法に基づく表示）"],
                    ["所在地", "東京都港区南麻布1-6-30"],
                    ["創業", "1872年（明治5年）"],
                    ["店舗", "全国の主要駅や百貨店、ホテルなどに約100店舗"],
                    ["お届け方法", "宅配便（ヤマト運輸）または手渡し（自社配送・加盟生花店）"],
                    ["問い合わせ", "0120-15-4487（9:30〜17:30）・お問合せフォーム"],
                  ].map(([k, v]) => (
                    <div key={k} className="contents">
                      <div className="text-[#6B6F6A]">{k}</div>
                      <div className="text-[#1F2420]">{v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section id="shipping" className="py-12 md:py-16 bg-[#F6F4EF]">
            <div className="max-w-3xl mx-auto px-4">
              <h2 className={h2}>配送料（{V} 公式確認）</h2>
              <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-6">
                配送料は商品1点ごとにかかり、お届け先が同じでも点数分が必要です。商品ごとの配送料は、各商品のページに表示されています。配送料を日比谷花壇が負担する商品には、そのことを示すアイコンが付いています。
              </p>
              <div className="overflow-x-auto mb-4">
                <table className="w-full text-sm border-collapse bg-white rounded-md overflow-hidden">
                  <thead>
                    <tr className="bg-[#2F5B43] text-white">
                      <th className="px-4 py-3 font-medium text-left">お届け方法</th>
                      <th className="px-4 py-3 font-medium text-center">地域</th>
                      <th className="px-4 py-3 font-medium text-center">配送料（税込）</th>
                    </tr>
                  </thead>
                  <tbody className="text-[#4A4F49]">
                    {[
                      ["宅配便", "本州・四国・九州", "1,210円"],
                      ["宅配便", "北海道", "1,540円"],
                      ["宅配便", "沖縄", "2,750円"],
                      ["手渡し", "全国", "1,210円"],
                      ["大型商品", "宅配便・手渡しとも", "+550円"],
                    ].map((r, i) => (
                      <tr key={i} className={`border-b border-[#DEDAD2] ${i % 2 === 1 ? "bg-[#F6F4EF]" : ""}`}>
                        <td className="px-4 py-3 font-bold text-[#1F2420]">{r[0]}</td>
                        <td className="px-4 py-3 text-center">{r[1]}</td>
                        <td className="px-4 py-3 text-center font-bold text-[#2F5B43]">{r[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <ul className="text-xs md:text-sm text-[#4A4F49] space-y-1">
                <li>・宅配便はヤマト運輸の宅急便で、配送業者は選べません。郵便局留めもできません。夏はクール便で送られます（一部の花・箱サイズは対象外）。</li>
                <li>・沖縄県へは航空便で届くため、バルーン付きの商品やガラス製品は届けられません。</li>
                <li>・出典：<a href={GUIDE} {...ext} className={a}>安心お買い物ガイド</a>（{V}確認）。</li>
              </ul>
            </div>
          </section>

          <section id="delivery" className="py-12 md:py-16 bg-white">
            <div className="max-w-3xl mx-auto px-4">
              <h2 className={h2}>お届けまでの日数・時間帯・届けられない地域</h2>
              <h3 className="text-base font-bold text-[#1F2420] mb-2">お届けまでの日数</h3>
              <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-6">
                生花（アレンジメント・花束）とプリザーブドフラワーは3日後以降、鉢物は5日後以降のお届けです。11時までに注文すると翌日に届くクイック配送の商品もありますが、2026年12月29日の時点では、公式サイトのメニューに「停止中」と表示されています。再開日の記載はありません。急ぐ場合は、レジページで選べるいちばん早い日付を確かめてください。母の日やクリスマスなどのイベント商品は、決められた期間内のお届けになり、イベントの翌日以降には届けられません。
              </p>
              <h3 className="text-base font-bold text-[#1F2420] mb-2">時間帯の指定</h3>
              <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-6">
                午前中・午後（14〜18時）・夜間（18〜21時）から選べます（一部の商品を除く）。注文時に表示されたお届け日より前に早める変更はできません。
              </p>
              <h3 className="text-base font-bold text-[#1F2420] mb-2">不在だったとき</h3>
              <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-6">
                不在票が入り、お届け先の方と連絡が取れてから再配達になります。保管期間はお届け日を含めて3日間で、受け取られなかった場合も商品代金と配送料は全額請求されます。生花を贈るときは、相手の予定もあわせて確かめておくと安心です。
              </p>
              <h3 className="text-base font-bold text-[#1F2420] mb-2">届けられない地域</h3>
              <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-3">
                品質を保てないため、次の地域にはお届けしていません（安心お買い物ガイドの記載）。北海道の利尻郡・礼文郡、東京都の小笠原諸島・伊豆諸島、島根県の隠岐郡、長崎県の対馬市、鹿児島県の鹿児島郡・奄美市・大島郡・西之表市・熊毛郡、沖縄県の石垣市・宮古島市・八重山郡・島尻郡（南大東村・北大東村・久米島町）・宮古郡です。
              </p>
              <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-6">
                なお、よくあるご質問のページでは、長崎県に壱岐市も挙げられており、鹿児島県は鹿児島郡・大島郡・奄美市の記載です。離島へ贈るときは、注文前に公式サイトで確かめてください。
              </p>
              <h3 className="text-base font-bold text-[#1F2420] mb-2">冬の寒冷地</h3>
              <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-4">
                生花や観葉植物などは凍結で傷むため、北海道は12月1日〜翌年3月31日、青森県・岩手県・秋田県は12月15日〜翌年3月15日の間、宅配便でのお届けをしていません。この期間はプリザーブドフラワーの商品がすすめられています。冬でも寒冷地へ届けられる商品には、専用のアイコンが付いています。
              </p>
              <p className="text-xs text-[#6B6F68]">出典：<a href={GUIDE} {...ext} className={a}>安心お買い物ガイド</a>・<a href={FAQ} {...ext} className={a}>よくあるご質問</a>（いずれも{V}確認）。</p>
            </div>
          </section>

          <section id="newyear" className="py-12 md:py-16 bg-[#F6F4EF]">
            <div className="max-w-3xl mx-auto px-4">
              <h2 className={h2}>年末年始のお届けと問い合わせ（2026〜2027年）</h2>
              <ul className="text-sm md:text-base text-[#4A4F49] leading-relaxed space-y-3 mb-4">
                <li>・<strong>お届け不可期間：</strong>市場休業などの理由で、2026年12月30日（水）〜2027年1月8日（金）は商品を届けられません。商品によってお届けできる日が違うため、購入時にレジページで選べる日付を確認するよう案内されています。</li>
                <li>・<strong>問い合わせ：</strong>2027年1月1日（金）〜1月3日（日）に受け付けた問い合わせへの返答は、1月4日（月）以降になります。</li>
              </ul>
              <p className="text-xs text-[#6B6F68]">出典：<a href={NEWS_DELIV} {...ext} className={a}>年末年始の商品お届け不可期間につきまして</a>・<a href={NEWS_CALL} {...ext} className={a}>年末年始のコールセンター休業について</a>（いずれも2026年12月15日付のお知らせ・{V}確認）。</p>
            </div>
          </section>

          <section id="payment" className="py-12 md:py-16 bg-white">
            <div className="max-w-3xl mx-auto px-4">
              <h2 className={h2}>支払い方法</h2>
              <ul className="text-sm md:text-base text-[#4A4F49] leading-relaxed space-y-3 mb-4">
                <li>・<strong>クレジットカード：</strong>VISA・MASTER・JCB・AMEX・ダイナースが使えます。支払い回数は1回払いのみで、決済は注文時ではなく商品のお届けのタイミングで行われます。</li>
                <li>・<strong>Amazon Pay：</strong>Amazonアカウントに登録した支払い情報で注文できます。決済は注文日当日の夜間に行われ、Amazonポイントは付きません。</li>
                <li>・<strong>後払い：</strong>商品の到着後に、別に郵送される請求書でコンビニ・銀行・郵便局から支払います（特定商取引法に基づく表示ではLINE Payも記載）。後払い手数料は250円（税込）で、請求書の発行から14日以内に支払います。利用できるのは累計残高100,000円（税込）までです。</li>
                <li>・<strong>請求書払い：</strong>法人会員として登録した法人が使えます。</li>
              </ul>
              <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-4">
                消費税は、商品本体価格と配送料の本体価格それぞれに10%をかけて計算されます。クーポンなどの割引は、商品の本体価格（税抜き）から引かれます。
              </p>
              <p className="text-xs text-[#6B6F68]">出典：<a href={GUIDE} {...ext} className={a}>安心お買い物ガイド</a>・<a href={LAW} {...ext} className={a}>特定商取引法に基づく表示</a>（いずれも{V}確認）。</p>
            </div>
          </section>

          <section id="notes" className="py-12 md:py-16 bg-[#F6F4EF]">
            <div className="max-w-3xl mx-auto px-4">
              <h2 className={h2}>注文前に知っておきたい注意点</h2>
              <div className="space-y-4">
                {[
                  ["贈答用の包装はない", "配送中の商品を守るため、セロファンラッピングや贈答用の包装はしていないと案内されています。手提げバッグやクリアケースも、付属と書かれた商品にだけ付きます。"],
                  ["同梱はできず、1点ずつ届く", "別々の商品をまとめて1か所に送ることはできません。配送料も1点ごとにかかります。"],
                  ["出荷後はキャンセルできない", "商品の出荷後はキャンセルできず、代金は全額負担になります。キャンセルや変更は、お問合せフォームから連絡します。母の日やクリスマスなどのセール時は、キャンセルや変更ができない場合があります。"],
                  ["自己都合の返品・交換は受け付けていない", "商品の到着後、注文した側の都合による返品・交換は、原則として受け付けていません。"],
                  ["病院・式場などは事前に確認", "病院は部屋番号とお届けできる時間、ホテルは宿泊日と予約者名が必要です。葬儀場は外からの持ち込みを受け付けない場合があるため、事前の確認がすすめられています。"],
                ].map(([t, x], i) => (
                  <div key={t} className="bg-white rounded-md p-5 border border-[#DEDAD2] flex items-start gap-3">
                    <span className="bg-[#2F5B43] text-white text-xs font-bold rounded-md w-6 h-6 flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                    <div>
                      <h3 className="text-base font-bold text-[#1F2420] mb-1">{t}</h3>
                      <p className="text-sm text-[#4A4F49] leading-relaxed">{x}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-[#6B6F68] mt-4">出典：<a href={GUIDE} {...ext} className={a}>安心お買い物ガイド</a>・<a href={FAQ} {...ext} className={a}>よくあるご質問</a>（いずれも{V}確認）。</p>
            </div>
          </section>

          <section id="hananohi" className="py-12 md:py-16 bg-white">
            <div className="max-w-3xl mx-auto px-4">
              <h2 className={h2}>自宅に飾る花を続けたい方は、定額制のハナノヒも</h2>
              <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-4">
                日比谷花壇には、店舗で切り花を受け取る定額制のサービス「ハナノヒ」もあります。こちらは宅配ではなく、対象の店舗で花を選んで受け取るしくみです。料金や使える店舗、解約の方法は、別のページにまとめています。
              </p>
              <p className="text-sm"><a href="/services/hananohi/" className={a}>ハナノヒ（日比谷花壇）の料金・使える店舗・解約方法 →</a></p>
            </div>
          </section>

          <section id="faq" className="py-12 md:py-16 bg-[#F6F4EF]">
            <div className="max-w-3xl mx-auto px-4">
              <h2 className={h2}>日比谷花壇の通販に関するよくある質問</h2>
              <div className="space-y-3">
                {faq.map((f) => (
                  <details key={f.q} className="border border-[#DEDAD2] rounded-md bg-white">
                    <summary className="px-5 py-4 text-sm font-medium text-[#1F2420] cursor-pointer">Q. {f.q}</summary>
                    <p className="px-5 pb-4 text-sm text-[#4A4F49] leading-relaxed">A. {f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          <section id="summary" className="py-12 md:py-16 bg-white">
            <div className="max-w-3xl mx-auto px-4">
              <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-6 text-center">花を贈る日から逆算して、早めの注文がおすすめです</h2>
              <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-4">
                日比谷花壇のオンラインショップは、生花なら3日後以降のお届けが基本です。翌日に届くクイック配送は2026年12月29日の時点で停止中のため、日数に余裕をもって注文してください。配送料は1点ごとにかかり、贈答用の包装はないため、届いた状態のまま贈るものと考えておくとよいでしょう。
              </p>
              <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-6">
                年末年始（2026年12月30日〜2027年1月8日）と、冬の北海道・北東北への生花のお届けには制限があります。贈る相手の地域と日付を決めてから、商品ページとレジページで届けられる日を確かめてください。
              </p>
              <PrBox banner />
              <p className="text-xs text-[#6B6F68] mt-4">
                確認した公式ページ（いずれも{V}）：<a href={TOP} {...ext} className={a}>トップページ</a>・<a href={BEGIN} {...ext} className={a}>ご利用ガイド</a>・<a href={GUIDE} {...ext} className={a}>安心お買い物ガイド</a>・<a href={FAQ} {...ext} className={a}>よくあるご質問</a>・<a href={LAW} {...ext} className={a}>特定商取引法に基づく表示</a>・<a href={NEWS_DELIV} {...ext} className={a}>年末年始の商品お届け不可期間につきまして</a>・<a href={NEWS_CALL} {...ext} className={a}>年末年始のコールセンター休業について</a>。料金や条件は変わることがあるため、ご注文の前に公式サイトで最新の情報をご確認ください。
              </p>
            </div>
          </section>

          <section className="bg-[#F6F4EF] py-10">
            <div className="max-w-5xl mx-auto px-4">
              <h2 className="font-heading text-2xl font-bold text-[#1F2420] mb-5">あわせて読みたい</h2>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  ["/services/hananohi/", "ハナノヒ（日比谷花壇）の料金・使える店舗"],
                  ["/guides/present/", "花の定期便をプレゼントに贈るときの選び方"],
                  ["/guides/hanataba/", "花束をもらったら最初にすること"],
                  ["/guides/nagamochi/", "切り花を長持ちさせる方法"],
                  ["/compare/osonae/", "お供え花の定期便の比較"],
                ].map(([href, label]) => (
                  <a key={href} href={href} className="block bg-white border border-[#DEDAD2] rounded-md p-3 hover:border-[#B0694F] hover:text-[#B0694F] transition text-sm font-medium text-[#4A4F49]">{label} →</a>
                ))}
              </div>
              <p className="text-xs text-[#6B6F68] mt-6">当サイトはアフィリエイトプログラムに参加しています。リンク先のサービスで購入などが行われた場合、当サイトが紹介手数料を受け取ることがあります。</p>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
