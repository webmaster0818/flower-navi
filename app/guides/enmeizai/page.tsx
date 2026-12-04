import Link from "next/link";
import Header from "@/app/components/Header";
import PageHero from "@/app/components/PageHero";

// 2026-12-02 新設（kwexp 20:00 の回・競合 flower-subscription.com の棚卸しから「切り花 延命剤」月1,040）。
// ch 1577583743298965616 の約束どおり、手入れの方法は延命剤メーカーの公式の記載と、各社定期便の公式の手入れ案内で確かめたものだけを載せる。
// クリザール：日本語公式サイトの製品ページ（フラワーフード 250ml・1L・50倍希釈）、製品資料PDF（小袋1袋に水0.5L）、管理ポイントのページ（水位1/3で補充・金属製/クリスタルの花瓶は避ける）。
// アース製薬：公式の製品一覧表（2026年1月現在）PDF の31ページ（イキイキ切花延命剤 230ml・有効成分）。使用倍率は一覧表に記載がないため載せない。
// 定期便：青山フラワーマーケット（定期便ページのFAQ）・bloomee（公式トップ）・LIFFT（定期便ページのFAQ）・ネコハナ（よくあるご質問）。
// 砂糖・漂白剤・10円玉での代用：2026-12-04 に hanameku（分量の目安）とクリザール（最適ではない）の公式の記載を確認し併記（12/02 の「記載なし」を訂正）。
const V = "2026年12月2日";
const CHRYSAL_FF = "https://www.chrysal.com/ja/products/chrysal-flowerfood";
const CHRYSAL_PDF = "https://www.chrysal.com/sites/default/files/furawafutoxiaodaishaojiev2.pdf";
const CHRYSAL_TIPS = "https://www.chrysal.com/ja/tips/what-are-best-cut-flower-care-tips-consumers";
const EARTH_PDF = "https://www.earth.jp/support/product-list/pdf/earthgarden-products-2026.pdf";
const AFM = "https://www.aoyamaflowermarket.com/ext/teiki.html";
const BLOOMEE = "https://bloomeelife.com/";
const LIFFT = "https://lifft.jp/pages/flowersubscription";
const NEKOHANA_FAQ = "https://nekohana.jp/pages/faq-%E3%82%88%E3%81%8F%E3%81%82%E3%82%8B%E3%81%94%E8%B3%AA%E5%95%8F";
const ext = { target: "_blank", rel: "noopener noreferrer nofollow" } as const;
const a = "text-[#2F5B43] underline";

type Maker = { name: string; form: string; amount: string; note: string; src: string; srcLabel: string };
const makers: Maker[] = [
  { name: "クリザール フラワーフード（ボトル）", form: "液体・250ml／1L", amount: "50倍に薄めて使用", note: "すべての切り花に使用できると案内", src: CHRYSAL_FF, srcLabel: "クリザール 製品ページ" },
  { name: "クリザール フラワーフード（小袋）", form: "小袋", amount: "小袋1袋を花瓶に入れ、水道水0.5Lを加えてよくかき混ぜる", note: "茎元を切り戻し、下葉を取ってから生ける", src: CHRYSAL_PDF, srcLabel: "クリザール 製品資料（PDF）" },
  { name: "アース製薬 イキイキ切花延命剤", form: "液体・230ml", amount: "公式の製品一覧表には倍率の記載なし（製品の表示に従う）", note: "有効成分：天然琉球ハーブ（月桃）エキス・糖類・抗菌剤・金属イオン", src: EARTH_PDF, srcLabel: "アース製薬 製品一覧表 2026年1月現在（PDF）31ページ" },
];

type Svc = { name: string; included: string; care: string; src: string };
const svcs: Svc[] = [
  { name: "青山フラワーマーケット（お花の定期便）", included: "付く（「フレッシュフラワーフード」）", care: "花瓶に入れて水道水で薄める。水の量は袋の裏面の記載を確認。茎の保水ゼリーを洗い流し、茎を下から1〜2cm切って生ける。花もちは概ね4〜5日程度", src: AFM },
  { name: "bloomee", included: "付く（毎回お花と一緒に届く「栄養剤」）", care: "栄養剤を花瓶に入れる。お花のガイドブックも付く", src: BLOOMEE },
  { name: "LIFFT", included: "付く（「鮮度保持剤」）", care: "茎の先を0.5〜1cmほど切って花瓶の水に入れる。数日に1回（夏場はできれば毎日）水替えと茎の先のカット", src: LIFFT },
  { name: "ネコハナ", included: "付かない", care: "栄養剤が猫に与える影響を確認するのが難しいため添付していない。水換えは1日に1度、そのたびに茎の最下部を少し切る", src: NEKOHANA_FAQ },
];

