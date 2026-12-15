import Link from "next/link";
import CareGuide, { CareTable, Src, careLink as a } from "@/app/components/CareGuide";
import { SRC, SRC1204 as S4, SRC1204B as S, SRC1204C as S4C } from "@/data/careSources";

// 2026-12-03 新設（kwexp 20:00 の回・競合 hanalabo.net の棚卸しから「花瓶 水の量」月472）。
// 手入れの方法は、延命剤メーカー（クリザール・ハイポネックス）と花の定期便・生花店の公式ページを 2026-12-03 に開いて確認した記載だけを載せる。
// 花の種類ごとの深水・浅水は日比谷花壇の一覧、割合は hanameku の記載。cm の目安は FLOWER（ダリア 2〜3cm）だけが示しているため、FLOWER の記載として載せる（2026-12-04 追記）。
const V = "2026年12月3日";

const faq = [
  { q: "花瓶の水はどのくらい入れればよいですか？", a: "hanamekuは、水揚げをした後の花であれば、ほとんどは花瓶の3分の1で十分と案内しています。枝ものや、アジサイのように葉が多く蒸散の激しい花は花瓶の5〜7割、ガーベラ・ヒマワリ・チューリップ・アネモネなどは少なめです。" },
  { q: "水が減ったら継ぎ足してもよいですか？", a: "クリザールは、水位が3分の1以下になったら、新しい水と延命剤（フラワーフード）を足すよう案内しています。延命剤を使わない場合は、継ぎ足しよりも水替えを優先してください。日比谷花壇は、できるだけ毎日取り替えるよう案内しています。" },
  { q: "種類の違う花を一緒に生けるときの水の量は？", a: "複数の花を合わせる場合の量を示した公式の記載は確認できませんでした（2026年12月3日時点）。花束について、日比谷花壇の母の日の案内は、花茎の全長の半分が水に浸かる状態を理想としています。ガーベラなど茎が傷みやすい花が多い場合は、少なめにして毎日替えるか、花瓶を分けて生けてください。" },
  { q: "花瓶の水は水道水でよいですか？", a: "水道水を使います。クリザールは冷たい新鮮な水道水をすすめています。青山フラワーマーケットは、市販のミネラルウォーターやアルカリイオン水は適さないと説明しています。" },
];

