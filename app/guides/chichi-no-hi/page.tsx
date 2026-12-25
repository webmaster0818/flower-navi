import Link from "next/link";
import Header from "@/app/components/Header";
import PageHero from "@/app/components/PageHero";

// 2026-12-02 新設（kwexp 20:00 の回・競合 flower-subscription.com の棚卸しから「父の日 花」月7,920）。
// ch 1577583743298965616 の約束：母の日・敬老の日のページと同じ「定期便を贈る」形で作れるかを確かめてから作る。
// → 2026-12-02 に、bloomee（ブルーミーストアの「季節のお花 1週分／4週分（ベーシックプラン）」の商品ページとストアFAQ）と
//   LIFFT（お花の定期便ページのギフトチケット・FAQ）の2社で、定期便の花を贈る商品を公式に確認できたため作成。
// HitoHana・AND PLANTS・LIFFT の父の日特集ページは、この日は自動アクセスの確認画面（403）で開けなかったため載せない。
// 父の日は6月の第3日曜日（2027年は6月20日）。1か月あたりの金額は当サイトの計算。いずれも提携先ではない（申し込みリンクなし）。
const V = "2026年12月2日";
const BL_4W = "https://bloomeelife.com/presents/step1.299?plan_id=979";
const BL_1W = "https://bloomeelife.com/presents/step1.299?plan_id=980";
const BL_STORE = "https://bloomeelife.com/presents";
const LIFFT = "https://lifft.jp/pages/flowersubscription";
const ext = { target: "_blank", rel: "noopener noreferrer nofollow" } as const;
const a = "text-[#2F5B43] underline";

const faqItems = [
  {
    q: "2027年の父の日はいつですか？",
    a: "父の日は6月の第3日曜日で、2027年は6月20日（日）です。",
  },
  {
    q: "父の日当日に届くように日付を指定できますか？",
    a: "今回確認した2社の定期便ギフトは、どちらも日付を指定できません。bloomeeの「季節のお花」1週分・4週分は毎週水曜〜金曜のお届けで、お届け日の指定はできないと商品ページに記載されています。LIFFTの定期便は、毎月20日までの申し込みで翌月号から届き、農園の採花状況により翌月21日までに届くと案内されています（いずれも2026年12月2日公式確認）。当日に花束を届けたい場合は、日付を指定できる単品のフラワーギフトと組み合わせる方法があります。",
  },
  {
    q: "メッセージカードは付けられますか？",
    a: "bloomeeのブルーミーストアのよくある質問では、個別のメッセージカードの封入には対応していないと案内されています。LIFFTの定期便ページには、ギフトチケットのメッセージカードについての記載はありませんでした。カードを添えたい場合は、申し込み前に各社へ確認してください。",
  },
  {
    q: "北海道や沖縄に住む父にも贈れますか？",
    a: "bloomeeの「季節のお花」1週分・4週分は、北海道・沖縄・離島へは届けられないと商品ページに記載されています。LIFFTの定期便ページで確認できた範囲では、配送地域の制限についての記載を確認できませんでした。お届け先の地域が対象かどうかは、申し込み前に公式サイトで確認してください。",
  },
  {
    q: "贈った後にキャンセルできますか？",
    a: "bloomeeの「季節のお花」4週分は、購入完了後のキャンセルは原則として受け付けておらず、生花のため購入者都合の返品もできないと案内されています。仕入れと発送準備の関係で、住所変更を引き受けられない場合があるとも記載されています。お届け先の住所は購入前に確認してください。",
  },
];

const articleLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "父の日に花を贈るなら定期便のギフト｜bloomee 4週分・LIFFT ギフトチケット",
  description: "父の日に花の定期便を贈る方法を、bloomeeとLIFFTの公式サイトで2026年12月2日に確認した料金・届く時期・注意点からまとめています。",
  datePublished: "2026-12-02T00:00:00+09:00",
  dateModified: "2026-12-25T00:00:00+09:00",
  author: { "@type": "Organization", name: "flowerデリ", url: "https://ohana-delivery.com/about/" },
  publisher: { "@type": "Organization", name: "flowerデリ", url: "https://ohana-delivery.com" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://ohana-delivery.com/guides/chichi-no-hi/" },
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
    { "@type": "ListItem", position: 3, name: "父の日に花の定期便を贈る", item: "https://ohana-delivery.com/guides/chichi-no-hi/" },
  ],
};

