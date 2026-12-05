import Link from "next/link";
import CareGuide, { CareTable, Src, careLink as a } from "@/app/components/CareGuide";
import { SRC1206 as S } from "@/data/careSources";

// 2026-12-06 新設（kwexp 深夜2時の回・競合 hanalabo.net の棚卸しから「マーガレット 切り花」月112）。
// 手入れの方法は、FLOWER（商品ページ・読みもの）と LIFFT の公式ページを 2026-12-06 に開いて確認した記載だけを載せる。
// FLOWER の読みものは花言葉の記事だが、花言葉は型外のため載せず、開花時期・日持ち・置き場所の記載だけを使う。
const V = "2026年12月6日";

const faq = [
  { q: "マーガレットの切り花は何日くらい持ちますか？", a: "FLOWERは、マーガレットの切り花は適切なお手入れをすることで約1週間から2週間ほど鮮やかさを保てるとしています（2026年12月6日確認）。家庭での日数は、購入時の状態や室温、水の管理によって変わります。" },
  { q: "マーガレットがすぐにしおれてしまいます。", a: "FLOWERは、マーガレットは茎が細く水下がりしやすい一方、回復もしやすい花だとしています。水切りをして深めの水にしっかりつけると、だんだんと元気になると案内しています。湯揚げもすすめられています。" },
  { q: "マーガレットの湯揚げのやり方は？", a: "LIFFTは、マーガレットを湯揚げに適した花に挙げ、80℃〜100℃の熱湯に茎の先端1cmを20〜40秒ほど浸け、すぐに冷水に移す手順を案内しています。花や葉に蒸気が当たらないよう、新聞紙などで包んでから行います。" },
  { q: "マーガレットの花瓶の水はどのくらいですか？", a: "FLOWERは、水揚げが終わったら毎日のお世話は浅水で、水換えは毎日するよう案内しています。水に浸かる部分の葉は間引くと長持ちするとしています。" },
  { q: "マーガレットの切り花はどこに飾ればよいですか？", a: "FLOWERは、直射日光を避け、涼しい場所に置くと美しさを長持ちさせられるとしています。" },
];