const faqItems = [
  {
    q: "切り花延命剤はどれくらいの量を入れればよいですか？",
    a: "製品ごとに異なります。クリザールのフラワーフード（ボトル）は50倍に薄めて使い、小袋タイプは1袋に対して水道水0.5Lです（いずれも2026年12月2日にクリザール公式で確認）。水1Lに換算すると、50倍希釈は約20mlにあたります（当サイトの計算）。そのほかの製品は、容器の表示に記載された倍率に従ってください。",
  },
  {
    q: "水を継ぎ足すときにも延命剤を入れますか？",
    a: "クリザールは、花瓶の水位が3分の1以下になったら、新しい水とフラワーフードを加えるよう案内しています。LIFFTは数日に1回（夏場はできれば毎日）の水替えと茎の先のカットを案内しています。継ぎ足しとあわせて、定期的な水替えも行ってください。",
  },
  {
    q: "延命剤を使えない花瓶はありますか？",
    a: "クリザールは、金属製の花器とクリスタルの花瓶を避け、よく洗った清潔な花瓶と水道水を使うよう案内しています。お使いの製品に別の注意書きがある場合は、そちらに従ってください。",
  },
  {
    q: "延命剤の代わりに砂糖や10円玉を使ってもよいですか？",
    a: "延命剤には糖分と抗菌剤が含まれています（青山フラワーマーケットは「花をキレイに咲かせる糖分が入っている」と説明し、アース製薬は有効成分に糖類・抗菌剤・金属イオンを挙げています）。家庭にあるものでの代用は、公式の案内が分かれています。hanamekuは、水200mlに砂糖小さじ1杯程度とハイター1滴を目安に挙げ、入れすぎると花を傷めるとしています。クリザールは、砂糖は細菌の食物源になって水を汚し、10円硬貨は銅の溶け出しが非常に遅く効果的ではないと説明し、フラワーフードをすすめています。ハイポネックスも、砂糖は雑菌が増えやすく、10円玉を数枚入れても大きな殺菌効果は期待できないとしています（いずれも2026年12月4日確認）。手元に延命剤がない場合は、こまめな水替えと茎の切り戻しを優先してください。",
  },
  {
    q: "花の定期便には延命剤が付いてきますか？",
    a: "今回確認した4サービスでは、青山フラワーマーケット・bloomee・LIFFTが付けており、ネコハナは猫への影響を確認するのが難しいため付けていません（2026年12月2日公式確認）。水を継ぎ足すときにも延命剤を使う場合は、市販の延命剤を用意してください。",
  },
];

const articleLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "切り花延命剤の使い方｜メーカー公式の分量と、花の定期便に付く鮮度保持剤",
  description: "切り花延命剤の薄め方・継ぎ足し・使えない花器を、メーカーと花の定期便の公式案内で2026年12月2日に確認してまとめています。",
  datePublished: "2026-12-02T00:00:00+09:00",
  dateModified: "2026-12-04T00:00:00+09:00",
  author: { "@type": "Organization", name: "flowerデリ", url: "https://ohana-delivery.com/about/" },
  publisher: { "@type": "Organization", name: "flowerデリ", url: "https://ohana-delivery.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://ohana-delivery.com/guides/enmeizai/" },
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
    { "@type": "ListItem", position: 3, name: "切り花延命剤の使い方", item: "https://ohana-delivery.com/guides/enmeizai/" },
  ],
};

const h2 = "text-xl md:text-2xl font-bold text-[#1F2420] mb-4 pb-3 border-b-2 border-[#2F5B43]";

