import Link from "next/link";
import Header from "@/app/components/Header";
import PageHero from "@/app/components/PageHero";

// 2026-12-01 新設（kwexp 20:00 の回・競合 hanataba.blog の棚卸しから「ロスフラワー 定期便」月16）。
// タスハナ：公式トップ（プラン・特徴・FAQ・申し込み欄・2026-11-13 のお知らせ）。FORESTY：トップ・定期便プラン（/plan/）・よくある質問（/faq/）。いずれも 2026-12-01 確認。
// 1本あたりの単価・最低支払額は当サイトの計算（送料込みの1回の料金 ÷ 公式の最低本数）。FORESTY のプラン価格には税込・税抜の表記がない → 表示額のまま。
// タスハナの配達対象外は、プラン欄「北海道及び九州の一部」と申し込み欄「北海道・九州」で表記が分かれる → 併記。
// 両社とも当サイトの提携先ではない（申し込みリンクなし）。
const V = "2026年12月1日";
const TASU = "https://tasuhana.com/";
const FOR = "https://foresty-japan.com/";
const FOR_PLAN = "https://foresty-japan.com/plan/";
const FOR_FAQ = "https://foresty-japan.com/faq/";
const ext = { target: "_blank", rel: "noopener noreferrer nofollow" } as const;
const a = "text-[#2F5B43] underline";

type Row = { svc: string; plan: string; stems: number; price: number; ship: number; how: string; taxNote: string };
const rows: Row[] = [
  { svc: "タスハナ", plan: "+live for flowers", stems: 5, price: 1100, ship: 330, how: "ポスト投函", taxNote: "税込" },
  { svc: "タスハナ", plan: "+feel for flowers", stems: 7, price: 1430, ship: 330, how: "ポスト投函", taxNote: "税込" },
  { svc: "FORESTY", plan: "Soil Plan", stems: 3, price: 700, ship: 360, how: "ポスト投函", taxNote: "表記なし" },
  { svc: "FORESTY", plan: "Seed Plan", stems: 4, price: 900, ship: 360, how: "ポスト投函", taxNote: "表記なし" },
  { svc: "FORESTY", plan: "Root Plan", stems: 7, price: 1400, ship: 550, how: "宅配（手渡し）", taxNote: "表記なし" },
  { svc: "FORESTY", plan: "Stem Plan", stems: 9, price: 2000, ship: 550, how: "宅配（手渡し）", taxNote: "表記なし" },
  { svc: "FORESTY", plan: "Bloom Plan", stems: 13, price: 3000, ship: 550, how: "宅配（手渡し）", taxNote: "表記なし" },
];
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

const faqItems = [
  {
    q: "ロスフラワーとはどんな花ですか？",
    a: "品質には問題がないのに、規格外や需要の少なさなどの理由で行き場を失い、廃棄されるおそれのある花のことです。タスハナは「色や形が揃っていないものや、試作品種など、美しく新鮮なのに行き先を失ってしまったもの」、FORESTYは「国内で需要がなく廃棄される花」と説明しています（いずれも公式サイト・2026年12月1日確認）。",
  },
  {
    q: "ロスフラワーの定期便で、送料込みで最も安いのはどれですか？",
    a: "2026年12月1日に公式サイトで確認した範囲では、FORESTYのSoil Plan（700円＋送料360円＝1回1,060円・3本以上）です。タスハナで新規に申し込める最安は+live for flowers（1,100円＋送料330円＝1回1,430円・5本以上）です。タスハナの送料は2027年1月27日出荷分から358円になり、1回1,458円に変わります（2026年12月15日公式確認）。タスハナの660円の+act for flowersは、2026年12月2日出荷分から新規申し込みの受付が停止されます。",
  },
  {
    q: "途中で解約できますか？",
    a: "タスハナは5回以上の出荷を前提とした定期便で、出荷回数が5回未満での解約は原則として受け付けていません。FORESTYは、いつでも解約でき解約料はかからないと案内しています（いずれも公式サイト・2026年12月1日確認）。",
  },
  {
    q: "北海道や九州にも届きますか？",
    a: "タスハナは、プラン欄で「北海道及び九州の一部・沖縄・離島」、申し込み欄で「北海道・九州・沖縄・離島」を配達対象外としており、表記が分かれています。お住まいの地域が対象か、申し込み前に公式サイトでご確認ください。FORESTYは、島根県・山口県・愛媛県・高知県・沖縄県・一部離島が未対応です（2026年12月1日確認）。",
  },
  {
    q: "ロスフラワーは傷んでいたり、しおれていたりしませんか？",
    a: "両社とも新鮮な花を届けると案内しています。タスハナは市場から直送し、傷んだ花が届いた場合は出荷日から3日以内に画像を添えて連絡するよう案内しています。FORESTYは翌日に届くよう全国の各地域から発送し、保水と栄養剤の同封を行っています（公式サイト）。",
  },
];

const articleLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "ロスフラワーの定期便の比較｜タスハナ・FORESTYの料金・1本あたりの単価・解約条件",
  description: "ロスフラワーを届ける定期便2社の料金・本数・お届け方法・配送地域・解約条件を2026年12月1日に公式サイトで確認し、送料込みの1本あたりの単価を試算して比較しています。",
  datePublished: "2026-12-01T00:00:00+09:00",
  dateModified: "2026-12-15T00:00:00+09:00",
  author: { "@type": "Organization", name: "flowerデリ", url: "https://ohana-delivery.com/about/" },
  publisher: { "@type": "Organization", name: "flowerデリ", url: "https://ohana-delivery.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://ohana-delivery.com/compare/loss-flower/" },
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
    { "@type": "ListItem", position: 3, name: "ロスフラワーの定期便の比較", item: "https://ohana-delivery.com/compare/loss-flower/" },
  ],
};

const h2 = "text-xl md:text-2xl font-bold text-[#1F2420] mb-4 pb-3 border-b-2 border-[#2F5B43]";

export default function LossFlowerComparePage() {
  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <main>
        <PageHero path="/compare/loss-flower/" services={["tasuhana"]}>
          <div>
            <nav className="text-xs text-[#8a8a8a] mb-4">
              <Link href="/" className="hover:underline">ホーム</Link> / <Link href="/compare/" className="hover:underline">比較</Link> / <span className="text-[#4A4F49]">ロスフラワーの定期便</span>
            </nav>
            <p className="text-sm text-[#2F5B43] font-medium mb-3 tracking-wide">ロスフラワーの定期便の比較｜{V}公式確認</p>
            <h1 className="text-2xl md:text-4xl font-bold text-[#1F2420] mb-4 leading-tight">
              ロスフラワーの定期便の比較<br className="hidden md:block" />
              タスハナ・FORESTYの料金・1本あたりの単価・解約条件
            </h1>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed">
              規格外や需要の少なさから廃棄されるおそれのある花（ロスフラワー）を活かす定期便は、当サイトが確認した範囲ではタスハナ（+hana）とFORESTY（フォレスティー）の2社です。
              {V}に両社の公式サイトで確認した料金をもとに、<strong>送料込みの1回の料金・1本あたりの単価・解約の条件</strong>をそろえて比較しています。
            </p>
          </div>
        </PageHero>

        <section className="py-10 md:py-14 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <div className="border-2 border-[#2F5B43] rounded-md p-6">
              <p className="font-bold text-[#2F5B43] mb-3">タスハナとFORESTYの違い（{V}公式確認）</p>
              <ul className="space-y-2 text-sm text-[#3F443E] leading-relaxed">
                <li>・<strong>送料込みの1回の料金が最も安い</strong>のは FORESTY の Soil Plan（1,060円・3本以上）です。タスハナで新規に申し込める最安は +live for flowers（1,430円・5本以上）です。</li>
                <li>・<strong>タスハナの送料改定</strong>：送料は2027年1月27日出荷分から、330円が358円に変わります。送料込みの1回は +live が1,458円、+feel が1,788円です（公式のお知らせ・2026年12月15日確認。合計は当サイトの計算）。</li>
                <li>・<strong>1本あたりの単価</strong>（送料込み・最低本数で計算）は、タスハナ +feel for flowers の約251円が最も低く、FORESTY の Bloom Plan（約273円）が続きます。</li>
                <li>・<strong>解約の条件</strong>が大きく異なります。タスハナは5回以上の出荷が前提で、5回未満の解約は原則として受け付けていません。FORESTY はいつでも解約でき、解約料はかかりません。</li>
                <li>・<strong>受け取り方</strong>：タスハナは全プランがポスト投函です。FORESTY はポスト投函（Soil・Seed）と手渡しの宅配（Root・Stem・Bloom）から選べます。</li>
                <li>・タスハナの660円の +act for flowers は、<strong>2026年12月2日出荷分から新規申し込みの受付が停止</strong>されます（公式のお知らせ・2026年11月13日付）。</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-[#F6F4EF]">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className={h2}>料金・本数・1本あたりの単価の比較表</h2>
            <p className="text-xs text-[#6B6F6A] mb-6">※料金と最低本数は{V}に公式サイトで確認した値です。「送料込み1回」と「1本あたり」は当サイトの計算です（1本あたり＝送料込み1回の料金÷公式の最低本数。実際の本数が多い回は単価が下がります）。</p>
            <div className="overflow-x-auto">
              <table className="w-full text-xs md:text-sm border border-[#DEDAD2] bg-white rounded-md overflow-hidden">
                <thead className="bg-[#F3EDE4]">
                  <tr>
                    <th className="text-left p-3 font-bold whitespace-nowrap">サービス</th>
                    <th className="text-left p-3 font-bold whitespace-nowrap">プラン</th>
                    <th className="text-left p-3 font-bold whitespace-nowrap">最低本数</th>
                    <th className="text-left p-3 font-bold whitespace-nowrap">花代＋送料</th>
                    <th className="text-left p-3 font-bold whitespace-nowrap">送料込み1回</th>
                    <th className="text-left p-3 font-bold whitespace-nowrap">1本あたり</th>
                    <th className="text-left p-3 font-bold whitespace-nowrap">お届け方法</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.plan} className="border-t border-[#DEDAD2] align-top">
                      <td className="p-3 font-bold whitespace-nowrap">{r.svc}</td>
                      <td className="p-3 whitespace-nowrap">{r.plan}</td>
                      <td className="p-3">{r.stems}本以上</td>
                      <td className="p-3 whitespace-nowrap">{yen(r.price)}＋{yen(r.ship)}<span className="text-[#6B6F6A]">（{r.taxNote}）</span></td>
                      <td className="p-3 font-bold">{yen(r.price + r.ship)}</td>
                      <td className="p-3">約{Math.round((r.price + r.ship) / r.stems)}円</td>
                      <td className="p-3">{r.how}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="mt-4 space-y-2 text-xs text-[#6B6F6A] leading-relaxed">
              <li>※タスハナの本数は「花・葉物合わせて」の品目数・本数です。料金は税込表示（+live 税抜1,000円・+feel 税抜1,300円）です。</li>
              <li>※タスハナの送料は330円（2027年1月27日出荷分から358円）です。改定後の1本あたりは +live が約292円、+feel が約255円で、単価の順位は変わりません。</li>
              <li>※FORESTY のプラン価格（「700円/回」など）には税込・税抜の表記がありません。送料はポスト投函が全国一律360円、手渡しが全国一律550円です（よくある質問）。支払額は申し込み画面でご確認ください。</li>
              <li>出典：<a href={TASU} {...ext} className={a}>+hana（タスハナ）公式サイト</a>・<a href={FOR_PLAN} {...ext} className={a}>FORESTY 定期便プラン</a>・<a href={FOR_FAQ} {...ext} className={a}>FORESTY よくある質問</a>（いずれも{V}確認）。</li>
            </ul>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className={h2}>解約までに最低限かかる金額（当サイト試算）</h2>
            <p className="text-sm text-[#4A4F49] leading-relaxed mb-4">
              タスハナは5回以上の出荷が前提のため、試しに始める場合でも5回分の支払いが必要です。FORESTY は回数の条件がないため、1回で解約した場合の金額になります。
            </p>
            <ul className="space-y-2 text-sm text-[#3F443E] leading-relaxed">
              <li>・タスハナ +live for flowers：1,430円×5回＝<strong>7,150円</strong>（月1回なら約5か月、隔週1回なら約10週間。5回とも送料改定後の出荷なら7,290円）</li>
              <li>・タスハナ +feel for flowers：1,760円×5回＝<strong>8,800円</strong>（5回とも送料改定後の出荷なら8,940円）</li>
              <li>・FORESTY Soil Plan：<strong>1,060円</strong>（1回で解約した場合）／Bloom Plan：<strong>3,550円</strong></li>
            </ul>
            <p className="mt-4 text-xs text-[#6B6F6A] leading-relaxed">※公式の料金から当サイトが計算した金額です。タスハナは2027年1月27日出荷分から1回あたり28円上がるため、途中で改定をはさむ場合は、改定後の回数×28円が加わります。お届け頻度は、タスハナが月1回／隔週1回、FORESTY が毎週・隔週・毎月から選べます。</p>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-[#F6F4EF]">
          <div className="max-w-3xl mx-auto px-4 space-y-6">
            <h2 className={h2}>サービスごとの特徴</h2>
            <div className="bg-white rounded-md border border-[#DEDAD2] p-5">
              <h3 className="font-bold text-[#1F2420] mb-2">タスハナ（+hana）</h3>
              <ul className="space-y-1.5 text-sm text-[#4A4F49] leading-relaxed">
                <li>・国内の花生産者と直接つながり、市場のプロが選んだ国産の花を、規格外の花や試作品種も交えて市場から直送します。</li>
                <li>・箱（横20×縦30×厚さ2.8cm）でポストに届き、切り花用ゼリーで保水しているため不在時も受け取れます。頻度は月1回か隔週1回で、マイページからスキップできます。</li>
                <li>・支払いはクレジットカード（VISA・Mastercard・ダイナースクラブ・JCB）です。{V}時点で申し込むと、12月10日〜11日に届くと表示されていました。</li>
              </ul>
              <p className="mt-2 text-xs text-[#6B6F6A]">出典：<a href={TASU} {...ext} className={a}>+hana（タスハナ）公式サイト</a>（{V}確認）。詳しくは<Link href="/services/tasuhana/" className={a}>タスハナの紹介ページ</Link>と<Link href="/service-guides/tasuhana-kaiyaku/" className={a}>タスハナの解約方法</Link>をご覧ください。</p>
            </div>
            <div className="bg-white rounded-md border border-[#DEDAD2] p-5">
              <h3 className="font-bold text-[#1F2420] mb-2">FORESTY（フォレスティー）</h3>
              <ul className="space-y-1.5 text-sm text-[#4A4F49] leading-relaxed">
                <li>・GANON FLORIST がプロデュースする花の定期便で、フラワーロスの削減とともに、売上の一部を植林活動にあてると案内しています。</li>
                <li>・翌日に届くよう、北海道・福島・宮城・東京・千葉・愛知・福岡・鹿児島の各地域から発送し、栄養剤を同封しています。お届けは決済の翌週の水曜〜木曜です。</li>
                <li>・スキップと一時停止はマイページの「定期便一覧・変更」から行えます。支払いはクレジットカードです。</li>
              </ul>
              <p className="mt-2 text-xs text-[#6B6F6A]">出典：<a href={FOR} {...ext} className={a}>FORESTY 公式トップ</a>・<a href={FOR_PLAN} {...ext} className={a}>定期便プラン</a>・<a href={FOR_FAQ} {...ext} className={a}>よくある質問</a>（{V}確認）</p>
            </div>
            <p className="text-sm text-[#4A4F49] leading-relaxed">
              ロスフラワーの定期便ではありませんが、花屋のFLOWERは、ブーケを数量限定の売り切りにして花の廃棄を出さない売り方をしています（<Link href="/services/flower/" className={a}>ロスレスブーケの紹介ページ</Link>）。
            </p>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className={h2}>よくある質問</h2>
            <div className="space-y-3">
              {faqItems.map((f, i) => (
                <details key={i} className="bg-[#F6F4EF] rounded-md border border-[#DEDAD2] p-5">
                  <summary className="font-bold text-[#1F2420] cursor-pointer text-sm md:text-base">Q. {f.q}</summary>
                  <p className="mt-3 text-sm text-[#4A4F49] leading-relaxed">A. {f.a}</p>
                </details>
              ))}
            </div>
            <p className="mt-6 text-sm text-[#4A4F49] leading-relaxed">
              ほかの花の定期便と比べる場合は、<Link href="/compare/ryokin/" className={a}>花の定期便の料金比較表（送料込み）</Link>と<Link href="/compare/post-delivery/" className={a}>ポスト投函できる定期便の比較</Link>もご覧ください。
            </p>
            <p className="mt-6 text-xs text-[#6B6F6A] leading-relaxed">
              本ページで紹介している2社は、いずれも当サイトの提携先ではありません（申し込みリンクは設けていません）。掲載内容は{V}に各社の公式サイトで確認したものです。ご利用前に、各社の公式サイトにて最新情報をご確認ください。
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
