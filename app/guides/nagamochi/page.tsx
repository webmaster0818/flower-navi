"use client";

import { useState } from "react";
import Header from "@/app/components/Header";
import PageHero from "@/app/components/PageHero";

/* ─── FAQ Data ─── */
const faqItems = [
  {
    q: "切り花は平均で何日くらい持ちますか？",
    a: "花の種類・室温・お手入れによって異なるため、当サイトでは一律の日数を示していません。水切り、延命剤の使用、こまめな水替えを行い、直射日光やエアコンの風が当たらない場所に飾ると、花持ちを保ちやすくなります。",
  },
  {
    q: "切り花延命剤は必ず使ったほうがよいですか？",
    a: "使用をおすすめします。延命剤には花に必要な糖分（栄養）と殺菌剤が含まれています。ダイソー公式ネットストアでは「切り花長持ち液」（成分：水・糖類・抗菌剤・金属イオン）を550円（税込）で販売しています（2026年10月26日公式確認）。使用量は商品の表示に従ってください。花のサブスクによっては、栄養剤が同封されています。",
  },
  {
    q: "花瓶の水はどのくらいの頻度で替えるべきですか？",
    a: "日比谷花壇は、花瓶の水をできるだけ毎日取り換えるよう案内し、夏場は水が腐りやすいのでこまめに水替えをするよう勧めています。フラワーフード（延命剤）を使う場合、クリザール・ジャパンは花瓶の水位が1/3以下になったら新鮮な水とフラワーフードを追加するよう案内しています（いずれも2026年12月6日公式確認）。水替えの際に花瓶の内側をスポンジで洗い、茎のぬめりも洗い流すと効果的です。",
  },
  {
    q: "花がしおれてきたら復活させる方法はありますか？",
    a: "まず、茎を水の中で切り、花を新聞紙で巻いて深い水に浸ける方法をお試しください。お湯を使う「湯揚げ」は見解が分かれています。ハイポネックスは、茎の硬い花やカスミソウなどに向く方法として80℃以上のお湯に30秒ほど浸す手順を紹介し、ガーベラやチューリップなどの球根植物には向かないとしています。クリザールは、熱湯に浸けると茎の組織が壊れ、日持ちが短くなると説明しています（2026年12月3日・4日公式確認）。",
  },
  {
    q: "花のサブスクで届いた花を長持ちさせる方法はありますか？",
    a: "届いたらすぐに開封し、(1)茎を水中で斜めにカットする（水切り）、(2)延命剤を入れた新しい水に生ける、(3)直射日光やエアコンの風が当たらない場所に置く、の3つの手順が基本です。特に夏場は、届いた直後の処理が花持ちを大きく左右するため、できるだけ早く水に入れてください。",
  },
];

