import Link from "next/link";
import CareGuide, { CareTable, Src, careLink as a } from "@/app/components/CareGuide";
import { SRC1204B, SRC1205B as S } from "@/data/careSources";

// 2026-12-05 新設（kwexp 深夜4時の回・競合 hanalabo.net の棚卸しから「スカビオサ 切り花」月168）。
// 手入れの方法は、公式ページと農研機構の資料を 2026-12-05 に開いて確認した記載だけを載せる。
const V = "2026年12月5日";

const faq = [
  { q: "スカビオサがしおれたらどうしますか？", a: "FLOWERとhanamekuは、元気がないときは湯揚げを勧めています。FLOWERは茎を切った後に熱湯に20秒ほどつけてからたっぷりの水に移す方法、hanamekuは沸騰したお湯に茎を数秒つける方法を案内しています。湯気から守るため、花は紙で巻いて保護します（2026年12月5日確認）。" },
  { q: "スカビオサの首が曲がっているのは傷みですか？", a: "FLOWERは、スカビオサは花の特性で首が曲がっていることがあり、品質に問題はないと案内しています。花を上に向けたい場合は、花が上を向くように紙で巻いて水揚げする方法を紹介しています。" },
  { q: "スカビオサの茎が折れないようにするには？", a: "FLOWERは茎が細いため折れないよう注意するよう案内しています。hanamekuは、花の重みで茎が折れたり花の向きが変わったりするため、他の花材で固定すると安定するとしています。" },
  { q: "スカビオサの切り花は何日もちますか？", a: "hanamekuは5〜7日ほどとしています。農研機構花き研究所のマニュアルは、適切に処理された切り花で常温1週間以上としています。家庭での日数は購入時の状態や室温で変わります。" },
  { q: "スカビオサに延命剤は効きますか？", a: "hanamekuは、切り花専用の栄養剤などを使うと長持ちすると案内しています。一方、農研機構のマニュアルは、消費者段階での後処理剤による品質保持効果は小さいとしています。" },
];

