import Link from "next/link";
import CareGuide, { CareTable, Src, careLink as a } from "@/app/components/CareGuide";
import { SRC1205C as S } from "@/data/careSources";

// 2026-12-05 新設（kwexp 20:00 の回・競合 hanalabo.net の棚卸しから「ユーカリ 切り花」月256）。
// 手入れの方法は、hanameku と FLOWER の公式ページを 2026-12-05 に開いて確認した記載だけを載せる。
const V = "2026年12月5日";

const faq = [
  { q: "ユーカリの花瓶の水はどのくらい入れますか？", a: "hanamekuとFLOWERは、どちらもユーカリは浅水で生けるよう案内しています（2026年12月5日確認）。" },
  { q: "届いたユーカリの枝先が枯れているのは不良品ですか？", a: "FLOWERは、ユーカリの新芽は土からの栄養が届いていないため切り花になると弱りやすく、届いた時点で枯れていることもあるが品質には問題ないと案内しています。気になる場合は間引くか、先端をカットするよう案内しています。" },
  { q: "ユーカリの切り花は何日もちますか？", a: "hanamekuは、季節によって異なり、春〜夏は上手に管理すれば3週間ほど、秋〜冬は1ヶ月くらいとしています。家庭での日数は購入時の状態や室温で変わります。" },
  { q: "ユーカリはドライフラワーにできますか？", a: "hanamekuは、ユーカリはドライフラワーにしやすいとしています。FLOWERは、スワッグにする場合は届いてすぐにドライにするときれいに仕上がり、生花として数日飾ってからスワッグにしてもよいと案内しています。" },
  { q: "ユーカリはペットがいる家に飾っても大丈夫ですか？", a: "FLOWERは、ユーカリの葉には毒性があるため、ペットや小さな子どもが誤飲しないよう注意するよう案内しています。" },
];

