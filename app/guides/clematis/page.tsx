import Link from "next/link";
import CareGuide, { CareTable, Src, careLink as a } from "@/app/components/CareGuide";
import { SRC1205C as S, SRC1230 as P } from "@/data/careSources";

// 2026-12-05 新設（kwexp 20:00 の回・競合 hanalabo.net の棚卸しから「クレマチス 切り花」月208）。
// 手入れの方法は、hanameku と FLOWER の公式ページを 2026-12-05 に開いて確認した記載だけを載せる。
const V = "2026年12月5日";

const faq = [
  { q: "クレマチスの切り花がしおれたときはどうすればよいですか？", a: "FLOWERは、花が柔らかく元気がないときは紙で巻いて水切りするよう案内しています。hanamekuは、水切りをしても花が下がるときは、切り口から3cmほどを叩いて割り、新聞紙にややきつめに包んで深めの水に1時間以上生ける方法を紹介しています（2026年12月5日確認）。" },
  { q: "クレマチスの花瓶の水はどのくらい入れますか？", a: "FLOWERは、たっぷり深水で生けるよう案内しています。" },
  { q: "クレマチスの切り花は何日もちますか？", a: "hanamekuは、一般的には5日ほどが平均で、切り花の中では花持ちは普通としています。家庭での日数は購入時の状態や室温で変わります。" },
  { q: "クレマチスの茎が折れやすいのはなぜですか？", a: "FLOWERは、クレマチスはうつむいて咲く花で、茎は細く折れやすいため注意するよう案内しています。hanamekuは、花弁も繊細で傷つきやすいため、飾る際は花弁に触れないよう案内しています。" },
  { q: "クレマチスの切り花はいつ出回りますか？", a: "hanamekuは、店頭には3〜12月頃と長い間出回るとしています。" },
];

