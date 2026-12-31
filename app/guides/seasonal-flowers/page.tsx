"use client";

import { useState } from "react";
import Header from "@/app/components/Header";
import PageHero from "@/app/components/PageHero";

/* ─── FAQ Data ─── */
const faqItems = [
  {
    q: "花のサブスクでは季節に合ったお花が届きますか？",
    a: "はい、多くの花のサブスクでは、その時期に旬を迎える季節の花を中心にアレンジして届けています。フローリストが市場で仕入れた旬の花を選ぶため、ご自身では選ばない季節の花に触れる機会にもなります。",
  },
  {
    q: "届く花の種類を事前に知ることはできますか？",
    a: "多くのサービスでは、届くまで花の種類がわからない「お任せ」形式が基本です。届いた花の名前は、bloomeeはマイページの「最新のお届け」、medeluは箱のシール・QRコード（Miniを除く）やマイページで確認できます。HitoHanaは次回以降のお届け予定の花をお届け予定日の約1週間前にメールで知らせます（いずれも2026年10月30日公式確認）。届いた花の名前を知ることで、季節の花への理解も深まります。",
  },
  {
    q: "夏場に花のサブスクを利用しても大丈夫ですか？",
    a: "夏場でも利用可能ですが、鮮度の管理には注意が必要です。多くのサービスでは、クール便への対応や保水ゼリーの使用など、夏場の配送対策を行っています。届いたらすぐに水揚げし、直射日光を避けた涼しい場所に飾ってください。hanamekuの公式コラムでは、暑さが厳しい夏の切り花の日持ちの目安を3〜5日としています（2026年12月8日確認）。エアコンの風が直接当たる場所は避けてください。",
  },
  {
    q: "季節の花を長持ちさせるコツはありますか？",
    a: "基本は毎日の水替えと茎の切り戻し（水切り）です。春の花は涼しい場所に飾り、夏場は水が腐りやすいのでこまめに水を替えます（日比谷花壇）。秋冬の花は比較的日持ちしますが、暖房の風が直接当たる場所は避けてください。付属の延命剤を使用し、傷んだ花びらや葉はこまめに取り除くことも大切です。",
  },
  {
    q: "花のサブスクは季節によって届く本数が変わりますか？",
    a: "基本的に、プランごとの本数は季節によって変わりません。ただし、花の種類によって見た目の量感は異なります。たとえば夏のひまわりは1本でも存在感がありますが、冬の小花は数本でも控えめな印象になります。サービスによっては、季節に応じてグリーンや枝物を加えて量感を調整する場合もあります。",
  },
  {
    q: "花のサブスクで届く花は自分で選べますか？",
    a: "基本的にはフローリストのおまかせです。AND PLANTSの定期便も、色の指定や花材の選択はフローリストのおまかせです（2026年10月28日公式確認）。季節の花を楽しむという観点では、フローリストに任せることで、ご自身では選ばない花に触れられる点がサブスクの特長です。",
  },
  {
    q: "季節ごとにサブスクのプランを変更できますか？",
    a: "はい、多くのサービスでプラン変更や配送頻度の変更が可能です。たとえば、夏場は隔週配送にするなど、季節に合わせた調整ができます。月1回のお届けを選べるかはサービスによって異なり、bloomee・medeluは毎週か隔週、hanamekuのセルフアレンジプランは月1回・14日ごとです（2026年10月30日公式確認）。スキップ機能を使えば、旅行や帰省で不在の週は配送を止めることも可能です。",
  },
  {
    q: "花のサブスクは何月に始めるのがおすすめですか？",
    a: "どの月から始めても季節の花を楽しめますが、当サイトでは特に3月と10月をおすすめします。3月は春の花の種類が多く、華やかなアレンジが届きやすい時期です。10月は秋の花が充実し、気温が下がって花が長持ちしやすくなります。なお、サブスクは希望する時期にいつでも始められます。",
  },
];

