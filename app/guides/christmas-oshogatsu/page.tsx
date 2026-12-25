import PageHero from "@/app/components/PageHero";
import Header from "@/app/components/Header";

const faqs = [
  { q: "クリスマスに間に合うように花のサブスクを始められますか？", a: "お届け日を選べるサービスであれば、クリスマスに合わせて申し込めます。HitoHanaの定期便はお届け日を選んで申し込めます（選べない日もあります）。bloomeeのベーシックプランは水〜日曜日の中から日付と時間帯を指定でき、お試しプラン・グリーンプランは水〜金曜日のお届けで日付は指定できません（2026年10月20日公式確認）。お届けできる日は申し込み画面でご確認ください。年末年始は休業するサービスもあります。" },
  { q: "お正月飾り・しめ飾りの代わりに花を飾ってもよいですか？", a: "しめ飾りや門松には年神様を迎える意味があるため、花はその代わりではなく、一緒に飾る「正月花」として取り入れる方法があります。日比谷花壇は、正月花として松竹梅のほかに菊や蘭を挙げ、菊を使う場合は輪菊と小菊を避けるよう案内しています。正月飾りは12月28日までに飾るのが一般的で、間に合わない場合は30日が適しているとしています（2026年12月24日確認）。" },
  { q: "冬は花が長持ちしますか？", a: "ハイポネックスは、冬がもっとも長持ちさせやすい季節で、暖房の効いた部屋よりも肌寒い部屋のほうが長持ちしやすいとしています（2026年12月6日確認）。暖房の風が直接当たる場所は避けてください。詳しくは「冬の切り花の手入れ」のページをご覧ください。" },
  { q: "ギフトとして贈る場合の予算はどのくらいですか？", a: "金額に公的な目安はないため、当サイトでは相場を示していません。予算は1回あたりの料金と贈る回数で決まります。例として、LIFFTのギフトチケットは1か月3,850円・3か月10,450円（税込・2026年10月24日公式確認）です。" },
  { q: "気に入らなかった場合は解約できますか？", a: "回数の条件がないサービス（medelu・AND PLANTS・HitoHana など）は、いつでも解約できます。bloomeeは最初の4回分のお届けが約束されており、それ以降は週単位で停止・再開できます（2026年10月20日公式確認）。贈り主が申し込んだ場合、停止・解約の手続きは贈り主が行います。" },
];