export default function Page() {
  return (
    <CareGuide
      path="/guides/clematis/"
      crumb="クレマチスの切り花の手入れ"
      date="2026-12-05"
      modified="2026-12-30"
      dateLabel={V}
      h1={["クレマチスの切り花の手入れ", "水揚げ・水の量・日持ちの目安を公式で確認"]}
      intro={<>クレマチスはキンポウゲ科クレマチス属の植物で、和名は鉄線（テッセン）・風車（カザグルマ）です（hanameku）。一重咲き・八重咲き、ベル型などさまざまな形があります。当サイトは{V}に、<strong>hanamekuの花材紹介ページと、FLOWERのクレマチスの商品ページ2件のお手入れ方法</strong>で、クレマチスの手入れと日持ちの目安を確認しました。</>}
      summaryTitle={`クレマチスの切り花の手入れの要点（${V}公式確認）`}
      summary={[
        <><strong>水切りして、深水で生けます</strong>（hanameku・FLOWER）。</>,
        <><strong>花が下がるときは、根元を叩いて割る水揚げを試します</strong>（hanameku）。</>,
        <><strong>茎は細く折れやすく、花弁も傷つきやすいため、やさしく扱います</strong>（FLOWER・hanameku）。</>,
        <><strong>日持ちは5日ほどが平均です</strong>（hanameku）。</>,
      ]}
      sections={[
        { title: "届いたクレマチスを生ける手順", body: <>
<ol className="list-decimal pl-5 space-y-2">
            <li><strong>水に浸かる葉を取る</strong>：水に浸かってしまう部分の葉は取り除きます（hanameku）。</li>
            <li><strong>水切りする</strong>：茎が長いタイプが多いため、水の中で茎先を切る「水切り」をすると花まで水が上がりやすくなります。水切りのあと1時間程度そのまま水につけておくと、さらに水が上がりやすくなります（hanameku）。切り口は斜めにカットするか、割りを入れます（FLOWER）。</li>
            <li><strong>深水で生ける</strong>：たっぷり深水で生けます（FLOWER）。</li>
            <li><strong>花弁に触れないように飾る</strong>：花弁はとても繊細で傷つきやすいためです（hanameku）。</li>
          </ol>
          <p className="text-xs text-[#6B6F6A]">出典：<Src href={S.hanamekuClematis}>hanameku「クレマチス」のご紹介</Src>／<Src href={S.flowerClematis}>FLOWER「クレマチス『デュランディ』」</Src>・<Src href={S.flowerClematis10}>「【今月のお買い得】クレマチス（10本）」</Src>のお手入れ方法</p>
        </> },
        { title: "しおれたときの水揚げ", body: <>
<p>クレマチスは水が下がりやすいことがあります（FLOWER）。3社が紹介している方法は次のとおりです。</p>
<CareTable head={["方法", "手順", "出典"]} rows={[
            ["紙で巻いて水切り", "花が柔らかく元気がないときに、紙で巻いて水切りする", "FLOWER"],
            ["根元を叩いて割る", "切り口から3cmほどの範囲をハンマーやハサミの柄で叩き、茎の先がほうきのようになるまで割る。その後、新聞紙にややきつめに包み、深めの水に1時間以上生ける", "hanameku"],
            ["湯揚げ", "花や葉に湯気が当たらないよう、根元を10cmほど残して新聞紙で包む。茎を少し切り、茎先3〜4cmを熱い湯にひと呼吸ほど浸けて、鮮やかな緑色になったらすぐ花瓶の水に移す。新聞紙に包んだまま1〜2時間置く", <Src key="p" href={P.pureflowerCut}>ピュアフラワー（2026年12月30日確認）</Src>],
          ]} />
          <p>hanamekuは、根元を叩く方法を、水切りをしても花が下がってしまうときの方法として紹介しています。ピュアフラワーは、湯揚げが効果のある花の一つにクレマチス（てっせん）を挙げています。熱い湯を使うため、やけどに注意してください。</p>
        </> },
        { title: "置き場所と日持ちの目安", body: <>
<CareTable head={["項目", "hanamekuの案内", "FLOWERの案内"]} rows={[
            ["置き場所", "直射日光やエアコンの風が当たらず、風通しのよい場所", "（記載なし）"],
            ["水の量", "水揚げ後は深めの水に1時間以上（根元を叩いた場合）", "たっぷり深水"],
            ["扱い", "花弁に触れないように飾る", "うつむいて咲く花。茎は細く折れやすい"],
            ["日持ち", "一般的には5日ほどが平均", "（記載なし）"],
          ]} />
          <p>hanamekuは、早咲きの品種の出回りは3月頃から、冬咲きの品種は10月頃から次の春までで、店頭には3〜12月頃と長い間出回るとしています。FLOWERの「クレマチス（10本）」は長さ43cmほどと案内されています（{V}確認）。家庭での日持ちは購入時の状態や室温で変わります。</p>
        </> },
      ]}
      faq={faq}
      related={<>同じく茎が繊細な花の手入れは<Link href="/guides/sweetpea/" className={a}>スイートピーの切り花の手入れ</Link>、しおれた花の水揚げは<Link href="/guides/mizuage/" className={a}>花の水揚げの方法</Link>、花の種類別の水の量は<Link href="/guides/kabin-mizu/" className={a}>花瓶の水の量</Link>をご覧ください。花が届くサービスの内容は<Link href="/services/hanameku/" className={a}>hanameku</Link>・<Link href="/services/flower/" className={a}>FLOWER</Link>をご覧ください。</>}
      headline="クレマチスの切り花の手入れ｜水揚げ・水の量・日持ちの目安を公式で確認"
      description="クレマチスの切り花の手入れを、hanamekuとFLOWERの公式ページで2026年12月5日に確認しました。水切りと根元を叩く水揚げ、深水で生ける案内、折れやすい茎と花弁の扱い、置き場所、日持ちの目安をまとめています。"
    />
  );
}
