import Link from "next/link";
import CareGuide, { CareTable, Src, careLink as a } from "@/app/components/CareGuide";
import { SRC1206C as S } from "@/data/careSources";

// 2026-12-06 新設（kwexp 20時の回・競合 hanalabo.net の棚卸しから「花菖蒲 切り花」月40）。
// FLOWER の花菖蒲の商品ページ（collections/47913）のお世話方法と、ハナショウブの記事（articles/101）の見頃・花持ちを 2026-12-06 に開いて確認。
// 花言葉は型外のため載せない。価格は載せない。
const V = "2026年12月6日";

const faq = [
  { q: "花菖蒲の切り花が届いたら、まず何をすればよいですか？", a: "FLOWERは、届いたらまず水揚げをするよう案内しています。水の中で茎をカットする水切りが有効で、たっぷりの水に2〜3時間必ず入れるとしています（2026年12月6日確認）。" },
  { q: "普段の水の量はどれくらいですか？", a: "FLOWERは、普段の水の量は浅め3〜5cmほどでよいとしています。切り花の栄養剤を使うと開花を助けるとしています。" },
  { q: "咲き終わった花はどうすればよいですか？", a: "FLOWERは、一番花が咲き終わった後に萎れた花を取り除くと、同じガクから二番花、三番花が咲いてくることがあるとしています。花びらが萎れて内側に巻き始めたら、萎れた花を外側にやさしくねじって折る方法を案内しています。" },
  { q: "花菖蒲の切り花はどのくらいもちますか？", a: "FLOWERの記事は、ハナショウブは切り花として約1週間程度活けることができ、一輪の寿命は3日ほどだが同じつぼみから二番目の花が咲くとしています。" },
  { q: "花菖蒲はいつ出回りますか？", a: "FLOWERの記事は、ハナショウブの見頃を主に6月の初旬から中旬としています。FLOWERは5月5日のこどもの日（端午の節句）に向けて花菖蒲を販売しており、今の時期しか出回らない旬の花としています。" },
];

export default function Page() {
  return (
    <CareGuide
      path="/guides/hanashobu/"
      crumb="花菖蒲の切り花の手入れ"
      date="2026-12-06"
      dateLabel={V}
      h1={["花菖蒲の切り花の手入れ", "水切り・水の量・二番花を咲かせる方法を公式で確認"]}
      intro={<>花菖蒲（ハナショウブ）は、端午の節句に飾られる初夏の花です。FLOWERの記事によると、見頃は主に6月の初旬から中旬で、紫のほか白・ピンク・黄色などの品種があります。当サイトは{V}に、<strong>FLOWERの花菖蒲の商品ページに掲載されたお世話方法と、ハナショウブの記事</strong>を開き、切り花として飾るときの手入れを確認しました。</>}
      summaryTitle={`花菖蒲の切り花の手入れの要点（${V}公式確認）`}
      summary={[
        <><strong>届いたら水の中で茎を切り、たっぷりの水に2〜3時間入れます</strong>（FLOWER）。</>,
        <><strong>普段の水は浅め3〜5cmほど。切り花の栄養剤が開花を助けます</strong>（FLOWER）。</>,
        <><strong>乾燥に弱いため、つぼみに1日1回ほど霧吹きをします</strong>（FLOWER）。</>,
        <><strong>咲き終わった花を外すと、同じガクから二番花・三番花が咲くことがあります</strong>（FLOWER）。</>,
      ]}
      sections={[
        { title: "届いたときの水揚げと日々の手入れ", body: <>
<CareTable head={["項目", "FLOWERの案内"]} rows={[
            ["水揚げ", "水の中で茎をカットする水切りが有効。たっぷりの水に2〜3時間必ず入れる"],
            ["普段の水の量", "浅め3〜5cmほど"],
            ["栄養剤", "切り花の栄養剤を使うと開花を助ける"],
            ["乾燥対策", "乾燥に弱いため、つぼみの部分に1日1回ほど霧吹き"],
            ["葉先の変色", "葉先が一部変色しているものは、気になる場合やさしく切り取る"],
          ]} />
          <p>水揚げのときはたっぷりの水、普段は浅めの水と、水の量を切り替える点が特徴です。水切りの手順は<Link href="/guides/mizuage/" className={a}>切り花の水揚げ方法</Link>で詳しく紹介しています。</p>
          <p className="text-xs text-[#6B6F6A]">出典：<Src href={S.flowerHanashobu}>FLOWER「花菖蒲で彩るこどもの日」お世話方法</Src></p>
        </> },
        { title: "二番花・三番花を咲かせる方法", body: <>
<p>FLOWERは、花菖蒲を長く楽しむコツとして、咲き終わった花の取り方を案内しています。</p>
          <ol className="list-decimal pl-5 space-y-2">
            <li>一番花の花びらが萎れて内側に巻き始めたら、取り除く合図です。</li>
            <li>萎れた花を外側にやさしくねじり、ぽきっと折ります。</li>
            <li>数日後、同じガクから二番花が咲くことがあります。</li>
          </ol>
          <p>FLOWERの記事は、ハナショウブの一輪の寿命は3日ほどですが、同じつぼみから二番目の花が咲くため、切り花として約1週間楽しめるとしています。購入するお店で二度咲きするかを確かめる方法も紹介しています。</p>
          <p className="text-xs text-[#6B6F6A]">出典：<Src href={S.flowerHanashobu}>FLOWER（花菖蒲）</Src>／<Src href={S.flowerHanashobuArticle}>FLOWER「ハナショウブの花言葉は？どんなシーンで渡す？」</Src></p>
        </> },
        { title: "飾る時期", body: <>
<p>FLOWERは、5月5日のこどもの日（端午の節句）には鯉のぼりや旬の花である花菖蒲を飾るとして、この時期に花菖蒲を販売しています。つぼみの状態で届き、開花状況には個体差があるとしています。同社の記事では、ハナショウブの見頃は主に6月の初旬から中旬で、梅雨の時期に開花する花と紹介されています。</p>
          <p className="text-xs text-[#6B6F6A]">出典：<Src href={S.flowerHanashobu}>FLOWER（花菖蒲）</Src>／<Src href={S.flowerHanashobuArticle}>FLOWER（ハナショウブの記事）</Src></p>
        </> },
      ]}
      faq={faq}
      related={<>同じアヤメ科アヤメ属の花は<Link href="/guides/iris/" className={a}>アイリスの切り花の手入れ</Link>をご覧ください。初夏までに出回る切り花は<Link href="/guides/freesia/" className={a}>フリージアの切り花の手入れ</Link>もご覧ください。季節ごとの花は<Link href="/guides/seasonal-flowers/" className={a}>季節の花の一覧</Link>、母の日に贈る花は<Link href="/guides/mothers-day/" className={a}>母の日の花</Link>のページをご覧ください。延命剤の分量は<Link href="/guides/enmeizai/" className={a}>切り花延命剤の使い方</Link>にまとめています。</>}
      headline="花菖蒲の切り花の手入れ｜水切り・水の量・二番花を咲かせる方法を公式で確認"
      description="花菖蒲（ハナショウブ）の切り花の手入れを、FLOWERの公式ページで2026年12月6日に確認しました。届いたときの水切りと水揚げの時間、普段の水の量、つぼみへの霧吹き、咲き終わった花を外して二番花・三番花を咲かせる方法、花持ちの目安をまとめています。"
    />
  );
}
