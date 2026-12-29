import Link from "next/link";
import Header from "@/app/components/Header";
import PageHero from "@/app/components/PageHero";

// 2026-12-01 新設（kwexp 20:00 の回・競合 ohanaomana.com の棚卸しから「枝もの 定期便」月168）。
// 料金・長さ・頻度・締切はすべて 2026-12-01 に各社の公式ページで確認した値。
// SiKiTO：枝もの定期便ページ（FAQ 含む）と S/M/L の商品ページ。FLOWER：季節の枝もの定期便ページ（flowr.is/subscription/branch）。
// 青山花茂：季節の枝もの定期便ページと「送料・お支払い方法」（通常商品の地域別送料。定期便に同じ送料がかかるとは書かれていないため参考値として扱う）。
// 年間の支払額は当サイトの計算（4週に1回＝年13回、月1回＝年12回）。どの社も当サイトの提携先ではない（申し込みリンクなし）。
// 2026-12-29：青山花茂の定期便ページと送料ページを再確認し、対象地域（沖縄・離島は不可）・スキップの締切・途中解約・窓口電話を訂正。
// 同日、SiKiTO と FLOWER は確認していない（V のまま）。
const V = "2026年12月1日";
const VH = "2026年12月29日";
const SIKITO = "https://sikito.com/pages/edamono-sbsc-service";
const SIKITO_S = "https://sikito.com/products/edamono-subsc-75";
const SIKITO_M = "https://sikito.com/products/edamono-subsc-all";
const SIKITO_L = "https://sikito.com/products/edamono-subsc-140";
const FLOWER = "https://flowr.is/subscription/branch";
const HANAMO = "https://www.aoyamahanamohonten.jp/f/branch-subscription";
const HANAMO_POST = "https://www.aoyamahanamohonten.jp/f/postage-settle-list";
const ext = { target: "_blank", rel: "noopener noreferrer nofollow" } as const;
const a = "text-[#2F5B43] underline";

type Row = { svc: string; plan: string; length: string; price: string; freq: string; extra: string };
const rows: Row[] = [
  { svc: "SiKiTO", plan: "S", length: "75cm程度", price: "3,500円（送料・税込）", freq: "2週に1回／4週に1回", extra: "北海道・青森県・中国・四国・九州は1回200円追加" },
  { svc: "SiKiTO", plan: "M", length: "115cm程度", price: "4,500円（送料・税込）", freq: "2週に1回／4週に1回", extra: "同地域は1回500円追加" },
  { svc: "SiKiTO", plan: "L", length: "140cm程度", price: "9,900円（送料・税込）", freq: "2週に1回／4週に1回", extra: "同地域は1回1,000円追加" },
  { svc: "FLOWER", plan: "季節の枝もの定期便", length: "約80cm・5本以上", price: "3,520円（税込・送料無料）", freq: "月1回／月2回", extra: "5〜10月頃はクール便で1回330円追加（北海道は12〜3月頃も）" },
  { svc: "青山花茂", plan: "ベーシック＜レギュラー＞", length: "80cm程度", price: "3,850円（税込）＋送料", freq: "月1回（第1週）／隔週（第1・第3週）", extra: "送料別" },
  { svc: "青山花茂", plan: "ベーシック＜ロング＞", length: "100〜120cm程度", price: "6,600円（税込）＋送料", freq: "月1回／隔週", extra: "送料別" },
  { svc: "青山花茂", plan: "プレミアム（いけばなの枝もの）", length: "100〜120cm程度", price: "6,600円（税込）＋送料", freq: "月1回／隔週", extra: "送料別" },
];

