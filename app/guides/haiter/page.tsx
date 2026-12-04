import Link from "next/link";
import Header from "@/app/components/Header";
import PageHero from "@/app/components/PageHero";

// 2026-12-02 新設（kwexp 20:00 の回・競合 flower-subscription.com の棚卸しから「切り花 ハイター」月136）。
// ch 1577583743298965616 の約束どおり、漂白剤メーカー（花王）の公式の使い方で確かめたことだけを書く。
// 花王 キッチンハイター（JAN 4901301017598）の公式製品ページ：用途・使えないもの・使用量の目安・つけおき時間・液性・成分・注意事項。
// 2026-12-04：hanameku（長持ち液の分量・花器の洗い方）とクリザール（漂白剤は最適ではない）の公式の記載を追記。花王の製品ページに切り花の記載がないことも再確認。
// 製品ページに「花瓶」「切り花」「植物」の記載がないことを 2026-12-02 に確認。切り花の水に入れる量は、花王の記載がないため hanameku の記載として載せる。
// 代わりの方法はクリザール公式（フラワーフードは生け水を清潔に保つ・清潔な花瓶を使う）と、各社定期便の公式の手入れ案内（ネコハナ・LIFFT）から。
const V = "2026年12月2日";
const KAO = "https://www.kao-kirei.com/ja/item/khg/haiter/4901301017598/";
const CHRYSAL_FF = "https://www.chrysal.com/ja/products/chrysal-flowerfood";
const CHRYSAL_TIPS = "https://www.chrysal.com/ja/tips/what-are-best-cut-flower-care-tips-consumers";
const NEKOHANA_FAQ = "https://nekohana.jp/pages/faq-%E3%82%88%E3%81%8F%E3%81%82%E3%82%8B%E3%81%94%E8%B3%AA%E5%95%8F";
const LIFFT = "https://lifft.jp/pages/flowersubscription";
const HANAMEKU = "https://hanameku.jp/shop/information/taking-care";
const CHRYSAL_HOME = "https://www.chrysal.com/ja/tips/are-home-remedies-effective-flower-food";
const CHRYSAL_STEM = "https://www.chrysal.com/ja/knowledge/yokuqikiruwenti/toushitejingkabianseshimasukasounaranaiweinitekirukotohahetesuka";
const ext = { target: "_blank", rel: "noopener noreferrer nofollow" } as const;
const a = "text-[#2F5B43] underline";

const usage = [
  { target: "食器・まな板など", amount: "水5Lにキャップ約2杯（キャップ1杯は約25ml）" },
  { target: "ふきん・おしぼりなど", amount: "水5Lにキャップ約1.2杯" },
  { target: "ドアノブ・取っ手・冷蔵庫の中など", amount: "水1Lにキャップ約0.4杯" },
];

