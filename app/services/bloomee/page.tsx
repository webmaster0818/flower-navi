"use client";

import { useState } from "react";
import type { Metadata } from "next";
import Header from "@/app/components/Header";
import { SERVICES } from "@/data/services";
import { findReviewEvidence } from "@/data/reviewEvidence";
import { CompareSection, ReviewEvidence, ReviewVerdict } from "@/app/components/ReviewEvidence";
import PageHero from "@/app/components/PageHero";

/* 料金は単一データソース(services.ts)を参照（公式確認済み・ページ間のズレ防止） */
const S = SERVICES.find((s) => s.id === "bloomee")!;
const RE = findReviewEvidence("bloomee");

/* ─── FAQ Data ─── */
const faqItems = [
  {
    q: "ブルーミーの評判は良いですか、悪いですか？",
    a: "口コミサイトの評価は厳しめです。みん評の掲載562件を数えたブログ記事（2026年10月10日時点）では、★が付いた480件のうち★1が341件（約71%）、★4以上が29件でした。ただし投稿の半数以上は2020〜2021年のもので、みん評自身も厳しい意見が集まりやすいと注記しています。SNSやレビュー記事では、ポストで受け取れる手軽さや、季節の花が届く楽しさを評価する声もあります。4回受け取る前提で試せる方には候補になり、1〜2回だけ試したい方には適していません。",
  },
  {
    q: "ブルーミーライフ（bloomee）のメリット・デメリットは何ですか？",
    a: "公式情報で確認できるメリットは、お試し・グリーンプランがポストに届き不在でも受け取れること、花代980円/回から始められること、4回目以降は週単位でストップ・再開や隔週への変更ができることです。デメリットは、送料が毎回別にかかること（385円、ベーシックは550円）、最初の4回の受け取りが前提で4回未満の解約は途中解約料がかかること、お試し・グリーンは日時指定ができず花の種類も選べないことです（2026年10月20日 公式サイトで確認）。",
  },
  {
    q: "ブルーミーの花の品質やボリュームについての口コミはどうですか？",
    a: "口コミサイトのみん評（掲載562件・2026年10月10日時点）では、しおれ・同じ花が続くといった品質への不満が多く見られます。一方、複数回受け取った方のレビュー記事では、花持ちは1〜2週間程度で回や季節によって差がある、お試しプラン（公式の表記は4本以上・約18〜25cm）は最初は少なく感じても飾ると寂しくない、という記録が中心です。",
  },
  {
    q: "ブルーミーは「ひどい」という口コミは本当ですか？",
    a: "「花がしおれていた」「同じ花が続く」「写真より少ない」「解約がわかりにくい」という厳しい口コミがあるのは事実です。一方、複数回受け取ったレビュー記事では、花持ちは1〜2週間程度で、回や季節による差があるという記録が中心です。傷んだ花が届いた場合は、マイページの品質保証フォームから申請でき、不具合が認められれば返金または代品発送の対象です。規約上の期限は2週間以内ですが、届いた当日に写真を撮って申請するのが確実です（2026年12月15日 公式サイトで確認）。",
  },
  {
    q: "ブルーミーをやめた人の理由は何ですか？",
    a: "やめた（解約した）人の口コミとしてレビュー記事で紹介されているのは、「花を自分で選べない・好みの花が届かない（4回とも薔薇だったという投稿も）」「送料込みで1,000円近く払うなら近所の花屋で選んで買うほうがよい」「自分で選んだ花のほうが気分が上がる」の3つが中心です（X（旧Twitter）の投稿を引用した記事2件・2026年11月8日確認）。公式では花の種類の指定方法は案内されておらず、4回目以降はプラン変更・隔週・週単位のストップで調整できます。",
  },
  {
    q: "ブルーミーのスキップとストップ（解約）の違いは何ですか？",
    a: "スキップは特定の週だけお届けを休む機能、ストップはお届け自体を止める手続きで、どちらもマイページから行います。スキップの締切は「お届け週の前週木曜日まで」です。ストップは4回分を受け取る前に行うと、残り回数分の花代が途中解約料になります（2026年12月15日 公式お問い合わせページ・特定商取引法に基づく表記で確認）。",
  },
  {
    q: "ブルーミー（bloomee）の値段・料金はいくらですか？",
    a: "2026年11月22日に公式サイトで確認した継続コースの値段は、お試しプラン980円＋送料385円、グリーンプラン980円＋送料385円、ベーシックプラン2,180円＋送料550円（いずれも1回あたり）です。お試しプランは送料込みで1回1,365円、最初の4回の総額は5,460円です。",
  },
  {
    q: "ブルーミーの月額はいくらになりますか？",
    a: "公式の料金は月額ではなく、配送のある週ごとの決済です。送料込みの1回の値段から計算すると、お試し・グリーンは毎週で月4回なら5,460円（5回の月は6,825円）、隔週で月2回なら2,730円、ベーシックは毎週で月4回なら10,920円、隔週で月2回なら5,460円です（当サイトの計算）。隔週への変更は4回目を受け取った後からです。",
  },
  {
    q: "ブルーミーを1回だけ購入する場合の値段はいくらですか？",
    a: "公式サイトの「単品購入」は、お試し・グリーンが1,780円＋送料385円、ベーシックが3,300円＋送料550円です（2026年11月22日確認）。継続コースより1回あたり800円（ベーシックは1,120円）高くなりますが、最初の4回の受け取り条件はありません。",
  },
  {
    q: "4回未満で解約するとどうなりますか？",
    a: "4回分のうち残り回数分の商品代金（税込）が途中解約料になります。お試しプラン（花代980円）を1回だけ受け取って止めた場合は、残り3回分の2,940円です。5回目以降は途中解約料なしで止められます（2026年12月15日 特定商取引法に基づく表記で確認。金額は当サイトの計算）。",
  },
  {
    q: "ブルーミーの花が傷んで届いた場合はどうすればいいですか？",
    a: "定期便はマイページにログインし、品質保証フォームから申請します。特定商取引法に基づく表記では、到着予定日から2週間以内に連絡し、不具合が認められれば返金または代品発送の対象です。日時指定のないお試し・グリーンプランは、発送した週の金曜日から数えます。単品購入は到着日の翌々日までです（2026年12月15日 公式確認）。",
  },
  {
    q: "bloomeeのお花はポストに届きますか？",
    a: "お試しプランとグリーンプランはポストに半投函の形で届き、水〜金曜日のお届けで日時指定はできません。ベーシックプランは手渡しで、水〜日曜日から日付と時間帯を指定できます（一部エリアは宅配便）。",
  },
  {
    q: "ブルーミーの「体験プラン」「レギュラープラン」はもうないのですか？",
    a: "2026年10月15日に公式サイトで確認したところ、プランはお試しプラン・グリーンプラン・ベーシックプランの3つで、「体験プラン」「レギュラープラン」の表記はありませんでした。インターネット上の古い記事に記載されているこれらは旧プラン名です（2024年3月に体験プランがお試しプランに変わったと説明しているレビュー記事もあります）。料金は現行プランの値で比較してください。",
  },
  {
    q: "旅行などで受け取れない週はどうすればいいですか？",
    a: "マイページで、先の週のお届けをスキップできます。締切はお届け週の前週木曜日までで、スキップの取り消しもできます（2026年12月15日 公式お問い合わせページで確認）。",
  },
  {
    q: "ブルーミーの支払い方法を教えてください。",
    a: "特定商取引法に基づく表記では、クレジットカード（VISA・Mastercard・JCB・American Express・ダイナースクラブ）、Amazon Pay、PayPay（定期購入契約を除く）が案内されています。定期便で使えるのは、クレジットカードとAmazon Payです。公式FAQではカードがVISA・Mastercard・AMEX・JCBの4種と記載されており、ダイナースクラブの記載がないため、ダイナースクラブを使う場合は登録画面でご確認ください。銀行振込・コンビニ払い・キャリア決済・電子マネー・デビットカードは使えません（2026年10月24日 公式の特定商取引法に基づく表記・FAQで確認）。",
  },
  {
    q: "ブルーミーの定期便をプレゼントとして贈れますか？",
    a: "贈ることができます。お届け先住所の入力画面で「プレゼントとして送る」を選ぶと、自分以外の住所に届けられ、送り主の名前を登録できます（2026年10月15日 公式FAQで確認）。最初の4回の受け取りが必要な点は贈る場合も同じです。",
  },
  {
    q: "ブルーミーで届く花の種類や色は選べますか？",
    a: "選べません。公式FAQでは、花の組み合わせ・色味はおまかせで、毎週季節に合わせたアレンジが届くと案内されています。選べるのはプラン（お試し・グリーン・ベーシック）で、サイズの目安はお試しとグリーンが約18〜25cm、ベーシックが約25〜30cmです（2026年12月15日 公式サイトで確認）。",
  },
  {
    q: "ブルーミーに初回のキャンペーンやクーポンはありますか？",
    a: "新規ユーザー向けの「初回お届け無料クーポン」は、有効期限の2026年12月27日23時59分を過ぎました（期限は2026年12月15日に公式キャンペーンページで確認）。期限の延長や次のクーポンの有無は当サイトで確認できていないため、登録の前に公式キャンペーンページをご確認ください。このクーポンは、登録時に合言葉をクーポン欄へ入力すると、初回が無料になる方式でした。無料になった初回も、最初の4回のうちの1回に数えられます（公式お問い合わせページ）。",
  },
  {
    q: "初回無料や再送のお届けは「最初の4回」に数えられますか？",
    a: "公式お問い合わせページでは、クーポンによる初回無料と、品質保証で「次回1回無料」を使ったお届けは1回分に数え、品質保証で再送されたお届けは1回分に数えないと案内されています（2026年12月15日確認）。",
  },
  {
    q: "ブルーミーは年末年始も届きますか？",
    a: "公式の案内では、2026年最後のお届けは12月16日〜20日または23日〜27日、2027年最初のお届けは1月6日〜10日または13日〜17日です（お届け間隔によって異なります）。お問い合わせ窓口は12月26日〜1月3日が休業です（2026年12月15日確認）。",
  },
  {
    q: "bloomeeの運営会社はどこですか？",
    a: "ユーザーライク株式会社（東京都渋谷区道玄坂）です。旧サービス名は「Bloomee LIFE（ブルーミーライフ）」で、公式サイトでは「お花のお届け実績3,000万本以上（自社調べ）」と表記されています。",
  },
];