const faqItems = [
  {
    q: "枝もの定期便でいちばん安いのはどこですか？",
    a: "1回あたりの表示額では、SiKiTOのSプラン（75cm程度）が3,500円（送料・税込）で最も安く、FLOWERの季節の枝もの定期便が3,520円（税込・送料無料）で続きます（2026年12月1日公式確認）。ただし、SiKiTOは北海道・青森県・中国・四国・九州へのお届けに1回200円、FLOWERは5〜10月頃のクール便に1回330円が加わります。お住まいの地域とお届けの時期によって順番が入れ替わる点にご注意ください。",
  },
  {
    q: "枝ものはどれくらい日持ちしますか？",
    a: "SiKiTOは「目安として2週間〜1ヶ月ほど」、FLOWERは「2〜4週間楽しめるものも」と案内しています（いずれも公式ページの記載）。種類や季節、室温によって変わるため、届いた後の水揚げと水替えが大切です。",
  },
  {
    q: "ドウダンツツジやアセビなど、届く枝の種類を指定できますか？",
    a: "3社とも指定できません。青山花茂は「品種のご指定はいただけません」と明記しており、SiKiTOは届く内容を事前に知らせない方式です。青山花茂のお届け例にはドウダンツツジ・馬酔木（アセビ）・雪柳・桃などが、FLOWERの案内には桜・ドウダンツツジ・ユーカリが挙げられています。",
  },
  {
    q: "北海道や沖縄にも届きますか？",
    a: "SiKiTOは、都内から配送に3日以上かかる離島地域（沖縄を含む）は対象外で、北海道は12月中旬〜3月上旬頃のお届けを停止しています。FLOWERは沖縄・離島エリアが対象外です（FLOWER公式サイトトップのよくある質問）。青山花茂の枝もの定期便も、沖縄県と離島は申し込みを受け付けていません。北海道の除外は案内されていません（SiKiTO・FLOWERは2026年12月1日、青山花茂は2026年12月29日確認）。",
  },
  {
    q: "1回だけ試すことはできますか？",
    a: "SiKiTOは最低契約期間がなく、「1回だけのお試しもOK」と案内しています。FLOWERは「違約金なし・いつでも解約OK」とし、スキップと解約は次回発送の3日前の正午まで受け付けています。青山花茂も最低契約期間がなく、途中で解約できます。解約は電話（03-6433-9187・受付9時〜17時・日曜定休）か問い合わせフォームで連絡します（2026年12月29日確認）。",
  },
  {
    q: "枝ものを飾る花器は何を選べばよいですか？",
    a: "FLOWERは「高さ20cm以上」で「重心が低くしっかりしたもの」を勧めています。3社とも枝もの向けの花器を販売しており、SiKiTOは140cm程度の枝に合わせた専用花器「EDA VASE」、FLOWERは底が広いガラス花器などを案内しています。手持ちの花瓶を使う場合も、高さと安定感を優先して選んでください。",
  },
];

const articleLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "枝もの定期便の比較｜SiKiTO・FLOWER・青山花茂の料金・長さ・送料・解約",
  description: "枝もの定期便3サービスの料金・枝の長さ・頻度・追加料金・締切を2026年12月に公式サイトで確認し、1年間の支払額を試算して比較しています。",
  datePublished: "2026-12-01T00:00:00+09:00",
  dateModified: "2026-12-29T00:00:00+09:00",
  author: { "@type": "Organization", name: "flowerデリ", url: "https://ohana-delivery.com/about/" },
  publisher: { "@type": "Organization", name: "flowerデリ", url: "https://ohana-delivery.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://ohana-delivery.com/compare/edamono/" },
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
    { "@type": "ListItem", position: 2, name: "比較", item: "https://ohana-delivery.com/compare/" },
    { "@type": "ListItem", position: 3, name: "枝もの定期便の比較", item: "https://ohana-delivery.com/compare/edamono/" },
  ],
};

const h2 = "text-xl md:text-2xl font-bold text-[#1F2420] mb-4 pb-3 border-b-2 border-[#2F5B43]";