const faqItems = [
  {
    q: "切り花の水にハイターを入れると長持ちしますか？",
    a: "花王のキッチンハイターの公式製品ページには、切り花や花瓶の水に入れる使い方は記載されていません（2026年12月2日確認）。公式に記載された用途は、台所用品のつけおきによる除菌・漂白・消臭と、ドアノブなどのウイルス除去です。花の定期便のhanamekuは、切り花栄養剤がなくなったときの代用として、水200mlに砂糖小さじ1杯程度とハイター1滴を目安に挙げ、入れすぎると花を傷めるとしています。一方、クリザールは、漂白剤は花の組織に刺激があり、適切に薄めても効果は半日ほどでなくなると説明しています（hanameku・クリザールは2026年12月4日確認）。生け水を清潔に保つ目的であれば、切り花用の延命剤（鮮度保持剤）が用意されています。",
  },
  {
    q: "花瓶をハイターで洗ってもよいですか？",
    a: "花王の公式製品ページでは、金属製の容器・用具（ステンレスを除く）は使えないものに挙げられています。また、原液で使わない・熱湯で使わない・つけおき後は水ですすぐ、と案内されています。花瓶は製品ページの用途に名前が挙がっていないため、使う場合は製品の表示を確認し、金属製の花瓶には使わないでください。hanamekuは、口の狭い花器について、台所用漂白剤にしばらく浸けてから水で洗い流す方法を案内しています（2026年12月4日確認）。クリザールは、よく洗った清潔な花瓶を使うよう案内しています。",
  },
  {
    q: "ハイターと酢を一緒に使ってもよいですか？",
    a: "使わないでください。花王は、キッチンハイターを酸性タイプの製品や食酢・アルコールなどと混ざらないようにするよう案内しており、混ざると有害なガスが発生して危険だとしています。「切り花に酢を入れる」方法を試した花瓶にハイターを使う場合も、先に水でよくすすいでください。",
  },
  {
    q: "ハイターの代わりに何を使えばよいですか？",
    a: "切り花用の延命剤です。クリザールはフラワーフードについて「花器の生け水を清潔に保ちます」と説明しています。延命剤を使わない場合は、こまめな水替えが基本です。ネコハナは1日に1度の水換えで花瓶内の雑菌の繁殖を抑えられると案内しており、LIFFTは数日に1回（夏場はできれば毎日）の水替えと茎の先のカットを案内しています。",
  },
];

const articleLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "切り花にハイターは使える？花王の公式の使用方法で確認した用途・薄め方・注意点",
  description: "花王のキッチンハイター公式製品ページを2026年12月2日に確認し、切り花・花瓶への記載の有無、薄め方、使えないもの、混ぜてはいけないものをまとめています。",
  datePublished: "2026-12-02T00:00:00+09:00",
  dateModified: "2026-12-04T00:00:00+09:00",
  author: { "@type": "Organization", name: "flowerデリ", url: "https://ohana-delivery.com/about/" },
  publisher: { "@type": "Organization", name: "flowerデリ", url: "https://ohana-delivery.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://ohana-delivery.com/guides/haiter/" },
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
    { "@type": "ListItem", position: 3, name: "切り花にハイターは使えるか", item: "https://ohana-delivery.com/guides/haiter/" },
  ],
};

const h2 = "text-xl md:text-2xl font-bold text-[#1F2420] mb-4 pb-3 border-b-2 border-[#2F5B43]";