/* ─── Main Component ─── */
export default function BloomeePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="flex flex-col min-h-screen">
      {/* SERVICE_SCHEMA_INJECTED_v1 #0 */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"Service\",\"name\":\"bloomee（ブルーミー）\",\"serviceType\":\"お花の定期便\",\"provider\":{\"@type\":\"Organization\",\"name\":\"bloomee（ブルーミー）\"},\"areaServed\":\"JP\",\"url\":\"https://ohana-delivery.com/services/bloomee/\"}" }} />
      {/* JSONLD_INJECTED_v1 #0 */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"ホーム\",\"item\":\"https://ohana-delivery.com\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"ブルーミー（bloomee）の口コミ・評判\",\"item\":\"https://ohana-delivery.com/services/bloomee/\"}]}" }} />
      {/* JSONLD_INJECTED_v1 #1 */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"Article\",\"headline\":\"ブルーミー（bloomee）の口コミ・評判\",\"description\":\"ブルーミー（bloomee）の口コミ・評判について、料金・評判・選び方をご説明します。\",\"datePublished\":\"2026-05-23T00:00:00+09:00\",\"dateModified\":\"2026-12-28T00:00:00+09:00\",\"author\":{\"@type\":\"Organization\",\"name\":\"flowerデリ\",\"url\":\"https://ohana-delivery.com/about/\"},\"publisher\":{\"@type\":\"Organization\",\"name\":\"flowerデリ\",\"url\":\"https://ohana-delivery.com\"},\"mainEntityOfPage\":{\"@type\":\"WebPage\",\"@id\":\"https://ohana-delivery.com/services/bloomee/\"}}" }} />
      {/* JSONLD_INJECTED_v1 #2 */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqItems.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }) }} />
      <Header />

      <main className="flex-1">
        {/* ─── Breadcrumbs ─── */}
        <div className="bg-[#F6F4EF] border-b border-[#DEDAD2]">
          <div className="max-w-5xl mx-auto px-4 py-3">
            <nav className="text-xs text-[#6B6F6A]" aria-label="パンくずリスト">
              <ol className="flex items-center gap-1.5 flex-wrap">
                <li>
                  <a href="/" className="hover:text-[#2F5B43] transition-colors">ホーム</a>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <span className="text-[#4A4F49]">サービス一覧</span>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <span className="text-[#1F2420] font-medium">bloomee（ブルーミー）</span>
                </li>
              </ol>
            </nav>
          </div>
        </div>

        {/* ─── Hero Section ─── */}
        <PageHero path="/services/bloomee/" services={[{ slug: "bloomee", name: "bloomee（ブルーミー）" }]}>
          <div className="max-w-5xl mx-auto px-4 text-center">
            <p className="text-sm text-[#2F5B43] font-medium mb-3 tracking-wide">
              花のサブスク個別レビュー｜{RE.updatedAt}更新
            </p>
            <h1 className="text-2xl md:text-4xl font-bold text-[#1F2420] mb-4 leading-tight">
              ブルーミー（bloomee・旧ブルーミーライフ）の口コミ・評判｜メリット・デメリットと悪い口コミへの対応
            </h1>
            <div className="text-left text-sm md:text-base text-[#4A4F49] mb-8 max-w-2xl mx-auto leading-relaxed bg-white rounded-md border border-[#DEDAD2] p-4 md:p-5">
              <p className="mb-2">ブルーミーの評判は、<strong className="text-[#1F2420]">口コミサイトでは厳しく、SNSやレビュー記事では良し悪しが分かれています</strong>。みん評では★付き480件のうち★1が約71%を占めますが、投稿の半数以上は2020〜2021年のものです（2026年10月10日時点の集計）。</p>
              <p className="mb-2"><strong className="text-[#1F2420]">良い口コミ：</strong>ポストに届くので不在でも受け取れる、花代980円から始められる、季節の花を楽しめる。</p>
              <p className="mb-2"><strong className="text-[#1F2420]">悪い口コミ：</strong>花がしおれていた、同じ花が続く、4回受け取る前の解約に途中解約料がかかる。</p>
              <p className="mb-2"><strong className="text-[#1F2420]">申し込みの目安：</strong>お試しプランは送料込みで1回1,365円、4回で5,460円です。この金額で4回受け取れる方に適しています。</p>
              <p className="text-xs text-[#6B6F6A]">口コミは<a href="#review-sources" className="text-[#2F5B43] underline">掲載先ごとの件数と出典</a>を示して要約し、料金と条件は公式サイトで確認しています（2026年12月15日確認）。</p>
            </div>
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              <div className="bg-white rounded-md px-5 py-3">
                <p className="text-xs text-[#6B6F6A] mb-1">最安プラン（花代）</p>
                <p className="text-xl font-bold text-[#2F5B43]">{S.cheapest.price.toLocaleString()}円/回〜</p>
              </div>
              <div className="bg-white rounded-md px-5 py-3">
                <p className="text-xs text-[#6B6F6A] mb-1">送料</p>
                <p className="text-xl font-bold text-[#2F5B43]">385円〜/回</p>
              </div>
              <div className="bg-white rounded-md px-5 py-3">
                <p className="text-xs text-[#6B6F6A] mb-1">最低受取回数</p>
                <p className="text-xl font-bold text-[#2F5B43]">{S.minDeliveries}回</p>
              </div>
              <div className="bg-white rounded-md px-5 py-3">
                <p className="text-xs text-[#6B6F6A] mb-1">届き方</p>
                <p className="text-xl font-bold text-[#2F5B43]">ポスト投函</p>
              </div>
            </div>
          </div>
        </PageHero>

        <ReviewVerdict d={RE} s={S} />

        {/* ─── Table of Contents ─── */}
        <section className="bg-white py-8 border-b border-[#DEDAD2]">
          <div className="max-w-3xl mx-auto px-4">
            <div className="bg-[#F6F4EF] rounded-md p-5 md:p-6">
              <p className="text-sm font-bold text-[#1F2420] mb-3">本ページの内容</p>
              <nav>
                <ol className="text-sm text-[#4A4F49] space-y-2">
                  <li><a href="#review-sources" className="hover:text-[#2F5B43] transition-colors">1. 口コミの件数と点数（みん評・楽天市場・SNS）</a></li>
                  <li><a href="#reviews" className="hover:text-[#2F5B43] transition-colors">2. 良い口コミ・悪い口コミの傾向（出典付き）</a></li>
                  <li><a href="#bad-reviews" className="hover:text-[#2F5B43] transition-colors">3. 悪い口コミへの公式の条件と対応</a></li>
                  <li><a href="#quit-reasons" className="hover:text-[#2F5B43] transition-colors">4. やめた人の口コミと理由</a></li>
                  <li><a href="#flower-reviews" className="hover:text-[#2F5B43] transition-colors">5. 花の口コミ（花持ち・ボリューム）</a></li>
                  <li><a href="#price" className="hover:text-[#2F5B43] transition-colors">6. 値段・本数と、4回未満でやめた場合の支払額</a></li>
                  <li><a href="#overview" className="hover:text-[#2F5B43] transition-colors">7. サービス概要</a></li>
                  <li><a href="#subscription" className="hover:text-[#2F5B43] transition-colors">8. スキップ・ストップ・決済の仕組み</a></li>
                  <li><a href="#merit-demerit" className="hover:text-[#2F5B43] transition-colors">9. ブルーミーライフ（bloomee）のメリット・デメリット</a></li>
                  <li><a href="#recommend" className="hover:text-[#2F5B43] transition-colors">10. 向いている方・向いていない方</a></li>
                  <li><a href="#comparison" className="hover:text-[#2F5B43] transition-colors">11. 他のサービスとの比較</a></li>
                  <li><a href="#how-to-start" className="hover:text-[#2F5B43] transition-colors">12. 始め方</a></li>
                  <li><a href="#faq" className="hover:text-[#2F5B43] transition-colors">13. よくある質問</a></li>
                  <li><a href="#cancellation" className="hover:text-[#2F5B43] transition-colors">14. 解約・お届けストップの手順</a></li>
                </ol>
              </nav>
            </div>
          </div>
        </section>

        {/* ─── Review numbers by source (2026-12-15) ─── */}
        <section id="review-sources" className="py-12 md:py-16 bg-[#F6F4EF]">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-6 pb-3 border-b-2 border-[#2F5B43]">
              ブルーミーの口コミの件数と点数｜みん評・楽天市場・SNS
            </h2>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-4">
              定期便の口コミがもっとも多く集まっているのは、みん評の562件です。★が付いた480件のうち★1が341件（約71%）と厳しい評価ですが、投稿の半数以上は2020〜2021年のもので、2024年以降は53件です。楽天市場の高い点数は、ギフト商品を含む店舗全体の評価のため、定期便の評判とは分けて読む必要があります。
            </p>
            <div className="table-wrapper overflow-x-auto rounded-md border border-[#DEDAD2] bg-white mb-4">
              <table className="w-full text-sm text-[#3F443E]">
                <caption className="sr-only">ブルーミーの口コミの掲載先ごとの件数・点数</caption>
                <thead className="bg-[#EDF1EC] text-[#1F2420]">
                  <tr>
                    <th className="px-3 py-2 text-left font-bold">掲載先</th>
                    <th className="px-3 py-2 text-left font-bold">件数・点数</th>
                    <th className="px-3 py-2 text-left font-bold">評価の対象</th>
                    <th className="px-3 py-2 text-left font-bold">多い内容</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: "みん評「ブルーミーライフ」", url: "https://minhyo.jp/bloomeelife", count: "562件・総合点の表示は3.29。★5が9件、★4が20件、★3が26件、★2が84件、★1が341件、★なしが82件（※1）", what: "定期便", body: "花のしおれ・傷み、同じ花が続く、解約や問い合わせ対応への不満" },
                    { name: "楽天市場「お花ギフト ブルーミー」ショップレビュー", url: "https://review.rakuten.co.jp/shop/4/413515_413515/2.0/", count: "4.74・8,570件（2026年12月15日確認）", what: "花束・アレンジメントなどのギフトを含む店舗全体（定期便ではない）", body: "発送の早さ、花の見た目、連絡の丁寧さへの評価" },
                    { name: "X（旧Twitter）の投稿（花と私。の記事内の引用）", url: "https://hanatowatashi.com/bloomee/", count: "件数・点数の記載なし（2026年12月15日確認）", what: "定期便・ギフト", body: "良い声はブーケのかわいさ・受け取りやすさ、悪い声は「しょぼい」・同じ花・しおれ" },
                  ].map((r) => (
                    <tr key={r.name} className="border-t border-[#EEE] align-top">
                      <td className="px-3 py-2"><a href={r.url} target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">{r.name}</a></td>
                      <td className="px-3 py-2">{r.count}</td>
                      <td className="px-3 py-2">{r.what}</td>
                      <td className="px-3 py-2">{r.body}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className="text-base font-bold text-[#1F2420] mt-6 mb-2">みん評の口コミで多い話題（本文を読める560件）</h3>
            <div className="table-wrapper overflow-x-auto rounded-md border border-[#DEDAD2] bg-white mb-4">
              <table className="w-full text-sm text-[#3F443E]">
                <caption className="sr-only">みん評の口コミに含まれる話題の件数</caption>
                <thead className="bg-[#EDF1EC] text-[#1F2420]">
                  <tr>
                    <th className="px-3 py-2 text-left font-bold">話題</th>
                    <th className="px-3 py-2 text-left font-bold">全期間（560件）</th>
                    <th className="px-3 py-2 text-left font-bold">2024年以降（51件）</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["解約・退会", "276件（約49%）", "25件（約49%）"],
                    ["届いた花の状態（しおれ・枯れ・傷みなど）", "210件（約38%）", "18件（約35%）"],
                    ["最初の4回・解約料", "138件（約25%）", "8件（約16%）"],
                    ["量・本数", "138件（約25%）", "6件（約12%）"],
                    ["問い合わせ・返信", "112件（20%）", "24件（約47%）"],
                    ["届かない・遅れ", "78件（約14%）", "14件（約27%）"],
                    ["似た花が続く", "73件（約13%）", "9件（約18%）"],
                  ].map(([a, b, c]) => (
                    <tr key={a} className="border-t border-[#EEE] align-top">
                      <td className="px-3 py-2 font-medium text-[#1F2420]">{a}</td>
                      <td className="px-3 py-2">{b}</td>
                      <td className="px-3 py-2">{c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-[#4A4F49] leading-relaxed mb-3">
              全期間では「解約・退会」と「花の状態」が多く、2024年以降は「問い合わせ・返信」の割合が約20%から約47%に上がっています。公式のお問い合わせページには、返信に2〜3日かかる場合があると書かれています（2026年12月15日確認）。
            </p>
            <h3 className="text-base font-bold text-[#1F2420] mt-6 mb-2">2025年12月以降のSNSの声</h3>
            <ul className="text-sm text-[#4A4F49] leading-relaxed space-y-1.5 mb-4">
              <li>・良い声：バラやチューリップの入ったブーケがかわいい（2026年3月）、1週間たっても花が元気（2026年2月）</li>
              <li>・悪い声：花が小さく、つぶれて届いた（2026年3月・ギフト付きの注文）、8回ほどのうち4回は花が届かない・折れている・枯れているなどの問題があった（2026年5月）</li>
              <li>・やめた声：約2年続けたが、似た花が続くようになって解約した（2025年12月）</li>
            </ul>
            <p className="text-xs text-[#6B6F6A] leading-relaxed">
              ※1 みん評の★の内訳と話題の件数は、ブログ「漁師のおさむ」の<a href="https://ameblo.jp/fisherman036/entry-12981196014.html" target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">集計記事</a>（2026年10月10日時点・2026年12月15日確認）の数字です。話題は、その言葉を含む投稿の数で、苦情の件数ではありません。1件が複数の話題に入る場合があり、割合は当サイトで計算しました。みん評は、厳しい意見が集まりやすいことをサイト自身が注記しています。
              SNSの声は、<a href="https://hanatowatashi.com/bloomee/" target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">花と私。</a>に引用されたXの投稿の要約です（2026年12月15日確認）。公式アプリは停止中と案内されているため（公式お問い合わせページ）、アプリストアの点数は扱っていません。
            </p>
          </div>
        </section>

        {/* ─── User Reviews ─── */}
        <section id="reviews" className="py-12 md:py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <ReviewEvidence d={RE} s={S} />
          </div>
        </section>


        {/* ─── Bad reviews vs official policy (2026-10-27) ─── */}
        <section id="bad-reviews" className="py-12 md:py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-6 pb-3 border-b-2 border-[#2F5B43]">
              ブルーミーの悪い口コミ（ひどい・しょぼい）の傾向と公式の対応
            </h2>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-4">
              「ひどい」「しょぼい」といった悪い口コミは、花の状態・花の種類・量・途中解約料・手続きの5つに大きく分かれます。それぞれについて、公式の条件と、申し込む前後にできる対応をまとめました。
            </p>
            <div className="table-wrapper overflow-x-auto rounded-md border border-[#E3D3C8] bg-white mb-4">
              <table className="w-full text-sm text-[#3F443E]">
                <caption className="sr-only">ブルーミーの悪い口コミと公式の条件・対応（2026年12月15日確認）</caption>
                <thead className="bg-[#F7F1EC] text-[#1F2420]">
                  <tr>
                    <th className="px-3 py-2 text-left font-bold">悪い口コミ</th>
                    <th className="px-3 py-2 text-left font-bold">公式の条件</th>
                    <th className="px-3 py-2 text-left font-bold">できる対応</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["花がしおれていた・傷んでいた", "到着予定日から2週間以内に連絡し、不具合が認められれば返金または代品発送。日時指定のないお試し・グリーンは、発送した週の金曜日から数える", "届いた当日に写真を撮り、マイページの品質保証フォームから申請する"],
                    ["同じ花が続く・花を選べない", "花の種類や色は花屋におまかせで、指定できない", "4回目の後に隔週へ変更する、または花を選べる他社を検討する"],
                    ["写真より少ない・しょぼい", "お試しは4本以上・約18〜25cm、ベーシックは8本以上・約25〜30cm", "量を重視する場合はベーシックにする。プランはマイページで変更できる"],
                    ["4回縛り・途中解約料がかかる", "4回分を受け取る前に止めると、残り回数分の商品代金が途中解約料", "お試しは4回で5,460円と見積もって申し込む。4回の条件を避けるなら単品購入（1,780円＋送料385円）"],
                    ["解約がわかりにくい", "お届けの停止はマイページで本人が行う。問い合わせは専用フォームのみで、返信に2〜3日かかる場合がある", "4回目を受け取ったら、次のお届けの前週木曜日までを目安にマイページで止める"],
                    ["花が届かない", "水〜金曜日に届かない場合は、品質保証フォームから連絡するよう案内", "ポストの投函口側も確認し、金曜日を過ぎたら連絡する"],
                    ["ポストに入りきらない・つぶれていた", "箱を途中まで差し込む半投函。目安は投函口が縦4.5cm×横16cm、奥行15cm。宅配ボックス・ドアノブへの配達は確約されない", "ポストが小さい場合は、手渡しのベーシックにする"],
                    ["送料込みだと高い", "送料は毎回別。1回の請求額はお試し・グリーン1,365円、ベーシック2,730円（地域により異なる場合がある）", "送料込みの金額で他社と比べる"],
                  ].map(([a, b, c]) => (
                    <tr key={a} className="border-t border-[#EEE] align-top">
                      <td className="px-3 py-2 font-medium text-[#1F2420]">{a}</td>
                      <td className="px-3 py-2">{b}</td>
                      <td className="px-3 py-2">{c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#6B6F6A] leading-relaxed">
              出典：<a href="https://bloomeelife.com/" target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">公式サイトのよくある質問</a>・<a href="https://bloomeelife.com/contacts/new" target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">公式お問い合わせページ</a>・<a href="https://bloomeelife.com/contacts/law" target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">特定商取引法に基づく表記</a>（いずれも2026年12月15日確認）。単品購入の値段のみ2026年11月22日の確認です。品質保証の申請期限を「当日か翌日まで」と紹介しているブログ（<a href="https://ameblo.jp/fisherman036/entry-12981196014.html" target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">漁師のおさむ</a>・2026年10月10日時点の公式FAQをもとにした記載）もあるため、傷みに気づいたら当日中の申請をおすすめします。
            </p>
          </div>
        </section>

        {/* ─── Quit reasons (2026-11-08) ─── */}
        <section id="quit-reasons" className="py-12 md:py-16 bg-[#F6F4EF]">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-6 pb-3 border-b-2 border-[#2F5B43]">
              ブルーミーをやめた人（解約した人）の口コミと理由
            </h2>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-4">
              ブルーミーをやめた人の理由として、レビュー記事が紹介している口コミは「花を自分で選べない」「近所の花屋で買うほうがお得に感じる」「自分で選んだ花のほうが気分が上がる」の3つが中心です。品質への不満よりも、<strong>花を選べない仕組みそのものが合わなかった</strong>という声が目立ちます。下の表は、記事に引用されたX（旧Twitter）の投稿の要約と、続ける前に確認できる公式の仕組みです。
            </p>
            <div className="table-wrapper overflow-x-auto rounded-md border border-[#E3D3C8] bg-white mb-4">
              <table className="w-full text-sm text-[#3F443E]">
                <caption className="sr-only">ブルーミーをやめた人の理由と公式の仕組み（2026年11月8日確認）</caption>
                <thead className="bg-[#F7F1EC] text-[#1F2420]">
                  <tr>
                    <th className="px-3 py-2 text-left font-bold">やめた理由（口コミの要約）</th>
                    <th className="px-3 py-2 text-left font-bold">紹介している記事</th>
                    <th className="px-3 py-2 text-left font-bold">公式の仕組み</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["花を自分で選べない・好みの花が届かない（4回とも薔薇が届いたという投稿）", "A（2021年5月の投稿）・B", "花の種類や色は花屋におまかせで、指定できない"],
                    ["送料込みで1,000円近く払うなら、近所の花屋で選んで買うほうがよい", "A（2021年12月の投稿）", "お試しは花代980円＋送料385円＝1回1,365円（税込・公式料金表）"],
                    ["自分で選んだ花のほうが気分が上がる", "A（2021年12月の投稿）・B", "好みの問題。4回目以降は週単位でストップ・再開できる"],
                    ["量が少なそうで始めなかった（記事掲載時の旧料金・500円台のコースについて）", "B", "サイズ目安はお試し・グリーン約18〜25cm、ベーシック約25〜30cm（2026年10月20日 公式FAQ）"],
                  ].map(([k, s, v]) => (
                    <tr key={k} className="border-t border-[#EEE] align-top">
                      <td className="px-3 py-2 font-medium text-[#1F2420]">{k}</td>
                      <td className="px-3 py-2">{s}</td>
                      <td className="px-3 py-2">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-[#4A4F49] leading-relaxed mb-3">
              やめる前に検討できるのは、4回目以降の<a href="#subscription" className="text-[#2F5B43] underline">隔週への変更・週単位のストップ・特定の週のスキップ・プラン変更</a>です。ただし花の種類は選べないため、「選べないこと」が理由なら、他社との<a href="#comparison" className="text-[#2F5B43] underline">比較</a>も参考になります。最初の4回を受け取る前の解約には途中解約料がかかります（<a href="#cancellation" className="text-[#2F5B43] underline">解約の手順</a>）。
            </p>
            <p className="text-xs text-[#6B6F6A] leading-relaxed">
              出典：A＝<a href="https://mangadia.xsrv.jp/subscription/bloomee.html" target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">「ブルーミーの口コミと評判を調査！やめた人の理由から本当に料金が高いのか比較」</a>（2025年2月12日付・X投稿の引用）、B＝<a href="https://kaori-happiness.jp/bloomee-hidoi/" target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">「ブルーミーは『ひどい・しょぼい・がっかり・最悪』？やめた人の意見は？」</a>（2021年以降のXの検索による簡易調査と記事内に明記）。いずれも2026年11月8日確認。公式の仕組みは<a href="https://bloomeelife.com/" target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">bloomee公式サイト（よくある質問・料金表）</a>（料金・4回のお約束・ストップ・隔週・スキップは2026年11月22日に確認）。投稿は個人の感想で、件数を数えた調査ではありません。
            </p>
          </div>
        </section>


        {/* ─── Flower quality reviews (2026-10-20) ─── */}
        <section id="flower-reviews" className="py-12 md:py-16 bg-[#F6F4EF]">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-6 pb-3 border-b-2 border-[#2F5B43]">
              ブルーミーの花の口コミ｜届く花の品質・ボリュームの記録と掲載先
            </h2>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-4">
              ブルーミーの花そのもの（鮮度・花持ち・本数）についての口コミは、件数の多い口コミサイトでは厳しい声が目立ち、複数回受け取った方のレビュー記事では「花持ちは1〜2週間程度、回や季節によって差がある」という記録が中心です。
              お試しプランの公式のサイズ目安は約18〜25cm（ベーシックは約25〜30cm）で、花の組み合わせ・色味はおまかせです（2026年12月15日 公式サイトで確認）。
            </p>
            <div className="table-wrapper overflow-x-auto rounded-md border border-[#E8DFD5] bg-white mb-4">
              <table className="w-full text-sm text-[#3F443E]">
                <thead className="bg-[#F6F4EF] text-[#1F2420]">
                  <tr>
                    <th className="px-3 py-2 text-left font-bold">掲載先</th>
                    <th className="px-3 py-2 text-left font-bold">件数・利用期間</th>
                    <th className="px-3 py-2 text-left font-bold">花の品質・ボリュームについての記載</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: "かおりハピネス", url: "https://kaori-happiness.jp/bloomee-review/", count: "お試しプラン4回（2022年9月）", body: "各回3種類の花材。花持ちは1週間〜10日程度で、1週間もたずに傷み始めた種類もあった。" },
                    { name: "Nana's Petunia", url: "https://nanas-petunia.com/bloomee_review/", count: "お試しプラン4回（2026年3月時点の情報）", body: "4回とも4本。保水ジェル付きで傷みなく届き、約3週間もった回もあった。" },
                    { name: "サブスクスタイル", url: "https://subsc-style.jp/bloomee-kuchikomi/", count: "5回（2021年・旧プランを含む）", body: "届いた花は4〜7種類。3〜4日目で元気がなくなった回と、約2週間飾れた回があった。" },
                    { name: "メモノテ", url: "https://memo-note.jp/bloomee/", count: "1年間", body: "花持ちは夏場で約1週間、冬場で約2週間。届いた当日の連絡で1回分が無料になり、2日後の連絡には対応されなかった。" },
                    { name: "GFGreen お花", url: "https://gfgreenblog.com/bloomee/bloomee-review/", count: "約3年半（お試しプラン）", body: "花の長さは20〜25cmほど、花持ちはおおむね2週間。利用開始から1年半ほどは鮮度・ボリュームにばらつきがあった。" },
                  ].map((r) => (
                    <tr key={r.name} className="border-t border-[#EEE] align-top">
                      <td className="px-3 py-2 whitespace-nowrap"><a href={r.url} target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">{r.name}</a></td>
                      <td className="px-3 py-2">{r.count}</td>
                      <td className="px-3 py-2">{r.body}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#6B6F6A] leading-relaxed">
              ※ レビュー記事は各筆者個人の記録の要約で、時期・地域・季節によって変わります（各記事は2026年10月14日〜20日に確認）。当サイトでは、体験談の創作や独自の星評価の掲載は行っていません。
            </p>
          </div>
        </section>

        {/* ─── Price answer (2026-10-23 公式確認) ─── */}
        <section id="price" className="py-10 md:py-12 bg-white border-b border-[#DEDAD2]">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-4 pb-3 border-b-2 border-[#2F5B43]">
              ブルーミーの値段は1回1,365円から（お試しプラン・送料込み）
            </h2>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-4">
              ブルーミーの値段は、継続コースのお試しプランで花代980円＋送料385円の<strong>1回1,365円（税込）</strong>です。料金は月額ではなく配送ごとに決済され、最初の4回は毎週のお届けのため、最初の1か月（4回）は<strong>5,460円</strong>です。
              ベーシックプランは花代2,180円＋送料550円の1回2,730円です。継続コースではなく1回だけ購入する「単品購入」は、お試し・グリーンが1,780円＋送料385円、ベーシックが3,300円＋送料550円です（2026年11月22日 公式サイトで確認）。
            </p>
            <div className="table-wrapper overflow-x-auto rounded-md border border-[#DEDAD2] bg-white mb-4">
              <table className="w-full text-sm text-[#3F443E]">
                <caption className="sr-only">ブルーミーのプラン別の本数と値段</caption>
                <thead className="bg-[#EDF1EC] text-[#1F2420]">
                  <tr>
                    <th className="px-3 py-2 text-left font-bold">プラン</th>
                    <th className="px-3 py-2 text-left font-bold">本数・サイズ</th>
                    <th className="px-3 py-2 text-left font-bold">継続コース（1回）</th>
                    <th className="px-3 py-2 text-left font-bold">送料込み（1回）</th>
                    <th className="px-3 py-2 text-left font-bold">毎週・月4回</th>
                    <th className="px-3 py-2 text-left font-bold">毎週・月5回</th>
                    <th className="px-3 py-2 text-left font-bold">隔週・月2回</th>
                    <th className="px-3 py-2 text-left font-bold">単品購入（1回）</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["お試しプラン", "4本以上・約18〜25cm", "980円＋送料385円", "1,365円", "5,460円", "6,825円", "2,730円", "1,780円＋送料385円"],
                    ["グリーンプラン", "グリーン中心・約18〜25cm", "980円＋送料385円", "1,365円", "5,460円", "6,825円", "2,730円", "1,780円＋送料385円"],
                    ["ベーシックプラン", "8本以上・約25〜30cm", "2,180円＋送料550円", "2,730円", "10,920円", "13,650円", "5,460円", "3,300円＋送料550円"],
                  ].map(([name, ...cells]) => (
                    <tr key={name} className="border-t border-[#EEE] align-top">
                      <td className="px-3 py-2 font-medium text-[#1F2420] whitespace-nowrap">{name}</td>
                      {cells.map((c, i) => (
                        <td key={i} className="px-3 py-2 whitespace-nowrap">{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className="text-base font-bold text-[#1F2420] mt-6 mb-2">4回受け取る前にやめた場合の支払額</h3>
            <div className="table-wrapper overflow-x-auto rounded-md border border-[#DEDAD2] bg-white mb-4">
              <table className="w-full text-sm text-[#3F443E]">
                <caption className="sr-only">ブルーミーを4回未満でやめた場合の途中解約料と支払総額</caption>
                <thead className="bg-[#EDF1EC] text-[#1F2420]">
                  <tr>
                    <th className="px-3 py-2 text-left font-bold">やめる時期</th>
                    <th className="px-3 py-2 text-left font-bold">お試し・グリーンの途中解約料</th>
                    <th className="px-3 py-2 text-left font-bold">支払総額</th>
                    <th className="px-3 py-2 text-left font-bold">ベーシックの途中解約料</th>
                    <th className="px-3 py-2 text-left font-bold">支払総額</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["1回受け取った後", "2,940円", "4,305円", "6,540円", "9,270円"],
                    ["2回受け取った後", "1,960円", "4,690円", "4,360円", "9,820円"],
                    ["3回受け取った後", "980円", "5,075円", "2,180円", "10,370円"],
                    ["4回受け取った後", "0円", "5,460円", "0円", "10,920円"],
                  ].map(([a, b, c, d, e]) => (
                    <tr key={a} className="border-t border-[#EEE] align-top">
                      <td className="px-3 py-2 font-medium text-[#1F2420]">{a}</td>
                      <td className="px-3 py-2">{b}</td>
                      <td className="px-3 py-2">{c}</td>
                      <td className="px-3 py-2">{d}</td>
                      <td className="px-3 py-2">{e}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-[#4A4F49] leading-relaxed mb-4">
              特定商取引法に基づく表記の「残回数分の商品代金（税込）」をもとに当サイトで計算しました（割引なし・送料込みの総額）。お試しプランを1回で止めても、4回受け取る場合との差は1,155円です。
            </p>
            <ul className="text-xs text-[#6B6F6A] leading-relaxed space-y-1 mb-2">
              <li>※ 1回あたりの花代・送料・単品購入の値段は、公式トップの料金表の表記です。特定商取引法に基づく表記では、商品代金は「消費税込み」で表示すると定められています。</li>
              <li>※ 月額は当サイトが「送料込みの1回の値段×回数」で計算した目安です。公式の料金は月額ではなく配送ごとの決済で、毎週のお届けは月によって4回の月と5回の月があります。公式の料金表にある「1ヶ月で¥3,200 OFF」（ベーシックは¥4,480）は、単品購入との差額の4回分です。</li>
              <li>※ 隔週への変更は4回目のお花を受け取った後からです。4回未満で解約すると「4回分のうち残回数分の商品代金（消費税込み）」が途中解約料になります。</li>
            </ul>
            <p className="text-xs text-[#6B6F6A] leading-relaxed">
              出典：<a href="https://bloomeelife.com/" target="_blank" rel="noopener noreferrer nofollow" className="underline">bloomee公式サイト（料金表・よくある質問）</a>・<a href="https://bloomeelife.com/contacts/law" target="_blank" rel="noopener noreferrer nofollow" className="underline">特定商取引法に基づく表記</a>（いずれも2026年11月22日確認）。料金は変更される場合があるため、お申し込み前に公式サイトでご確認ください。
            </p>
            <h3 className="text-base font-bold text-[#1F2420] mt-6 mb-2">新規ユーザー向けの初回お届け無料クーポン（2026年12月27日で期限終了）</h3>
            <p className="text-sm text-[#4A4F49] leading-relaxed mb-2">
              2026年12月15日に公式キャンペーンページで確認した「初回お届け無料クーポン」は、有効期限の2026年12月27日23時59分を過ぎました。期限の延長や次のクーポンの有無は確認できていないため、登録の前に下の公式キャンペーンページをご確認ください。このクーポンは、登録時にクーポン（合言葉）欄へ入力し、初回のお届け内容が確定した時点で登録しているプランが無料になる方式でした。無料になった初回も「最初の4回」の1回に数えられます。
            </p>
            <p className="text-xs text-[#6B6F6A] leading-relaxed">
              出典：<a href="https://bloomeelife.com/lp_series/campaign/new2020" target="_blank" rel="noopener noreferrer nofollow" className="underline">bloomee公式 新規ユーザー向けキャンペーン</a>・<a href="https://bloomeelife.com/" target="_blank" rel="noopener noreferrer nofollow" className="underline">よくある質問</a>・<a href="https://bloomeelife.com/contacts/new" target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">公式お問い合わせページ</a>（2026年12月15日確認）。
            </p>
            <p className="text-xs text-[#6B6F6A] leading-relaxed mt-4">
              ブルーミーと他社（medelu・AND PLANTS・hanameku など）の値段を送料込みの総額・1本あたりの単価で並べた比較は、<a href="/compare/ryokin/" className="text-[#2F5B43] underline">花の定期便 料金比較表</a>にまとめています。
            </p>
          </div>
        </section>

        {/* ─── Service Overview ─── */}
        <section id="overview" className="py-12 md:py-16 bg-[#F6F4EF]">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-6 pb-3 border-b-2 border-[#2F5B43]">
              bloomee（ブルーミー）のサービス概要
            </h2>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-6">
              bloomee（ブルーミー）は、ユーザーライク株式会社（旧社名：株式会社Crunch Style）が運営するお花の定期便（花のサブスク）です。
              旧サービス名は「Bloomee LIFE（ブルーミーライフ）」です。公式サイトでは「お花のお届け実績3,000万本以上（自社調べ）」と表記されています。
            </p>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-6">
              市場で仕入れた季節の花を小ぶりの花束にして届けるのが特徴です。お試しプラン・グリーンプランはポストに半投函の形で届くため、不在が多い方でも受け取れます。
              一方で、最初の4回は受け取りが必要であること、送料が毎回別にかかることは、お申し込み前にご確認ください。
            </p>
            <div className="bg-[#EDF1EC] rounded-md p-5 md:p-6">
              <h3 className="text-sm font-bold text-[#2F5B43] mb-3">bloomee 基本情報（{S.verifiedAt} 公式確認）</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                {[
                  ["運営会社", "ユーザーライク株式会社"],
                  ["プラン", "お試し／グリーン／ベーシック"],
                  ["料金", "花代980円〜＋送料385円〜/回"],
                  ["届き方", "ポスト投函（お試し・グリーン）／手渡し（ベーシック）"],
                  ["お届け日", "水〜金曜（ポスト投函・日時指定不可）"],
                  ["最低受取回数", "4回（未満は途中解約料）"],
                  ["配送頻度", "毎週（4回目以降は隔週に変更可）"],
                  ["品質保証", "定期便は2週間以内の連絡で返金・交換（特商法）"],
                ].map(([k, v]) => (
                  <div key={k} className="flex">
                    <span className="text-[#6B6F6A] w-28 shrink-0">{k}</span>
                    <span className="text-[#1F2420]">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ─── Subscription mechanism (2026-10-27) ─── */}
        <section id="subscription" className="py-12 md:py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-6 pb-3 border-b-2 border-[#2F5B43]">
              ブルーミーのサブスクの仕組み｜スキップ・ストップ・解約・決済
            </h2>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-4">
              ブルーミーは月額制ではなく、お届けのある週ごとに決済される花の定期便です。最初の4回は毎週届き、4回目を受け取った後は隔週への変更や週単位のストップ・再開ができます。以下は2026年12月15日に公式サイトで確認した内容です。
            </p>
            <div className="table-wrapper overflow-x-auto rounded-md border border-[#DEDAD2] bg-white mb-4">
              <table className="w-full text-sm text-[#3F443E]">
                <caption className="sr-only">ブルーミーのサブスクの仕組み（2026年12月15日 公式確認）</caption>
                <thead className="bg-[#EDF1EC] text-[#1F2420]">
                  <tr>
                    <th className="px-3 py-2 text-left font-bold">項目</th>
                    <th className="px-3 py-2 text-left font-bold">公式の記載</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["契約期間・最低回数", "最初の4回分は確約。それ以降は週単位でいつでも停止・再開でき、半年・1年などの長期契約ではない"],
                    ["お届けの頻度", "毎週。4回目のお花を受け取った後、マイページから隔週に変更できる"],
                    ["スキップ", "マイページで先々のお届けを休める。締切はお届け週の前週木曜日まで。スキップの取り消しもできる"],
                    ["決済のタイミング", "月額ではなく配送のある週ごと。定期便は商品を出荷した週の金曜日に請求（クレジットカードはカード会社の決済日）"],
                    ["解約・お届けストップ", "解約または配送停止を申し出るまで継続。4回分を受け取る前の解約・停止は、残りの回数分の商品代金（税込）が途中解約料。お届けの停止はマイページで本人が行う"],
                    ["4回の数え方", "クーポンによる初回無料と、品質保証の「次回1回無料」は1回分に数える。品質保証で再送されたお届けは数えない"],
                    ["年末年始", "2026年最後のお届けは12月16日〜20日または23日〜27日、2027年最初は1月6日〜10日または13日〜17日（お届け間隔による）。お問い合わせ窓口は12月26日〜1月3日が休業"],
                    ["プラン変更", "登録後にマイページから変更できる。変更できる時期は出荷状況・キャンペーンの適用状況による"],
                    ["単品購入", "継続コースとは別に1回だけ購入できる（お試し・グリーン1,780円＋送料385円、ベーシック3,300円＋送料550円。2026年11月22日確認）。4回の条件なし"],
                    ["お届け曜日", "お試し・グリーンは水〜金曜（日時指定不可）、ベーシックは水〜日曜から日付・時間帯を指定"],
                  ].map(([k, v]) => (
                    <tr key={k} className="border-t border-[#EEE] align-top">
                      <td className="px-3 py-2 font-medium text-[#1F2420] whitespace-nowrap">{k}</td>
                      <td className="px-3 py-2">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#6B6F6A] leading-relaxed">
              出典：<a href="https://bloomeelife.com/" target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">bloomee公式サイト（よくある質問・料金表）</a>・<a href="https://bloomeelife.com/contacts/law" target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">特定商取引法に基づく表記</a>・<a href="https://bloomeelife.com/contacts/new" target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">公式お問い合わせページ</a>（いずれも2026年12月15日確認）。ストップの締切は公式お問い合わせページに日付の記載がなく、レビュー記事では「前週の木曜日まで」（<a href="https://ameblo.jp/fisherman036/entry-12981196014.html" target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">漁師のおさむ</a>）と「金曜日まで」（<a href="https://hanatowatashi.com/bloomee/" target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">花と私。</a>）に分かれます。スキップと同じ前週木曜日までに手続きすると確実です。
            </p>
          </div>
        </section>

        {/* ─── Merit / Demerit from official info (2026-10-20) ─── */}
        <section id="merit-demerit" className="py-12 md:py-16 bg-[#F6F4EF]">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-6 pb-3 border-b-2 border-[#2F5B43]">
              ブルーミーライフ（bloomee）のメリット・デメリット｜公式情報で整理
            </h2>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-6">
              ブルーミー（旧ブルーミーライフ）のメリットは、ポストに届く受け取りやすさ、花代980円からの始めやすさ、4回目以降は週単位で停止・再開できる柔軟さです。
              デメリットは、送料が毎回別にかかること、最初の4回の受け取りが必要なこと、お試し・グリーンは日時指定ができず花も選べないことです。
              以下は、2026年12月15日に公式サイトで確認した内容を項目ごとに整理したものです。
            </p>
            <div className="table-wrapper overflow-x-auto rounded-md border border-[#DEDAD2] bg-white mb-4">
              <table className="w-full text-sm text-[#3F443E]">
                <thead className="bg-[#EDF1EC] text-[#1F2420]">
                  <tr>
                    <th className="px-3 py-2 text-left font-bold">項目</th>
                    <th className="px-3 py-2 text-left font-bold">メリット</th>
                    <th className="px-3 py-2 text-left font-bold">デメリット</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["受け取り", "お試し・グリーンはポストに半投函で届き、不在でも受け取れる", "お試し・グリーンは水〜金曜のお届けで日付・時間の指定は不可。一部エリアは宅配便"],
                    ["料金", "花代980円/回から（お試し・グリーン）。月額ではなく配送ごとの決済", "送料が毎回別（385円、ベーシックは550円）。お試しは送料込みで1,365円/回"],
                    ["契約の条件", "半年・1年などの長期契約はない。4回目以降は週単位でストップ・再開でき、隔週への変更や特定の週のスキップもできる", "最初の4回は受け取りが前提。4回未満で解約すると「4回分のうち残回数分の商品代金」が途中解約料になり、4回目までは隔週に変更できない"],
                    ["花の内容", "市場で仕入れた季節の花を束ねて届ける。ガイドブックと栄養剤が同封される", "花の組み合わせ・色味はおまかせで選べない。サイズ目安はお試し・グリーンが約18〜25cm、ベーシックが約25〜30cm"],
                    ["品質の保証", "定期便は到着予定日から2週間以内に問い合わせフォームで連絡し、不具合が認められれば返金または代品発送", "マイページの品質保証フォームから申請が必要で、期限を過ぎると対象外"],
                    ["支払い方法", "クレジットカード（VISA・Mastercard・JCB・American Express・ダイナースクラブ）またはAmazon Payで支払える（特定商取引法に基づく表記）", "銀行振込・コンビニ払い・キャリア決済・電子マネー・デビットカードは使えない（PayPayは定期購入では使えない）。公式FAQのカードブランドにはダイナースクラブの記載がない"],
                    ["お届けエリア", "本州・北海道・四国・九州・沖縄本島に届く", "離島は対象外。冬の北海道・夏の沖縄は、一定期間お届けを休む場合がある"],
                    ["プレゼント", "「プレゼントとして送る」を選ぶと自分以外の住所に届け、送り主の名前を登録できる", "2か所以上に届ける場合は、別のメールアドレスでそれぞれ登録が必要"],
                  ].map(([k, m, d]) => (
                    <tr key={k} className="border-t border-[#EEE] align-top">
                      <td className="px-3 py-2 font-medium text-[#1F2420] whitespace-nowrap">{k}</td>
                      <td className="px-3 py-2">{m}</td>
                      <td className="px-3 py-2">{d}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#6B6F6A] leading-relaxed">
              出典：<a href="https://bloomeelife.com/" target="_blank" rel="noopener noreferrer nofollow" className="underline">bloomee公式サイト（よくある質問）</a>・<a href="https://bloomeelife.com/contacts/law" target="_blank" rel="noopener noreferrer nofollow" className="underline">特定商取引法に基づく表記</a>・<a href="https://bloomeelife.com/contacts/new" target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">公式お問い合わせページ</a>（いずれも2026年12月15日確認）。料金は継続コースの値です。
            </p>
          </div>
        </section>

        {/* ─── Recommendation Section ─── */}
        <section id="recommend" className="py-12 md:py-16 bg-[#F6F4EF]">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-6 pb-3 border-b-2 border-[#2F5B43]">
              ブルーミーが向いている方・向いていない方
            </h2>
            <div className="table-wrapper overflow-x-auto rounded-md border border-[#DEDAD2] bg-white mb-4">
              <table className="w-full text-sm text-[#3F443E]">
                <caption className="sr-only">ブルーミーが向いている方・向いていない方</caption>
                <thead className="bg-[#EDF1EC] text-[#1F2420]">
                  <tr>
                    <th className="px-3 py-2 text-left font-bold"></th>
                    <th className="px-3 py-2 text-left font-bold">向いている方</th>
                    <th className="px-3 py-2 text-left font-bold">理由</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["○", "日中不在が多い方", "お試し・グリーンはポストに届く（公式）。SNSでも受け取りやすさが評価されている"],
                    ["○", "4回で5,460円を前提に、花のある生活を試したい方", "5回目以降は途中解約料なしで止められ、隔週にも変更できる（公式）"],
                    ["○", "花選びを任せたい方", "季節の花が組み合わせて届き、花の名前はマイページで確認できる（公式）"],
                  ].map(([a, b, c]) => (
                    <tr key={a} className="border-t border-[#EEE] align-top">
                      <td className="px-3 py-2 font-medium text-[#1F2420]">{a}</td>
                      <td className="px-3 py-2">{b}</td>
                      <td className="px-3 py-2">{c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="table-wrapper overflow-x-auto rounded-md border border-[#E3D3C8] bg-white mb-4">
              <table className="w-full text-sm text-[#3F443E]">
                <caption className="sr-only">ブルーミーが向いていない方と理由</caption>
                <thead className="bg-[#F7F1EC] text-[#1F2420]">
                  <tr>
                    <th className="px-3 py-2 text-left font-bold"></th>
                    <th className="px-3 py-2 text-left font-bold">向いていない方</th>
                    <th className="px-3 py-2 text-left font-bold">理由</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["×", "1〜2回だけ試したい方", "4回未満で止めると、残り回数分の花代がかかる（公式）。単品購入なら4回の条件はない"],
                    ["×", "花の種類や色を選びたい方", "花は指定できない（公式）。やめた理由としても挙がっている"],
                    ["×", "ボリュームを重視する方", "お試しは4本以上・約18〜25cm（公式）。みん評では量に触れた投稿が138件ある"],
                    ["×", "離島にお住まいの方", "お届けの対象外（公式）"],
                  ].map(([a, b, c]) => (
                    <tr key={a} className="border-t border-[#EEE] align-top">
                      <td className="px-3 py-2 font-medium text-[#1F2420]">{a}</td>
                      <td className="px-3 py-2">{b}</td>
                      <td className="px-3 py-2">{c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#6B6F6A] leading-relaxed">
              約3年半利用した方の<a href="https://gfgreenblog.com/bloomee/osusume-can-not/" target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">レビュー記事</a>では、シックな雰囲気の花が好みの方、自分で花を組み合わせたい方にも向かないとされています（2026年12月3日確認）。公式の条件は2026年12月15日、みん評の件数は2026年10月10日時点です。
            </p>
          </div>
        </section>

        {/* ─── Comparison Section ─── */}
        <CompareSection s={S} all={SERVICES} note="ブルーミーは「花代＋送料」の料金体系で、最初の4回の受け取りが条件です。送料込みで最低回数の記載がないサービスと比較する場合はmedelu（748円〜）やハナメク（1,210円〜）、本数と宅配を重視する場合はAND PLANTS（1,980円〜）も候補になります。ブルーミーはポスト投函型の代表的なサービスで、届いた花の実例をSNSやレビューで事前に確認しやすい点が強みです。" />

        {/* ─── How to Sign Up ─── */}
        <section id="how-to-start" className="py-12 md:py-16 bg-[#F6F4EF]">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-6 pb-3 border-b-2 border-[#2F5B43]">
              ブルーミーの始め方（申し込み手順）
            </h2>
            <div className="space-y-4">
              {[
                {
                  step: "STEP 1",
                  title: "公式サイトにアクセスする",
                  text: "bloomeeの公式サイト（bloomeelife.com）にアクセスし、プラン選択へ進みます。",
                },
                {
                  step: "STEP 2",
                  title: "プランを選択する",
                  text: "お試しプラン（980円＋送料385円）、グリーンプラン（980円＋送料385円）、ベーシックプラン（2,180円＋送料550円）から選びます。迷う場合は、お試しプランから始めることをおすすめします。",
                },
                {
                  step: "STEP 3",
                  title: "最初の4回の条件を確認する",
                  text: "最初の4回は受け取りが必要です（4回未満の解約は途中解約料）。お届けは毎週が基本で、4回目以降は隔週に変更できます。",
                },
                {
                  step: "STEP 4",
                  title: "お届け先情報を入力する",
                  text: "氏名、住所、電話番号などのお届け先情報を入力します。ポスト投函の場合は、ポストのサイズを事前にご確認ください。",
                },
                {
                  step: "STEP 5",
                  title: "支払い方法を登録する",
                  text: "定期便の支払い方法は、クレジットカード（VISA・Mastercard・JCB・American Express・ダイナースクラブ）またはAmazon Payです（特定商取引法に基づく表記）。公式FAQにはダイナースクラブの記載がないため、使う場合は登録画面でご確認ください。銀行振込・コンビニ払い・キャリア決済・デビットカードは使えません（2026年10月24日 公式確認）。",
                },
                {
                  step: "STEP 6",
                  title: "申し込みを完了し、お届けを待つ",
                  text: "申し込みが完了すると、お届け予定日が案内されます。届いたお花は早めに取り出し、水切りをしてから花瓶に飾ってください。",
                },
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-md p-5 border border-[#DEDAD2] flex items-start gap-4">
                  <div className="bg-[#2F5B43] text-white text-xs font-bold rounded-lg px-2.5 py-1 shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#1F2420] mb-1">{item.title}</h3>
                    <p className="text-sm text-[#4A4F49] leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── FAQ ─── */}
        <section id="faq" className="py-12 md:py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-6 pb-3 border-b-2 border-[#2F5B43]">
              ブルーミーに関するよくある質問
            </h2>
            <div className="space-y-3">
              {faqItems.map((item, i) => (
                <div key={i} className="border border-[#DEDAD2] rounded-md overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    aria-expanded={openFaq === i}
                    className="w-full flex items-center justify-between px-5 py-4 bg-[#F6F4EF] hover:bg-[#EDF1EC] transition-colors text-left"
                  >
                    <span className="text-sm font-medium text-[#1F2420] pr-4">
                      Q. {item.q}
                    </span>
                    <svg
                      className={`w-4 h-4 text-[#6B6F6A] shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div className="px-5 py-4 bg-white" hidden={openFaq !== i}>
                    <p className="text-sm text-[#4A4F49] leading-relaxed">
                      A. {item.a}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CANCEL_FLOW_v2: 公式条件＋レビュー記事の操作経路（2026-10-27） */}
        <section id="cancellation" className="py-12 md:py-16 bg-[#F6F4EF]">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-6 pb-3 border-b-2 border-[#E3D3C8]">
              bloomee（ブルーミー）の解約・お届けストップの手順
            </h2>
            <div className="bg-white rounded-md border border-[#DEDAD2] p-5 mb-5">
              <h3 className="text-sm font-bold text-[#1F2420] mb-2">公式の条件（2026年12月15日確認）</h3>
              <ul className="text-sm text-[#4A4F49] leading-relaxed space-y-1.5">
                <li>・定期便は、解約または配送停止を申し出るまで継続します。</li>
                <li>・4回分を受け取る前に解約・配送停止すると、残りの回数分の商品代金（税込）が途中解約料になります。5回目以降は週単位でいつでも停止・再開できます。</li>
                <li>・お届けの停止は、マイページで本人が行います。問い合わせは問い合わせフォームのみで、返信に2〜3日かかる場合があります。</li>
                <li>・1週だけ休む場合はスキップを使います。締切はお届け週の前週木曜日までです。</li>
              </ul>
            </div>
            <div className="bg-white rounded-md border border-[#DEDAD2] p-5 mb-4">
              <h3 className="text-sm font-bold text-[#1F2420] mb-2">マイページの操作経路（レビュー記事の記録）</h3>
              <ol className="text-sm text-[#4A4F49] leading-relaxed space-y-1.5 list-decimal pl-5">
                <li>マイページにログインする</li>
                <li>「プラン・登録情報確認/変更」を開く</li>
                <li>ページ下部の「お届けのお休みはこちら」を選ぶ</li>
                <li>「お届けを停止したい場合はこちら」→「お休み・ストップに進む」を選ぶ</li>
                <li>アンケートに回答し「お届けをストップする」で確定する</li>
              </ol>
              <p className="text-xs text-[#6B6F6A] mt-3 leading-relaxed">
                出典：<a href="https://hanatowatashi.com/bloomee/" target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">花と私。「ブルーミーの口コミ・評判まとめ」</a>（2026年12月15日確認）。同記事では、アカウントの削除はマイページではできず問い合わせフォームから依頼すること、次の注文は土曜日に確定するため金曜日までに手続きすることが案内されています。画面の名称・締切は変わる場合があるため、マイページの表示をご確認ください。
              </p>
            </div>
            <p className="text-xs text-[#6B6F6A]">
              出典：<a href="https://bloomeelife.com/" target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">bloomee公式サイト（よくある質問）</a>・<a href="https://bloomeelife.com/contacts/new" target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">公式お問い合わせページ</a>・<a href="https://bloomeelife.com/contacts/law" target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">特定商取引法に基づく表記</a>。詳しくは<a href="/service-guides/bloomee-kaiyaku/" className="text-[#2F5B43] underline">bloomeeの解約方法</a>もご覧ください。
            </p>
          </div>
        </section>

        {/* ─── Summary + CTA ─── */}
        <section id="summary" className="py-12 md:py-16 bg-[#F6F4EF]">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-6">
              口コミ・評判からみたブルーミーが適している方
            </h2>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-4 max-w-2xl mx-auto text-left">
              bloomee（ブルーミー）は、ポスト投函で手軽に受け取れる点と、花代980円/回からの始めやすさが口コミで評価されている花のサブスクです。
              不良品は、定期便であれば2週間以内の連絡で返金・交換の対象になります（特商法）。
            </p>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-8 max-w-2xl mx-auto text-left">
              一方で、送料が毎回別にかかる点、最初の4回は受け取りが必要な点（お試しプランの場合は総額5,460円）、花の状態にばらつきがあるという口コミがある点にご留意ください。
              費用を重視する場合はmedelu、デザイン性を重視する場合はAND PLANTSもあわせて検討し、ご自身に合ったサービスをお選びください。
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="https://t.felmat.net/fmcl?ak=U4061N.1.A75607J.A135745L"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-block bg-[#2F5B43] text-white font-bold text-base px-8 py-4 rounded-md hover:bg-[#234534] transition-colors"
              >
                bloomee公式サイトはこちら
              </a>
              <a
                href="/"
                className="inline-block bg-white text-[#2F5B43] font-bold text-base px-8 py-4 rounded-md border-2 border-[#2F5B43] hover:bg-[#EDF1EC] transition-colors"
              >
                他のサービスと比較する
              </a>
            </div>
          </div>
        </section>

        {/* 関連リンク（第二弾: 文脈内部リンク） */}
        <section className="bg-[#F6F4EF] py-10">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="font-heading text-2xl font-bold text-[#1F2420] mb-5">bloomeeに関連する比較・ガイド</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
              <a href="/service-guides/bloomee-kaiyaku/" className="block bg-white border border-[#DEDAD2] rounded-md p-3 hover:border-[#B0694F] hover:text-[#B0694F] transition text-sm font-medium text-[#4A4F49]">bloomeeの解約方法（締切・注意点） →</a>
              <a href="/vs/bloomee-vs-and-plants/" className="block bg-white border border-[#DEDAD2] rounded-md p-3 hover:border-[#B0694F] hover:text-[#B0694F] transition text-sm font-medium text-[#4A4F49]">bloomee vs AND PLANTS 比較 →</a>
              <a href="/compare/bloomee-vs-medelu/" className="block bg-white border border-[#DEDAD2] rounded-md p-3 hover:border-[#B0694F] hover:text-[#B0694F] transition text-sm font-medium text-[#4A4F49]">bloomee vs medelu 比較 →</a>
              <a href="/compare/bloomee-vs-hitohana/" className="block bg-white border border-[#DEDAD2] rounded-md p-3 hover:border-[#B0694F] hover:text-[#B0694F] transition text-sm font-medium text-[#4A4F49]">bloomee vs HitoHana 比較 →</a>
              <a href="/compare/cheap/" className="block bg-white border border-[#DEDAD2] rounded-md p-3 hover:border-[#B0694F] hover:text-[#B0694F] transition text-sm font-medium text-[#4A4F49]">安い花のサブスク比較 →</a>
              <a href="/compare/souryou-muryou/" className="block bg-white border border-[#DEDAD2] rounded-md p-3 hover:border-[#B0694F] hover:text-[#B0694F] transition text-sm font-medium text-[#4A4F49]">送料無料で比較 →</a>
              <a href="/guides/beginner/" className="block bg-white border border-[#DEDAD2] rounded-md p-3 hover:border-[#B0694F] hover:text-[#B0694F] transition text-sm font-medium text-[#4A4F49]">花サブスク初心者ガイド →</a>
              <a href="/guides/oshare/" className="block bg-white border border-[#DEDAD2] rounded-md p-3 hover:border-[#B0694F] hover:text-[#B0694F] transition text-sm font-medium text-[#4A4F49]">おしゃれな花サブスク →</a>
              <a href="/services/medelu/" className="block bg-white border border-[#DEDAD2] rounded-md p-3 hover:border-[#B0694F] hover:text-[#B0694F] transition text-sm font-medium text-[#4A4F49]">medeluの口コミ・評判 →</a>
              <a href="/services/and-plants/" className="block bg-white border border-[#DEDAD2] rounded-md p-3 hover:border-[#B0694F] hover:text-[#B0694F] transition text-sm font-medium text-[#4A4F49]">AND PLANTSの口コミ・評判 →</a>
            </div>
          </div>
        </section>
      </main>

      {/* ─── Footer ─── */}
      <footer className="bg-[#1F2420] text-white py-10">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
            <div>
              <img src="/images/logo-footer-2026.png" alt="flowerデリ" className="h-11 w-auto" />

              <p className="text-xs text-gray-400">
                花のサブスクを比較し、ご自身に合ったサービス選びを支援します。
              </p>
            </div>
            <nav className="flex flex-wrap justify-center gap-4 text-xs text-gray-400">
              <a href="/" className="hover:text-white transition-colors">
                トップページ
              </a>
              <a href="/#comparison" className="hover:text-white transition-colors">
                比較表
              </a>
              <a href="/#reviews" className="hover:text-white transition-colors">
                サービス詳細
              </a>
              <a href="/#faq" className="hover:text-white transition-colors">
                よくある質問
              </a>
            </nav>
          </div>
          <div className="border-t border-gray-600 pt-6 text-center">
            <p className="text-xs text-gray-500">
              当サイトはアフィリエイトプログラムに参加しています。
              リンク先のサービスで購入等が行われた場合、当サイトが紹介手数料を受け取ることがあります。
            </p>
            <p className="text-xs text-gray-500 mt-2">
              料金・条件は{S.verifiedAt}時点で公式サイトから確認したものです。ご利用前に、各公式サイトにて最新情報をご確認ください。
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-4 text-xs text-gray-400">
              <a href="/terms-of-service/" className="hover:text-white transition-colors">利用規約</a>
              <a href="/privacy-policy/" className="hover:text-white transition-colors">プライバシーポリシー</a>
              <a href="/content-policy/" className="hover:text-white transition-colors">記事の制作ポリシー</a>
            </div>
            <p className="text-xs text-gray-500 mt-4">
              &copy; 2026 flowerデリ All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