/* ─── Monthly Flower Data ─── */
const monthlyData = [
  {
    month: 1,
    label: "1月",
    season: "winter",
    flowers: ["バラ", "スイートピー", "ラナンキュラス", "アネモネ"],
    tip: "暖房の風が当たらない場所に飾ります（日比谷花壇・2026年12月6日確認）。茎が短い花は、グラスや小瓶に生けるとまとまりよく飾れます。",
    recommend: "medeluやbloomeeは季節の花を毎週または隔週で届けます。bloomeeは北海道への冬季の配送を一時停止する期間があります（2026年10月30日公式確認）。",
  },
  {
    month: 2,
    label: "2月",
    season: "winter",
    flowers: ["チューリップ", "ラナンキュラス", "ユーカリ", "カーネーション"],
    tip: "チューリップは暖かい部屋で茎が伸びる特性があるため、涼しい玄関先に飾ると長持ちします。バレンタインの時期は赤やピンクの花が多く出回ります。",
    recommend: "春の花をいち早く楽しめる時期です。AND PLANTSでは、フローリストがアレンジした季節感のあるブーケが届きます。",
  },
  {
    month: 3,
    label: "3月",
    season: "spring",
    flowers: ["チューリップ", "ラナンキュラス", "スイートピー", "フリージア"],
    tip: "春の花は繊細なものが多いため、直射日光は避けてください。スイートピーは甘い香りが特長のため、リビングや寝室に飾ることをおすすめします。",
    recommend: "チューリップやスイートピーなど、春の花が届く時期です。初めての方が利用を始める月としておすすめします。",
  },
  {
    month: 4,
    label: "4月",
    season: "spring",
    flowers: ["バラ", "ガーベラ", "カーネーション", "スターチス"],
    tip: "気温が上がり始めるため、水替えは毎日行ってください。茎にぬめりがある場合は水切りを行います。水の量は花の種類によって異なり、日比谷花壇はガーベラを浅水、バラを深水としています（2026年12月3日確認）。",
    recommend: "medeluであれば748円（送料込み）から始められます。",
  },
  {
    month: 5,
    label: "5月",
    season: "spring",
    flowers: ["バラ", "シャクヤク", "カーネーション", "トルコキキョウ"],
    tip: "母の日のカーネーションに加え、シャクヤクが旬を迎える月です。シャクヤクはつぼみの状態で届くことが多く、日ごとに開いていく様子を楽しめます。",
    recommend: "母の日のギフトにも利用できます。bloomeeは、お届け先の入力画面で「プレゼントとして送る」を選ぶと、送り主の名前を登録して相手の住所に届けられます（2026年10月30日公式確認）。",
  },
  {
    month: 6,
    label: "6月",
    season: "summer",
    flowers: ["アジサイ", "ユリ", "トルコキキョウ", "ヒペリカム"],
    tip: "梅雨の湿気で花が傷みやすい時期です。風通しのよい場所に飾り、水はこまめに替えてください。アジサイはドライフラワーにもしやすい花です。",
    recommend: "梅雨で外出が減る時期は、室内に花を飾ることで気分転換になります。配送頻度を隔週にして鮮度を保つことをおすすめします。",
  },
  {
    month: 7,
    label: "7月",
    season: "summer",
    flowers: ["ひまわり", "ユリ", "トルコキキョウ", "グラジオラス"],
    tip: "盛夏は花の日持ちが短くなります。水をこまめに替え、付属の延命剤があれば使い、エアコンの風が直接当たらない涼しい場所に飾ります。ひまわりは1本でも十分な存在感があります。",
    recommend: "夏の鮮度対策を確認してから選ぶことをおすすめします。AND PLANTSは夏季（6月〜9月）は生花をクール便で送ると案内しており、定期便のクール便オプションは1回550円です（2026年10月28日公式確認）。",
  },
  {
    month: 8,
    label: "8月",
    season: "summer",
    flowers: ["ひまわり", "トルコキキョウ", "クルクマ", "アンスリウム"],
    tip: "気温が高く、花の日持ちが短くなりやすい月です。届いたらすぐに箱から出し、茎を切り戻して水に生けてください。",
    recommend: "旅行や帰省で不在になる場合は、スキップ機能をご活用ください。medeluやhanamekuはスキップの手続きが可能です。",
  },
  {
    month: 9,
    label: "9月",
    season: "autumn",
    flowers: ["リンドウ", "ケイトウ", "コスモス", "ワレモコウ"],
    tip: "秋の花は落ち着いた色合いが特徴です。和の雰囲気で飾る場合は、陶器の花瓶に生けると季節感が増します。残暑の時期は、夏と同じように水をこまめに替えます。",
    recommend: "夏の間にお届けを休んでいた場合は、気温が落ち着いてから再開する方法もあります。",
  },
  {
    month: 10,
    label: "10月",
    season: "autumn",
    flowers: ["ダリア", "コスモス", "バラ", "スプレーマム"],
    tip: "ダリアは花弁が多く華やかな印象で、秋のアレンジの中心となる花です。茎が柔らかいため丁寧に扱い、水はこまめに替えてください。ハロウィンの配色のアレンジも楽しめます。",
    recommend: "秋バラも出回り、花の種類が豊富な時期です。花を好む方への贈り物としてサブスクを始めるのにも適した月です。",
  },
  {
    month: 11,
    label: "11月",
    season: "autumn",
    flowers: ["ダリア", "ケイトウ", "ユーカリ", "紅葉の枝物"],
    tip: "紅葉した枝物やユーカリなどのグリーンが引き立つ季節です。枝物は花瓶で高さを出して飾ると、空間が引き締まります。ドライフラワーにしやすい花材が増えるのも秋の特徴です。",
    recommend: "クリスマスに向けて花のある暮らしを始めるのに適した時期です。hanamekuは月1回から始められます。",
  },
  {
    month: 12,
    label: "12月",
    season: "winter",
    flowers: ["バラ", "クリスマスホーリー", "コットンフラワー", "ヒバ"],
    tip: "クリスマスやお正月に向けた特別なアレンジが届くこともあります。赤と緑のクリスマスカラーや、松や千両を使ったお正月アレンジなど、行事に合わせた花を楽しめます。",
    recommend: "年末年始はお届けを休むサービスがあります。お届け日を確認したうえで、早めにサブスクを申し込んでおくことをおすすめします。",
  },
];

const seasonColors: Record<string, { bg: string; text: string; border: string; label: string }> = {
  spring: { bg: "bg-[#FFF0F5]", text: "text-[#9A5C45]", border: "border-[#F0C0D0]", label: "春" },
  summer: { bg: "bg-[#F0F8FF]", text: "text-[#2E7DB5]", border: "border-[#B0D4F1]", label: "夏" },
  autumn: { bg: "bg-[#FFF8F0]", text: "text-[#B8602A]", border: "border-[#F0D0B0]", label: "秋" },
  winter: { bg: "bg-[#F5F5FF]", text: "text-[#5B5BAA]", border: "border-[#C8C8E8]", label: "冬" },
};