export default function EdamonoComparePage() {
  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <main>
        <PageHero path="/compare/edamono/">
          <div>
            <nav className="text-xs text-[#8a8a8a] mb-4">
              <Link href="/" className="hover:underline">ホーム</Link> / <Link href="/compare/" className="hover:underline">比較</Link> / <span className="text-[#4A4F49]">枝もの定期便</span>
            </nav>
            <p className="text-sm text-[#2F5B43] font-medium mb-3 tracking-wide">枝もの定期便の比較｜2026年12月公式確認</p>
            <h1 className="text-2xl md:text-4xl font-bold text-[#1F2420] mb-4 leading-tight">
              枝もの定期便の比較<br className="hidden md:block" />
              SiKiTO・FLOWER・青山花茂の料金・長さ・送料・解約
            </h1>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed">
              桜やドウダンツツジなどの枝もの（枝物）を自宅に届ける定期便を、当サイトが2026年12月に各社の公式サイトで確認しました。
              1回の料金だけでなく、<strong>枝の長さ・お届け頻度・地域や季節による追加料金・スキップと解約の締切</strong>をそろえ、1年間続けた場合の支払額を試算しています。
            </p>
          </div>
        </PageHero>

        <section className="py-10 md:py-14 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <div className="border-2 border-[#2F5B43] rounded-md p-6">
              <p className="font-bold text-[#2F5B43] mb-3">枝もの定期便3サービスの違い（2026年12月公式確認）</p>
              <ul className="space-y-2 text-sm text-[#3F443E] leading-relaxed">
                <li>・<strong>1回の料金が最も安い</strong>のは SiKiTO の Sプラン（75cm程度）3,500円（送料・税込）です。FLOWER は3,520円（税込・送料無料）で、差は20円です。</li>
                <li>・<strong>地域と季節の追加料金</strong>が分かれ目です。SiKiTO は北海道・青森県・中国・四国・九州で1回200円、FLOWER は5〜10月頃のクール便で1回330円が加わります。</li>
                <li>・<strong>100cmを超える長い枝</strong>を選べるのは SiKiTO（M 115cm程度・L 140cm程度）と青山花茂（ロング・プレミアム 100〜120cm程度）です。FLOWER は約80cmの1サイズです。</li>
                <li>・<strong>いけばなの花材を扱う店の枝</strong>を選びたい場合は、青山花茂のプレミアムプラン（南天・花木瓜・石化柳など）が候補になります。料金は送料別です。</li>
                <li>・<strong>この冬の注意点</strong>：SiKiTO は北海道へのお届けを12月中旬〜3月上旬頃に停止します。FLOWER は北海道のみ12〜3月頃もクール便です。</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-[#F6F4EF]">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className={h2}>枝もの定期便の料金・長さ・頻度の比較表</h2>
            <p className="text-xs text-[#6B6F6A] mb-6">※各社の公式サイトを当サイトが確認した内容です（SiKiTO・FLOWERは{V}、青山花茂は{VH}）。料金は1回のお届けあたりの金額です。最新の内容は各社の公式サイトにてご確認ください。</p>
            <div className="overflow-x-auto">
              <table className="w-full text-xs md:text-sm border border-[#DEDAD2] bg-white rounded-md overflow-hidden">
                <thead className="bg-[#F3EDE4]">
                  <tr>
                    <th className="text-left p-3 font-bold whitespace-nowrap">サービス</th>
                    <th className="text-left p-3 font-bold whitespace-nowrap">プラン</th>
                    <th className="text-left p-3 font-bold whitespace-nowrap">枝の長さ</th>
                    <th className="text-left p-3 font-bold whitespace-nowrap">1回の料金</th>
                    <th className="text-left p-3 font-bold whitespace-nowrap">お届け頻度</th>
                    <th className="text-left p-3 font-bold">追加料金</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.svc + r.plan} className="border-t border-[#DEDAD2] align-top">
                      <td className="p-3 font-bold whitespace-nowrap">{r.svc}</td>
                      <td className="p-3">{r.plan}</td>
                      <td className="p-3 whitespace-nowrap">{r.length}</td>
                      <td className="p-3">{r.price}</td>
                      <td className="p-3">{r.freq}</td>
                      <td className="p-3">{r.extra}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-[#6B6F6A] leading-relaxed">
              出典：<a href={SIKITO} {...ext} className={a}>SiKiTO 枝もの定期便</a>・<a href={SIKITO_S} {...ext} className={a}>Sプラン</a>・<a href={SIKITO_M} {...ext} className={a}>Mプラン</a>・<a href={SIKITO_L} {...ext} className={a}>Lプラン</a>／<a href={FLOWER} {...ext} className={a}>FLOWER 季節の枝もの定期便</a>／<a href={HANAMO} {...ext} className={a}>青山花茂 季節の枝もの定期便</a>（SiKiTO・FLOWERは{V}、青山花茂は{VH}確認）。
            </p>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className={h2}>80cm前後のプランを1年続けた場合の支払額（当サイト試算）</h2>
            <p className="text-sm text-[#4A4F49] leading-relaxed mb-5">
              3社とも用意している80cm前後のプランについて、最も少ない頻度で1年間受け取った場合の支払額を、公式の料金から当サイトで計算しました。SiKiTO は「4週に1回」のため年13回、FLOWER と青山花茂は「月1回」のため年12回で数えています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-xs md:text-sm border border-[#DEDAD2] bg-white">
                <thead className="bg-[#F3EDE4]">
                  <tr>
                    <th className="text-left p-3 font-bold">サービス・プラン</th>
                    <th className="text-left p-3 font-bold whitespace-nowrap">年間の回数</th>
                    <th className="text-left p-3 font-bold">1年間の支払額</th>
                    <th className="text-left p-3 font-bold">計算の内訳</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-[#DEDAD2] align-top">
                    <td className="p-3 font-bold">SiKiTO S（75cm程度）</td>
                    <td className="p-3">13回</td>
                    <td className="p-3">45,500円<br /><span className="text-[#6B6F6A]">遠隔地域は48,100円</span></td>
                    <td className="p-3">3,500円×13回。北海道・青森県・中国・四国・九州は1回3,700円×13回</td>
                  </tr>
                  <tr className="border-t border-[#DEDAD2] align-top">
                    <td className="p-3 font-bold">FLOWER（約80cm）</td>
                    <td className="p-3">12回</td>
                    <td className="p-3">44,220円</td>
                    <td className="p-3">3,520円×12回＋クール便330円×6回（5〜10月頃。期間は「予定」のため目安）</td>
                  </tr>
                  <tr className="border-t border-[#DEDAD2] align-top">
                    <td className="p-3 font-bold">青山花茂 レギュラー（80cm程度）</td>
                    <td className="p-3">12回</td>
                    <td className="p-3">46,200円＋送料</td>
                    <td className="p-3">3,850円×12回。送料は別途（下記の注記を参照）</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <ul className="mt-4 space-y-2 text-xs text-[#6B6F6A] leading-relaxed">
              <li>※1回あたりでは SiKiTO が最安ですが、「4週に1回」は1年に13回となるため、年間の支払額では FLOWER（月1回）を上回ります。届く回数が1回多い点もあわせてご判断ください。</li>
              <li>※青山花茂の枝もの定期便ページには「税込・送料別」とあり、送料の金額は記載されていません。同社の「送料・お支払い方法」ページにある通常商品の地域別送料（東京都1,100円・本州〔東京都・中国地方を除く〕1,980円・中国・四国2,200円・北海道・九州2,750円、いずれも税込）が定期便に適用されるかは、申し込み時にご確認ください（<a href={HANAMO_POST} {...ext} className={a}>送料・お支払い方法</a>・{VH}確認）。</li>
            </ul>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-[#F6F4EF]">
          <div className="max-w-3xl mx-auto px-4 space-y-6">
            <h2 className={h2}>サービスごとの特徴と申し込み前の確認点</h2>

            <div className="bg-white rounded-md border border-[#DEDAD2] p-5">
              <h3 className="font-bold text-[#1F2420] mb-2">SiKiTO（シキト）の枝もの定期便</h3>
              <ul className="space-y-1.5 text-sm text-[#4A4F49] leading-relaxed">
                <li>・S（75cm程度）・M（115cm程度）・L（140cm程度）の3サイズで、全プラン送料込み・最低契約期間なしです。</li>
                <li>・頻度は「2週間に1回」か「4週間に1回」で、契約後も変更できます。初回は注文からおおむね1〜3週間後に、平日（月〜木曜のいずれか）か土日のいずれかで届きます。配送は佐川急便です。</li>
                <li>・2回目以降は<strong>お届け日の13日前の18時頃に自動決済</strong>され、スキップと解約はその前までにマイアカウントで手続きします。支払いはクレジットカードのみです。</li>
                <li>・枝は下処理・水揚げをしてから、抗菌剤入りの水袋を付けて届けると案内されています。著しく萎れたり枯れたりして届いた場合は、無料の再送を申し込めます。</li>
              </ul>
              <p className="mt-2 text-xs text-[#6B6F6A]">出典：<a href={SIKITO} {...ext} className={a}>SiKiTO 枝もの定期便（よくある質問を含む）</a>（{V}確認）</p>
            </div>

            <div className="bg-white rounded-md border border-[#DEDAD2] p-5">
              <h3 className="font-bold text-[#1F2420] mb-2">FLOWER（フラワー）の季節の枝もの定期便</h3>
              <ul className="space-y-1.5 text-sm text-[#4A4F49] leading-relaxed">
                <li>・アプリの花屋「FLOWER」の定期便で、約80cmの旬の枝ものを5本以上届けます。1配送3,520円（税込・送料無料）です。</li>
                <li>・頻度は月1回か月2回から選べます。配送はクロネコヤマトの宅急便で、発送完了メールの追跡URLから受け取り時間帯を変更できます。</li>
                <li>・<strong>スキップは次回発送の3日前の正午まで</strong>にマイページで手続きします。違約金はなく、いつでも解約できると案内されています。</li>
                <li>・5〜10月頃はクール便となり、1配送あたり330円（税込）が加わります。北海道は12〜3月頃もクール便です。</li>
              </ul>
              <p className="mt-2 text-xs text-[#6B6F6A]">出典：<a href={FLOWER} {...ext} className={a}>FLOWER 季節の枝もの定期便（よくある質問を含む）</a>（{V}確認）。FLOWERのブーケの通常購入については<Link href="/services/flower/" className={a}>FLOWER（ロスレスブーケ）の紹介ページ</Link>をご覧ください。</p>
            </div>

            <div className="bg-white rounded-md border border-[#DEDAD2] p-5">
              <h3 className="font-bold text-[#1F2420] mb-2">青山花茂の季節の枝もの定期便</h3>
              <ul className="space-y-1.5 text-sm text-[#4A4F49] leading-relaxed">
                <li>・東京・北青山の生花店で、いけばな花材の専門部門を持つ青山花茂本店のサービスです。ベーシック（レギュラー80cm程度・ロング100〜120cm程度）とプレミアム（100〜120cm程度）の2プランがあります。</li>
                <li>・お届けは<strong>水曜か土曜</strong>で、頻度は隔週（第1・第3週）か月1回（第1週）です。最短で申し込み日の7日後から届きます。時間帯は午前中か午後から選べます（午前中に届けられない地域あり）。</li>
                <li>・品種は指定できません。お届け例として、ベーシックではアオモジ・雪柳・桃・ドウダンツツジ・馬酔木（アセビ）など、プレミアムでは南天（実付）・花木瓜・石化柳・雲龍柳などが挙げられています。</li>
                <li>・<strong>スキップの連絡はお届け予定日の3日前17時まで</strong>です。過ぎると、花代の全額か半額（発送日以降は送料も）をキャンセル料として請求される場合があります。</li>
                <li>・最低契約期間はなく、途中で解約できます。解約とコースの変更は、電話（03-6433-9187・9時〜17時・日曜定休）か問い合わせフォームで連絡します。</li>
                <li>・料金は税込・送料別で、支払いはクレジットカードです。定期便ページには送料の金額の記載がないため、申し込み前に確認が必要です。<strong>沖縄県と離島は申し込めません</strong>。</li>
              </ul>
              <p className="mt-2 text-xs text-[#6B6F6A]">出典：<a href={HANAMO} {...ext} className={a}>青山花茂 季節の枝もの定期便</a>（{VH}確認）</p>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className={h2}>目的別の選び方</h2>
            <ul className="space-y-3 text-sm text-[#3F443E] leading-relaxed">
              <li>・<strong>テーブルや棚に飾る80cm前後の枝を、費用を抑えて続けたい</strong>：SiKiTO の追加送料がかからない地域（北海道・青森県・中国・四国・九州以外）なら、SiKiTO S と FLOWER の1回の料金はほぼ同額です。夏場に届く回数が多い場合は、クール便の追加料金がない SiKiTO が有利です。</li>
              <li>・<strong>床置きで存在感のある枝を飾りたい</strong>：SiKiTO M（115cm程度・4,500円）が、100cmを超えるプランの中で最も安価です（送料込み）。</li>
              <li>・<strong>いけばなに使われる枝や希少な品種に触れたい</strong>：青山花茂のプレミアムプランです。料金とは別にかかる送料の金額を、事前に確認してください。</li>
              <li>・<strong>沖縄・離島にお住まい</strong>：3社とも対象外です。お住まいの地域の生花店で枝ものを扱っているかをご確認ください。</li>
            </ul>
            <p className="mt-6 text-sm text-[#4A4F49] leading-relaxed">
              切り花の定期便と組み合わせる場合は、<Link href="/compare/ryokin/" className={a}>花の定期便の料金比較表（送料込み）</Link>や、
              届いた花を長持ちさせる<Link href="/guides/nagamochi/" className={a}>切り花を長持ちさせる方法</Link>もあわせてご覧ください。
            </p>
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
            <p className="mt-8 text-xs text-[#6B6F6A] leading-relaxed">
              本ページで紹介している3サービスは、いずれも当サイトの提携先ではありません（申し込みリンクは設けていません）。掲載内容は各社の公式サイトで確認したものです（SiKiTO・FLOWERは{V}、青山花茂は{VH}）。料金・お届け条件は変更されることがあります。ご利用前に、各社の公式サイトにて最新情報をご確認ください。
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