export default function Page() {
  return (
    <CareGuide
      path="/guides/margaret/"
      crumb="マーガレットの切り花の手入れ"
      date="2026-12-06"
      dateLabel={V}
      h1={["マーガレットの切り花の手入れ", "水揚げ・湯揚げ・日持ちの目安を公式で確認"]}
      intro={<>マーガレットは、春から初夏と、秋の11月から翌年の6月の暖かい時期に花を咲かせ、白・ピンク・黄色の花があります（FLOWER）。花首が細く、水下がりしやすい花です。当サイトは{V}に、<strong>FLOWERのマーガレットの商品ページと読みもの、LIFFTの水揚げの解説ページ</strong>を開き、届いたときの水揚げ、しおれたときの湯揚げ、日持ちの目安を確認しました。</>}
      summaryTitle={`マーガレットの切り花の手入れの要点（${V}公式確認）`}
      summary={[
        <><strong>届いたら茎先を切り、茎の7〜8割が浸かる深い水に数時間つけます</strong>（FLOWER）。</>,
        <><strong>水揚げ後は浅水にし、水換えは毎日行います</strong>（FLOWER）。</>,
        <><strong>しおれたら水切りと深水、または湯揚げで戻します</strong>（FLOWER・LIFFT）。</>,
        <><strong>日持ちの目安は約1週間から2週間</strong>。直射日光を避けた涼しい場所に飾ります（FLOWER）。</>,
      ]}
      sections={[
        { title: "届いたマーガレットを生ける手順", body: <>
<ol className="list-decimal pl-5 space-y-2">
            <li><strong>茎先をカットし、深い水につける</strong>：茎の7〜8割が浸かるくらいの深い水に数時間つけます。水圧で花に水が届きます（FLOWER）。</li>
            <li><strong>水に浸かる部分の葉を間引く</strong>：思い切って間引くと長持ちします（FLOWER）。</li>
            <li><strong>浅水で生ける</strong>：水揚げが終わったら、毎日のお世話は浅水で行います（FLOWER）。</li>
            <li><strong>水は毎日替える</strong>：切り花の栄養剤を使うと、バクテリアの増加を減らせます（FLOWER）。</li>
          </ol>
          <p>FLOWERの商品ページは、花首が細いため取り扱いに気をつけること、水下がりしやすい花なので必ず手入れをすることを注意書きとして記載しています。</p>
          <p className="text-xs text-[#6B6F6A]">出典：<Src href={S.flowerMargaret}>FLOWER「マーガレット」商品ページ</Src></p>
        </> },
        { title: "しおれたときの戻し方（水切り・深水・湯揚げ）", body: <>
<CareTable head={["方法", "公式の案内"]} rows={[
            ["水切り＋深水", "水切りをし、深めの水にしっかりつけるとだんだんと元気になる（FLOWER）"],
            ["湯揚げ", "FLOWERは湯揚げもすすめている。LIFFTはマーガレットを湯揚げに適した花に挙げ、80℃〜100℃の熱湯に茎の先端1cmを20〜40秒ほど浸け、すぐに冷水に移すとしている"],
            ["深水（元気がないとき）", "丈の半分以上が水に浸かるように深い容器に一晩浸ける。ガクを濡らさないよう注意（LIFFT）"],
          ]} />
          <p>FLOWERは、マーガレットは茎が細く水下がりしやすい一方、回復もしやすいのが特徴だとしています。湯揚げのときは、花や葉が蒸気で傷まないよう新聞紙などで包み、やけどにも注意します。湯揚げについては会社によって見解が分かれるため、各社の案内は<Link href="/guides/mizuage/" className={a}>花の水揚げの方法</Link>で比べています。</p>
          <p className="text-xs text-[#6B6F6A]">出典：<Src href={S.flowerMargaret}>FLOWER 商品ページ</Src>／<Src href={S.lifftMizuage}>LIFFT「お花を2倍長持ちさせる『水揚げ』完全ガイド」</Src></p>
        </> },
        { title: "日持ちの目安と飾る場所", body: <>
<CareTable head={["項目", "公式の記載（FLOWER）"]} rows={[
            ["日持ちの目安", "適切なお手入れで約1週間から2週間"],
            ["置き場所", "直射日光を避け、涼しい場所"],
            ["開花時期", "主に春から初夏と、秋の11月から翌年の6月の暖かい時期"],
          ]} />
          <p>水に浸かる部分の葉を取り、毎日の水替えを続けることが、日持ちを保つ基本です。延命剤の分量は<Link href="/guides/enmeizai/" className={a}>切り花延命剤の使い方</Link>、花瓶の洗い方は<Link href="/guides/kabin-araikata/" className={a}>花瓶の洗い方</Link>をご覧ください。</p>
          <p className="text-xs text-[#6B6F6A]">出典：<Src href={S.flowerMargaretArticle}>FLOWER「花占いで有名なマーガレットの花言葉をご紹介！」（開花時期・日持ちの節）</Src></p>
        </> },
      ]}
      faq={faq}
      related={<>同じく水下がりしやすい草花の手入れは<Link href="/guides/scabiosa/" className={a}>スカビオサ</Link>・<Link href="/guides/stock/" className={a}>ストック</Link>・<Link href="/guides/kasumisou/" className={a}>かすみ草</Link>・<Link href="/guides/pansy/" className={a}>パンジー</Link>の各ページをご覧ください。花が届くサービスの内容は<Link href="/services/flower/" className={a}>FLOWER</Link>をご覧ください。</>}
      headline="マーガレットの切り花の手入れ｜水揚げ・湯揚げ・日持ちの目安を公式で確認"
      description="マーガレットの切り花の手入れを、FLOWERとLIFFTの公式ページで2026年12月6日に確認しました。届いたときの水揚げ、しおれたときの湯揚げの手順、水の量と水替え、細い花首の扱い方、日持ちの目安をまとめています。"
    />
  );
}