/* ─── Main Component ─── */
export default function SeasonalFlowersPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
        {/* JSONLD_INJECTED_v1 #0 */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"ホーム\",\"item\":\"https://ohana-delivery.com\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"ガイド\",\"item\":\"https://ohana-delivery.com/guides/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"季節の花を楽しめる定期便\",\"item\":\"https://ohana-delivery.com/guides/seasonal-flowers/\"}]}" }} />
        {/* JSONLD_INJECTED_v1 #1 */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"Article\",\"headline\":\"季節の花を楽しめる定期便\",\"description\":\"季節の花を楽しめる定期便について解説します。\",\"datePublished\":\"2026-05-23T00:00:00+09:00\",\"dateModified\":\"2026-12-31T00:00:00+09:00\",\"author\":{\"@type\":\"Organization\",\"name\":\"flowerデリ\",\"url\":\"https://ohana-delivery.com/about/\"},\"publisher\":{\"@type\":\"Organization\",\"name\":\"flowerデリ\",\"url\":\"https://ohana-delivery.com\"},\"mainEntityOfPage\":{\"@type\":\"WebPage\",\"@id\":\"https://ohana-delivery.com/guides/seasonal-flowers/\"}}" }} />
        {/* JSONLD_INJECTED_v1 #2 */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"花のサブスクでは季節に合ったお花が届きますか？\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"はい、多くの花のサブスクでは、その時期に旬を迎える季節の花を中心にアレンジして届けています。フローリストが市場で仕入れた旬の花を選ぶため、ご自身では選ばない季節の花に触れる機会にもなります。\"}},{\"@type\":\"Question\",\"name\":\"届く花の種類を事前に知ることはできますか？\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"多くのサービスでは、届くまで花の種類がわからない「お任せ」形式が基本です。届いた花の名前は、bloomeeはマイページの「最新のお届け」、medeluは箱のシール・QRコード（Miniを除く）やマイページで確認できます。HitoHanaは次回以降のお届け予定の花をお届け予定日の約1週間前にメールで知らせます（いずれも2026年10月30日公式確認）。届いた花の名前を知ることで、季節の花への理解も深まります。\"}},{\"@type\":\"Question\",\"name\":\"夏場に花のサブスクを利用しても大丈夫ですか？\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"夏場でも利用可能ですが、鮮度の管理には注意が必要です。多くのサービスでは、クール便への対応や保水ゼリーの使用など、夏場の配送対策を行っています。届いたらすぐに水揚げし、直射日光を避けた涼しい場所に飾ってください。hanamekuの公式コラムでは、暑さが厳しい夏の切り花の日持ちの目安を3〜5日としています（2026年12月8日確認）。エアコンの風が直接当たる場所は避けてください。\"}},{\"@type\":\"Question\",\"name\":\"季節の花を長持ちさせるコツはありますか？\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"基本は毎日の水替えと茎の切り戻し（水切り）です。春の花は涼しい場所に飾り、夏場は水が腐りやすいのでこまめに水を替えます（日比谷花壇）。秋冬の花は比較的日持ちしますが、暖房の風が直接当たる場所は避けてください。付属の延命剤を使用し、傷んだ花びらや葉はこまめに取り除くことも大切です。\"}},{\"@type\":\"Question\",\"name\":\"花のサブスクは季節によって届く本数が変わりますか？\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"基本的に、プランごとの本数は季節によって変わりません。ただし、花の種類によって見た目の量感は異なります。たとえば夏のひまわりは1本でも存在感がありますが、冬の小花は数本でも控えめな印象になります。サービスによっては、季節に応じてグリーンや枝物を加えて量感を調整する場合もあります。\"}},{\"@type\":\"Question\",\"name\":\"花のサブスクで届く花は自分で選べますか？\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"基本的にはフローリストのおまかせです。AND PLANTSの定期便も、色の指定や花材の選択はフローリストのおまかせです（2026年10月28日公式確認）。季節の花を楽しむという観点では、フローリストに任せることで、ご自身では選ばない花に触れられる点がサブスクの特長です。\"}},{\"@type\":\"Question\",\"name\":\"季節ごとにサブスクのプランを変更できますか？\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"はい、多くのサービスでプラン変更や配送頻度の変更が可能です。たとえば、夏場は隔週配送にするなど、季節に合わせた調整ができます。月1回のお届けを選べるかはサービスによって異なり、bloomee・medeluは毎週か隔週、hanamekuのセルフアレンジプランは月1回・14日ごとです（2026年10月30日公式確認）。スキップ機能を使えば、旅行や帰省で不在の週は配送を止めることも可能です。\"}},{\"@type\":\"Question\",\"name\":\"花のサブスクは何月に始めるのがおすすめですか？\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"どの月から始めても季節の花を楽しめますが、当サイトでは特に3月と10月をおすすめします。3月は春の花の種類が多く、華やかなアレンジが届きやすい時期です。10月は秋の花が充実し、気温が下がって花が長持ちしやすくなります。なお、サブスクは希望する時期にいつでも始められます。\"}}]}" }} />
    <div className="flex flex-col min-h-screen">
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
                  <span className="text-[#4A4F49]">お花ガイド</span>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <span className="text-[#1F2420] font-medium">季節の花カレンダー</span>
                </li>
              </ol>
            </nav>
          </div>
        </div>

        {/* ─── Hero Section ─── */}
        <PageHero path="/guides/seasonal-flowers/">
          <div className="max-w-5xl mx-auto px-4 text-center">
            <p className="text-sm text-[#2F5B43] font-medium mb-3 tracking-wide">
              季節のお花ガイド
            </p>
            <h1 className="text-2xl md:text-4xl font-bold text-[#1F2420] mb-4 leading-tight">
              季節の花カレンダー｜月別で届く<br className="hidden md:block" />
              お花の種類とサブスクの楽しみ方
            </h1>
            <p className="text-sm md:text-base text-[#4A4F49] mb-8 max-w-2xl mx-auto leading-relaxed">
              花のサブスクでは、季節ごとに旬のお花が届きます。
              当サイトでは、月別の代表的な花の種類、飾り方のポイント、季節に合わせたサブスクの活用方法をご紹介します。
            </p>
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              <div className="bg-white rounded-md px-5 py-3">
                <p className="text-xs text-[#6B6F6A] mb-1">春（3-5月）</p>
                <p className="text-base font-bold text-[#9A5C45]">チューリップ・バラ</p>
              </div>
              <div className="bg-white rounded-md px-5 py-3">
                <p className="text-xs text-[#6B6F6A] mb-1">夏（6-8月）</p>
                <p className="text-base font-bold text-[#2E7DB5]">ひまわり・ユリ</p>
              </div>
              <div className="bg-white rounded-md px-5 py-3">
                <p className="text-xs text-[#6B6F6A] mb-1">秋（9-11月）</p>
                <p className="text-base font-bold text-[#B8602A]">コスモス・ダリア</p>
              </div>
              <div className="bg-white rounded-md px-5 py-3">
                <p className="text-xs text-[#6B6F6A] mb-1">冬（12-2月）</p>
                <p className="text-base font-bold text-[#5B5BAA]">バラ・ユーカリ</p>
              </div>
            </div>
          </div>
        </PageHero>

        {/* ─── Table of Contents ─── */}
        <section className="bg-white py-8 border-b border-[#DEDAD2]">
          <div className="max-w-3xl mx-auto px-4">
            <div className="bg-[#F6F4EF] rounded-md p-5 md:p-6">
              <p className="text-sm font-bold text-[#1F2420] mb-3">本ページの内容</p>
              <nav>
                <ol className="text-sm text-[#4A4F49] space-y-2">
                  <li><a href="#intro" className="hover:text-[#2F5B43] transition-colors">1. 花のサブスクで季節を感じる暮らし</a></li>
                  <li><a href="#spring" className="hover:text-[#2F5B43] transition-colors">2. 春の花カレンダー（3月・4月・5月）</a></li>
                  <li><a href="#summer" className="hover:text-[#2F5B43] transition-colors">3. 夏の花カレンダー（6月・7月・8月）</a></li>
                  <li><a href="#autumn" className="hover:text-[#2F5B43] transition-colors">4. 秋の花カレンダー（9月・10月・11月）</a></li>
                  <li><a href="#winter" className="hover:text-[#2F5B43] transition-colors">5. 冬の花カレンダー（12月・1月・2月）</a></li>
                  <li><a href="#calendar" className="hover:text-[#2F5B43] transition-colors">6. 月別花カレンダー一覧表</a></li>
                  <li><a href="#tips" className="hover:text-[#2F5B43] transition-colors">7. 季節別・花を長持ちさせるポイント</a></li>
                  <li><a href="#recommend" className="hover:text-[#2F5B43] transition-colors">8. 季節の花が届くおすすめサブスク</a></li>
                  <li><a href="#faq" className="hover:text-[#2F5B43] transition-colors">9. 季節の花とサブスクに関するよくある質問</a></li>
                  <li><a href="#summary" className="hover:text-[#2F5B43] transition-colors">10. まとめ</a></li>
                </ol>
              </nav>
            </div>
          </div>
        </section>

        {/* ─── Introduction ─── */}
        <section id="intro" className="py-12 md:py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-6 pb-3 border-b-2 border-[#2F5B43]">
              花のサブスクで季節を感じる暮らし
            </h2>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-6">
              スーパーや花屋で花を購入する際、同じ種類を選びがちになる方は少なくありません。
              花のサブスク（定期便）を利用すると、フローリストが選んだ旬のお花が自宅に届くため、季節の移り変わりを感じやすくなります。
            </p>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-6">
              春にはチューリップやスイートピーの柔らかな色合い、夏にはひまわりの鮮やかな黄色、秋にはダリアやコスモスの深い色彩、冬にはバラやユーカリのシックな雰囲気と、
              四季折々の花が部屋の印象を変えます。
            </p>
            <div className="bg-[#EDF1EC] rounded-md p-5 md:p-6">
              <h3 className="text-sm font-bold text-[#2F5B43] mb-3">本ページの掲載内容</h3>
              <ul className="text-sm text-[#4A4F49] space-y-2">
                <li>・ 月ごとの代表的な花の種類と特徴</li>
                <li>・ 季節ごとの飾り方のポイントとお手入れ方法</li>
                <li>・ 季節に合わせたサブスクの活用方法</li>
                <li>・ 季節の花が届くおすすめサブスクサービス</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ─── Spring Section ─── */}
        <section id="spring" className="py-12 md:py-16 bg-[#FFF0F5]">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-2 pb-3 border-b-2 border-[#9A5C45]">
              春の花カレンダー（3月・4月・5月）
            </h2>
            <p className="text-sm text-[#9A5C45] font-medium mb-6">チューリップ、バラ、ラナンキュラス、スイートピー</p>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-8">
              チューリップやラナンキュラスなどの球根花が出回り、
              スイートピーやフリージアの香りも楽しめます。
              色の種類も多く、パステルカラーから鮮やかな色まで、幅広いアレンジが届きます。
            </p>

            <div className="space-y-5">
              {monthlyData.filter(m => m.season === "spring").map((m) => (
                <div key={m.month} className="bg-white rounded-md border border-[#F0C0D0] overflow-hidden">
                  <div className="px-5 py-3 bg-[#FFEEF4] border-b border-[#F0C0D0]">
                    <h3 className="text-base font-bold text-[#1F2420]">{m.label}の花</h3>
                  </div>
                  <div className="p-5">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {m.flowers.map((f) => (
                        <span key={f} className="bg-[#FFF0F5] text-[#9A5C45] text-sm px-3 py-1 rounded-md border border-[#F0C0D0]">
                          {f}
                        </span>
                      ))}
                    </div>
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs font-bold text-[#6B6F6A] mb-1">飾り方のポイント</p>
                        <p className="text-sm text-[#4A4F49] leading-relaxed">{m.tip}</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#6B6F6A] mb-1">おすすめサブスク</p>
                        <p className="text-sm text-[#4A4F49] leading-relaxed">{m.recommend}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 bg-white rounded-md p-5 border border-[#F0C0D0]">
              <h3 className="text-sm font-bold text-[#9A5C45] mb-2">春のサブスク活用ポイント</h3>
              <p className="text-sm text-[#4A4F49] leading-relaxed">
                春は花の種類が豊富で、サブスクを始めるのに適した季節です。
                hanamekuの公式コラムでは、春・秋の切り花の日持ちの目安を1週間〜10日（夏は3〜5日）としています（2026年12月8日確認）。
                新生活に合わせて利用を始めることをおすすめします。
              </p>
            </div>
          </div>
        </section>

        {/* ─── Summer Section ─── */}
        <section id="summer" className="py-12 md:py-16 bg-[#F0F8FF]">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-2 pb-3 border-b-2 border-[#2E7DB5]">
              夏の花カレンダー（6月・7月・8月）
            </h2>
            <p className="text-sm text-[#2E7DB5] font-medium mb-6">ひまわり、ユリ、アジサイ、トルコキキョウ</p>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-8">
              夏は黄色やオレンジなどの明るい色の花が中心です。ひまわりやトルコキキョウなど、暑さに比較的強い花が出回ります。
              ただし、気温が高いため花の日持ちが短くなりやすく、鮮度の管理が重要な季節です。
            </p>

            <div className="space-y-5">
              {monthlyData.filter(m => m.season === "summer").map((m) => (
                <div key={m.month} className="bg-white rounded-md border border-[#B0D4F1] overflow-hidden">
                  <div className="px-5 py-3 bg-[#E8F4FD] border-b border-[#B0D4F1]">
                    <h3 className="text-base font-bold text-[#1F2420]">{m.label}の花</h3>
                  </div>
                  <div className="p-5">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {m.flowers.map((f) => (
                        <span key={f} className="bg-[#F0F8FF] text-[#2E7DB5] text-sm px-3 py-1 rounded-md border border-[#B0D4F1]">
                          {f}
                        </span>
                      ))}
                    </div>
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs font-bold text-[#6B6F6A] mb-1">飾り方のポイント</p>
                        <p className="text-sm text-[#4A4F49] leading-relaxed">{m.tip}</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#6B6F6A] mb-1">おすすめサブスク</p>
                        <p className="text-sm text-[#4A4F49] leading-relaxed">{m.recommend}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 bg-[#F7F1EC] rounded-md p-5 border border-[#E3D3C8]">
              <h3 className="text-sm font-bold text-[#B84C4C] mb-2">夏の鮮度に関する注意点</h3>
              <ul className="text-sm text-[#4A4F49] space-y-2">
                <li>・ 届いたらすぐに開封し、水揚げ（茎を水中でカット）をする</li>
                <li>・ 花瓶の水は毎日交換し、水に浸かる葉は取り除く</li>
                <li>・ 付属の延命剤があれば使う</li>
                <li>・ 直射日光とエアコンの風が直接当たる場所を避ける</li>
                <li>・ 可能であればクール便対応のサービスを選ぶ</li>
                <li>・ 旅行等で不在の場合はスキップ機能を活用する</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ─── Autumn Section ─── */}
        <section id="autumn" className="py-12 md:py-16 bg-[#FFF8F0]">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-2 pb-3 border-b-2 border-[#B8602A]">
              秋の花カレンダー（9月・10月・11月）
            </h2>
            <p className="text-sm text-[#B8602A] font-medium mb-6">コスモス、ダリア、ケイトウ、リンドウ</p>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-8">
              秋は深みのある色合いの花が中心です。華やかなダリア、可憐なコスモス、独特の質感のケイトウなど、
              個性的な花がそろいます。気温が下がるにつれて、夏より花が日持ちしやすくなります。
            </p>

            <div className="space-y-5">
              {monthlyData.filter(m => m.season === "autumn").map((m) => (
                <div key={m.month} className="bg-white rounded-md border border-[#F0D0B0] overflow-hidden">
                  <div className="px-5 py-3 bg-[#FFF3E8] border-b border-[#F0D0B0]">
                    <h3 className="text-base font-bold text-[#1F2420]">{m.label}の花</h3>
                  </div>
                  <div className="p-5">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {m.flowers.map((f) => (
                        <span key={f} className="bg-[#FFF8F0] text-[#B8602A] text-sm px-3 py-1 rounded-md border border-[#F0D0B0]">
                          {f}
                        </span>
                      ))}
                    </div>
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs font-bold text-[#6B6F6A] mb-1">飾り方のポイント</p>
                        <p className="text-sm text-[#4A4F49] leading-relaxed">{m.tip}</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#6B6F6A] mb-1">おすすめサブスク</p>
                        <p className="text-sm text-[#4A4F49] leading-relaxed">{m.recommend}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 bg-white rounded-md p-5 border border-[#F0D0B0]">
              <h3 className="text-sm font-bold text-[#B8602A] mb-2">秋のサブスク活用ポイント</h3>
              <p className="text-sm text-[#4A4F49] leading-relaxed">
                月1回の配送では、次のお届けまでに花を飾らない期間ができます。続けて飾りたい場合は、隔週や毎週のお届けを選べるか確認してください。
                ドライフラワーにしやすい花材（ケイトウ、ユーカリ、ワレモコウなど）も多いため、
                届いた花を飾った後にドライフラワーとして残す方法もおすすめします。
              </p>
            </div>
          </div>
        </section>

        {/* ─── Winter Section ─── */}
        <section id="winter" className="py-12 md:py-16 bg-[#F5F5FF]">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-2 pb-3 border-b-2 border-[#5B5BAA]">
              冬の花カレンダー（12月・1月・2月）
            </h2>
            <p className="text-sm text-[#5B5BAA] font-medium mb-6">バラ、カーネーション、ユーカリ、クリスマスホーリー</p>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-8">
              冬は花の種類がやや少なくなりますが、バラやカーネーションなど定番の花を楽しめる季節です。
              クリスマスやお正月に合わせた特別なアレンジが届くこともあり、行事に合わせた飾り付けを楽しめます。
              ハイポネックスは、冬がもっとも切り花を長持ちさせやすい季節としています（2026年12月6日確認）。
            </p>

            <div className="space-y-5">
              {monthlyData.filter(m => m.season === "winter").map((m) => (
                <div key={m.month} className="bg-white rounded-md border border-[#C8C8E8] overflow-hidden">
                  <div className="px-5 py-3 bg-[#EFEFFF] border-b border-[#C8C8E8]">
                    <h3 className="text-base font-bold text-[#1F2420]">{m.label}の花</h3>
                  </div>
                  <div className="p-5">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {m.flowers.map((f) => (
                        <span key={f} className="bg-[#F5F5FF] text-[#5B5BAA] text-sm px-3 py-1 rounded-md border border-[#C8C8E8]">
                          {f}
                        </span>
                      ))}
                    </div>
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs font-bold text-[#6B6F6A] mb-1">飾り方のポイント</p>
                        <p className="text-sm text-[#4A4F49] leading-relaxed">{m.tip}</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#6B6F6A] mb-1">おすすめサブスク</p>
                        <p className="text-sm text-[#4A4F49] leading-relaxed">{m.recommend}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 bg-white rounded-md p-5 border border-[#C8C8E8]">
              <h3 className="text-sm font-bold text-[#5B5BAA] mb-2">冬のサブスク活用ポイント</h3>
              <p className="text-sm text-[#4A4F49] leading-relaxed">
                ハイポネックスは、暖房の効いた部屋よりも肌寒い部屋のほうが切り花が長持ちしやすいとしています（2026年12月6日確認）。
                暖房の温風が直接当たる場所と、花瓶の水が凍るほど寒い場所は避けてください。年末年始にはお正月花が届くサービスもあり、
                季節の行事に合わせたアレンジを楽しめます。
              </p>
            </div>
          </div>
        </section>

        {/* ─── Monthly Calendar Table ─── */}
        <section id="calendar" className="py-12 md:py-16 bg-[#F6F4EF]">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-6 pb-3 border-b-2 border-[#2F5B43]">
              月別花カレンダー一覧表
            </h2>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-8">
              12か月分の代表的な花を一覧にしています。サブスクで届く花の目安としてご活用ください。
            </p>

            <div className="overflow-x-auto -mx-4 px-4">
              <table className="w-full text-sm border-collapse bg-white rounded-md overflow-hidden" style={{ minWidth: "560px" }}>
                <thead>
                  <tr className="bg-[#2F5B43] text-white">
                    <th className="px-4 py-3 text-left font-medium">月</th>
                    <th className="px-4 py-3 text-left font-medium">季節</th>
                    <th className="px-4 py-3 text-left font-medium">代表的な花</th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyData.map((m, i) => {
                    const sc = seasonColors[m.season];
                    return (
                      <tr key={m.month} className={`border-t border-[#DEDAD2] ${i % 2 === 0 ? "bg-white" : "bg-[#FAFAFA]"}`}>
                        <td className="px-4 py-3 font-bold text-[#1F2420]">{m.label}</td>
                        <td className="px-4 py-3">
                          <span className={`inline-block text-xs font-bold px-2 py-0.5 rounded ${sc.bg} ${sc.text}`}>
                            {sc.label}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-[#4A4F49]">{m.flowers.join("、")}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="mt-6 bg-white rounded-md border border-[#DEDAD2] p-5">
              <h3 className="text-sm font-bold text-[#1F2420] mb-3">表の補足</h3>
              <ul className="text-sm text-[#4A4F49] space-y-2">
                <li>・ 掲載している花は代表例です。実際に届く花はサービスや時期によって異なります</li>
                <li>・ 同じ花でも品種や色のバリエーションがあり、毎回異なるアレンジを楽しめます</li>
                <li>・ 季節の変わり目には前後の季節の花が混じることもあります</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ─── Seasonal Tips ─── */}
        <section id="tips" className="py-12 md:py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-6 pb-3 border-b-2 border-[#2F5B43]">
              季節別・花を長持ちさせるポイント
            </h2>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-8">
              季節によって花のお手入れ方法は変わります。季節ごとに気を付ける点をまとめました。
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Spring Tips */}
              <div className="bg-[#FFF0F5] rounded-md p-5 border border-[#F0C0D0]">
                <h3 className="text-base font-bold text-[#9A5C45] mb-3">春のお手入れのポイント</h3>
                <ul className="text-sm text-[#4A4F49] space-y-2">
                  <li>・ 水の量は花の種類に合わせる（ガーベラは浅水、バラは深水）</li>
                  <li>・ チューリップは涼しい場所に飾ると長持ち</li>
                  <li>・ 花粉が落ちるユリは雄しべを取り除く</li>
                  <li>・ 水替え時に茎のぬめりを洗い流す</li>
                </ul>
              </div>

              {/* Summer Tips */}
              <div className="bg-[#F0F8FF] rounded-md p-5 border border-[#B0D4F1]">
                <h3 className="text-base font-bold text-[#2E7DB5] mb-3">夏のお手入れのポイント</h3>
                <ul className="text-sm text-[#4A4F49] space-y-2">
                  <li>・ 水はできるだけ毎日替え、夏場はこまめに替える（日比谷花壇）</li>
                  <li>・ 付属の延命剤があれば使う</li>
                  <li>・ 水替えの都度、花瓶とハサミを洗剤で洗う（hanamekuの案内・2026年12月4日確認）</li>
                </ul>
              </div>

              {/* Autumn Tips */}
              <div className="bg-[#FFF8F0] rounded-md p-5 border border-[#F0D0B0]">
                <h3 className="text-base font-bold text-[#B8602A] mb-3">秋のお手入れのポイント</h3>
                <ul className="text-sm text-[#4A4F49] space-y-2">
                  <li>・ ドライフラワー向きの花は早めに吊るす</li>
                  <li>・ 枝物は、枝先に割りを入れて水揚げする</li>
                  <li>・ 台風シーズンは配送日に注意</li>
                </ul>
              </div>

              {/* Winter Tips */}
              <div className="bg-[#F5F5FF] rounded-md p-5 border border-[#C8C8E8]">
                <h3 className="text-base font-bold text-[#5B5BAA] mb-3">冬のお手入れのポイント</h3>
                <ul className="text-sm text-[#4A4F49] space-y-2">
                  <li>・ 暖房の温風が直接当たらない場所に飾る</li>
                  <li>・ 暖房の効いた部屋より、肌寒い部屋に飾る（ハイポネックス）</li>
                  <li>・ 水替えはできるだけ毎日。長持ち剤を使う場合は毎日でなくてもよい（日比谷花壇）</li>
                  <li>・ 花瓶の水が凍るほど寒い場所は避ける（ハイポネックス）</li>
                </ul>
              </div>
            </div>
            <p className="mt-6 text-xs text-[#6B6F6A] leading-relaxed">
              出典：日比谷花壇「<a href="https://www.hibiyakadan.com/ext/column/cl-cut-flower/basic-care.html" target="_blank" rel="noopener noreferrer" className="underline">『切り花』を飾る：基本のお手入れ</a>」「<a href="https://www.hibiyakadan.com/ext/column/cl-cut-flower/basic-types.html" target="_blank" rel="noopener noreferrer" className="underline">お花の特徴に合わせたお手入れ</a>」／ハイポネックス「<a href="https://www.hyponex.co.jp/plantia/plantia-16997/" target="_blank" rel="noopener noreferrer" className="underline">切り花を長持ちさせるには？おすすめの方法や水揚げ、お手入れのコツ</a>」（2026年12月3日・6日確認、いずれも要約）
            </p>
          </div>
        </section>

        {/* ─── Recommended Services ─── */}
        <section id="recommend" className="py-12 md:py-16 bg-[#F6F4EF]">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-6 pb-3 border-b-2 border-[#2F5B43]">
              季節の花が届くおすすめサブスク
            </h2>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-8">
              当サイトでは、季節の花を楽しむのに適したサブスクを3つご紹介します。
              いずれのサービスも旬の花を中心にアレンジしているため、季節感のあるお花が届きます。
            </p>

            <div className="space-y-5">
              {/* medelu */}
              <div className="bg-white rounded-md border border-[#DEDAD2] overflow-hidden">
                <div className="px-5 py-4 bg-[#EDF1EC] border-b border-[#C9D6CB]">
                  <h3 className="text-base font-bold text-[#1F2420]">medelu（メデル）</h3>
                  <p className="text-sm text-[#4A4F49]">生産者と市場から直接仕入れた季節の花が届く</p>
                </div>
                <div className="p-5">
                  <p className="text-sm text-[#4A4F49] leading-relaxed mb-4">
                    medeluは、生産者と市場から直接仕入れた花を届けるサービスです（2026年10月21日公式確認）。
                    季節ごとに旬の花を毎回届けると案内しています（2026年10月30日公式確認）。Miniプラン748円（送料無料）から始められるため、
                    気軽に季節の花を楽しみたい方に適しています。
                  </p>
                  <div className="flex flex-wrap gap-3 text-sm mb-4">
                    <span className="bg-[#EDF1EC] text-[#2F5B43] px-3 py-1 rounded-md">748円/回〜</span>
                    <span className="bg-[#EDF1EC] text-[#2F5B43] px-3 py-1 rounded-md">送料無料</span>
                    <span className="bg-[#EDF1EC] text-[#2F5B43] px-3 py-1 rounded-md">最低受取回数の記載なし</span>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a href="/services/medelu/" className="inline-block text-center bg-white text-[#2F5B43] font-bold text-sm px-6 py-3 rounded-md border-2 border-[#2F5B43] hover:bg-[#EDF1EC] transition-colors">
                      medeluの詳細を見る
                    </a>
                    <a href="https://t.felmat.net/fmcl?ak=Z65995.1.I106600F.A135745L" target="_blank" rel="noopener noreferrer nofollow" className="inline-block text-center bg-[#2F5B43] text-white font-bold text-sm px-6 py-3 rounded-md hover:bg-[#234534] transition-colors">
                      medelu公式サイトを見る
                    </a>
                  </div>
                </div>
              </div>

              {/* bloomee */}
              <div className="bg-white rounded-md border border-[#DEDAD2] overflow-hidden">
                <div className="px-5 py-4 bg-[#EDF1EC] border-b border-[#C9D6CB]">
                  <h3 className="text-base font-bold text-[#1F2420]">bloomee（ブルーミー）</h3>
                  <p className="text-sm text-[#4A4F49]">ポストに届く季節の花</p>
                </div>
                <div className="p-5">
                  <p className="text-sm text-[#4A4F49] leading-relaxed mb-4">
                    bloomeeは、季節の花を小ぶりの花束にして届けるお花の定期便です。
                    お試し・グリーンプランはポストへの半投函の形で届き、最初の4回は受け取りが必要です。
                    公式SNSで届けた花や利用者の投稿を紹介しています（2026年10月30日公式確認）。
                  </p>
                  <div className="flex flex-wrap gap-3 text-sm mb-4">
                    <span className="bg-[#EDF1EC] text-[#2F5B43] px-3 py-1 rounded-md">980円/回〜</span>
                    <span className="bg-[#EDF1EC] text-[#2F5B43] px-3 py-1 rounded-md">送料385円〜</span>
                    <span className="bg-[#EDF1EC] text-[#2F5B43] px-3 py-1 rounded-md">定期便は2週間以内の連絡で返金・交換</span>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a href="/services/bloomee/" className="inline-block text-center bg-white text-[#2F5B43] font-bold text-sm px-6 py-3 rounded-md border-2 border-[#2F5B43] hover:bg-[#EDF1EC] transition-colors">
                      bloomeeの詳細を見る
                    </a>
                    <a href="https://t.felmat.net/fmcl?ak=U4061N.1.A75607J.A135745L" target="_blank" rel="noopener noreferrer nofollow" className="inline-block text-center bg-[#2F5B43] text-white font-bold text-sm px-6 py-3 rounded-md hover:bg-[#234534] transition-colors">
                      bloomee公式サイトを見る
                    </a>
                  </div>
                </div>
              </div>

              {/* AND PLANTS */}
              <div className="bg-white rounded-md border border-[#DEDAD2] overflow-hidden">
                <div className="px-5 py-4 bg-[#EDF1EC] border-b border-[#C9D6CB]">
                  <h3 className="text-base font-bold text-[#1F2420]">AND PLANTS（アンドプランツ）</h3>
                  <p className="text-sm text-[#4A4F49]">フローリストが手がける季節のアレンジ</p>
                </div>
                <div className="p-5">
                  <p className="text-sm text-[#4A4F49] leading-relaxed mb-4">
                    AND PLANTSは、フローリストが季節の花を使ってアレンジした花を届けるサービスです。
                    宅配便で配送し、夏季（6月〜9月）は生花をクール便で送ると案内しています（2026年10月28日公式確認）。
                    6〜8本（2026年10月17日公式確認）の花が届きます（スタンダードプラン）。
                  </p>
                  <div className="flex flex-wrap gap-3 text-sm mb-4">
                    <span className="bg-[#EDF1EC] text-[#2F5B43] px-3 py-1 rounded-md">1,980円/回〜</span>
                    <span className="bg-[#EDF1EC] text-[#2F5B43] px-3 py-1 rounded-md">送料無料</span>
                    <span className="bg-[#EDF1EC] text-[#2F5B43] px-3 py-1 rounded-md">宅配便で配送</span>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a href="/services/and-plants/" className="inline-block text-center bg-white text-[#2F5B43] font-bold text-sm px-6 py-3 rounded-md border-2 border-[#2F5B43] hover:bg-[#EDF1EC] transition-colors">
                      AND PLANTSの詳細を見る
                    </a>
                    <a href="https://t.felmat.net/fmcl?ak=U10465Q.1.G147840L.A135745L" target="_blank" rel="noopener noreferrer nofollow" className="inline-block text-center bg-[#2F5B43] text-white font-bold text-sm px-6 py-3 rounded-md hover:bg-[#234534] transition-colors">
                      AND PLANTS公式サイトを見る
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── FAQ ─── */}
        <section id="faq" className="py-12 md:py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-6 pb-3 border-b-2 border-[#2F5B43]">
              季節の花とサブスクに関するよくある質問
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

        {/* ─── Summary + CTA ─── */}
        <section id="summary" className="py-12 md:py-16 bg-[#EDF1EC]">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-6">
              季節の花を暮らしに取り入れる方法
            </h2>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-4 max-w-2xl mx-auto text-left">
              花のサブスクを利用すると、ご自身では選ばない季節の花に触れ、四季の移ろいを日常の中で感じられます。
              春のチューリップ、夏のひまわり、秋のダリア、冬のバラなど、12か月それぞれに異なる花を楽しめます。
            </p>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-4 max-w-2xl mx-auto text-left">
              花のケア方法も季節によって異なります。特に夏場は鮮度管理に注意が必要です。
                            配送頻度やスキップ機能を活用し、季節に合わせた利用方法をご検討ください。
            </p>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-8 max-w-2xl mx-auto text-left">
              まずは関心のあるサービスで、季節の花を一度受け取ることをおすすめします。
              届いた花の名前を調べ、飾り方を工夫することで、花のある暮らしを続けやすくなります。
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center flex-wrap">
              <a
                href="/services/medelu/"
                className="inline-block bg-[#2F5B43] text-white font-bold text-base px-8 py-4 rounded-md hover:bg-[#234534] transition-colors"
              >
                medeluの詳細を見る
              </a>
              <a
                href="/services/bloomee/"
                className="inline-block bg-white text-[#2F5B43] font-bold text-base px-8 py-4 rounded-md border-2 border-[#2F5B43] hover:bg-[#EDF1EC] transition-colors"
              >
                bloomeeの詳細を見る
              </a>
              <a
                href="/compare/cheap/"
                className="inline-block bg-white text-[#2F5B43] font-bold text-base px-8 py-4 rounded-md border-2 border-[#2F5B43] hover:bg-[#EDF1EC] transition-colors"
              >
                料金の安い順に比較する
              </a>
              <a
                href="/guides/christmas-oshogatsu/"
                className="inline-block bg-white text-[#2F5B43] font-bold text-base px-8 py-4 rounded-md border-2 border-[#2F5B43] hover:bg-[#EDF1EC] transition-colors"
              >
                クリスマス・お正月の花を見る
              </a>
            </div>
            <a
              href="/"
              className="inline-block mt-4 text-sm text-[#4A4F49] hover:text-[#2F5B43] transition-colors underline"
            >
              トップページに戻る
            </a>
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
              掲載情報は2026年10月30日時点のものです。ご利用前に、各公式サイトにて最新情報をご確認ください。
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
  </>
  );
}
