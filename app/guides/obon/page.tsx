import PageHero from "@/app/components/PageHero";
import Header from "@/app/components/Header";

const faqs = [
  { q: "2027年のお盆はいつですか？", a: "月遅れ盆の地域では、2027年は8月13日（金）〜16日（月）です。地域によっては、7月13〜16日に行う「七月盆（新盆）」の地域もあります。お住まいや帰省先の慣習に合わせてご準備ください。" },
  { q: "新盆（初盆）とは何ですか？", a: "新盆（にいぼん・あらぼん／初盆）は、故人が亡くなって四十九日の忌明け後に初めて迎えるお盆のことです。花の色や供え方の決まりは宗派や地域で異なるため、菩提寺やご家族にご確認ください。" },
  { q: "お盆のお供えにはどのような花を使いますか？", a: "農林水産省の資料「花きの現状について」（令和8年6月）では、仏花の花として小菊が示され、小ギクはお盆や秋の彼岸が需要期とされています（2026年12月25日確認）。避ける花や色の決まりは、宗派や地域、家ごとの習わしで異なります。迷う場合は、菩提寺やご家族にご確認ください。" },
  { q: "花のサブスクの花をお盆のお供えに使えますか？", a: "通常の定期便はお盆専用の仏花アレンジではありませんが、届いた花から落ち着いた色合いの花を選び、茎の長さを整えることでお供えに使えます。medeluのNATURALコースは「自然色に馴染む色味の優しいブーケ」と案内されています（2026年12月25日公式確認）。専用の仏花が必要な場合は、定期便に加えて仏花セットを別途用意することをおすすめします。" },
  { q: "お盆の時期に合わせて届けてもらえますか？", a: "多くのサービスでは毎週・隔週・月1回から配送頻度を選べますが、特定の日付を指定できるサービスは限られます。medeluやbloomeeのスキップ機能を使って配送時期を調整し、お盆前に新しい花が届くようにする方法が現実的です。スキップの締切はサービスごとに異なるため、公式サイトでご確認ください。" },
  { q: "夏場のお供えの花を長持ちさせる方法はありますか？", a: "hanamekuは、夏の切り花の寿命の目安を3〜5日とし、毎日の水換えの際に茎の先を1〜2cmほど切ること、直射日光・高温・風の当たる場所を避けることを案内しています。線香の煙に含まれるエチレンも、切り花の老化に影響するとしています（2026年12月25日公式確認）。" },
];