export default function Page() {
  return (
    <CareGuide
      path="/guides/eucalyptus/"
      crumb="ユーカリの切り花の手入れ"
      date="2026-12-05"
      dateLabel={V}
      h1={["ユーカリの切り花の手入れ", "水の量・新芽の扱い・日持ちの目安を公式で確認"]}
      intro={<>ユーカリはフトモモ科ユーカリ属の植物で、品種は700種以上あるといわれます（hanameku）。花束やアレンジでは、主に銀色がかった葉を楽しみます。当サイトは{V}に、<strong>hanamekuの花材紹介ページと、FLOWERのユーカリの商品ページ3件のお手入れ方法</strong>で、ユーカリの手入れと日持ちの目安を確認しました。</>}
      summaryTitle={`ユーカリの切り花の手入れの要点（${V}公式確認）`}
      summary={[
        <><strong>浅水で生けます。</strong>hanamekuとFLOWERの案内が一致しています。</>,
        <><strong>水に浸かる部分の葉は取ります</strong>（hanameku・FLOWER）。</>,
        <><strong>枝先の新芽は枯れやすいため、気になる場合は間引きます</strong>（FLOWER）。</>,
        <><strong>日持ちは春〜夏で3週間ほど、秋〜冬で1ヶ月くらいが目安です</strong>（hanameku）。</>,
      ]}
      sections={[
        { title: "届いたユーカリを生ける手順", body: <>
<ol className="list-decimal pl-5 space-y-2">
            <li><strong>新芽と葉を整える</strong>：枝先の新芽は切り花になると弱りやすく、届いた時点で枯れていることもあります。気になる場合は間引くか先端をカットし、水に浸かる部分の葉も取ります（FLOWER・hanameku）。</li>
            <li><strong>水揚げする</strong>：hanamekuは、水揚げの方法として湯あげを挙げています。切り花のユーカリは水分が少なくなりやすいためです。</li>
            <li><strong>切り口に十文字の切り込みを入れる</strong>：水に触れる部分を増やして吸水しやすくするためです。カッターで切り込みを入れるのが苦手な場合は、けがを避けるため無理に行わないよう案内されています（hanameku）。</li>
            <li><strong>浅水で生け、こまめに水を替える</strong>（hanameku・FLOWER）。</li>
          </ol>
          <p className="text-xs text-[#6B6F6A]">出典：<Src href={S.hanamekuEucalyptus}>hanameku「ユーカリ」のご紹介</Src>／<Src href={S.flowerEucalyptusAomoji}>FLOWER「ユーカリとアオモジ」</Src>・<Src href={S.flowerEucalyptusLong}>「季節の枝物『大きなユーカリ』」</Src>・<Src href={S.flowerEucalyptusBabyBlue}>「ユーカリ『ベイビーブルー』」</Src>のお手入れ方法</p>
        </> },
        { title: "hanamekuとFLOWERの案内の比較", body: <>
<p>2社の公式ページの案内を項目ごとに並べると、次のとおりです。水の量と水に浸かる葉の扱いは一致しています。</p>
<CareTable head={["項目", "hanamekuの案内", "FLOWERの案内"]} rows={[
            ["水の量", "浅水で生ける", "浅水で"],
            ["水に浸かる葉", "取り除く", "間引く"],
            ["新芽", "（記載なし）", "新芽のため枯れやすい。気になる場合は間引く"],
            ["水揚げ", "湯あげ。切り口に十文字の切り込みを入れる", "（ユーカリ固有の記載なし）"],
            ["水替え", "こまめに取り換える", "（ユーカリ固有の記載なし）"],
            ["乾燥", "切り花のユーカリは水分が少なくなりやすい", "乾燥しやすいため、一部の新芽が枯れていることがある"],
            ["ドライにする場合", "ドライフラワーにしやすい", "スワッグにするなら届いてすぐにドライにするときれいに仕上がる"],
            ["注意", "（記載なし）", "葉に毒性があるため、ペットや小さな子どもの誤飲に注意"],
          ]} />
        </> },
        { title: "ユーカリの日持ちの目安と品種", body: <>
<CareTable head={["季節", "日持ちの目安（hanameku）"]} rows={[
            ["春〜夏", "上手に管理すれば3週間ほど"],
            ["秋〜冬", "1ヶ月くらい"],
          ]} />
          <p>hanamekuは、ユーカリは季節によって日持ち期間が異なり、ドライフラワーにするとより長く楽しめるとしています。家庭での日数は購入時の状態や室温で変わります。</p>
          <p>hanamekuは、見かける機会の多い品種として、丸みのある葉のポポラス（丸葉ユーカリ）、銀色がかったプルブレンタ（ユーカリ銀世界）、清涼感のある香りのグニー、レモンに似た香りのシトリオドラ（レモンユーカリ）などを紹介しています。FLOWERの「大きなユーカリ」は、マルバユーカリまたは銀世界で長さ60〜75cm・5本入りと案内されています（{V}確認）。</p>
        </> },
      ]}
      faq={faq}
      related={<>枝ものの手入れは<Link href="/guides/sakura/" className={a}>桜の切り花の手入れ</Link>、同じく浅水で生ける花は<Link href="/guides/kasumisou/" className={a}>かすみ草の切り花の手入れ</Link>、花の種類別の水の量は<Link href="/guides/kabin-mizu/" className={a}>花瓶の水の量</Link>、茎を切る道具の使い方は<Link href="/guides/flower-knife/" className={a}>フローリストナイフの使い方</Link>をご覧ください。枝ものが届く定期便は<Link href="/compare/edamono/" className={a}>枝もの定期便の比較</Link>、サービスの内容は<Link href="/services/hanameku/" className={a}>hanameku</Link>・<Link href="/services/flower/" className={a}>FLOWER</Link>をご覧ください。</>}
      headline="ユーカリの切り花の手入れ｜水の量・新芽の扱い・日持ちの目安を公式で確認"
      description="ユーカリの切り花の手入れを、hanamekuとFLOWERの公式ページで2026年12月5日に確認しました。浅水で生ける案内、枯れやすい新芽の扱い、水揚げの方法、季節ごとの日持ちの目安、ペットへの注意をまとめています。"
    />
  );
}