const h2 = "text-xl md:text-2xl font-bold text-[#1F2420] mb-4 pb-3 border-b-2 border-[#2F5B43]";

export default function ChichiNoHiGuidePage() {
  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <main>
        <PageHero path="/guides/chichi-no-hi/">
          <div>
            <nav className="text-xs text-[#8a8a8a] mb-4">
              <Link href="/" className="hover:underline">ホーム</Link> / <Link href="/guides/" className="hover:underline">ガイド</Link> / <span className="text-[#4A4F49]">父の日に花の定期便を贈る</span>
            </nav>
            <p className="text-sm text-[#2F5B43] font-medium mb-3 tracking-wide">父の日ギフト｜{V}公式確認</p>
            <h1 className="text-2xl md:text-4xl font-bold text-[#1F2420] mb-4 leading-tight">
              父の日に花を贈るなら定期便のギフト<br className="hidden md:block" />
              bloomee 4週分・LIFFT ギフトチケットの料金と届く時期
            </h1>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed">
              2027年の父の日は<strong>6月20日（日）</strong>です。一度きりの花束に代えて、数週間〜数か月にわたって花が届く<strong>花の定期便のギフト</strong>を贈る方法があります。
              当サイトでは、定期便の花を贈る商品を公式に用意している2社（bloomee・LIFFT）について、料金・届く時期・注意点を{V}に公式サイトで確認しました。
            </p>
          </div>
        </PageHero>

        <section className="py-10 md:py-14 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <div className="border-2 border-[#2F5B43] rounded-md p-6">
              <p className="font-bold text-[#2F5B43] mb-3">父の日に定期便を贈る際の要点（{V}公式確認）</p>
              <ul className="space-y-2 text-sm text-[#3F443E] leading-relaxed">
                <li>・<strong>毎週届く形で贈る</strong>なら bloomee の「季節のお花 4週分」（16,940円・税込・送料無料）。季節の花8本以上のブーケが4週続けて届きます。</li>
                <li>・<strong>毎月届く形で贈る</strong>なら LIFFT のギフトチケット（1か月3,850円・3か月10,450円・6か月20,350円、税込）。</li>
                <li>・<strong>どちらも日付指定はできません</strong>。bloomee は水〜金曜のお届け、LIFFT は翌月21日までのお届けです。父の日当日に合わせたい場合は、単品の花束との組み合わせをご検討ください。</li>
                <li>・bloomee の「季節のお花」は<strong>北海道・沖縄・離島へは届きません</strong>。</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-[#F6F4EF]">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className={h2}>定期便のギフト2社の比較表</h2>
            <p className="text-xs text-[#6B6F6A] mb-6">※各社の公式サイトを当サイトが{V}に確認した内容です。父の日の時期には内容が変わる場合があります。最新の内容は各社の公式サイトにてご確認ください。</p>
            <div className="overflow-x-auto">
              <table className="w-full text-xs md:text-sm border border-[#DEDAD2] bg-white rounded-md overflow-hidden">
                <thead className="bg-[#F3EDE4]">
                  <tr>
                    <th className="text-left p-3 font-bold">項目</th>
                    <th className="text-left p-3 font-bold">bloomee「季節のお花」（ブルーミーストア）</th>
                    <th className="text-left p-3 font-bold">LIFFT ギフトチケット</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-[#DEDAD2] align-top">
                    <td className="p-3 font-bold whitespace-nowrap">料金（税込）</td>
                    <td className="p-3">1週分 4,235円／4週分 16,940円（送料無料）</td>
                    <td className="p-3">1か月 3,850円／3か月 10,450円／6か月 20,350円</td>
                  </tr>
                  <tr className="border-t border-[#DEDAD2] align-top">
                    <td className="p-3 font-bold whitespace-nowrap">届く頻度</td>
                    <td className="p-3">毎週（4週分の場合）</td>
                    <td className="p-3">毎月</td>
                  </tr>
                  <tr className="border-t border-[#DEDAD2] align-top">
                    <td className="p-3 font-bold whitespace-nowrap">届く花</td>
                    <td className="p-3">季節の花8本以上（グリーン含む・1本あたりの丈28cm程度）。種類の指定は不可</td>
                    <td className="p-3">農園から届く季節の花（定期便ページの案内）</td>
                  </tr>
                  <tr className="border-t border-[#DEDAD2] align-top">
                    <td className="p-3 font-bold whitespace-nowrap">届く日</td>
                    <td className="p-3">毎週水曜〜金曜。日付の指定は不可</td>
                    <td className="p-3">毎月20日までの申し込みで翌月号から。翌月21日までにお届け</td>
                  </tr>
                  <tr className="border-t border-[#DEDAD2] align-top">
                    <td className="p-3 font-bold whitespace-nowrap">届かない地域</td>
                    <td className="p-3">北海道・沖縄・離島</td>
                    <td className="p-3">定期便ページに記載なし</td>
                  </tr>
                  <tr className="border-t border-[#DEDAD2] align-top">
                    <td className="p-3 font-bold whitespace-nowrap">その他</td>
                    <td className="p-3">花瓶は含まれない。定期便の初回に入る「スターターガイドブック」は入らず、ケア方法は購入時のメールで案内。スキップ機能あり</td>
                    <td className="p-3">鮮度保持剤が付く。お届け日を選ぶ際に、その月のお届け先を変更できる（ギフトにも利用可と案内）</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-[#6B6F6A] leading-relaxed">
              出典：<a href={BL_4W} {...ext} className={a}>bloomee 季節のお花 4週分</a>・<a href={BL_1W} {...ext} className={a}>1週分</a>・<a href={BL_STORE} {...ext} className={a}>ブルーミーストア よくある質問</a>／<a href={LIFFT} {...ext} className={a}>LIFFT お花の定期便（ギフトチケット・よくある質問）</a>（いずれも{V}確認）。
            </p>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className={h2}>1回・1か月あたりの金額（当サイト計算）</h2>
            <ul className="space-y-2 text-sm text-[#4A4F49] leading-relaxed">
              <li>・<strong>bloomee</strong>：4週分16,940円は1週分4,235円の4倍で、まとめて購入しても1回あたりの金額は変わりません（1回4,235円）。</li>
              <li>・<strong>LIFFT</strong>：1か月あたりでは、1か月チケット3,850円、3か月チケット約3,483円、6か月チケット約3,392円です。期間が長いほど1か月あたりの金額が下がります。</li>
            </ul>
            <p className="mt-4 text-xs text-[#6B6F6A]">※公式の税込価格を回数・月数で割った当サイトの計算です（1円未満は四捨五入）。</p>
          </div>
        </section>

        <section className="py-12 md:py-16 bg-[#F6F4EF]">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className={h2}>父の日に定期便を贈るときの段取り</h2>
            <ol className="space-y-3 text-sm text-[#3F443E] leading-relaxed list-decimal pl-5">
              <li><strong>届く時期を決める</strong>：bloomee は購入後の水〜金曜から毎週、LIFFT は申し込み月の翌月から毎月届きます。LIFFT で6月中に届けたい場合は、5月20日までの申し込みが目安です（毎月20日までの申し込みで翌月号）。</li>
              <li><strong>お届け先の地域を確認する</strong>：bloomee の「季節のお花」は北海道・沖縄・離島が対象外です。</li>
              <li><strong>花瓶を用意するか決める</strong>：bloomee の「季節のお花」には花瓶が含まれません。花瓶を一緒に贈る場合は<Link href="/guides/kabin/" className={a}>花瓶の選び方</Link>をご覧ください。</li>
              <li><strong>メッセージを伝える方法を決める</strong>：bloomee のストアは個別のメッセージカード封入に対応していません。</li>
            </ol>
            <p className="mt-6 text-sm text-[#4A4F49] leading-relaxed">
              母の日・敬老の日の贈り方は<Link href="/guides/mothers-day/" className={a}>母の日に花のサブスクを贈る</Link>・<Link href="/guides/keirou-no-hi/" className={a}>敬老の日に贈る花のサブスク</Link>、贈り物全般は<Link href="/guides/present/" className={a}>花の定期便をプレゼントに</Link>をご覧ください。
              bloomee の定期便についての利用者の声は<Link href="/services/bloomee/" className={a}>ブルーミー（bloomee）の口コミ・評判</Link>、届いた花の手入れは<Link href="/guides/enmeizai/" className={a}>切り花延命剤の使い方</Link>にまとめています。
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
              本ページの掲載内容は{V}に各社の公式サイトで確認したものです。2027年の父の日の時期には、料金・商品・お届け条件が変更されている可能性があります。ご購入前に、各社の公式サイトにて最新情報をご確認ください。
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