export default function ObonPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"ホーム\",\"item\":\"https://ohana-delivery.com\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"ガイド\",\"item\":\"https://ohana-delivery.com/guides/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"お盆・新盆の花を花のサブスクで用意する方法\",\"item\":\"https://ohana-delivery.com/guides/obon/\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"Article\",\"headline\":\"お盆・新盆（初盆）の花を花のサブスクで用意する方法\",\"description\":\"お盆・新盆のお供えの花を花のサブスクで用意する方法を解説しています。\",\"datePublished\":\"2026-06-23T00:00:00+09:00\",\"dateModified\":\"2026-12-25T00:00:00+09:00\",\"author\":{\"@type\":\"Organization\",\"name\":\"flowerデリ\",\"url\":\"https://ohana-delivery.com/about/\"},\"publisher\":{\"@type\":\"Organization\",\"name\":\"flowerデリ\",\"url\":\"https://ohana-delivery.com\"},\"mainEntityOfPage\":{\"@type\":\"WebPage\",\"@id\":\"https://ohana-delivery.com/guides/obon/\"}}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }) }} />

      <div className="min-h-screen bg-[#FAF8F5] text-[#1F2420]">
        <Header />
        <main className="max-w-3xl mx-auto px-4 py-10">
          <nav className="text-xs text-gray-500 mb-4">
            <a href="/" className="hover:underline">ホーム</a> / <a href="/guides/" className="hover:underline">ガイド</a> / <span className="text-gray-700">お盆・新盆の花</span>
          </nav>

          <PageHero bleed path="/guides/obon/">
            <h1 className="text-2xl md:text-3xl font-bold mb-3 leading-snug">お盆・新盆（初盆）の花を花のサブスクで用意する方法【2027年】</h1>
            <p className="text-sm text-gray-600 mb-6">最終更新日：2026年12月25日 ／ flowerデリ編集部</p>
          </PageHero>

          <div className="bg-white rounded-md border border-[#DEDAD2] p-5 mb-8">
            <p className="font-bold text-[#5E7F66] mb-1">2027年のお盆の日程とお供えの花の選び方</p>
            <p className="text-sm leading-relaxed">2027年のお盆は<strong>8月13〜16日（月遅れ盆）</strong>です。農林水産省の資料では、<strong>仏花の花として小菊</strong>が示され、お盆は小ギクの需要期とされています。避ける花や色の決まりは、宗派や地域、家ごとの習わしで異なります。花のサブスクは専用の仏花ではありませんが、色味の優しいコース（medeluのNATURALなど）を選び、<strong>スキップ機能で配送をお盆前に調整</strong>する方法があります。</p>
          </div>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-3 border-l-4 border-[#D6D2C8] pl-3">2027年のお盆・新盆の日程</h2>
            <p className="text-sm leading-relaxed text-gray-700">月遅れ盆の地域では、2027年は<strong>8月13日（金）〜16日（月）</strong>です。地域によっては、7月13〜16日の「七月盆」の地域もあります。<strong>新盆（初盆）</strong>は、故人が四十九日の忌明け後に初めて迎えるお盆です。花の色や供え方の決まりは宗派や地域で異なるため、菩提寺やご家族にご確認ください。</p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-3 border-l-4 border-[#D6D2C8] pl-3">お盆のお供えに使う花と、確認しておくこと</h2>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-white rounded-md border border-[#DEDAD2] p-4">
                <p className="font-bold text-[#5E7F66] mb-2">公的な資料にある花</p>
                <p className="text-gray-700 leading-relaxed">農林水産省の資料では、仏花の花として小菊（黄色など）が示されています。小ギクは、お盆や秋の彼岸が需要期とされています。</p>
              </div>
              <div className="bg-white rounded-md border border-[#DEDAD2] p-4">
                <p className="font-bold text-[#5E7F66] mb-2">避ける花・色の決まり</p>
                <p className="text-gray-700 leading-relaxed">宗派や地域、家ごとの習わしで異なります。当サイトでは、避ける花をまとめて示した公的な資料を確認できていません。菩提寺やご家族にご確認ください。</p>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">出典：<a href="https://www.maff.go.jp/j/seisan/kaki/flower/attach/pdf/index-128.pdf" target="_blank" rel="noopener noreferrer" className="underline">農林水産省「花きの現状について」（令和8年6月・PDF）</a>をもとに当サイトが要約（2026年12月25日確認）。</p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-3 border-l-4 border-[#D6D2C8] pl-3">花のサブスクをお盆のお供えに活用する手順</h2>
            <ol className="space-y-3 text-sm text-gray-700">
              <li className="bg-white rounded-md border border-[#DEDAD2] p-4"><strong>1. 落ち着いた色のコースを選ぶ</strong>：medeluのNATURALコースは「自然色に馴染む色味の優しいブーケ」と案内されています（2026年12月25日公式確認）。</li>
              <li className="bg-white rounded-md border border-[#DEDAD2] p-4"><strong>2. スキップ機能で配送を調整する</strong>：medeluやbloomeeのスキップ機能で、お盆前に新しい花が届くよう時期を合わせます（締切はサービスごとに異なるため、公式サイトでご確認ください）。</li>
              <li className="bg-white rounded-md border border-[#DEDAD2] p-4"><strong>3. 届いた花からお供え用を整える</strong>：お供えに使う花を選び、仏壇の花立に合わせて茎を切りそろえます。専用の仏花が必要な場合は、定期便に加えて別途ご用意ください。</li>
            </ol>
            <p className="text-sm mt-4"><a href="/guides/butsudan/" className="text-[#5E7F66] underline">→ 仏壇・仏花の選び方の詳細</a></p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-4 border-l-4 border-[#D6D2C8] pl-3">よくある質問</h2>
            <div className="space-y-3">
              {faqs.map((f, i) => (
                <details key={i} className="bg-white rounded-md border border-[#DEDAD2] p-4">
                  <summary className="font-bold cursor-pointer text-sm">{f.q}</summary>
                  <p className="text-sm text-gray-700 mt-2 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="mb-4 bg-white rounded-md border border-[#DEDAD2] p-5">
            <h2 className="text-lg font-bold mb-3">関連ガイド</h2>
            <ul className="space-y-2 text-sm">
              <li><a href="/compare/osonae/" className="text-[#5E7F66] underline">仏花・お供えの花の定期便・通販の比較（8社の公式情報を確認）</a></li>
              <li><a href="/guides/butsudan/" className="text-[#5E7F66] underline">仏壇に供える仏花の選び方と花のサブスク</a></li>
              <li><a href="/guides/flower-care/" className="text-[#5E7F66] underline">花を長持ちさせるお手入れ方法</a></li>
              <li><a href="/compare/cheap/" className="text-[#5E7F66] underline">安い花のサブスクの比較</a></li>
            </ul>
          </section>
        </main>

        <footer className="bg-[#1F2420] text-white py-10">
          <div className="max-w-5xl mx-auto px-4">
            <div className="border-t border-gray-600 pt-6 text-center">
              <p className="text-xs text-gray-500">当サイトはアフィリエイトプログラムに参加しています。リンク先のサービスで購入等が行われた場合、当サイトが紹介手数料を受け取ることがあります。</p>
              <p className="text-xs text-gray-500 mt-2">お盆の日程は2026年12月24日に2027年の日付へ更新しました。サービスの掲載情報は2026年10月17日時点のものです。最新の料金・サービス内容・配送日程は、各公式サイトにてご確認ください。お盆の時期・慣習は地域・宗派により異なります。</p>
              <div className="flex flex-wrap justify-center gap-4 mt-4 text-xs text-gray-400">
                <a href="/terms-of-service/" className="hover:text-white transition-colors">利用規約</a>
                <a href="/privacy-policy/" className="hover:text-white transition-colors">プライバシーポリシー</a>
                <a href="/content-policy/" className="hover:text-white transition-colors">記事の制作ポリシー</a>
              </div>
              <p className="text-xs text-gray-500 mt-4">&copy; 2026 flowerデリ All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