export default function Page() {
  return (
    <CareGuide
      path="/guides/scabiosa/"
      crumb="スカビオサの切り花の手入れ"
      date="2026-12-05"
      dateLabel={V}
      h1={["スカビオサの切り花の手入れ", "湯揚げ・首が曲がる理由・日持ちの目安を公式で確認"]}
      intro={<>スカビオサは、細長い花弁と細く伸びた茎が特徴の切り花です。花が咲き終わった後のガクも「スカビオサ・ファンタジー」と呼ばれ、花材として使われます（hanameku）。当サイトは{V}に、<strong>FLOWER・hanamekuの公式ページと、農研機構の資料（品質管理マニュアルは2014年3月公表の増補改訂版）</strong>で、スカビオサの手入れと日持ちの目安を確認しました。</>}
      summaryTitle={`スカビオサの切り花の手入れの要点（${V}公式確認）`}
      summary={[
        <><strong>茎が細いため、折らないように扱います</strong>（FLOWER・hanameku）。</>,
        <><strong>しおれたら湯揚げをします</strong>（FLOWER・hanameku）。</>,
        <><strong>首が曲がって見えるのは花の特性です</strong>（FLOWER）。</>,
        <><strong>湿気や蒸れに弱いため、葉を整理してから生けます</strong>（hanameku）。</>,
      ]}
      sections={[
        { title: "届いたスカビオサを生ける手順", body: <>
<ol className="list-decimal pl-5 space-y-2">
            <li><strong>余分な葉を取る</strong>：下のほうの葉は変色しやすく、水に浸かると水が濁りやすくなります（FLOWER）。hanamekuも、湿気や蒸れに弱いため葉を整理してから生けるよう案内しています。</li>
            <li><strong>紙で巻く</strong>：元気がないときは、花がまっすぐになるように紙などで巻くと、水が届きやすくなります（FLOWER）。</li>
            <li><strong>水の中で茎を斜めに切る</strong>：たっぷりの水の中で切る「水切り」が有効です（FLOWER）。</li>
            <li><strong>深水で水揚げする</strong>：高さのある容器の8割くらいの水に2〜4時間ほどつけます。紙が水に濡れると蒸れの原因になります（FLOWER）。</li>
            <li><strong>普段は浅水にする</strong>：水揚げが終わったら浅水にし、こまめに水替えと切り戻しをします（FLOWER）。</li>
          </ol>
          <p className="text-xs text-[#6B6F6A]">出典：<Src href={S.flowerKusabana}>FLOWER「そよそよ草花のお手入れ方法」</Src>／<Src href={S.flowerScabiosa}>FLOWER「寺尾さんのスカビオサ『チョンマゲ４兄弟』」</Src>・<Src href={S.flowerScabiosaAndalusia}>スカビオサ「アンダルシア」</Src>のお世話方法・商品特性／<Src href={S.hanamekuScabiosa}>hanameku「スカビオサ」のご紹介</Src></p>
        </> },
        { title: "しおれたときの湯揚げ：会社ごとの案内の違い", body: <>
<CareTable head={["会社", "湯揚げの方法", "注意点"]} rows={[
            [<><Src href={S.flowerKusabana}>FLOWER</Src></>, "茎を切った後、熱湯に20秒ほどつけてから、たっぷりの水に移す", "花は湯気から守るため紙で巻く。お湯に浸かった部分は変色するため、水揚げが終わったら切る"],
            [<><Src href={S.hanamekuScabiosa}>hanameku</Src></>, "花弁がくたっとしおれたときに、沸騰したお湯に茎を数秒つける", "（記載なし）"],
          ]} />
          <p>FLOWERは、熱湯につけることで茎に入り込んだ空気が抜け、水を吸い上げやすくなると説明しています。湯揚げの手順は<Link href="/guides/mizuage/" className={a}>花の水揚げの方法</Link>でも比較しています。</p>
        </> },
        { title: "首の曲がり・茎の折れ・花びらの落ち方", body: <>
<CareTable head={["気になる点", "公式の案内"]} rows={[
            ["首が曲がっている", "花の特性で、品質に問題はない。上に向けたい場合は、花が上を向くように紙で巻いて水揚げする（FLOWER）"],
            ["茎が折れる・花の向きが変わる", "花の重みで起こるため、他の花材で固定すると安定する（hanameku）"],
            ["小さい花がぽろぽろ落ちる", "あらかじめ軽く振って花びらを落としておくと、少し落ち着く（FLOWER）"],
            ["香り", "品種によってはスパイシーな香りがする場合がある（FLOWER）"],
          ]} />
        </> },
        { title: "スカビオサの日持ちの目安と性質", body: <>
<p><Src href={SRC1204B.naroManual}>農研機構花き研究所のマニュアル（増補改訂版・2014年3月公表）</Src>は、スカビオサについて次のように記載しています。</p>
          <CareTable head={["項目", "記載"]} rows={[
            ["エチレンへの感受性", "やや高い。生産段階でSTS剤を処理すると、日持ちは1.5倍程度延びる"],
            ["水分", "失いやすいため、水につけた状態での輸送が欠かせない"],
            ["温度", "高温では鮮度の低下が著しい"],
            ["消費者段階の処理", "後処理剤による品質保持効果は小さい"],
            ["日持ち終了の判断", "外側の花弁がしおれた時点"],
            ["品質保持期間", "適切に処理された切り花で、常温1週間以上"],
          ]} />
          <p>hanamekuは日持ちを5〜7日ほどとしています。農研機構の一覧では、日持ち保証が可能な日数は常温（23℃）で7日、高温（30℃）では5日未満です。</p>
        </> },
      ]}
      faq={faq}
      related={<>同じく延命剤の効果が小さい花は<Link href="/guides/bupleurum/" className={a}>ブプレウルムの切り花の手入れ</Link>、同じく草花のように繊細な花は<Link href="/guides/nigella/" className={a}>ニゲラの切り花の手入れ</Link>・<Link href="/guides/delphinium/" className={a}>デルフィニウムの切り花の手入れ</Link>と<Link href="/guides/kasumisou/" className={a}>かすみ草の切り花の手入れ</Link>、花の種類別の水の量は<Link href="/guides/kabin-mizu/" className={a}>花瓶の水の量</Link>をご覧ください。花が届くサービスの内容は<Link href="/services/flower/" className={a}>FLOWER</Link>と<Link href="/services/hanameku/" className={a}>hanameku</Link>をご覧ください。</>}
      headline="スカビオサの切り花の手入れ｜湯揚げ・首が曲がる理由・日持ちの目安を公式で確認"
      description="スカビオサの切り花の手入れを、FLOWER・hanamekuの公式ページと農研機構の資料で2026年12月5日に確認しました。細い茎の扱い、しおれたときの湯揚げ、首が曲がって見える理由、葉の整理、日持ちの目安をまとめています。"
    />
  );
}
