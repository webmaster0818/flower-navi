import Link from "next/link";
import CareGuide, { CareTable, Src, careLink as a } from "@/app/components/CareGuide";
import { SRC1206 as S } from "@/data/careSources";

// 2026-12-06 新設（kwexp 深夜2時の回・競合 hanalabo.net の棚卸しから「枝もの 水揚げ」月136）。
// guides/mizuage は花全般の水揚げ、guides/sakura は桜に限った手入れ。こちらは枝もの全般の水揚げを5社の案内で比較する。
// 青山フラワーマーケット・hanameku・ハイポネックス・LIFFT・FLOWER の公式ページを 2026-12-06 に開いて確認した記載だけを載せる。
const V = "2026年12月6日";

const faq = [
  { q: "枝ものの水揚げで、割りは十文字と一文字のどちらにしますか？", a: "青山フラワーマーケットは、枝の太さが1.5cm以上なら十文字に、1cmほどなら一文字に割りを入れるとしています。細めの枝は斜めにカットするだけでもよいとしています。hanamekuとLIFFTは十字（十文字）の切り込みを案内しています（2026年12月6日確認）。" },
  { q: "枝の皮を削るのはなぜですか？", a: "FLOWERは、繊維がたくさん出ていると水を吸いやすいため、枝の表面の皮を削ぐ方法をすすめています。ハイポネックスも、先端部分の皮を刃物で削っておくことをすすめています。" },
  { q: "枝ものは花瓶にどのくらい水を入れますか？", a: "hanamekuは、茎が硬い枝ものは花瓶の5〜7割のたっぷりの水を入れるとしています。青山フラワーマーケットも深水に生けるとしています。一方、FLOWERのドウダンツツジのページは枝の長さの1/5〜1/4ほどとし、多すぎると枝がぬめりやすいとしています。会社や枝の種類で案内が異なります。" },
  { q: "水揚げに木槌を使ってもよいですか？", a: "ハイポネックスは、枝を割る方法の一つとして、木槌で砕く方法を紹介しています。十字に切り込みを入れる方法と並べて挙げています。" },
  { q: "枝ものが元気をなくしたときはどうすればよいですか？", a: "LIFFTは、元気がないときは丈の半分以上が水に浸かるように深い容器に一晩浸ける方法を案内しています。ハイポネックスも、深水は1時間以上がおすすめで、必要に応じて一晩吸水させるとしています。花びらやガクが水に濡れないように注意します。" },
];

