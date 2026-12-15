"use client";

import { useState } from "react";
import type { Metadata } from "next";
import Header from "@/app/components/Header";
import { SERVICES } from "@/data/services";
import { findReviewEvidence } from "@/data/reviewEvidence";
import { CompareSection, OfficialPlans, ReviewEvidence, ReviewVerdict } from "@/app/components/ReviewEvidence";
import PageHero from "@/app/components/PageHero";

/* 料金は単一データソース(services.ts)を参照（公式確認済み・ページ間のズレ防止） */
const S = SERVICES.find((s) => s.id === "bloomee")!;
const RE = findReviewEvidence("bloomee");

/* ─── FAQ Data ─── */
const faqItems = [
  {
    q: "bloomee（ブルーミー）の口コミ・評判は悪いのですか？",
    a: "良い口コミは「ポスト投函で不在でも受け取れる」「花代980円〜で始めやすい」「季節の花が届く」が中心です。一方で、みん評（掲載562件・2026年10月14日確認）などでは「花がしおれていた・同じ花が続く」「最初の4回は解約できず途中解約料がかかる」「解約がわかりにくい」といった厳しい声も多く見られます。4回受け取る前提であれば有力な候補ですが、1〜2回だけ試したい方には適していません。",
  },
  {
    q: "ブルーミーライフ（bloomee）のメリット・デメリットは何ですか？",
    a: "公式情報で確認できるメリットは、お試し・グリーンプランがポストに届き不在でも受け取れること、花代980円/回から始められること、4回目以降は週単位でストップ・再開や隔週への変更ができることです。デメリットは、送料が毎回別にかかること（385円、ベーシックは550円）、最初の4回の受け取りが前提で4回未満の解約は途中解約料がかかること、お試し・グリーンは日時指定ができず花の種類も選べないことです（2026年10月20日 公式サイトで確認）。",
  },
  {
    q: "ブルーミーの花の品質やボリュームについての口コミはどうですか？",
    a: "口コミサイトのみん評（掲載562件・2026年10月14日確認）では、しおれ・同じ花が続くといった品質への不満が多く見られます。一方、複数回受け取った方のレビュー記事では、花持ちは1〜2週間程度で回や季節によって差がある、お試しプラン（公式の表記は4本以上・約18〜25cm）は最初は少なく感じても飾ると寂しくない、という記録が中心です。",
  },
  {
    q: "ブルーミーの悪い口コミで多い内容は何ですか？",
    a: "多いのは、①花の状態のばらつき（しおれ・同じ花が続く。夏場のポスト投函で増える傾向があります）、②最初の4回の受け取りが必要で、4回未満の解約は途中解約料がかかること、③解約・スキップの手続きがわかりにくいこと、の3点です。送料が毎回別にかかるため、「980円」という表記から受ける印象より高いという声もあります。",
  },
  {
    q: "ブルーミーは「ひどい」という口コミは本当ですか？",
    a: "みん評（掲載562件・2026年10月14日確認）では「花がしおれていた」「同じ花が続く」「写真より少ない」「解約がわかりにくい」といった厳しい声が多く、そうした口コミがあるのは事実です。一方、複数回受け取ったレビュー記事では、花持ちは1〜2週間程度で回や季節による差があるという記録が中心です。公式の特定商取引法に基づく表記では、定期便は到着予定日から2週間以内に問い合わせフォームで連絡すれば、不具合があれば返金または代品発送の対象です（2026年10月27日確認）。",
  },
  {
    q: "ブルーミーをやめた人の理由は何ですか？",
    a: "やめた（解約した）人の口コミとしてレビュー記事で紹介されているのは、「花を自分で選べない・好みの花が届かない（4回とも薔薇だったという投稿も）」「送料込みで1,000円近く払うなら近所の花屋で選んで買うほうがよい」「自分で選んだ花のほうが気分が上がる」の3つが中心です（X（旧Twitter）の投稿を引用した記事2件・2026年11月8日確認）。公式では花の種類の指定方法は案内されておらず、4回目以降はプラン変更・隔週・週単位のストップで調整できます。",
  },
  {
    q: "ブルーミーのスキップとストップ（解約）の違いは何ですか？",
    a: "公式のよくある質問では、スキップは特定の週だけお届けを休む機能、ストップは週単位でお届けを停止する手続き（再開も可能）と案内されています。最初の4回を受け取る前に解約・配送停止すると、残りの回数分の商品代金が途中解約料になります（特定商取引法に基づく表記）。スキップ・ストップの締切は公式の表記に記載がないため、マイページの表示をご確認ください（2026年10月27日確認）。",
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
    q: "ブルーミーの値段は税込みですか？",
    a: "公式の特定商取引法に基づく表記では、商品代金は「消費税込み」で表示し、配送料を別に表示すると定められています。980円・2,180円などの花代は税込みの表記で、送料は花代とは別にかかります（2026年11月22日確認）。",
  },
  {
    q: "4回未満で解約するとどうなりますか？",
    a: "公式の特定商取引法に基づく表記では、最初の4回の途中で解約する場合「4回分のうち残回数分の商品代金（税込）」を途中解約料として支払うと定められています。5回目以降は途中解約料なしで解約できます。解約の締切は規約上「当社が定める時点」とされているため、マイページで次回の締切日を確認してください。",
  },
  {
    q: "bloomeeのお花が傷んで届いた場合はどうすればいいですか？",
    a: "公式の特定商取引法に基づく表記では、商品に不良があった場合、定期便は2週間以内に連絡すれば返金または交換の対象になります（単品購入は到着後2日以内）。届いた時点の写真を撮影しておくと、申請を円滑に進められます。",
  },
  {
    q: "bloomeeのお花はポストに届きますか？",
    a: "お試しプランとグリーンプランはポストに半投函の形で届き、水〜金曜日のお届けで日時指定はできません。ベーシックプランは手渡しで、水〜日曜日から日付と時間帯を指定できます（一部エリアは宅配便）。",
  },
  {
    q: "bloomeeはどのくらいの頻度で届きますか？",
    a: "公式サイトでは毎週のお届けが基本で、4回目のお届け以降は隔週に変更できると案内されています。",
  },
  {
    q: "ブルーミーの「体験プラン」「レギュラープラン」はもうないのですか？",
    a: "2026年10月15日に公式サイトで確認したところ、プランはお試しプラン・グリーンプラン・ベーシックプランの3つで、「体験プラン」「レギュラープラン」の表記はありませんでした。インターネット上の古い記事に記載されているこれらは旧プラン名です（2024年3月に体験プランがお試しプランに変わったと説明しているレビュー記事もあります）。料金は現行プランの値で比較してください。",
  },
  {
    q: "旅行などで受け取れない週はどうすればいいですか？",
    a: "公式FAQでは、特定の週だけお届けをスキップできる機能があると案内されています。また決済は配送のある週ごとのため、4回目以降は週単位でお届けのストップ・再開ができます（2026年10月15日確認）。",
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
    a: "2026年12月15日時点の公式キャンペーンページには、新規ユーザー向けの「初回お届け無料クーポン」（有効期限 2026年12月27日23時59分）が掲載されています。登録時に、ページに表示されている合言葉をクーポン欄へ入力する方式です。期限後は内容が変わるため、申し込み前に公式サイトでご確認ください。",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"ホーム\",\"item\":\"https://ohana-delivery.com\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"bloomee（ブルーミー）の評判・口コミ・料金プラン\",\"item\":\"https://ohana-delivery.com/services/bloomee/\"}]}" }} />
      {/* JSONLD_INJECTED_v1 #1 */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"Article\",\"headline\":\"bloomee（ブルーミー）の評判・口コミ・料金プラン\",\"description\":\"bloomee（ブルーミー）の評判・口コミ・料金プランについて、料金・評判・選び方をご説明します。\",\"datePublished\":\"2026-05-23T00:00:00+09:00\",\"dateModified\":\"2026-12-15T00:00:00+09:00\",\"author\":{\"@type\":\"Organization\",\"name\":\"flowerデリ\",\"url\":\"https://ohana-delivery.com/about/\"},\"publisher\":{\"@type\":\"Organization\",\"name\":\"flowerデリ\",\"url\":\"https://ohana-delivery.com\"},\"mainEntityOfPage\":{\"@type\":\"WebPage\",\"@id\":\"https://ohana-delivery.com/services/bloomee/\"}}" }} />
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
              ブルーミー（bloomee）の口コミ・評判とメリット・デメリット<br className="hidden md:block" />
              悪い口コミの傾向・やめた人の理由と値段、サブスクの仕組み
            </h1>
            <div className="text-left text-sm md:text-base text-[#4A4F49] mb-8 max-w-2xl mx-auto leading-relaxed bg-white rounded-md border border-[#DEDAD2] p-4 md:p-5">
              <p className="mb-2"><strong className="text-[#1F2420]">口コミの結論：</strong>良い口コミは「ポストに届くので不在でも受け取れる」「花代980円からで始めやすい」「季節の花が届く」。悪い口コミは「花がしおれていた・同じ花が続く」「最初の4回は途中解約料がかかる」「解約がわかりにくい」が中心です。</p>
              <p className="mb-2"><strong className="text-[#1F2420]">メリット：</strong>ポスト投函（お試し・グリーン）／花代980円〜／4回目以降は週単位でストップ・再開・隔週変更・スキップができる。</p>
              <p className="mb-2"><strong className="text-[#1F2420]">デメリット：</strong>送料が毎回別（お試しは送料込み1回1,365円）／最初の4回は受け取りが前提／日時指定・花の種類の指定ができない（お試し・グリーン）。</p>
              <p className="text-xs text-[#6B6F6A]">口コミはみん評・レビュー記事など出典を明記して要約し、料金・解約条件・品質保証は公式サイト（よくある質問・特定商取引法に基づく表記）で確認した内容です（2026年10月27日確認）。</p>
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
                <caption className="sr-only">ブルーミーのプラン別の値段（2026年11月22日 公式確認）</caption>
                <thead className="bg-[#EDF1EC] text-[#1F2420]">
                  <tr>
                    <th className="px-3 py-2 text-left font-bold">プラン</th>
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
                    ["お試しプラン", "980円＋送料385円", "1,365円", "5,460円", "6,825円", "2,730円", "1,780円＋送料385円"],
                    ["グリーンプラン", "980円＋送料385円", "1,365円", "5,460円", "6,825円", "2,730円", "1,780円＋送料385円"],
                    ["ベーシックプラン", "2,180円＋送料550円", "2,730円", "10,920円", "13,650円", "5,460円", "3,300円＋送料550円"],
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
            <ul className="text-xs text-[#6B6F6A] leading-relaxed space-y-1 mb-2">
              <li>※ 1回あたりの花代・送料・単品購入の値段は、公式トップの料金表の表記です。特定商取引法に基づく表記では、商品代金は「消費税込み」で表示すると定められています。</li>
              <li>※ 月額は当サイトが「送料込みの1回の値段×回数」で計算した目安です。公式の料金は月額ではなく配送ごとの決済で、毎週のお届けは月によって4回の月と5回の月があります。公式の料金表にある「1ヶ月で¥3,200 OFF」（ベーシックは¥4,480）は、単品購入との差額の4回分です。</li>
              <li>※ 隔週への変更は4回目のお花を受け取った後からです。4回未満で解約すると「4回分のうち残回数分の商品代金（消費税込み）」が途中解約料になります。</li>
            </ul>
            <p className="text-xs text-[#6B6F6A] leading-relaxed">
              出典：<a href="https://bloomeelife.com/" target="_blank" rel="noopener noreferrer nofollow" className="underline">bloomee公式サイト（料金表・よくある質問）</a>・<a href="https://bloomeelife.com/contacts/law" target="_blank" rel="noopener noreferrer nofollow" className="underline">特定商取引法に基づく表記</a>（いずれも2026年11月22日確認）。料金は変更される場合があるため、お申し込み前に公式サイトでご確認ください。
            </p>
            <h3 className="text-base font-bold text-[#1F2420] mt-6 mb-2">新規ユーザー向けの初回お届け無料クーポン（2026年12月27日まで）</h3>
            <p className="text-sm text-[#4A4F49] leading-relaxed mb-2">
              公式キャンペーンページには「初回お届け無料クーポン」（有効期限 2026年12月27日23時59分）が掲載され、登録時にクーポン（合言葉）欄へ入力する方式です。対象プランなどの詳しい適用条件は、ページの文字情報では確認できませんでした。継続コースには「最初の4回分のお届け」の約束があるため、割引後の金額と4回の条件を登録画面でご確認ください。
            </p>
            <p className="text-xs text-[#6B6F6A] leading-relaxed">
              出典：<a href="https://bloomeelife.com/lp_series/campaign/new2020" target="_blank" rel="noopener noreferrer nofollow" className="underline">bloomee公式 新規ユーザー向けキャンペーン</a>・<a href="https://bloomeelife.com/" target="_blank" rel="noopener noreferrer nofollow" className="underline">よくある質問</a>（2026年12月15日確認）。
            </p>
            <p className="text-xs text-[#6B6F6A] leading-relaxed mt-4">
              ブルーミーと他社（medelu・AND PLANTS・hanameku など）の値段を送料込みの総額・1本あたりの単価で並べた比較は、<a href="/compare/ryokin/" className="text-[#2F5B43] underline">花の定期便 料金比較表</a>にまとめています。
            </p>
          </div>
        </section>

        {/* ─── Table of Contents ─── */}
        <section className="bg-white py-8 border-b border-[#DEDAD2]">
          <div className="max-w-3xl mx-auto px-4">
            <div className="bg-[#F6F4EF] rounded-md p-5 md:p-6">
              <p className="text-sm font-bold text-[#1F2420] mb-3">本ページの内容</p>
              <nav>
                <ol className="text-sm text-[#4A4F49] space-y-2">
                  <li><a href="#price" className="hover:text-[#2F5B43] transition-colors">1. ブルーミーの値段（プラン別・送料込み・月額）</a></li>
                  <li><a href="#reviews" className="hover:text-[#2F5B43] transition-colors">2. ブルーミーの口コミ・評判・利用者の感想（出典付き）</a></li>
                  <li><a href="#review-sources" className="hover:text-[#2F5B43] transition-colors">3. 口コミの出典ごとの件数・評価の内訳</a></li>
                  <li><a href="#bad-reviews" className="hover:text-[#2F5B43] transition-colors">4. 悪い口コミの傾向と公式の対応</a></li>
                  <li><a href="#quit-reasons" className="hover:text-[#2F5B43] transition-colors">5. やめた人（解約した人）の口コミと理由</a></li>
                  <li><a href="#flower-reviews" className="hover:text-[#2F5B43] transition-colors">6. ブルーミーの花の口コミ（品質・ボリュームの記録と掲載先）</a></li>
                  <li><a href="#overview" className="hover:text-[#2F5B43] transition-colors">7. bloomeeのサービス概要</a></li>
                  <li><a href="#pricing" className="hover:text-[#2F5B43] transition-colors">8. 料金プラン・送料（公式確認）</a></li>
                  <li><a href="#subscription" className="hover:text-[#2F5B43] transition-colors">9. ブルーミーのサブスクの仕組み（スキップ・ストップ・解約・決済）</a></li>
                  <li><a href="#merit-demerit" className="hover:text-[#2F5B43] transition-colors">10. ブルーミーライフ（bloomee）のメリット・デメリット（公式情報で整理）</a></li>
                  <li><a href="#pros" className="hover:text-[#2F5B43] transition-colors">11. メリット（良い評判の理由）</a></li>
                  <li><a href="#cons" className="hover:text-[#2F5B43] transition-colors">12. デメリット（悪い評判の理由）</a></li>
                  <li><a href="#recommend" className="hover:text-[#2F5B43] transition-colors">13. おすすめできる方・おすすめできない方</a></li>
                  <li><a href="#comparison" className="hover:text-[#2F5B43] transition-colors">14. 競合サービスとの比較</a></li>
                  <li><a href="#how-to-start" className="hover:text-[#2F5B43] transition-colors">15. bloomeeの始め方</a></li>
                  <li><a href="#faq" className="hover:text-[#2F5B43] transition-colors">16. よくある質問</a></li>
                  <li><a href="#cancellation" className="hover:text-[#2F5B43] transition-colors">17. 解約・お届けストップの手順</a></li>
                </ol>
              </nav>
            </div>
          </div>
        </section>

        {/* ─── User Reviews ─── */}
        <section id="reviews" className="py-12 md:py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <ReviewEvidence d={RE} s={S} />
          </div>
        </section>


        {/* ─── Review sources breakdown (2026-10-27) ─── */}
        <section id="review-sources" className="py-12 md:py-16 bg-[#F6F4EF]">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-6 pb-3 border-b-2 border-[#2F5B43]">
              ブルーミーの口コミの出典ごとの件数・評価の内訳
            </h2>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-4">
              「ブルーミー 口コミ」で上位に出る口コミサイト・レビュー記事を、口コミの集め方・件数・評価の示し方ごとに整理しました。件数がもっとも多いのはみん評（掲載562件）で、厳しい声が中心です。レビュー記事の多くは筆者本人の利用記録とSNS投稿の引用で、口コミの総件数や星の内訳は示されていません。
            </p>
            <div className="table-wrapper overflow-x-auto rounded-md border border-[#DEDAD2] bg-white mb-4">
              <table className="w-full text-sm text-[#3F443E]">
                <caption className="sr-only">ブルーミーの口コミの出典ごとの件数・評価の内訳（2026年10月27日確認）</caption>
                <thead className="bg-[#EDF1EC] text-[#1F2420]">
                  <tr>
                    <th className="px-3 py-2 text-left font-bold">出典</th>
                    <th className="px-3 py-2 text-left font-bold">口コミの集め方</th>
                    <th className="px-3 py-2 text-left font-bold">件数・評価の内訳</th>
                    <th className="px-3 py-2 text-left font-bold">多い内容</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: "みん評「ブルーミーライフ」", url: "https://minhyo.jp/bloomeelife", how: "利用者が投稿する口コミサイト", count: "掲載562件（2026年10月14日確認）。平均点・星ごとの件数は取得できませんでした（10月27日は閲覧制限で再取得できず）", body: "しおれ・同じ花が続く・写真よりボリュームが少ない・解約や問い合わせ対応への不満が中心。届いた花がきれいだったという高評価もあります" },
                    { name: "花と私。（hanatowatashi.com）", url: "https://hanatowatashi.com/bloomee/", how: "X・Instagramの投稿の引用＋筆者の1年以上の利用記録", count: "口コミの総件数・星の内訳の記載なし。別途、花のサブスク利用経験者100人へのアンケート（クラウドワークス・調査時期の記載なし）で「58%がブルーミーを利用したことがある」と掲載", body: "良い声はポスト投函・おしゃれな組み合わせ、悪い声は「しょぼい」・同じ花（カーネーション・ガーベラ）・しおれ" },
                    { name: "サブスクプラス（e-reikinet.jp）", url: "https://e-reikinet.jp/bloomee/", how: "Xの投稿の引用＋サイトが集めた利用者の声", count: "良い口コミ5件（星4.5〜5）・悪い口コミ5件（星1〜2.5）を抜粋して掲載。総件数の記載なし（記事の日付は2023年9月26日）", body: "手軽さ・季節の花が好評、花の状態・本数への不満" },
                    { name: "サブスクスタイル（subsc-style.jp）", url: "https://subsc-style.jp/bloomee-kuchikomi/", how: "筆者の5回分の利用記録（2021年・写真付き）", count: "外部の口コミの件数・評価点の記載なし（2026年10月18日更新）", body: "同じ種類の花が続く回がある、送料込みでは1回1,365円" },
                    { name: "楽天市場「お花ギフト ブルーミー（bloomee）」ショップレビュー", url: "https://review.rakuten.co.jp/shop/4/413515_413515/2.0/", how: "楽天市場の店舗で購入した人が投稿するショップレビュー", count: "総合4.74・8,490件（2026年11月20日確認）。花束・アレンジメントのギフトや観葉植物の購入者の評価で、ポストに届く定期便（サブスク）だけの評価ではありません", body: "梱包の丁寧さ・発送の早さ・アレンジの見た目を評価する声が中心（11月の新着レビューで確認）" },
                    { name: "bloomee公式「ご利用者様の声」", url: "https://bloomeelife.com/", how: "事業者が選んで掲載", count: "件数・評価点の記載なし", body: "好意的な声のみ（事業者の選定のため、評価の判断材料にはしていません）" },
                  ].map((r) => (
                    <tr key={r.name} className="border-t border-[#EEE] align-top">
                      <td className="px-3 py-2 whitespace-nowrap"><a href={r.url} target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">{r.name}</a></td>
                      <td className="px-3 py-2">{r.how}</td>
                      <td className="px-3 py-2">{r.count}</td>
                      <td className="px-3 py-2">{r.body}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#6B6F6A] leading-relaxed">
              ※ 各サイトの表示は2026年10月27日に確認しました（みん評の件数のみ10月14日、楽天市場のショップレビューは11月20日）。楽天市場の評価はギフト商品を含む店舗全体の値のため、定期便の口コミとは分けて読んでください。みん評は、厳しい意見が集まりやすいことをサイト自身が注記しています。アンケートの数値は各サイトの独自調査で、当サイトの調査ではありません。当サイトでは、体験談の創作や独自の星評価の掲載は行っていません。
            </p>
          </div>
        </section>

        {/* ─── Bad reviews vs official policy (2026-10-27) ─── */}
        <section id="bad-reviews" className="py-12 md:py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-6 pb-3 border-b-2 border-[#2F5B43]">
              ブルーミーの悪い口コミ（ひどい・しょぼい）の傾向と公式の対応
            </h2>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-4">
              「ひどい」「しょぼい」といった悪い口コミの多くは、花の状態・花の種類・ボリューム・途中解約料・解約手続きの5つに分かれます。それぞれについて、公式サイトのよくある質問・特定商取引法に基づく表記に書かれている対応を並べました。悪い口コミに対する公式の個別の回答は確認できませんでした。
            </p>
            <div className="table-wrapper overflow-x-auto rounded-md border border-[#E3D3C8] bg-white mb-4">
              <table className="w-full text-sm text-[#3F443E]">
                <caption className="sr-only">ブルーミーの悪い口コミと公式の対応（2026年10月27日確認）</caption>
                <thead className="bg-[#F7F1EC] text-[#1F2420]">
                  <tr>
                    <th className="px-3 py-2 text-left font-bold">悪い口コミの傾向</th>
                    <th className="px-3 py-2 text-left font-bold">公式の記載・対応</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["花がしおれていた・傷んでいた", "定期便は商品到着予定日から2週間以内に問い合わせフォームで連絡すると、不具合がある場合は返金または代品発送（同じ・類似の商品が手配できない場合は返金）。単品購入は到着日の翌々日まで。配送業者の保管期限（初回お届け日から3日間）内に受け取らなかった場合は対象外（特定商取引法に基づく表記）"],
                    ["同じ花が続く・花を選べない", "花の組み合わせ・色味はおまかせで、季節に合わせたアレンジが届くと案内。花の種類を指定する方法は公式に記載なし（よくある質問）"],
                    ["写真より少ない・しょぼい", "サイズの目安はお試し・グリーンが約18〜25cm、ベーシックが約25〜30cm。プランは登録後にマイページから変更でき、変更できる時期は出荷状況・キャンペーンの適用状況による（よくある質問）"],
                    ["4回縛り・途中解約料がかかる", "契約成立から4回分を受け取る前に解約・配送停止すると、残りの回数分の商品代金（税込）が「お試し途中解約料」。注文完了後のキャンセルは原則不可（特定商取引法に基づく表記）。5回目以降は週単位でいつでも停止・再開できる（よくある質問）"],
                    ["解約がわかりにくい・問い合わせの返事が遅い", "解約は「当社が定める方法」で申し出ると規定され、具体的な手順は公式の表記に記載なし。問い合わせは問い合わせフォームのみで受け付け（特定商取引法に基づく表記）"],
                    ["ポストで潰れていた", "ポストへは半投函で、目安は投函口が縦4.5cm×横16cm・奥行15cm。一部エリアは宅配便。ベーシックは手渡しで日時指定ができる（よくある質問）"],
                    ["送料込みだと高い", "花代とは別に送料（お試し・グリーン385円、ベーシック550円）。お試しは送料込みで1回1,365円（公式料金表）"],
                  ].map(([k, v]) => (
                    <tr key={k} className="border-t border-[#EEE] align-top">
                      <td className="px-3 py-2 font-medium text-[#1F2420]">{k}</td>
                      <td className="px-3 py-2">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#6B6F6A] leading-relaxed">
              出典：<a href="https://bloomeelife.com/" target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">bloomee公式サイト（よくある質問・料金表）</a>・<a href="https://bloomeelife.com/contacts/law" target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">特定商取引法に基づく表記</a>（いずれも2026年10月27日確認）。レビュー記事（<a href="https://hanatowatashi.com/bloomee/" target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">花と私。</a>）では、マイページから花の状態がわかる写真を添えて申請し「再送」か「次回分無料」を選べる品質保証制度として紹介されています（公式の表記は「返金または代品発送」）。届いた時点で写真を残しておくと申請しやすくなります。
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
                    ["花を自分で選べない・好みの花が届かない（4回とも薔薇が届いたという投稿）", "A（2021年5月の投稿）・B", "花の組み合わせ・色味はおまかせ。種類を指定する方法は公式に記載なし"],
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
              お試しプランの公式のサイズ目安は約18〜25cm（ベーシックは約25〜30cm）で、花の組み合わせ・色味はおまかせです（2026年10月20日 公式FAQで確認）。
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
                    { name: "みん評「ブルーミーライフ」", url: "https://minhyo.jp/bloomeelife", count: "掲載562件（2026年10月14日確認。平均点は取得できませんでした）", body: "個別の口コミには、しおれ・同じ花が続くといった品質への不満と、解約・問い合わせ対応への不満が多く見られます。" },
                    { name: "かおりハピネス", url: "https://kaori-happiness.jp/bloomee-review/", count: "お試しプラン4回（2022年9月）", body: "各回3種類の花材。花持ちは1週間〜10日程度で、1週間もたずに傷み始めた種類もあった。" },
                    { name: "Nana's Petunia", url: "https://nanas-petunia.com/bloomee_review/", count: "お試しプラン4回（2026年3月時点の情報）", body: "4回とも4本。保水ジェル付きで傷みなく届き、約3週間もった回もあった。" },
                    { name: "サブスクスタイル", url: "https://subsc-style.jp/bloomee-kuchikomi/", count: "5回（2021年・旧プランを含む）", body: "届いた花は4〜7種類。3〜4日目で元気がなくなった回と、約2週間飾れた回があった。" },
                    { name: "メモノテ", url: "https://memo-note.jp/bloomee/", count: "1年間", body: "花持ちは夏場で約1週間、冬場で約2週間。届いた当日の連絡で1回分が無料になった。" },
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
              ※ レビュー記事は各筆者個人の記録の要約で、時期・地域・季節によって変わります（各記事は2026年10月14日〜20日に確認）。口コミサイトの件数は確認日時点の表示です。公式サイトにも「ご利用者様の声」が掲載されていますが、事業者が選んで掲載したものです。当サイトでは、体験談の創作や独自の星評価の掲載は行っていません。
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

        {/* ─── Pricing Table ─── */}
        <section id="pricing" className="py-12 md:py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-6 pb-3 border-b-2 border-[#2F5B43]">
              bloomeeの料金プランと送料
            </h2>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-6">
              公式サイトの料金表（継続コース）は、お試しプラン・グリーンプランが花代980円＋送料385円、ベーシックプランが花代2,180円＋送料550円です。
              「980円」は花代のみの表記であるため、送料を含めた金額で比較することが重要です。
            </p>
            <OfficialPlans s={S} />
            <div className="bg-[#F6F4EF] rounded-md border border-[#E8DFD5] p-5 mt-6">
              <h3 className="text-sm font-bold text-[#1F2420] mb-3">送料込みの金額と最初の4回の総額</h3>
              <ul className="text-sm text-[#4A4F49] space-y-2">
                <li>・お試し／グリーン：980円＋送料385円＝<strong>1,365円/回</strong>（4回で5,460円）</li>
                <li>・ベーシック：2,180円＋送料550円＝<strong>2,730円/回</strong>（4回で10,920円）</li>
                <li>・4回未満で解約すると「4回分のうち残回数分の商品代金（税込）」が途中解約料になります（公式・特定商取引法に基づく表記）。</li>
              </ul>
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
              ブルーミーは月額制ではなく、お届けのある週ごとに決済される花の定期便です。最初の4回は毎週届き、4回目を受け取った後は隔週への変更や週単位のストップ・再開ができます。以下は2026年11月22日に公式サイト（よくある質問・料金表・特定商取引法に基づく表記）で確認した内容です。
            </p>
            <div className="table-wrapper overflow-x-auto rounded-md border border-[#DEDAD2] bg-white mb-4">
              <table className="w-full text-sm text-[#3F443E]">
                <caption className="sr-only">ブルーミーのサブスクの仕組み（2026年11月22日 公式確認）</caption>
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
                    ["スキップ", "特定の週だけお届けをスキップする機能がある（よくある質問）。スキップの締切は公式の表記に記載なし"],
                    ["決済のタイミング", "月額ではなく配送のある週ごと。定期便は商品を出荷した週の金曜日に請求（クレジットカードはカード会社の決済日）"],
                    ["解約・お届けストップ", "解約または配送停止を申し出るまで継続。4回分を受け取る前の解約・停止は、残りの回数分の商品代金（税込）が途中解約料。申し出は「当社が定める方法」で、手順・締切は公式の表記に記載なし"],
                    ["プラン変更", "登録後にマイページから変更できる。変更できる時期は出荷状況・キャンペーンの適用状況による"],
                    ["単品購入", "継続コースとは別に1回だけ購入できる（お試し・グリーン1,780円＋送料385円、ベーシック3,300円＋送料550円）。4回の条件なし"],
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
              出典：<a href="https://bloomeelife.com/" target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">bloomee公式サイト（よくある質問・料金表）</a>・<a href="https://bloomeelife.com/contacts/law" target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">特定商取引法に基づく表記</a>（いずれも2026年11月22日確認）。スキップ・ストップの締切は公式の表記に記載がないため、マイページに表示される次回分の締切をご確認ください。レビュー記事（<a href="https://hanatowatashi.com/bloomee/" target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">花と私。</a>・2026年6月15日更新）では「お届けの前の週の金曜日まで」と紹介されています。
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
              以下は、2026年10月20日に公式サイト（トップページのよくある質問・特定商取引法に基づく表記）で確認した内容だけを項目ごとに整理したものです。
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
                    ["品質の保証", "定期便は到着予定日から2週間以内に問い合わせフォームで連絡し、不具合が認められれば返金または代品発送", "問い合わせフォームからの申請が必要で、期限を過ぎると対象外"],
                    ["支払い方法", "クレジットカード（VISA・Mastercard・JCB・American Express・ダイナースクラブ）またはAmazon Payで支払える（特定商取引法に基づく表記）", "銀行振込・コンビニ払い・キャリア決済・電子マネー・デビットカードは使えない（PayPayは定期購入では使えない）。公式FAQのカードブランドにはダイナースクラブの記載がない"],
                    ["お届けエリア", "本州・北海道・四国・九州・沖縄本島に届く", "離島は対象外"],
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
              出典：<a href="https://bloomeelife.com/" target="_blank" rel="noopener noreferrer nofollow" className="underline">bloomee公式サイト（よくある質問）</a>・<a href="https://bloomeelife.com/contacts/law" target="_blank" rel="noopener noreferrer nofollow" className="underline">特定商取引法に基づく表記</a>（いずれも2026年10月20日確認）。料金は公式の料金表（継続コース）の値です。口コミで多い評価・不満は、次の「メリット（良い評判の理由）」「デメリット（悪い評判の理由）」でご説明します。
            </p>
          </div>
        </section>

        {/* ─── Pros Section ─── */}
        <section id="pros" className="py-12 md:py-16 bg-[#F6F4EF]">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-6 pb-3 border-b-2 border-[#2F5B43]">
              bloomeeのメリット（良い評判の理由）
            </h2>
            <div className="space-y-5">
              {[
                {
                  title: "ポスト投函で不在でも受け取れる",
                  text: "お試しプランとグリーンプランはポストに半投函の形で届くため、仕事で帰宅が遅い方や一人暮らしの方でも受け取りの手間がかかりません。口コミで最も多く挙げられている利点です。",
                },
                {
                  title: "花代980円〜で始めやすい",
                  text: "お試しプランは花代980円（送料385円別）です。花瓶一つに飾れる小ぶりの花束のため、花を飾る習慣がない方の最初の一歩として選ばれています。",
                },
                {
                  title: "季節の花に出会える",
                  text: "市場で仕入れた季節の花が届くため、自分では選ばない花に出会えるという声が多く見られます。",
                },
                {
                  title: "不良品は返金・交換の対象になる",
                  text: "公式の特定商取引法に基づく表記では、定期便は2週間以内に連絡すれば不良品の返金または交換の対象になります。届いた時点で写真を撮影しておくことをおすすめします。",
                },
              ].map((item, i) => (
                <div key={i} className="bg-[#EDF1EC] rounded-md p-5">
                  <div className="flex items-start gap-3">
                    <span className="bg-[#2F5B43] text-white text-xs font-bold rounded-md w-6 h-6 flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-[#1F2420] mb-2">{item.title}</h3>
                      <p className="text-sm text-[#4A4F49] leading-relaxed">{item.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Cons Section ─── */}
        <section id="cons" className="py-12 md:py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-6 pb-3 border-b-2 border-[#E3D3C8]">
              bloomeeのデメリット（悪い評判の理由）
            </h2>
            <div className="space-y-5">
              {[
                {
                  title: "最初の4回は解約できない（途中解約料あり）",
                  text: "最初の4回は受け取りが必要で、途中で解約すると「4回分のうち残回数分の商品代金（税込）」を支払う決まりです。お試しプランの場合、送料込みで総額5,460円を支払う前提でお申し込みください。",
                },
                {
                  title: "送料が毎回別にかかる",
                  text: "花代とは別に送料が毎回かかります（お試し・グリーン385円、ベーシック550円）。送料込みのmedelu（748円〜）などと比べると、負担額は大きくなります。",
                },
                {
                  title: "花の状態・種類にばらつきがある",
                  text: "口コミサイトでは「しおれていた」「同じ花が続く」という声が多く見られます。とくに夏場はポスト内の暑さで傷みやすいため、届いたら早めに取り出して水に挿してください。",
                },
                {
                  title: "本数が少なく感じる場合がある",
                  text: "お試しプランは4本以上・約18〜25cmの小ぶりの花束です。テーブルを華やかに飾りたい方は、8本以上のベーシックプランや、ボリュームのある他社サービスもあわせてご検討ください。",
                },
              ].map((item, i) => (
                <div key={i} className="bg-[#F7F1EC] rounded-md p-5 border border-[#E3D3C8]">
                  <div className="flex items-start gap-3">
                    <span className="bg-[#D9BFB1] text-white text-xs font-bold rounded-md w-6 h-6 flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-[#1F2420] mb-2">{item.title}</h3>
                      <p className="text-sm text-[#4A4F49] leading-relaxed">{item.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Recommendation Section ─── */}
        <section id="recommend" className="py-12 md:py-16 bg-[#F6F4EF]">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-6 pb-3 border-b-2 border-[#2F5B43]">
              bloomeeをおすすめできる方・おすすめできない方
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* おすすめの人 */}
              <div className="bg-white rounded-md p-5 border border-[#DEDAD2]">
                <h3 className="text-base font-bold text-[#2F5B43] mb-4 flex items-center gap-2">
                  <span className="w-7 h-7 rounded-md bg-[#EDF1EC] flex items-center justify-center text-sm">
                    ○
                  </span>
                  おすすめできる方
                </h3>
                <ul className="text-sm text-[#4A4F49] space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-[#2F5B43] mt-1 shrink-0">--</span>
                    <span>お花のサブスクを初めて利用する方</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#2F5B43] mt-1 shrink-0">--</span>
                    <span>日中不在が多く、ポスト投函で受け取りたい方</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#2F5B43] mt-1 shrink-0">--</span>
                    <span>手軽に少額からお花を楽しみたい方</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#2F5B43] mt-1 shrink-0">--</span>
                    <span>品質保証のある安心なサービスを選びたい方</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#2F5B43] mt-1 shrink-0">--</span>
                    <span>SNSにお花の写真を投稿したい方</span>
                  </li>
                </ul>
              </div>

              {/* おすすめしない人 */}
              <div className="bg-white rounded-md p-5 border border-[#DEDAD2]">
                <h3 className="text-base font-bold text-[#D9BFB1] mb-4 flex items-center gap-2">
                  <span className="w-7 h-7 rounded-md bg-[#F7F1EC] flex items-center justify-center text-sm">
                    x
                  </span>
                  おすすめできない方
                </h3>
                <ul className="text-sm text-[#4A4F49] space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-[#D9BFB1] mt-1 shrink-0">--</span>
                    <span>ボリュームのある豪華なお花が欲しい方</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#D9BFB1] mt-1 shrink-0">--</span>
                    <span>送料を含めた費用対効果を最も重視する方</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#D9BFB1] mt-1 shrink-0">--</span>
                    <span>継続回数の条件なしで気軽に試したい方</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#D9BFB1] mt-1 shrink-0">--</span>
                    <span>お花の種類やスタイルを自分で選びたい方</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#D9BFB1] mt-1 shrink-0">--</span>
                    <span>シックな雰囲気の花が好みの方、自分で花を組み合わせたい方（3年半利用した方の<a href="https://gfgreenblog.com/bloomee/osusume-can-not/" target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">レビュー記事</a>の見解・2026年12月3日確認）</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Comparison Section ─── */}
        <CompareSection s={S} all={SERVICES} note="ブルーミーは「花代＋送料」の料金体系で、最初の4回の受け取りが条件です。送料込みで最低回数の記載がないサービスと比較する場合はmedelu（748円〜）やハナメク（1,210円〜）、本数と宅配を重視する場合はAND PLANTS（1,980円〜）も候補になります。ブルーミーはポスト投函型の代表的なサービスで、届いた花の実例をSNSやレビューで事前に確認しやすい点が強みです。" />

        {/* ─── How to Sign Up ─── */}
        <section id="how-to-start" className="py-12 md:py-16 bg-[#F6F4EF]">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-6 pb-3 border-b-2 border-[#2F5B43]">
              bloomeeの始め方（申し込み手順）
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
              bloomeeに関するよくある質問
            </h2>
            <div className="space-y-3">
              {faqItems.map((item, i) => (
                <div key={i} className="border border-[#DEDAD2] rounded-md overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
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
                  {openFaq === i && (
                    <div className="px-5 py-4 bg-white">
                      <p className="text-sm text-[#4A4F49] leading-relaxed">
                        A. {item.a}
                      </p>
                    </div>
                  )}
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
              <h3 className="text-sm font-bold text-[#1F2420] mb-2">公式の条件（2026年10月27日確認）</h3>
              <ul className="text-sm text-[#4A4F49] leading-relaxed space-y-1.5">
                <li>・定期便は、解約または配送停止を申し出るまで継続します。</li>
                <li>・4回分を受け取る前に解約・配送停止すると、残りの回数分の商品代金（税込）が途中解約料になります。5回目以降は週単位でいつでも停止・再開できます。</li>
                <li>・申し出は「当社が定める方法」と規定されており、公式の表記には具体的な手順・締切の記載がありません。問い合わせは問い合わせフォームのみで受け付けています。</li>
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
                出典：<a href="https://hanatowatashi.com/bloomee/" target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">花と私。「ブルーミーの口コミ・評判まとめ」</a>（2026年6月15日更新・10月27日確認）。同記事では、アカウントの削除はマイページではできず問い合わせフォームから依頼すること、次の注文は土曜日に確定するため金曜日までに手続きすることが案内されています。画面の名称・締切は変わる場合があるため、マイページの表示をご確認ください。
              </p>
            </div>
            <p className="text-xs text-[#6B6F6A]">
              出典：<a href="https://bloomeelife.com/" target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">bloomee公式サイト（よくある質問）</a>・<a href="https://bloomeelife.com/contacts/law" target="_blank" rel="noopener noreferrer nofollow" className="text-[#2F5B43] underline">特定商取引法に基づく表記</a>。詳しくは<a href="/service-guides/bloomee-kaiyaku/" className="text-[#2F5B43] underline">bloomeeの解約方法</a>もご覧ください。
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
              <a href="/terms-of-service" className="hover:text-white transition-colors">利用規約</a>
              <a href="/privacy-policy" className="hover:text-white transition-colors">プライバシーポリシー</a>
              <a href="/content-policy" className="hover:text-white transition-colors">記事の制作ポリシー</a>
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