export default function Page() {
  return (
    <CareGuide
      path="/guides/kabin-mizu/"
      crumb="花瓶の水の量"
      date="2026-12-03"
      modified="2026-12-14"
      dateLabel={V}
      h1={["花瓶の水の量はどのくらい？", "花の種類別の深水・浅水を公式で比較"]}
      intro={<>花瓶に入れる水の量は、花の種類によって変わります。当サイトは{V}に、<strong>花の定期便・生花店と延命剤メーカーの公式ページ</strong>で、基本の量と、花の種類ごとの「深水」「浅水」の案内を確認しました。会社によって案内が異なる花もあわせて掲載しています。</>}
      summaryTitle={`花瓶の水の量の要点（${V}公式確認）`}
      summary={[
        <><strong>基本は花瓶の3分の1です</strong>（hanameku）。</>,
        <><strong>枝ものやアジサイは5〜7割</strong>、ガーベラ・ヒマワリ・球根の花は少なめにします（hanameku）。</>,
        <><strong>水位が3分の1以下になったら足します</strong>（クリザール）。</>,
        <><strong>チューリップは案内が分かれています。</strong>日比谷花壇は深水、hanamekuは少なめです。</>,
      ]}
      sections={[
        { title: "水の量の基本（4社の公式案内）", body: <>
          <CareTable head={["会社", "水の量の案内"]} rows={[
            [<Src key="1" href={SRC.hanameku}>hanameku</Src>, "ほとんどの花は花瓶の3分の1。多すぎると茎が腐りやすく、少なすぎるとうまく吸い上げられない"],
            [<Src key="2" href={SRC.hyponex}>ハイポネックス</Src>, "切り口が浸かる程度。暑い時期や花が多いときは減りが早いため、様子を見て調整する"],
            [<Src key="3" href={SRC.hibiyaMother}>日比谷花壇（母の日の花束）</Src>, "花茎の全長の半分が水に浸かる状態が理想"],
            [<Src key="4" href={SRC.chrysalHome}>クリザール</Src>, "水位が3分の1以下になったら、新しい水と延命剤を足す"],
          ]} />
          <p>少なめを案内する会社は茎の傷みを防ぐこと、多めを案内する会社は水切れを防ぐことに重点を置いています（当サイトの整理）。花束のように吸水量の多いものは多め、1種類を少ない本数で飾る場合は花に合わせて調整してください。</p>
        </> },
        { title: "花の種類別の深水・浅水", body: <>
          <p>日比谷花壇は、花の種類ごとに深水・浅水を示しています。hanameku・クリザール・青山フラワーマーケット・FLOWERに記載がある花は、その内容を並べました。</p>
          <CareTable head={["花", "日比谷花壇", "その他の会社の記載"]} rows={[
            ["バラ", "深水", "クリザール：水に浸かる下葉を取り除き、3分の1以下で足す"],
            ["アジサイ", "深水（葉はできるだけ取る）", "hanameku：花瓶の5〜7割／クリザール：水が好きな花のため水位を注視する／青山フラワーマーケット：深水（多め）（2026年12月14日確認）"],
            ["チューリップ", "深水", "hanameku：茎が腐りやすいため少なめ"],
            ["シャクヤク", "深水（葉はできるだけ取る）", "クリザール：3分の1以下で足す／青山フラワーマーケット：深め（2026年12月14日確認）"],
            ["スイートピー", "深水", "青山フラワーマーケット：吸水しにくく茎が傷みやすいため、花瓶の半分を目安にする（2026年12月14日確認）"],
            ["ガーベラ", "浅水（水替えの際に花瓶のぬめりを洗う）", "hanameku：少なめ／クリザール：あまり水を必要としない／青山フラワーマーケット：浅め（少なめ）（2026年12月14日確認）"],
            ["ヒマワリ", "浅水（水替えの際に花瓶のぬめりを洗う）", "hanameku：少なめ／クリザール：汚染に弱く、清潔な花瓶が重要／青山フラワーマーケット：浅め（少なめ）（2026年12月14日確認）"],
            ["ダリア", "浅水（茎が柔らかく傷みやすい）", "青山フラワーマーケット：浅め（少なめ）／FLOWER：2〜3cmほどの浅水（2026年12月4日確認）"],
            ["ラナンキュラス", "浅水（茎が細く空洞）", "青山フラワーマーケット：浅め／FLOWER：浅水（2026年12月4日確認）"],
            ["リシアンサス（トルコキキョウ）", "浅水", "クリザール：多くの水分を必要とするため水位に注意（生花店向けの案内）／青山フラワーマーケット：浅め（少なめ）（2026年12月14日確認）"],
          ]} />
          <p className="text-xs text-[#6B6F6A]">出典：<Src href={SRC.hibiyaType}>日比谷花壇「お花の特徴に合わせたお手入れ」</Src>／<Src href={SRC.hanameku}>hanameku</Src>／クリザール（<Src href={SRC.chrysalRose}>バラ</Src>・<Src href={SRC.chrysalHydrangea}>アジサイ</Src>・<Src href={SRC.chrysalGerbera}>ガーベラ</Src>・<Src href={SRC.chrysalSunflower}>ヒマワリ</Src>・<Src href={SRC.chrysalLisianthus}>リシアンサス</Src>）／青山フラワーマーケット（<Src href={S4.afmHydrangea}>アジサイ</Src>・<Src href={S4.afmPeony}>シャクヤク</Src>・<Src href={S4C.afmSweetpea}>スイートピー</Src>・<Src href={S4.afmGerbera}>ガーベラ</Src>・<Src href={S4.afmSunflower}>ヒマワリ</Src>・<Src href={S.afmDahlia}>ダリア</Src>・<Src href={S.afmRanunculus}>ラナンキュラス</Src>・<Src href={S.afmLisianthus}>リシアンサス</Src>）／FLOWER（<Src href={S.flowerMix}>ダリア</Src>・<Src href={S.flowerRanunculus}>ラナンキュラス</Src>）。cmで目安を示しているのは、この表ではFLOWERのダリアだけです。</p>
        </> },
        { title: "延命剤を使うときの水の量の決め方", body: <>
          <p>延命剤を使う場合は、水の量を先に決めてから、表示の倍率に合わせて加えます。ハイポネックスの<Src href={SRC.hyponexProduct}>「水あげ名人」</Src>は水で10倍に薄め、水500mLに約50mLです。クリザールは、小〜中くらいの花束には500mL分、大きな花束には2L分のフラワーフードが適していると<Src href={SRC.chrysalVase}>案内しています</Src>。</p>
          <p>青山フラワーマーケットは、<Src href={SRC.afmFff}>鮮度保持剤は薄めすぎても濃すぎても良い効果が得られない</Src>として、記載どおりの割合で希釈するよう案内しています。水を足すときも、水だけを足すと濃度が下がるため、延命剤を加えた水を使ってください。</p>
        </> },
      ]}
      faq={faq}
      related={<>花瓶がない場合は<Link href="/guides/kabin-daiyou/" className={a}>花瓶の代用になるもの</Link>、花ごとの詳しい手入れは<Link href="/guides/ajisai/" className={a}>紫陽花</Link>・<Link href="/guides/shakuyaku/" className={a}>芍薬</Link>・<Link href="/guides/himawari/" className={a}>ひまわり</Link>・<Link href="/guides/carnation/" className={a}>カーネーション</Link>・<Link href="/guides/gerbera/" className={a}>ガーベラ</Link>・<Link href="/guides/yuri/" className={a}>ユリ</Link>・<Link href="/guides/torukokikyou/" className={a}>トルコキキョウ</Link>・<Link href="/guides/kochouran/" className={a}>胡蝶蘭</Link>・<Link href="/guides/ranunculus/" className={a}>ラナンキュラス</Link>・<Link href="/guides/dahlia/" className={a}>ダリア</Link>・<Link href="/guides/sakura/" className={a}>桜</Link>・<Link href="/guides/calla/" className={a}>カラー</Link>・<Link href="/guides/anthurium/" className={a}>アンスリウム</Link>・<Link href="/guides/sweetpea/" className={a}>スイートピー</Link>・<Link href="/guides/delphinium/" className={a}>デルフィニウム</Link>・<Link href="/guides/kiku/" className={a}>菊</Link>・<Link href="/guides/anemone/" className={a}>アネモネ</Link>・<Link href="/guides/suisen/" className={a}>水仙</Link>・<Link href="/guides/stock/" className={a}>ストック</Link>・<Link href="/guides/kasumisou/" className={a}>かすみ草</Link>・<Link href="/guides/gloriosa/" className={a}>グロリオサ</Link>・<Link href="/guides/keitou/" className={a}>ケイトウ</Link>・<Link href="/guides/scabiosa/" className={a}>スカビオサ</Link>・<Link href="/guides/rindou/" className={a}>リンドウ</Link>・<Link href="/guides/pansy/" className={a}>パンジー</Link>・<Link href="/guides/eucalyptus/" className={a}>ユーカリ</Link>・<Link href="/guides/dracaena/" className={a}>ドラセナ</Link>・<Link href="/guides/clematis/" className={a}>クレマチス</Link>・<Link href="/guides/habotan/" className={a}>葉牡丹</Link>・<Link href="/guides/doudantsutsuji/" className={a}>ドウダンツツジ</Link>・<Link href="/guides/yukiyanagi/" className={a}>ユキヤナギ</Link>・<Link href="/guides/margaret/" className={a}>マーガレット</Link>の各ページをご覧ください。延命剤の倍率は<Link href="/guides/enmeizai/" className={a}>切り花延命剤の使い方</Link>、花瓶の選び方は<Link href="/guides/kabin/" className={a}>花瓶の選び方</Link>、花束で受け取った花は<Link href="/guides/hanataba/" className={a}>花束をもらったら最初にすること</Link>、生ける前の作業は<Link href="/guides/mizuage/" className={a}>花の水揚げの方法</Link>をご覧ください。</>}
      headline="花瓶の水の量はどのくらい？花の種類別の深水・浅水を公式で比較"
      description="花瓶に入れる水の量を、hanameku・日比谷花壇・ハイポネックス・クリザールの公式ページで2026年12月3日に確認しました。基本の割合、バラ・ガーベラ・アジサイなど10種類の深水と浅水、継ぎ足しの目安、会社によって案内が異なる花をまとめています。"
    />
  );
}
