import Link from "next/link";
import CareGuide, { CareTable, Src, careLink as a } from "@/app/components/CareGuide";
import { SRC1206C as S } from "@/data/careSources";

// 2026-12-06 新設（kwexp 20時の回・競合 hanalabo.net の棚卸しから「コデマリ 水揚げ」月24）。
// 既存の sakura・edamono-mizuage・yukiyanagi はコデマリを枝物の例として挙げるだけで、コデマリ単独のページはないことを確認。
// FLOWER のコデマリの商品ページ（collections/42737）・記事（articles/291）と、青山フラワーマーケットの春の枝物の手入れを 2026-12-06 に開いて確認。花言葉は載せない。
const V = "2026年12月6日";

const faq = [
  { q: "コデマリの水揚げはどうすればよいですか？", a: "FLOWERは、コデマリは切り口を少し叩くと水を吸い上げやすくなるとしています。枝物は茎がかたいため、できれば切り口に割りを入れ、たっぷりの水で活けるよう案内しています。青山フラワーマーケットは、斜めに切った切り口に太さ1.5cm以上なら十文字、1cmほどなら一文字の割りを入れ、深水にするとしています（2026年12月6日確認）。" },
  { q: "水に浸かる葉はどうしますか？", a: "FLOWERは、水に浸かる部分の葉は思い切って取り除くと花が咲きやすいとしています。青山フラワーマーケットも、水に浸かる部分の花や葉、不要な枝は取り除くよう案内しています。" },
  { q: "コデマリの切り花はどのくらいもちますか？", a: "FLOWERの記事は、コデマリの花は3日から1週間程度花持ちするとしています。" },
  { q: "水換えの頻度は？", a: "FLOWERは、枝物は水が汚れやすいため、こまめに水替えをするよう案内しています。" },
  { q: "コデマリに合う花器は？", a: "FLOWERは、コデマリの枝物には15〜20cmほどの高さの花器を勧めています。長い枝は切り分けて届く場合があるとしています。" },
];

export default function Page() {
  return (
    <CareGuide
      path="/guides/kodemari/"
      crumb="コデマリの水揚げ"
      date="2026-12-06"
      dateLabel={V}
      h1={["コデマリの水揚げ", "枝の割り方・叩き方・水の量を公式で確認"]}
      intro={<>コデマリは、小さな白い花が手まりのように集まって咲く枝ものです。FLOWERの記事によると、バラ科シモツケ属の落葉性の低木で、4月から5月にかけて花を咲かせます。当サイトは{V}に、<strong>FLOWERのコデマリの商品ページと記事、青山フラワーマーケットの春の枝物の手入れ</strong>を開き、切り花として飾るときの水揚げを確認しました。</>}
      summaryTitle={`コデマリの水揚げの要点（${V}公式確認）`}
      summary={[
        <><strong>水に浸かる部分の葉は取り除きます。</strong>花が咲きやすくなります（FLOWER）。</>,
        <><strong>切り口を斜めに切って割りを入れ、少し叩くと水を吸い上げやすくなります</strong>（青山フラワーマーケット・FLOWER）。</>,
        <><strong>枝物は水が好きなため、たっぷりの水（深水）で活けます</strong>（FLOWER・青山フラワーマーケット）。</>,
        <><strong>水が汚れやすいため、こまめに替えます。花持ちは3日から1週間程度です</strong>（FLOWER）。</>,
      ]}
      sections={[
        { title: "コデマリの水揚げの手順", body: <>
<ol className="list-decimal pl-5 space-y-2">
            <li><strong>葉を取る</strong>：水に浸かる部分の葉を取り除きます。FLOWERは、思い切って取り除くと花が咲きやすいとしています。</li>
            <li><strong>斜めに切る</strong>：切り口を斜めにカットします。</li>
            <li><strong>割りを入れる</strong>：太さ1.5cm以上なら十文字、1cmほどなら一文字に割りを入れます。細めの枝は斜めにカットするだけでもよいとしています（青山フラワーマーケット）。</li>
            <li><strong>切り口を叩く</strong>：FLOWERの記事は、コデマリは切り口を少し叩くと水を吸い上げやすくなり、長持ちするとしています。</li>
            <li><strong>たっぷりの水に生ける</strong>：枝物は茎がかたいため、たっぷりの水で活けます（FLOWER）。青山フラワーマーケットは深水にするとしています。</li>
          </ol>
          <p className="text-xs text-[#6B6F6A]">出典：<Src href={S.flowerKodemari}>FLOWER「季節の枝物『コデマリ』」お世話方法</Src>／<Src href={S.flowerKodemariArticle}>FLOWER「コデマリの花言葉をご紹介！」（花持ちの節）</Src>／<Src href={S.afmBranch}>青山フラワーマーケット「春の枝物のお手入れ方法」</Src></p>
        </> },
        { title: "飾ってからの手入れ", body: <>
<CareTable head={["項目", "FLOWER", "青山フラワーマーケット（春の枝物）"]} rows={[
            ["水の量", "たっぷりの水", "深水"],
            ["水換え", "水が汚れやすいためこまめに", "記載なし"],
            ["乾燥", "記載なし", "花木は乾燥にとても弱いため、エアコン等による部屋の乾燥に注意"],
            ["栄養剤", "記載なし", "つぼみから花が咲くまで栄養が必要なため、切り花栄養剤でより長く楽しめる"],
            ["花器", "15〜20cmほどの高さの花器がおすすめ", "記載なし"],
          ]} />
          <p>青山フラワーマーケットの案内は桜を例にしたもので、桃・梅・コデマリ・アオモジ・ユキヤナギも共通の手入れで楽しめるとしています。同社はコデマリを桜と合わせたアレンジも紹介しています。</p>
          <p className="text-xs text-[#6B6F6A]">出典：<Src href={S.flowerKodemari}>FLOWER（コデマリ）</Src>／<Src href={S.afmBranch}>青山フラワーマーケット（春の枝物）</Src></p>
        </> },
      ]}
      faq={faq}
      related={<>同じ手入れで楽しめる枝ものは<Link href="/guides/sakura/" className={a}>桜</Link>・<Link href="/guides/ume/" className={a}>梅</Link>・<Link href="/guides/yukiyanagi/" className={a}>ユキヤナギ</Link>・<Link href="/guides/viburnum/" className={a}>ビバーナム（スノーボール）</Link>の各ページ、枝の太さ別の割りの入れ方は<Link href="/guides/edamono-mizuage/" className={a}>枝ものの水揚げ方法</Link>をご覧ください。</>}
      headline="コデマリの水揚げ｜枝の割り方・叩き方・水の量を公式で確認"
      description="コデマリの切り花の水揚げを、FLOWERと青山フラワーマーケットの公式ページで2026年12月6日に確認しました。切り口の割り方と叩き方、葉の取り方、水の量と水換え、乾燥対策、栄養剤、花器の高さ、花持ちの目安をまとめています。"
    />
  );
}