export default function HaiterGuidePage() {
  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <main>
        <PageHero path="/guides/haiter/">
          <div>
            <nav className="text-xs text-[#8a8a8a] mb-4">
              <Link href="/" className="hover:underline">ホーム</Link> / <Link href="/guides/" className="hover:underline">ガイド</Link> / <span className="text-[#4A4F49]">切り花にハイターは使えるか</span>
            </nav>
            <p className="text-sm text-[#2F5B43] font-medium mb-3 tracking-wide">切り花の手入れ｜{V}メーカー公式確認</p>
            <h1 className="text-2xl md:text-4xl font-bold text-[#1F2420] mb-4 leading-tight">
              切り花にハイターは使えるか<br className="hidden md:block" />
              花王の公式の使用方法で確認した用途・薄め方・注意点
            </h1>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed">
              「花瓶の水にハイターを少し入れると切り花が長持ちする」という方法があります。当サイトでは、{V}に<strong>花王のキッチンハイター公式の製品ページ</strong>を確認し、メーカーが案内している用途と注意点をまとめました。
            </p>
          </div>
        </PageHero>

        <section className="py-10 md:py-14 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <div className="border-2 border-[#2F5B43] rounded-md p-6">
              <p className="font-bold text-[#2F5B43] mb-3">花王の公式製品ページで確認できたこと（{V}）</p>
              <ul className="space-y-2 text-sm text-[#3F443E] leading-relaxed">
                <li>・<strong>切り花・花瓶の水に入れる使い方は記載されていません</strong>。公式の用途は、台所用品のつけおきによる除菌・漂白・消臭と、ドアノブなどのウイルス除去です。</li>
                <li>・<strong>花の会社の案内は分かれています</strong>。hanamekuは延命剤がなくなったときの代用として少量の使い方を挙げ、クリザールは切り花には最適ではないと説明しています（2026年12月4日確認）。</li>
                <li>・<strong>金属製の容器・用具（ステンレスを除く）には使えません</strong>。原液や熱湯では使わず、つけおき後は水ですすぎます。</li>
                <li>・<strong>食酢・酸性タイプの製品・アルコールと混ぜると有害なガスが発生して危険</strong>です。「切り花に酢」の方法と組み合わせないでください。</li>
                <li>・生け水を清潔に保つ目的では、<strong>切り花用の延命剤</strong>がメーカーから案内されています（<Link href="/guides/enmeizai/" className={a}>延命剤の使い方</Link>）。</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-[#F6F4EF]">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className={h2}>キッチンハイターの公式の用途と使用量の目安</h2>
            <p className="text-sm text-[#4A4F49] leading-relaxed mb-5">
              花王の公式製品ページに記載された使用量の目安です。いずれも台所用品や住まいの用途で、<strong>切り花・花瓶の水についての記載はありません</strong>。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-xs md:text-sm border border-[#DEDAD2] bg-white">
                <thead className="bg-[#F3EDE4]">
                  <tr>
                    <th className="text-left p-3 font-bold">対象</th>
                    <th className="text-left p-3 font-bold">使用量の目安</th>
                  </tr>
                </thead>
                <tbody>
                  {usage.map((u) => (
                    <tr key={u.target} className="border-t border-[#DEDAD2] align-top">
                      <td className="p-3 font-bold">{u.target}</td>
                      <td className="p-3">{u.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-[#4A4F49] leading-relaxed">
              <li>・<strong>つけおき時間</strong>：除菌・消臭は約2分、漂白は約30分つけおきした後、水ですすぎます。</li>
              <li>・<strong>液性・成分</strong>：アルカリ性。次亜塩素酸ナトリウム（塩素系）、界面活性剤、アルカリ剤。</li>
              <li>・<strong>使えないもの</strong>：色物・柄物の繊維製品、金属製の容器・用具（ステンレスを除く）、メラミン食器、漆器、天然石の調理器具・設備、食品など。</li>
              <li>・<strong>注意事項</strong>：原液で使わない、熱湯で使わない、他の洗剤などと併用しない、必ず換気をよくして使う。</li>
            </ul>
            <p className="mt-4 text-xs text-[#6B6F6A]">出典：<a href={KAO} {...ext} className={a}>花王 キッチンハイター 製品ページ</a>（{V}確認）</p>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className={h2}>切り花の水に入れることについての、花の会社の公式案内</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs md:text-sm border border-[#DEDAD2] bg-white">
                <thead className="bg-[#F3EDE4]">
                  <tr>
                    <th className="text-left p-3 font-bold">会社</th>
                    <th className="text-left p-3 font-bold">公式の記載（2026年12月4日確認）</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-[#DEDAD2] align-top">
                    <td className="p-3 font-bold">hanameku</td>
                    <td className="p-3">切り花栄養剤がなくなったときの代用。水200mlに砂糖小さじ1杯程度、ハイター1滴が目安。どちらも入れすぎると花を傷める。</td>
                  </tr>
                  <tr className="border-t border-[#DEDAD2] align-top">
                    <td className="p-3 font-bold">クリザール</td>
                    <td className="p-3">家庭にあるものは切り花には最適ではない。漂白剤は花の組織・服・皮膚に刺激性があり、適切に薄めても細菌を抑える効果は半日ほどでなくなる。ガーベラでは、入れすぎによる茎の変色と劣化が花の寿命に悪影響を与える。</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-[#4A4F49] leading-relaxed">hanamekuの目安は、延命剤が手元にないときの代用として示されたものです。メーカーの花王は切り花への使い方を案内していないため、当サイトでは延命剤の使用を優先する方法としてご案内しています。</p>
            <p className="mt-4 text-xs text-[#6B6F6A]">出典：<a href={HANAMEKU} {...ext} className={a}>hanameku「切り花を長持ちさせるには？」</a>・クリザール（<a href={CHRYSAL_HOME} {...ext} className={a}>家庭にあるもの</a>・<a href={CHRYSAL_STEM} {...ext} className={a}>茎の変色</a>）（2026年12月4日確認）</p>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className={h2}>生け水を清潔に保つための、メーカーと定期便の公式案内</h2>
            <p className="text-sm text-[#4A4F49] leading-relaxed mb-4">切り花の水が濁る・ぬめるのを防ぎたい場合に、メーカーや花の定期便が公式に案内している方法は次のとおりです。</p>
            <div className="space-y-4">
              <div className="bg-[#FAF8F5] rounded-md border border-[#DEDAD2] p-5">
                <h3 className="font-bold text-[#1F2420] mb-2">切り花用の延命剤を使う（クリザール）</h3>
                <p className="text-sm text-[#4A4F49] leading-relaxed">クリザールはフラワーフードについて「花器の生け水を清潔に保ちます」と説明し、ボトルタイプは50倍に薄めて使うよう案内しています。よく洗った清潔な花瓶と水道水を使い、金属製の花器とクリスタルの花瓶は避けます。</p>
                <p className="mt-2 text-xs text-[#6B6F6A]">出典：<a href={CHRYSAL_FF} {...ext} className={a}>クリザール フラワーフード</a>・<a href={CHRYSAL_TIPS} {...ext} className={a}>管理ポイント</a>（{V}確認）</p>
              </div>
              <div className="bg-[#FAF8F5] rounded-md border border-[#DEDAD2] p-5">
                <h3 className="font-bold text-[#1F2420] mb-2">こまめに水を替える（ネコハナ・LIFFT）</h3>
                <p className="text-sm text-[#4A4F49] leading-relaxed">猫への影響を考えて栄養剤を付けていないネコハナは、1日に1度の水換えで花瓶内の雑菌の繁殖を抑えられると案内しています。LIFFTは、数日に1回（夏場はできれば毎日）、水替えと茎の先のカットを行うよう案内しています。</p>
                <p className="mt-2 text-xs text-[#6B6F6A]">出典：<a href={NEKOHANA_FAQ} {...ext} className={a}>ネコハナ よくあるご質問</a>・<a href={LIFFT} {...ext} className={a}>LIFFT お花の定期便</a>（{V}確認）</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-[#F6F4EF]">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className={h2}>よくある質問</h2>
            <div className="space-y-3">
              {faqItems.map((f, i) => (
                <details key={i} className="bg-white rounded-md border border-[#DEDAD2] p-5">
                  <summary className="font-bold text-[#1F2420] cursor-pointer text-sm md:text-base">Q. {f.q}</summary>
                  <p className="mt-3 text-sm text-[#4A4F49] leading-relaxed">A. {f.a}</p>
                </details>
              ))}
            </div>
            <p className="mt-6 text-sm text-[#4A4F49] leading-relaxed">
              延命剤の分量と、花の定期便に延命剤が付くかどうかは<Link href="/guides/enmeizai/" className={a}>切り花延命剤の使い方</Link>、水切りや置き場所は<Link href="/guides/nagamochi/" className={a}>切り花を長持ちさせる方法</Link>をご覧ください。
            </p>
            <p className="mt-8 text-xs text-[#6B6F6A] leading-relaxed">
              本ページの内容は{V}（hanamekuとクリザールの漂白剤の記載は2026年12月4日）に各社の公式サイトで確認したものです。当サイトは、メーカーが記載していない用途での使用をおすすめしていません。塩素系の製品は、必ず製品の表示に従ってご使用ください。製品の表示や案内は変更されることがあります。ご利用前に、製品の表示と各社の公式サイトにて最新情報をご確認ください。
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
