import Link from "next/link";
import Header from "@/app/components/Header";
import PageHero from "@/app/components/PageHero";

// 2026-12-02 新設（kwexp 20:00 の回・競合 flower-subscription.com の棚卸しから「花 ハサミ おすすめ」月88）。
// 価格・全長・刃長・重さ・材質は 2026-12-02 にアルス公式オンラインショップ（ars-shop.net。アルスコーポレーションの公式ショップ）の各商品ページで確認。
// 坂源は公式サイトの「生花用ハサミ」一覧（9製品）で製品名と全長を確認。坂源の製品ページには価格・重さの記載がないため載せない。
// 茎の切り方はクリザール（管理ポイント）・青山フラワーマーケット（定期便FAQ）・LIFFT（定期便FAQ）の公式案内から。
// 当サイトは使用・試用していないため、切れ味などの評価は書かない。いずれも提携先ではない（購入リンクは公式ページへの出典リンクのみ）。
const V = "2026年12月2日";
// アルスの4製品（価格・全長・刃長・質量・材質）は 2026-12-29 に再確認し、変更なし。
const VA = "2026年12月29日";
const ARS_CAT = "https://www.ars-shop.net/c/bun/bun-hanabasami";
const SAKAGEN = "https://www.sakagen.co.jp/product/ikebana/";
const CHRYSAL_TIPS = "https://www.chrysal.com/ja/tips/what-are-best-cut-flower-care-tips-consumers";
const AFM = "https://www.aoyamaflowermarket.com/ext/teiki.html";
const LIFFT = "https://lifft.jp/pages/flowersubscription";
const ext = { target: "_blank", rel: "noopener noreferrer nofollow" } as const;
const a = "text-[#2F5B43] underline";

type Item = { name: string; code: string; price: number; total: number; blade: number; weight: number; material: string; note: string; url: string };
const items: Item[] = [
  { name: "クラフトチョキ 生花・フラワーアレンジメント", code: "FW-330H", price: 2695, total: 160, blade: 40, weight: 50, material: "高炭素刃物鋼・ハードクローム仕上げ", note: "専用キャップ付き。花がら摘み・ラッピングペーパー・小枝・リボン・切り戻し向けと案内", url: "https://www.ars-shop.net/c/bun/bun-hanabasami/FW330H" },
  { name: "花はさみフランバン160mm", code: "FL-16-BP", price: 3630, total: 160, blade: 43, weight: 100, material: "高級ステンレス鋼", note: "打合部にクッションゴム。生花・アレンジメント向けと案内", url: "https://www.ars-shop.net/c/bun/bun-hanabasami/FL16BP" },
  { name: "花はさみフランバン180mm", code: "FL-18-BP", price: 4125, total: 180, blade: 58, weight: 110, material: "高級ステンレス鋼", note: "打合部にクッションゴム。刃長は4本の中で最長", url: "https://www.ars-shop.net/c/bun/bun-hanabasami/FL18BP" },
  { name: "業務用花はさみフルール", code: "FP-17", price: 4565, total: 171, blade: 41, weight: 140, material: "高炭素刃物鋼・フッ素樹脂加工", note: "「花とお花屋さんのための花はさみ」と案内。切れ味が落ちたら150番くらいの砥石で研ぐ", url: "https://www.ars-shop.net/c/bun/bun-hanabasami/FP17" },
];
const yen = (n: number) => n.toLocaleString("ja-JP") + "円";

const faqItems = [
  {
    q: "花の定期便の花を切るのに、専用の花ばさみは必要ですか？",
    a: "必須ではありません。クリザールは、茎を切るときは清潔で鋭利な刃物を使い、斜めに切るよう案内しています。青山フラワーマーケットはハサミで茎を下から1〜2cm、LIFFTは茎の先を0.5〜1cmほど切るよう案内しています（いずれも2026年12月2日公式確認）。いずれの案内も、花ばさみに限るとはしていません。清潔で切れ味のよい刃物を用意することが共通の条件です。",
  },
  {
    q: "ステンレスと刃物鋼（炭素鋼）はどう違いますか？",
    a: "アルスの公式ページでは、フランバン（FL-16-BP・FL-18-BP）が高級ステンレス鋼、クラフトチョキ（FW-330H）と業務用花はさみフルール（FP-17）が高炭素刃物鋼です。刃物鋼の2本は、ハードクローム仕上げ（さびを防ぎ、ヤニがつきにくいと案内）またはフッ素樹脂加工が施されています。アルスは、いずれの製品も使用後に汚れや水分を取り除き、乾燥した場所に保管し、センターネジ部や作動部に油を塗るよう案内しています。",
  },
  {
    q: "左利き用の花ばさみはありますか？",
    a: "坂源は「花鋏 パーカー 左利き用 165mm」を公式サイトの生花用ハサミの一覧に掲載しています（2026年12月2日確認）。価格は坂源の製品ページに記載がないため、購入先でご確認ください。",
  },
  {
    q: "いちばん安い花ばさみはどれですか？",
    a: "本ページで比較したアルスの4本では、クラフトチョキ FW-330H の2,695円（税込）が最も安く、重さも50gで最も軽量です。最も高いのは業務用花はさみフルール FP-17 の4,565円（税込）です（アルス公式オンラインショップ・2026年12月29日確認）。送料は購入金額や地域によって異なります。",
  },
];

const articleLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "花ばさみのおすすめと選び方｜アルス・坂源の公式の価格・長さ・重さで比較",
  description: "アルスの花ばさみ4本の価格・全長・刃長・重さ・材質と坂源の花鋏の種類を、2026年12月2日に各社の公式サイトで確認して比較しています。",
  datePublished: "2026-12-02T00:00:00+09:00",
  dateModified: "2026-12-02T00:00:00+09:00",
  author: { "@type": "Organization", name: "flowerデリ", url: "https://ohana-delivery.com/about/" },
  publisher: { "@type": "Organization", name: "flowerデリ", url: "https://ohana-delivery.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://ohana-delivery.com/guides/hanabasami/" },
};
const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://ohana-delivery.com" },
    { "@type": "ListItem", position: 2, name: "ガイド", item: "https://ohana-delivery.com/guides/" },
    { "@type": "ListItem", position: 3, name: "花ばさみの選び方", item: "https://ohana-delivery.com/guides/hanabasami/" },
  ],
};

const h2 = "text-xl md:text-2xl font-bold text-[#1F2420] mb-4 pb-3 border-b-2 border-[#2F5B43]";

export default function HanabasamiGuidePage() {
  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <main>
        <PageHero path="/guides/hanabasami/">
          <div>
            <nav className="text-xs text-[#8a8a8a] mb-4">
              <Link href="/" className="hover:underline">ホーム</Link> / <Link href="/guides/" className="hover:underline">ガイド</Link> / <span className="text-[#4A4F49]">花ばさみの選び方</span>
            </nav>
            <p className="text-sm text-[#2F5B43] font-medium mb-3 tracking-wide">切り花の道具｜{V}メーカー公式確認</p>
            <h1 className="text-2xl md:text-4xl font-bold text-[#1F2420] mb-4 leading-tight">
              花ばさみのおすすめと選び方<br className="hidden md:block" />
              アルス・坂源の公式の価格・長さ・重さで比較
            </h1>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed">
              花の定期便で届いた花は、生ける前と水替えのたびに茎を切り戻します。当サイトでは、刃物メーカーのアルスと坂源の公式サイトを{V}に確認し、花ばさみの<strong>税込価格・全長・刃長・重さ・刃の材質</strong>をそろえて比較しました。
              当サイトは各製品を使用していないため、切れ味の評価は行っていません。
            </p>
          </div>
        </PageHero>

        <section className="py-10 md:py-14 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <div className="border-2 border-[#2F5B43] rounded-md p-6">
              <p className="font-bold text-[#2F5B43] mb-3">目的別の選び方（{V}公式確認の値から）</p>
              <ul className="space-y-2 text-sm text-[#3F443E] leading-relaxed">
                <li>・<strong>価格と軽さを優先する</strong>：アルス クラフトチョキ FW-330H（2,695円・50g）。比較した4本で最も安く、最も軽量です。</li>
                <li>・<strong>さびにくさを優先する</strong>：アルス 花はさみフランバン（ステンレス鋼）。160mm（3,630円・100g）と180mm（4,125円・110g）があります。</li>
                <li>・<strong>枝ものや太い茎も切る</strong>：刃長が最も長いフランバン180mm（刃長58mm）が候補です。</li>
                <li>・<strong>花店向けの1本を選ぶ</strong>：アルス 業務用花はさみフルール FP-17（4,565円・140g）。</li>
                <li>・<strong>左利き用・華道用の花鋏</strong>：坂源が165mmの花鋏（左利き用を含む）を掲載しています。</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-[#F6F4EF]">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className={h2}>アルスの花ばさみ4本の比較表</h2>
            <p className="text-xs text-[#6B6F6A] mb-6">※アルス公式オンラインショップの各商品ページを当サイトが{VA}に確認した内容です。価格は税込の販売価格で、送料は含みません。</p>
            <div className="overflow-x-auto">
              <table className="w-full text-xs md:text-sm border border-[#DEDAD2] bg-white rounded-md overflow-hidden">
                <thead className="bg-[#F3EDE4]">
                  <tr>
                    <th className="text-left p-3 font-bold">製品（品番）</th>
                    <th className="text-left p-3 font-bold whitespace-nowrap">税込価格</th>
                    <th className="text-left p-3 font-bold whitespace-nowrap">全長</th>
                    <th className="text-left p-3 font-bold whitespace-nowrap">刃長</th>
                    <th className="text-left p-3 font-bold whitespace-nowrap">重さ</th>
                    <th className="text-left p-3 font-bold">刃の材質</th>
                    <th className="text-left p-3 font-bold">公式の案内</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((it) => (
                    <tr key={it.code} className="border-t border-[#DEDAD2] align-top">
                      <td className="p-3 font-bold"><a href={it.url} {...ext} className={a}>{it.name}</a><br /><span className="font-normal text-[#6B6F6A]">{it.code}</span></td>
                      <td className="p-3 whitespace-nowrap">{yen(it.price)}</td>
                      <td className="p-3 whitespace-nowrap">{it.total}mm</td>
                      <td className="p-3 whitespace-nowrap">{it.blade}mm</td>
                      <td className="p-3 whitespace-nowrap">{it.weight}g</td>
                      <td className="p-3">{it.material}</td>
                      <td className="p-3">{it.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-[#6B6F6A] leading-relaxed">
              出典：<a href={ARS_CAT} {...ext} className={a}>アルス公式オンラインショップ 花鋏</a>と各商品ページ（{VA}確認）。同じ一覧には、このほか限定カラーや革ケースとのセット、ガーデニング用のはさみも掲載されています。
            </p>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className={h2}>坂源の花鋏（華道用）</h2>
            <p className="text-sm text-[#4A4F49] leading-relaxed mb-4">
              坂源は公式サイトの「生花用ハサミ」に9製品を掲載しています。いけばなで使われる伝統的な形の花鋏で、多くが全長165mmです。
            </p>
            <ul className="space-y-1.5 text-sm text-[#4A4F49] leading-relaxed">
              <li>・花鋏 パーカー 165mm／花鋏 パーカー 左利き用 165mm</li>
              <li>・花鋏 半磨 165mm／花鋏 ステンレス 165mm</li>
              <li>・古流 パーカー 165mm／古流 半磨 165mm／古流 ステンレス 165mm（古流の花鋏）</li>
              <li>・花鋏コバルト合金／花鋏 レザーカスタム・プロ</li>
            </ul>
            <p className="mt-3 text-sm text-[#4A4F49] leading-relaxed">坂源の製品ページには、価格・重さ・刃長の記載がありません。比較する場合は購入先の表示をご確認ください。</p>
            <p className="mt-2 text-xs text-[#6B6F6A]">出典：<a href={SAKAGEN} {...ext} className={a}>坂源 生花用ハサミ</a>（{V}確認）</p>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-[#F6F4EF]">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className={h2}>届いた花の茎の切り方（公式の案内）</h2>
            <ul className="space-y-3 text-sm text-[#3F443E] leading-relaxed">
              <li>・<strong>クリザール</strong>：茎元から少なくとも2cm、できれば5〜10cmを切り戻します。茎を傷めないよう、清潔で鋭利な刃物で斜めに切ります。</li>
              <li>・<strong>青山フラワーマーケット（お花の定期便）</strong>：茎についた保水ゼリーを水道水で洗い流し、ハサミで茎を下から1〜2cm切って花瓶に生けます。</li>
              <li>・<strong>LIFFT</strong>：茎の先を0.5〜1cmほど切って花瓶の水に入れます。数日に1回（夏場はできれば毎日）、水替えと茎の先のカットを行います。</li>
            </ul>
            <p className="mt-4 text-xs text-[#6B6F6A]">出典：<a href={CHRYSAL_TIPS} {...ext} className={a}>クリザール 管理ポイント</a>／<a href={AFM} {...ext} className={a}>青山フラワーマーケット お花の定期便</a>／<a href={LIFFT} {...ext} className={a}>LIFFT お花の定期便</a>（いずれも{V}確認）</p>
            <p className="mt-4 text-sm text-[#4A4F49] leading-relaxed">
              切り戻しとあわせて使う延命剤の分量は<Link href="/guides/enmeizai/" className={a}>切り花延命剤の使い方</Link>、花瓶の選び方は<Link href="/guides/kabin/" className={a}>花瓶の選び方</Link>をご覧ください。
            </p>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className={h2}>よくある質問</h2>
            <div className="space-y-3">
              {faqItems.map((f, i) => (
                <details key={i} className="bg-[#FAF8F5] rounded-md border border-[#DEDAD2] p-5">
                  <summary className="font-bold text-[#1F2420] cursor-pointer text-sm md:text-base">Q. {f.q}</summary>
                  <p className="mt-3 text-sm text-[#4A4F49] leading-relaxed">A. {f.a}</p>
                </details>
              ))}
            </div>
            <p className="mt-8 text-xs text-[#6B6F6A] leading-relaxed">
              本ページで紹介している製品は、いずれも当サイトの提携先ではありません。掲載内容は{V}に各社の公式サイトで確認したもので、当サイトによる使用・試用の結果ではありません。価格・仕様は変更されることがあります。ご購入前に、各社の公式サイトにて最新情報をご確認ください。
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