export default function ChristmasOshogatsuPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"ホーム\",\"item\":\"https://ohana-delivery.com\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"ガイド\",\"item\":\"https://ohana-delivery.com/guides/\"},{\"@type\":\"ListItem\",\"position\":3,\"name\":\"クリスマス・お正月に飾る花のサブスク\",\"item\":\"https://ohana-delivery.com/guides/christmas-oshogatsu/\"}]}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"Article\",\"headline\":\"クリスマス・お正月に飾る花のサブスク・花ギフトおすすめ\",\"description\":\"クリスマス・お正月に飾る花のサブスクのおすすめと選び方を解説しています。\",\"datePublished\":\"2026-07-10T00:00:00+09:00\",\"dateModified\":\"2026-12-25T00:00:00+09:00\",\"author\":{\"@type\":\"Organization\",\"name\":\"flowerデリ\",\"url\":\"https://ohana-delivery.com/about/\"},\"publisher\":{\"@type\":\"Organization\",\"name\":\"flowerデリ\",\"url\":\"https://ohana-delivery.com\"},\"mainEntityOfPage\":{\"@type\":\"WebPage\",\"@id\":\"https://ohana-delivery.com/guides/christmas-oshogatsu/\"}}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }) }} />

      <div className="min-h-screen bg-[#FAF8F5] text-[#1F2420]">
        <Header />
        <main className="max-w-3xl mx-auto px-4 py-10">
          <nav className="text-xs text-gray-500 mb-4">
            <a href="/" className="hover:underline">ホーム</a> / <a href="/guides/" className="hover:underline">ガイド</a> / <span className="text-gray-700">クリスマス・お正月に飾る花のサブスク</span>
          </nav>

          <PageHero bleed path="/guides/christmas-oshogatsu/">
            <h1 className="text-2xl md:text-3xl font-bold mb-3 leading-snug">クリスマス・お正月に飾る花のサブスク・花ギフトおすすめ【2026年】</h1>
            <p className="text-sm text-gray-600 mb-6">最終更新日：2026年12月25日 ／ flowerデリ編集部</p>
          </PageHero>

          <div className="bg-white rounded-md border border-[#DEDAD2] p-5 mb-8">
            <p className="font-bold text-[#5E7F66] mb-1">クリスマスからお正月にかけて花のサブスクを利用する際の要点</p>
            <p className="text-sm leading-relaxed">冬は切り花が長持ちしやすく、<strong>クリスマスからお正月にかけては花を飾るのに適した季節</strong>です。毎回新しい花が届く<strong>花のサブスク</strong>であれば、クリスマスの華やかなアレンジから、松・千両・葉牡丹などの<strong>正月花</strong>まで楽しめます。年末年始はお届けを休むサービスがあるため、<strong>申し込む前に休業の日程</strong>をご確認ください。「プレゼントとして送る」で申し込めるbloomee、お届け日を選べるHitoHana、配送先を相手の住所にして注文できるAND PLANTSが適しています。</p>
          </div>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-3 border-l-4 border-[#D6D2C8] pl-3">クリスマス・お正月に花のサブスクが向く理由</h2>
            <p className="text-sm leading-relaxed text-gray-700">冬は気温が低く、切り花が夏より長持ちします。クリスマスは赤・白・グリーンの華やかなアレンジ、年末年始は松・千両・菊・葉牡丹などの和の花材で、新年らしい華やかさを演出できます。日比谷花壇は、松竹梅のほかに菊や蘭も正月花に使えると案内しています（出典：<a href="https://www.hibiyakadan.com/item/LIFESTYLE_Z_0097.html" target="_blank" rel="noopener noreferrer" className="underline">日比谷花壇「正月飾りの花の意味は？」</a>・2026年12月24日確認）。届く花の内容はサービスによって異なり、正月向けの花材が入るとは限りません。</p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-3 border-l-4 border-[#D6D2C8] pl-3">クリスマス・お正月に花のサブスクを使う3つのメリット</h2>
            <ul className="space-y-3 text-sm text-gray-700">
              <li className="bg-white rounded-md border border-[#DEDAD2] p-4"><strong>① 冬は花が長持ちします</strong>：ハイポネックスは、冬がもっとも切り花を長持ちさせやすい季節としています（<a href="/guides/fuyu/" className="underline">冬の切り花の手入れ</a>）。</li>
              <li className="bg-white rounded-md border border-[#DEDAD2] p-4"><strong>② 季節の花材が手間なく届きます</strong>：おまかせのサービスでは、花店が選んだ花がまとめて届きます。松や千両などの正月花を必ず使いたい場合は、単品の正月用アレンジもご検討ください。</li>
              <li className="bg-white rounded-md border border-[#DEDAD2] p-4"><strong>③ ギフトにも自宅用にも利用できます</strong>：届け先を相手の住所にして申し込めば贈り物にでき、ご自宅の年末年始の彩りにも使えます。</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-3 border-l-4 border-[#D6D2C8] pl-3">年末年始のお届け・休業の予定（2026〜2027年）</h2>
            <p className="text-sm leading-relaxed text-gray-700 mb-3">年末年始はお届けを休むサービスがあります。公式のお知らせで日付を確認できたサービスは次のとおりです。ここにないサービスは、申し込む前に公式サイトでご確認ください。</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-[#DEDAD2]">
                <thead className="bg-[#F3F6F2]">
                  <tr><th className="p-3 text-left">サービス</th><th className="p-3 text-left">年末年始の予定</th><th className="p-3 text-left">公式の確認日</th></tr>
                </thead>
                <tbody>
                  <tr className="border-t border-[#DEDAD2]"><td className="p-3 font-medium"><a href="/services/hibiya-kadan/" className="text-[#2F5B43] underline">日比谷花壇（通販）</a></td><td className="p-3">12月30日〜1月8日はお届け不可（商品により異なる）。1月1日〜3日の問い合わせへの返答は1月4日以降</td><td className="p-3 whitespace-nowrap">12月25日</td></tr>
                  <tr className="border-t border-[#DEDAD2]"><td className="p-3 font-medium"><a href="/services/hanameku/" className="text-[#2F5B43] underline">ハナメク</a></td><td className="p-3">12月29日〜1月3日は休業。ライトプランは1月1日・8日のお届けを休み、1月15日に変更</td><td className="p-3 whitespace-nowrap">12月25日</td></tr>
                  <tr className="border-t border-[#DEDAD2]"><td className="p-3 font-medium"><a href="/services/tasuhana/" className="text-[#2F5B43] underline">タスハナ</a></td><td className="p-3">12月26日〜1月4日は休業。問い合わせへの連絡は1月5日から順次</td><td className="p-3 whitespace-nowrap">12月25日</td></tr>
                  <tr className="border-t border-[#DEDAD2]"><td className="p-3 font-medium"><a href="/services/hanaprime/" className="text-[#2F5B43] underline">ハナプライム</a></td><td className="p-3">1月2日〜4日は定期便のお届けなし。年始のお届けは1月5日から（地域により6日から）</td><td className="p-3 whitespace-nowrap">12月25日</td></tr>
                  <tr className="border-t border-[#DEDAD2]"><td className="p-3 font-medium"><a href="/services/nihon-sogo-engei/" className="text-[#2F5B43] underline">日本総合園芸</a></td><td className="p-3">12月31日〜1月4日は休業。年内の注文への対応は、12月25日までに決済・入金を確認できた分まで。以降は1月5日から順次</td><td className="p-3 whitespace-nowrap">12月25日</td></tr>
                  <tr className="border-t border-[#DEDAD2]"><td className="p-3 font-medium"><a href="/services/aoyama-flower-market/" className="text-[#2F5B43] underline">青山フラワーマーケット</a></td><td className="p-3">12月31日〜1月6日のお届け分は延期（配送に2日かかる地域は1月1日〜7日）</td><td className="p-3 whitespace-nowrap">12月11日</td></tr>
                  <tr className="border-t border-[#DEDAD2]"><td className="p-3 font-medium"><a href="/services/nekohana/" className="text-[#2F5B43] underline">ネコハナ</a></td><td className="p-3">バラの配送は12月29日〜1月9日が休止</td><td className="p-3 whitespace-nowrap">11月30日</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-500 mt-2">確認日はいずれも2026年です。公式のお知らせへのリンクは、各サービスのページに掲載しています。日本総合園芸の出典：<a href="https://nihon-sogo-engei.com/news/news-25824/" target="_blank" rel="noopener noreferrer" className="underline">年末年始休業のお知らせ</a>。</p>
          </section>

          <section className="mb-8">
            <h2 className="text-xl font-bold mb-3 border-l-4 border-[#D6D2C8] pl-3">クリスマス・お正月に向いているサービス</h2>
            <p className="text-sm leading-relaxed text-gray-700 mb-3">ボリュームと、ギフトとしての贈りやすさ（申し込み方法・お届け日の指定）で選ぶことをおすすめします。各サービスの料金・回数の条件・配送の詳細は、比較ページにてご確認ください。</p>
            <ul className="space-y-2 text-sm">
              <li className="bg-white rounded-md border border-[#DEDAD2] p-4"><a href="/services/bloomee/" className="text-[#5E7F66] font-bold underline">bloomee（ブルーミー）</a>：お届け先の入力画面で「プレゼントとして送る」を選ぶと、送り主の名前を登録できます（2026年10月20日公式確認）</li>
              <li className="bg-white rounded-md border border-[#DEDAD2] p-4"><a href="/services/hitohana/" className="text-[#5E7F66] font-bold underline">HitoHana（ヒトハナ）</a>：定期便はお届け日を選んで申し込めます（選べない日もあります）</li>
              <li className="bg-white rounded-md border border-[#DEDAD2] p-4"><a href="/services/and-plants/" className="text-[#5E7F66] font-bold underline">AND PLANTS</a>：配送先を相手の住所、請求先をご自身の住所にして注文します。定期便はラッピングとメッセージカードに対応していません（2026年10月20日公式確認）</li>
            </ul>
            <p className="text-sm mt-4"><a href="/compare/cheap/" className="text-[#5E7F66] underline">→ 料金で選ぶ場合：安い花のサブスクの比較</a></p>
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
              <li><a href="/guides/poinsettia/" className="text-[#5E7F66] underline">ポインセチアの切り花の手入れ</a></li>
              <li><a href="/guides/present/" className="text-[#5E7F66] underline">花のサブスクをプレゼントに贈る方法</a></li>
              <li><a href="/guides/keirou-no-hi/" className="text-[#5E7F66] underline">敬老の日に贈る花のサブスクおすすめ</a></li>
              <li><a href="/guides/seasonal-flowers/" className="text-[#5E7F66] underline">季節の花で選ぶ花のサブスク</a></li>
              <li><a href="/compare/cheap/" className="text-[#5E7F66] underline">安い花のサブスクの比較</a></li>
            </ul>
          </section>
        </main>

        <footer className="bg-[#1F2420] text-white py-10">
          <div className="max-w-5xl mx-auto px-4">
            <div className="border-t border-gray-600 pt-6 text-center">
              <p className="text-xs text-gray-500">当サイトはアフィリエイトプログラムに参加しています。リンク先のサービスで購入等が行われた場合、当サイトが紹介手数料を受け取ることがあります。</p>
              <p className="text-xs text-gray-500 mt-2">年末年始の予定は表の確認日、そのほかの掲載情報は2026年10月24日時点のものです。最新の料金・サービス内容・配送日程は、各公式サイトにてご確認ください。</p>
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