export default function EnmeizaiGuidePage() {
  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <main>
        <PageHero path="/guides/enmeizai/">
          <div>
            <nav className="text-xs text-[#8a8a8a] mb-4">
              <Link href="/" className="hover:underline">ホーム</Link> / <Link href="/guides/" className="hover:underline">ガイド</Link> / <span className="text-[#4A4F49]">切り花延命剤の使い方</span>
            </nav>
            <p className="text-sm text-[#2F5B43] font-medium mb-3 tracking-wide">切り花の手入れ｜{V}公式確認</p>
            <h1 className="text-2xl md:text-4xl font-bold text-[#1F2420] mb-4 leading-tight">
              切り花延命剤の使い方<br className="hidden md:block" />
              メーカー公式の分量と、花の定期便に付く鮮度保持剤
            </h1>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed">
              切り花延命剤（鮮度保持剤・フラワーフード・栄養剤とも呼ばれます）の使い方を、当サイトが{V}に<strong>延命剤メーカーの公式の記載</strong>と<strong>花の定期便各社の公式の手入れ案内</strong>で確認しました。
              薄める倍率、継ぎ足しの目安、使えない花器と、定期便に延命剤が付いてくるかどうかをまとめています。
            </p>
          </div>
        </PageHero>

        <section className="py-10 md:py-14 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <div className="border-2 border-[#2F5B43] rounded-md p-6">
              <p className="font-bold text-[#2F5B43] mb-3">切り花延命剤の使い方の要点（{V}公式確認）</p>
              <ul className="space-y-2 text-sm text-[#3F443E] leading-relaxed">
                <li>・<strong>分量は製品の表示に従います</strong>。クリザールのフラワーフードはボトルが50倍希釈、小袋は1袋に水道水0.5Lです。</li>
                <li>・<strong>よく洗った清潔な花瓶と水道水</strong>を使います。クリザールは金属製の花器とクリスタルの花瓶を避けるよう案内しています。</li>
                <li>・<strong>水位が3分の1以下になったら</strong>、新しい水とフラワーフードを加えます（クリザール）。</li>
                <li>・<strong>花の定期便の多くは延命剤が付いてきます</strong>。確認した4サービスのうち、青山フラワーマーケット・bloomee・LIFFT は同封、ネコハナは猫への配慮から同封していません。</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-[#F6F4EF]">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className={h2}>メーカー公式に記載された延命剤の分量と成分</h2>
            <p className="text-xs text-[#6B6F6A] mb-6">※各メーカーの公式サイト・公式資料を当サイトが{V}に確認した内容です。製品の表示が改訂されている場合は、お手元の容器の記載を優先してください。</p>
            <div className="overflow-x-auto">
              <table className="w-full text-xs md:text-sm border border-[#DEDAD2] bg-white rounded-md overflow-hidden">
                <thead className="bg-[#F3EDE4]">
                  <tr>
                    <th className="text-left p-3 font-bold">製品</th>
                    <th className="text-left p-3 font-bold whitespace-nowrap">形状・容量</th>
                    <th className="text-left p-3 font-bold">分量</th>
                    <th className="text-left p-3 font-bold">補足</th>
                    <th className="text-left p-3 font-bold whitespace-nowrap">出典</th>
                  </tr>
                </thead>
                <tbody>
                  {makers.map((m) => (
                    <tr key={m.name} className="border-t border-[#DEDAD2] align-top">
                      <td className="p-3 font-bold">{m.name}</td>
                      <td className="p-3 whitespace-nowrap">{m.form}</td>
                      <td className="p-3">{m.amount}</td>
                      <td className="p-3">{m.note}</td>
                      <td className="p-3"><a href={m.src} {...ext} className={a}>{m.srcLabel}</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="mt-4 space-y-2 text-xs text-[#6B6F6A] leading-relaxed">
              <li>※50倍希釈を水1Lあたりに直すと約20ml、0.5Lあたりでは約10mlです（当サイトの計算）。</li>
              <li>※クリザールの製品資料には「本剤の効果を保証するものではありません。効果は品種、産地、時期により異なります」との注記があります。</li>
            </ul>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className={h2}>延命剤を使うときの手順（メーカー公式の案内）</h2>
            <ol className="space-y-3 text-sm text-[#3F443E] leading-relaxed list-decimal pl-5">
              <li><strong>花瓶をよく洗う</strong>：クリザールは、しっかり洗った清潔な花瓶と水道水を使うよう案内しています。金属製の花器とクリスタルの花瓶は避けます。</li>
              <li><strong>延命剤を表示どおりに薄める</strong>：小袋タイプは花瓶に1袋入れ、水道水0.5Lを注いでよくかき混ぜます。ボトルタイプは50倍に薄めます（いずれもクリザール）。</li>
              <li><strong>茎を切り戻して生ける</strong>：クリザールは茎元から少なくとも2cm、できれば5〜10cmを、清潔で鋭利な刃物で斜めに切るよう案内しています。水に浸かる下葉は取り除きます。</li>
              <li><strong>減ったら水と延命剤を足す</strong>：水位が3分の1以下になったら、新しい水とフラワーフードを加えます（クリザール）。</li>
              <li><strong>置き場所に気をつける</strong>：クリザールは、風の流れ・直射日光・暖房の熱・煙・熟した果物から出るエチレンガスを避けるよう案内しています。</li>
            </ol>
            <p className="mt-4 text-xs text-[#6B6F6A]">出典：<a href={CHRYSAL_TIPS} {...ext} className={a}>クリザール「ご家庭で切り花を長く楽しむための管理ポイントは？」</a>・<a href={CHRYSAL_PDF} {...ext} className={a}>フラワーフード小袋 製品資料</a>（{V}確認）</p>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-[#F6F4EF]">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className={h2}>花の定期便に延命剤は付いてくるか（4サービスの公式案内）</h2>
            <p className="text-sm text-[#4A4F49] leading-relaxed mb-6">定期便で届く花は、多くの場合、延命剤とあわせて届きます。各社の公式ページに記載された同封の有無と手入れの案内を、当サイトが{V}に確認しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full text-xs md:text-sm border border-[#DEDAD2] bg-white rounded-md overflow-hidden">
                <thead className="bg-[#F3EDE4]">
                  <tr>
                    <th className="text-left p-3 font-bold">サービス</th>
                    <th className="text-left p-3 font-bold">延命剤の同封</th>
                    <th className="text-left p-3 font-bold">公式の手入れ案内</th>
                  </tr>
                </thead>
                <tbody>
                  {svcs.map((s) => (
                    <tr key={s.name} className="border-t border-[#DEDAD2] align-top">
                      <td className="p-3 font-bold"><a href={s.src} {...ext} className={a}>{s.name}</a></td>
                      <td className="p-3">{s.included}</td>
                      <td className="p-3">{s.care}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-[#6B6F6A] leading-relaxed">
              出典：<a href={AFM} {...ext} className={a}>青山フラワーマーケット お花の定期便</a>／<a href={BLOOMEE} {...ext} className={a}>bloomee 公式サイト</a>／<a href={LIFFT} {...ext} className={a}>LIFFT お花の定期便</a>／<a href={NEKOHANA_FAQ} {...ext} className={a}>ネコハナ よくあるご質問</a>（いずれも{V}確認）。
              各サービスの料金は<Link href="/compare/ryokin/" className={a}>花の定期便の料金比較表</Link>をご覧ください。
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
            <p className="mt-6 text-sm text-[#4A4F49] leading-relaxed">
              水切りと深水の手順は<Link href="/guides/mizuage/" className={a}>花の水揚げの方法</Link>、花瓶に入れる水の量は<Link href="/guides/kabin-mizu/" className={a}>花瓶の水の量</Link>、置き場所など延命剤以外の手入れは<Link href="/guides/nagamochi/" className={a}>切り花を長持ちさせる方法</Link>、花瓶の洗い方と漂白剤の注意は<Link href="/guides/haiter/" className={a}>切り花にハイターは使えるか</Link>、茎を切る道具は<Link href="/guides/hanabasami/" className={a}>花ばさみの選び方</Link>をご覧ください。
            </p>
            <p className="mt-8 text-xs text-[#6B6F6A] leading-relaxed">
              本ページで紹介している製品・サービスは、いずれも当サイトの提携先ではありません（申し込み・購入のリンクは設けていません）。掲載内容は{V}に各社の公式サイト・公式資料で確認したものです。製品の表示や案内は変更されることがあります。ご利用前に、製品の表示と各社の公式サイトにて最新情報をご確認ください。
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