/* ─── Main Component ─── */
export default function NagamochiGuidePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
        {/* JSONLD_INJECTED_v1 #0 */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"ホーム\",\"item\":\"https://ohana-delivery.com\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"ガイド\",\"item\":\"https://ohana-delivery.com/guides/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"切り花を長持ちさせる方法\",\"item\":\"https://ohana-delivery.com/guides/nagamochi/\"}]}" }} />
        {/* JSONLD_INJECTED_v1 #1 */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"Article\",\"headline\":\"切り花を長持ちさせる方法\",\"description\":\"切り花を長持ちさせる方法を解説します。水切り・延命剤・温度管理など、花の寿命を延ばす手順を説明します。\",\"datePublished\":\"2026-05-23T00:00:00+09:00\",\"dateModified\":\"2026-12-06T00:00:00+09:00\",\"author\":{\"@type\":\"Organization\",\"name\":\"flowerデリ\",\"url\":\"https://ohana-delivery.com/about/\"},\"publisher\":{\"@type\":\"Organization\",\"name\":\"flowerデリ\",\"url\":\"https://ohana-delivery.com\"},\"mainEntityOfPage\":{\"@type\":\"WebPage\",\"@id\":\"https://ohana-delivery.com/guides/nagamochi/\"}}" }} />
        {/* JSONLD_INJECTED_v1 #2 */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":[{\"@type\":\"Question\",\"name\":\"切り花は平均で何日くらい持ちますか？\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"花の種類・室温・お手入れによって異なるため、当サイトでは一律の日数を示していません。水切り、延命剤の使用、こまめな水替えを行い、直射日光やエアコンの風が当たらない場所に飾ると、花持ちを保ちやすくなります。\"}},{\"@type\":\"Question\",\"name\":\"切り花延命剤は必ず使ったほうがよいですか？\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"使用をおすすめします。延命剤には花に必要な糖分（栄養）と殺菌剤が含まれています。ダイソー公式ネットストアでは「切り花長持ち液」（成分：水・糖類・抗菌剤・金属イオン）を550円（税込）で販売しています（2026年10月26日公式確認）。使用量は商品の表示に従ってください。花のサブスクによっては、栄養剤が同封されています。\"}},{\"@type\":\"Question\",\"name\":\"花瓶の水はどのくらいの頻度で替えるべきですか？\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"日比谷花壇は、花瓶の水をできるだけ毎日取り換えるよう案内し、夏場は水が腐りやすいのでこまめに水替えをするよう勧めています。フラワーフード（延命剤）を使う場合、クリザール・ジャパンは花瓶の水位が1/3以下になったら新鮮な水とフラワーフードを追加するよう案内しています（いずれも2026年12月6日公式確認）。水替えの際に花瓶の内側をスポンジで洗い、茎のぬめりも洗い流すと効果的です。\"}},{\"@type\":\"Question\",\"name\":\"花がしおれてきたら復活させる方法はありますか？\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"まず、茎を水の中で切り、花を新聞紙で巻いて深い水に浸ける方法をお試しください。お湯を使う「湯揚げ」は見解が分かれています。ハイポネックスは、茎の硬い花やカスミソウなどに向く方法として80℃以上のお湯に30秒ほど浸す手順を紹介し、ガーベラやチューリップなどの球根植物には向かないとしています。クリザールは、熱湯に浸けると茎の組織が壊れ、日持ちが短くなると説明しています（2026年12月3日・4日公式確認）。\"}},{\"@type\":\"Question\",\"name\":\"花のサブスクで届いた花を長持ちさせる方法はありますか？\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"届いたらすぐに開封し、(1)茎を水中で斜めにカットする（水切り）、(2)延命剤を入れた新しい水に生ける、(3)直射日光やエアコンの風が当たらない場所に置く、の3つの手順が基本です。特に夏場は、届いた直後の処理が花持ちを大きく左右するため、できるだけ早く水に入れてください。\"}}]}" }} />
        {/* JSONLD_INJECTED_v1 #3 */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"HowTo\",\"name\":\"切り花を長持ちさせる方法\",\"description\":\"切り花を長持ちさせる方法の手順を解説します。\"}" }} />
    <div className="flex flex-col min-h-screen">
      <Header />

      <title>切り花を長持ちさせる方法10選｜水切りから温度管理まで【2026年】</title>
      <meta name="description" content="当サイトでは、切り花を長持ちさせる方法10選を解説します。水切り・栄養剤・温度管理・花瓶の清潔さなど、花を長持ちさせる方法と、避けるべき行為をご紹介します。" />

      <main className="flex-1">
        {/* ─── Breadcrumbs ─── */}
        <div className="bg-[#F6F4EF] border-b border-[#DEDAD2]">
          <div className="max-w-5xl mx-auto px-4 py-3">
            <nav className="text-xs text-[#6B6F6A]" aria-label="パンくずリスト">
              <ol className="flex items-center gap-1.5 flex-wrap">
                <li><a href="/" className="hover:text-[#2F5B43] transition-colors">ホーム</a></li>
                <li aria-hidden="true">/</li>
                <li><span className="text-[#4A4F49]">ガイド</span></li>
                <li aria-hidden="true">/</li>
                <li><span className="text-[#1F2420] font-medium">切り花を長持ちさせる方法</span></li>
              </ol>
            </nav>
          </div>
        </div>

        {/* ─── Hero Section ─── */}
        <PageHero path="/guides/nagamochi/">
          <div className="max-w-5xl mx-auto px-4 text-center">
            <p className="text-sm text-[#2F5B43] font-medium mb-3 tracking-wide">お手入れガイド</p>
            <h1 className="text-2xl md:text-4xl font-bold text-[#1F2420] mb-4 leading-tight">
              切り花を長持ちさせる方法10選<br className="hidden md:block" />
              水切りから温度管理まで【2026年】
            </h1>
            <p className="text-sm md:text-base text-[#4A4F49] mb-8 max-w-2xl mx-auto leading-relaxed">
              届いた花をより長く楽しみたい方に向けて、
              当サイトでは水切りから温度管理まで、花の寿命を延ばす10の方法を解説します。
            </p>
          </div>
        </PageHero>

        {/* ─── Table of Contents ─── */}
        <section className="bg-white py-8 border-b border-[#DEDAD2]">
          <div className="max-w-3xl mx-auto px-4">
            <div className="bg-[#F6F4EF] rounded-md p-5 md:p-6">
              <p className="text-sm font-bold text-[#1F2420] mb-3">目次</p>
              <ol className="text-sm text-[#4A4F49] space-y-2">
                <li><a href="#techniques" className="hover:text-[#2F5B43] transition-colors">1. 長持ちさせる10の方法</a></li>
                <li><a href="#ng" className="hover:text-[#2F5B43] transition-colors">2. 避けるべき行為</a></li>
                <li><a href="#faq" className="hover:text-[#2F5B43] transition-colors">3. よくある質問</a></li>
              </ol>
            </div>
          </div>
        </section>

        {/* ─── 10 Techniques ─── */}
        <section id="techniques" className="py-12 md:py-16 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-6 pb-3 border-b-2 border-[#2F5B43]">
              切り花を長持ちさせる10の方法
            </h2>
            <div className="space-y-4">
              {[
                { num: "1", title: "水切りを行う", text: "水中で茎を斜めにカットする「水切り」は、最も基本的かつ効果的な方法です。水中で切ることで茎の導管に空気が入るのを防ぎ、水の吸い上げが良くなります。切り口を斜めにすると断面の面積が広がり、吸水量が増えます。" },
                { num: "2", title: "切り花延命剤を使う", text: "延命剤には糖分（花の栄養）と殺菌成分が含まれています。ダイソー公式ネットストアでは「切り花長持ち液」（成分：水・糖類・抗菌剤・金属イオン）を550円（税込）で販売しています（2026年10月26日公式確認）。使用量は商品の表示に従ってください。" },
                { num: "3", title: "花瓶の水を定期的に替える", text: "水は時間が経つと細菌が繁殖し、茎が腐る原因になります。日比谷花壇は、花瓶の水をできるだけ毎日取り換えるよう案内しています。フラワーフード（延命剤）を使う場合、クリザール・ジャパンは水位が1/3以下になったら新鮮な水とフラワーフードを追加するよう案内しています（いずれも2026年12月6日公式確認）。水替えの際は花瓶の内側もスポンジで洗い、清潔に保ってください。" },
                { num: "4", title: "花瓶を清潔に保つ", text: "花瓶の内側にぬめりがある場合は、細菌が大量に繁殖しています。hanamekuは、水替えの都度、除菌効果のある台所用洗剤などで花瓶とハサミを洗うよう案内しています。口の狭い花瓶は、台所用漂白剤にしばらく浸けてから水で洗い流す方法を紹介しています（2026年12月4日公式確認）。" },
                { num: "5", title: "直射日光を避ける", text: "切り花は直射日光に当たると水分の蒸散が激しくなり、しおれやすくなります。明るい日陰やレースのカーテン越しの光が最適です。窓際に飾る場合は、直射日光が当たらない位置を選んでください。" },
                { num: "6", title: "エアコンの風を避ける", text: "エアコンの温風・冷風が直接当たると、花が急速に乾燥して傷みます。花瓶はエアコンの吹き出し口から離れた場所に置いてください。特に冬場の暖房は乾燥が激しいため、注意が必要です。" },
                { num: "7", title: "涼しい場所に置く", text: "花は高温になるほど早く枯れます。室温は15〜25度が理想です。夏場は特に注意が必要で、夜間だけでもエアコンの効いた涼しい部屋に移すと花持ちが向上します。" },
                { num: "8", title: "茎の余分な葉を取る", text: "水に浸かる部分の葉は必ず取り除いてください。葉が水に浸かると腐敗して細菌が繁殖し、水が汚れる原因になります。花瓶の水面より下の葉は、すべて取り除くことが基本です。" },
                { num: "9", title: "枯れた花はすぐに取り除く", text: "枯れた花からはエチレンガス（老化促進ホルモン）が発生し、周りの花の寿命も縮めてしまいます。しおれ始めた花は早めに取り除き、状態の良い花だけを残してください。" },
                { num: "10", title: "水の量を花に合わせる", text: "水揚げを終えた花の水は、ほとんどが花瓶の3分の1で足りるとhanamekuは案内しています。日比谷花壇は、バラ・アジサイ・シャクヤクなどを深水、ガーベラ・ヒマワリ・ダリア・ラナンキュラスなどを浅水としています。チューリップは日比谷花壇が深水、hanamekuが少なめで、案内が分かれています（2026年12月4日公式確認）。" },
              ].map((item, i) => (
                <div key={i} className="bg-[#F6F4EF] rounded-md p-5 border border-[#DEDAD2] flex items-start gap-4">
                  <span className="bg-[#2F5B43] text-white text-xs font-bold rounded-lg w-7 h-7 flex items-center justify-center shrink-0">{item.num}</span>
                  <div>
                    <h3 className="text-sm font-bold text-[#1F2420] mb-1">{item.title}</h3>
                    <p className="text-sm text-[#4A4F49] leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── NG Actions ─── */}
        <section id="ng" className="py-12 md:py-16 bg-[#F6F4EF]">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-6 pb-3 border-b-2 border-[#2F5B43]">
              避けるべき行為5選
            </h2>
            <div className="space-y-4">
              {[
                { title: "花を包装したままにする", text: "届いた花を開封せずに置いておくと、蒸れて花が傷みます。届いたらすぐに開封し、水切りをして花瓶に生けてください。" },
                { title: "水道水を替えずに使い続ける", text: "日比谷花壇は、花瓶の水をできるだけ毎日取り換え、花瓶と茎のぬめりも取るとバクテリアの発生を抑えられると案内しています（2026年12月6日公式確認）。" },
                { title: "果物の近くに花を飾る", text: "りんごやバナナなどの果物はエチレンガスを放出します。このガスが花の老化を促進するため、果物の近くには花を飾らないでください。" },
                { title: "花びらに水をかける", text: "霧吹きなどで花びらに水をかけると、花びらにシミができたり、カビが発生したりする原因になります。水分は花瓶の水だけで十分です。" },
                { title: "ハサミではなく手でちぎる", text: "茎を手でちぎると導管が潰れ、水を吸い上げにくくなります。必ず清潔なハサミやカッターで斜めにカットしてください。" },
              ].map((item, i) => (
                <div key={i} className="bg-[#F7F1EC] rounded-md p-5 border border-[#D9BFB1] flex items-start gap-3">
                  <span className="text-[#B0694F] text-lg shrink-0">&#10005;</span>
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
              切り花のお手入れに関するよくある質問
            </h2>
            <div className="space-y-3">
              {faqItems.map((item, i) => (
                <div key={i} className="border border-[#DEDAD2] rounded-md overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between px-5 py-4 bg-[#F6F4EF] hover:bg-[#EDF1EC] transition-colors text-left"
                  >
                    <span className="text-sm font-medium text-[#1F2420] pr-4">Q. {item.q}</span>
                    <svg className={`w-4 h-4 text-[#6B6F6A] shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {openFaq === i && (
                    <div className="px-5 py-4 bg-white">
                      <p className="text-sm text-[#4A4F49] leading-relaxed">A. {item.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Summary + CTA ─── */}
        <section className="py-12 md:py-16 bg-[#F6F4EF]">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-6">
              基本の3つの手順で花持ちが大幅に向上します
            </h2>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-4 max-w-2xl mx-auto text-left">
              切り花を長持ちさせるために最も重要なのは、<strong>(1)水切り、(2)延命剤の使用、(3)こまめな水替え</strong>の3つです。この基本を実践することで、花を長く楽しみやすくなります。
            </p>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-8 max-w-2xl mx-auto text-left">
              花のサブスクで届いた花も、正しいお手入れによって長く楽しめます。品質保証制度があるサービスであれば、届いた時点で傷んでいた場合にも対応を受けられます。お手入れも含めて、花のある暮らしをお楽しみください。
            </p>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed mb-8 max-w-2xl mx-auto text-left">
              花の種類ごとの日持ちの日数は、<a href="/guides/nagamochi-shurui/" className="text-[#2F5B43] underline">長持ちする切り花の種類</a>で農研機構の資料の一覧をもとにまとめています。
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center flex-wrap">
              <a href="/services/medelu" className="inline-block bg-[#2F5B43] text-white font-bold text-base px-8 py-4 rounded-md hover:bg-[#234534] transition-colors">
                medeluの詳細を見る
              </a>
              <a href="/guides/flower-care" className="inline-block bg-white text-[#2F5B43] font-bold text-base px-8 py-4 rounded-md border-2 border-[#2F5B43] hover:bg-[#EDF1EC] transition-colors">
                お花のお手入れガイドを見る
              </a>
            </div>
            <a href="/" className="inline-block mt-4 text-sm text-[#4A4F49] hover:text-[#2F5B43] transition-colors underline">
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
              <p className="text-xs text-gray-400">花のサブスクを比較し、ご自身に合ったサービス選びを支援します。</p>
            </div>
            <nav className="flex flex-wrap justify-center gap-4 text-xs text-gray-400">
              <a href="/" className="hover:text-white transition-colors">トップページ</a>
              <a href="/#comparison" className="hover:text-white transition-colors">比較表</a>
              <a href="/#reviews" className="hover:text-white transition-colors">サービス詳細</a>
              <a href="/#faq" className="hover:text-white transition-colors">よくある質問</a>
            </nav>
          </div>
          <div className="border-t border-gray-600 pt-6 text-center">
            <p className="text-xs text-gray-500">当サイトはアフィリエイトプログラムに参加しています。リンク先のサービスで購入等が行われた場合、当サイトが紹介手数料を受け取ることがあります。</p>
            <p className="text-xs text-gray-500 mt-2">掲載情報は2026年10月17日時点のものです。ご利用前に、公式サイトにて最新情報をご確認ください。</p>
            <div className="flex flex-wrap justify-center gap-4 mt-4 text-xs text-gray-400">
              <a href="/terms-of-service" className="hover:text-white transition-colors">利用規約</a>
              <a href="/privacy-policy" className="hover:text-white transition-colors">プライバシーポリシー</a>
              <a href="/content-policy" className="hover:text-white transition-colors">記事の制作ポリシー</a>
            </div>
            <p className="text-xs text-gray-500 mt-4">&copy; 2026 flowerデリ All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  </>
  );
}