export default function Page() {
  return (
    <CareGuide
      path="/guides/edamono-mizuage/"
      crumb="枝ものの水揚げ方法"
      date="2026-12-06"
      modified="2026-12-23"
      dateLabel={V}
      h1={["枝ものの水揚げ方法", "割りの入れ方・皮の削り方・水の量を公式5社で比較"]}
      intro={<>桜・ドウダンツツジ・ユキヤナギなどの枝もの（枝物）は、茎が硬く水を吸いにくいため、切り口を割るなどの水揚げを行います。当サイトは{V}に、<strong>青山フラワーマーケット・hanameku・ハイポネックス・LIFFT・FLOWERの公式ページ</strong>を開き、枝ものの水揚げの方法を同じ項目で並べました。割りの入れ方は各社でほぼ共通しますが、枝の太さによる使い分けや花瓶の水の量は、会社によって書き方が異なります。</>}
      summaryTitle={`枝ものの水揚げの要点（${V}公式確認）`}
      summary={[
        <><strong>水に浸かる部分の花・葉と、不要な小枝を取ります</strong>（青山フラワーマーケット・FLOWER）。</>,
        <><strong>枝を斜めに切り、縦に割りを入れます。</strong>太さ1.5cm以上は十文字、1cmほどは一文字（青山フラワーマーケット）。</>,
        <><strong>皮を削る・木槌で砕く方法もあります</strong>（ハイポネックス・FLOWER）。</>,
        <><strong>割った後は深水で水を吸わせます</strong>（青山フラワーマーケット・FLOWER・LIFFT）。</>,
        <><strong>花瓶の水の量は、茎が硬い枝ものは花瓶の5〜7割です</strong>（hanameku）。FLOWERはドウダンツツジについて、枝の長さの1/5〜1/4ほどとしています。</>,
      ]}
      sections={[
        { title: "枝の切り口の処理を5社で比較", body: <>
<CareTable head={["会社", "切り口の処理（公式の案内）"]} rows={[
            ["青山フラワーマーケット", "斜めにカットし、さらに縦に割りを入れる。太さ1.5cm以上は十文字、1cmほどは一文字。細めの枝は斜めのカットだけでもよく、折れそうなら折って木の繊維を出すのも効果的"],
            ["hanameku", "大きく太い枝ものに有効。茎を縦に切断し十文字に割る"],
            ["ハイポネックス", "茎の先端を割ったり割いたりする。木槌で砕く方法、十字に切り込みを入れる方法がある。先端部分の皮を刃物で削っておくのもおすすめ"],
            ["LIFFT", "茎の根元に十字の切り込みを入れる。枝物など吸水しにくい植物に効果的"],
            ["FLOWER", "切り口を斜めにカットし、断面に縦の割りを入れる（太い枝は十字）。枝の表面の皮を削ぐのもおすすめ"],
          ]} />
          <p>5社とも「切り口を割って水に触れる面を増やす」点は共通しています。枝の太さで十文字と一文字を使い分ける基準を数字で示していたのは、確認した中では青山フラワーマーケットだけでした。枝は硬いため、ハサミやナイフの扱いに注意します（FLOWER）。道具の選び方は<Link href="/guides/hanabasami/" className={a}>花ばさみの選び方</Link>・<Link href="/guides/flower-knife/" className={a}>フローリストナイフの使い方</Link>をご覧ください。</p>
          <p className="text-xs text-[#6B6F6A]">出典：<Src href={S.afmBranch}>青山フラワーマーケット「春の枝物のお手入れ方法」</Src>／<Src href={S.hanamekuCare}>hanameku「切り花を長持ちさせるには？」</Src>／<Src href={S.hyponex}>ハイポネックス「切り花を長持ちさせるには？」</Src>／<Src href={S.lifftMizuage}>LIFFT「お花を2倍長持ちさせる『水揚げ』完全ガイド」</Src>／<Src href={S.flowerDoudanArticle}>FLOWER「ドウダンツツジのお世話方法」</Src></p>
        </> },
        { title: "深水の時間と、花瓶の水の量", body: <>
<CareTable head={["会社", "水揚げ（深水）", "花瓶に生けた後の水の量"]} rows={[
            ["青山フラワーマーケット", "（記載なし）", "深水にする"],
            ["hanameku", "（枝もの固有の記載なし）", "茎が硬い枝ものは花瓶の5〜7割のたっぷりの水"],
            ["ハイポネックス", "深水は1時間以上。必要に応じて一晩", "（枝もの固有の記載なし）"],
            ["LIFFT", "元気がないときは丈の半分以上が浸かる深い容器に一晩", "（枝もの固有の記載なし）"],
            ["FLOWER", "容器に8割ほど水を入れて2〜4時間（ドウダンツツジ）", "枝の長さの1/5〜1/4ほど（ドウダンツツジ）"],
          ]} />
          <p>花瓶の水の量は、hanamekuと青山フラワーマーケットが「たっぷり・深水」とする一方、FLOWERのドウダンツツジのページは多すぎると枝がぬめりやすいとして1/5〜1/4ほどとしています。枝の種類や花瓶の形によって適した量が変わるため、水の減り方と枝のぬめりを見ながら調整します。花の種類ごとの水の量は<Link href="/guides/kabin-mizu/" className={a}>花瓶の水の量</Link>で比べています。</p>
          <p>青山フラワーマーケットは、花木は乾燥にとても弱いため、エアコン等による部屋の乾燥に注意するとしています。また、つぼみから花が咲くまでは多くの栄養を必要とするため、切花鮮度保持剤を使うとより長く楽しめるとしています。延命剤の分量は<Link href="/guides/enmeizai/" className={a}>切り花延命剤の使い方</Link>をご覧ください。</p>
          <p className="text-xs text-[#6B6F6A]">出典：<Src href={S.afmBranch}>青山フラワーマーケット</Src>／<Src href={S.hanamekuArrived}>hanameku「お花が届いた♪慌てないための下準備と飾り方のコツ」</Src>／<Src href={S.hyponex}>ハイポネックス</Src>／<Src href={S.lifftMizuage}>LIFFT</Src>／<Src href={S.flowerDoudanLong}>FLOWER「ドウダンツツジ（ロングサイズ）」商品ページ</Src></p>
        </> },
        { title: "青山フラワーマーケットが共通の手入れとして挙げる枝もの", body: <>
<p>青山フラワーマーケットは、桜を例に手順を紹介したうえで、<strong>桃・梅・コデマリ・アオモジ・ユキヤナギ</strong>も共通のお手入れで楽しめるとしています（{V}確認）。当サイトでは、枝ものごとの手入れを次のページにまとめています。</p>
<ul className="list-disc pl-5 space-y-1">
            <li><Link href="/guides/sakura/" className={a}>桜の切り花の手入れ</Link></li>
            <li><Link href="/guides/yukiyanagi/" className={a}>ユキヤナギ（雪柳）の切り花の手入れ</Link></li>
            <li><Link href="/guides/doudantsutsuji/" className={a}>ドウダンツツジを花瓶に飾る方法</Link></li>
            <li><Link href="/guides/eucalyptus/" className={a}>ユーカリの切り花の手入れ</Link></li>
          </ul>
        </> },
      ]}
      faq={faq}
      related={<>枝の長さに合う花瓶は<Link href="/guides/edamono-kabin/" className={a}>枝ものに合う花瓶の選び方</Link>、香りを楽しむ枝ものは<Link href="/guides/kuchinashi/" className={a}>クチナシの切り花の手入れ</Link>、実ものの枝は<Link href="/guides/hypericum/" className={a}>ヒペリカムの切り花の手入れ</Link>、花全般の水揚げ（水切り・湯揚げ・焼き揚げ）は<Link href="/guides/mizuage/" className={a}>花の水揚げの方法</Link>、枝ものが届く定期便は<Link href="/compare/edamono/" className={a}>枝もの定期便の比較</Link>をご覧ください。</>}
      headline="枝ものの水揚げ方法｜割りの入れ方・皮の削り方・水の量を公式5社で比較"
      description="枝もの（枝物）の水揚げ方法を、青山フラワーマーケット・hanameku・ハイポネックス・LIFFT・FLOWERの公式ページで2026年12月6日に確認しました。枝の太さ別の割りの入れ方、皮を削る・木槌で砕く方法、深水の量と時間、花瓶の水の量を5社の案内で比較しています。"
    />
  );
}
