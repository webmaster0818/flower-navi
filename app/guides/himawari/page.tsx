import Link from "next/link";
import CareGuide, { CareTable, Src, careLink as a } from "@/app/components/CareGuide";
import { SRC, SRC1204 as S4 } from "@/data/careSources";

// 2026-12-04 新設（kwexp 深夜2時の回・競合 hanalabo.net の棚卸しから「ひまわり 花瓶」月472・「ひまわり 水揚げ」月112・「ひまわり 切り花」月32）。
// 手入れの方法は、延命剤メーカーと花の定期便・生花店の公式ページを 2026-12-04 に開いて確認した記載だけを載せる。
const V = "2026年12月4日";

const faq = [
  { q: "ひまわりの花瓶の水はどのくらい入れますか？", a: "浅めにします。FLOWERは、茎の下から3〜5cmが浸かる程度を目安としています。青山フラワーマーケット・日比谷花壇・hanamekuも、少なめの水を案内しています（2026年12月4日確認）。" },
  { q: "ひまわりの茎は斜めとまっすぐのどちらに切りますか？", a: "公式の案内は分かれています。青山フラワーマーケットと日比谷花壇は斜め、FLOWERはまっすぐです。FLOWERは、断面をまっすぐにすると、雑菌の繁殖による茎の傷みを抑えられると説明しています。" },
  { q: "うつむいたひまわりは元に戻りますか？", a: "水不足の場合は、花の首がまっすぐになるように紙で巻き、茎を切って深めの水に2〜4時間浸けると戻ることがあります（FLOWER）。水揚げをしてもうつむいたままの個体もあります。" },
  { q: "ひまわりの葉は取ったほうがよいですか？", a: "青山フラワーマーケットは、黄色く変色しやすいため取り除くよう案内しています。飾り方の都合で残す場合は、変色してから切ってもよいとしています。" },
  { q: "ひまわりにはどのような花瓶が向いていますか？", a: "クリザールは、ひまわりは汚染に弱いため、清潔な花瓶が重要とし、ガラスの花瓶をすすめています。" },
];

export default function Page() {
  return (
    <CareGuide
      path="/guides/himawari/"
      crumb="ひまわりの切り花の手入れ"
      date="2026-12-04"
      dateLabel={V}
      h1={["ひまわりを花瓶で長持ちさせる手入れ", "水の量・茎の切り方・うつむく花の戻し方を公式で確認"]}
      intro={<>ひまわりは、茎の産毛から水が汚れやすい花です。当サイトは{V}に、<strong>延命剤メーカーのクリザールと、青山フラワーマーケット・日比谷花壇・FLOWER・hanamekuの公式ページ</strong>で、花瓶に生けるときの水の量と手入れを確認しました。茎の切り方は会社によって案内が異なるため、両方を掲載しています。</>}
      summaryTitle={`ひまわりを花瓶に生けるときの要点（${V}公式確認）`}
      summary={[
        <><strong>花瓶の水は浅めにします</strong>（青山フラワーマーケット・日比谷花壇・FLOWER・hanameku）。FLOWERは茎の下から3〜5cmを目安としています。</>,
        <><strong>花瓶を清潔に保ちます。</strong>クリザールは、ガラスの花瓶をすすめています。</>,
        <><strong>茎の切り方は案内が分かれています。</strong>青山フラワーマーケットと日比谷花壇は斜め、FLOWERはまっすぐです。</>,
        <><strong>残った葉は取り除きます。</strong>黄色く変色しやすいためです（青山フラワーマーケット）。</>,
      ]}
      sections={[
        { title: "花瓶の水の量についての公式案内", body: <>
          <CareTable head={["会社", "水の量", "理由"]} rows={[
            [<Src key="1" href={S4.flowerSunflower}>FLOWER</Src>, "浅水（茎の下から3〜5cmが浸かる程度）", "茎の産毛（トライコーム）は、水に浸かると腐りやすいため"],
            [<Src key="2" href={S4.afmSunflower}>青山フラワーマーケット</Src>, "浅め（少なめ）", "茎に産毛が多く、水質を悪くするバクテリアが発生しやすいため"],
            [<Src key="3" href={SRC.hibiyaType}>日比谷花壇</Src>, "浅水", "茎全体が細かな毛で覆われ、水が腐りやすいため"],
            [<Src key="4" href={SRC.hanameku}>hanameku</Src>, "ほとんどの花の目安である花瓶の3分の1より少なめ", "茎に細かい産毛があり、腐りやすいため"],
          ]} />
          <p>4社とも、生けた後の水は少なめで一致しています。量が少ない分、減りやすくなりますので、水位をこまめに確認してください。水揚げのときは、次の節のとおり一時的に深い水を使います。</p>
        </> },
        { title: "茎の切り方と水揚げの手順", body: <>
          <ol className="list-decimal pl-5 space-y-2">
            <li><strong>葉を取る</strong>：手で取ると茎の繊維が出るため、花ばさみで葉の根元を切ります（青山フラワーマーケット）。</li>
            <li><strong>紙で巻く</strong>：花がうつむいている場合は、首がまっすぐになるように紙で巻きます。花のすぐ下の茎を支えるように巻きます（FLOWER）。</li>
            <li><strong>茎を切る</strong>：切る長さは、クリザールが2〜5cm、FLOWERが水の中で1〜3cmです。</li>
            <li><strong>深水で水揚げする</strong>：高さのある容器の8割ほどの水に、2〜4時間浸けます（FLOWER）。</li>
            <li><strong>浅い水に生け直す</strong>：延命剤（フラワーフード）を加え、熟した果物、風、直射日光を避けて飾ります（クリザール）。</li>
          </ol>
          <CareTable head={["切り口の向き", "会社", "公式の説明"]} rows={[
            ["斜め", <Src key="1" href={S4.afmSunflower}>青山フラワーマーケット</Src>, "清潔な花ばさみやフラワーナイフで、斜めに切る"],
            ["斜め", <Src key="2" href={SRC.hibiyaType}>日比谷花壇</Src>, "下葉を処理した後、斜めに切る"],
            ["まっすぐ", <Src key="3" href={S4.flowerSunflower}>FLOWER</Src>, "断面をまっすぐにすると、雑菌が繁殖して茎が傷むことを抑えられる"],
          ]} />
          <p>切り口の向きは、水を吸う面の広さと茎の傷みのどちらを重視するかで案内が分かれています（当サイトの整理）。いずれの場合も、切れ味のよい清潔な刃物を使い、切り口をつぶさないことが共通しています。</p>
          <p className="text-xs text-[#6B6F6A]">出典：<Src href={SRC.chrysalSunflower}>クリザール「ヒマワリの管理ポイント」</Src>／<Src href={S4.flowerSunflower}>FLOWER「ひまわりのお手入れ方法」</Src></p>
        </> },
        { title: "水替えと、うつむいた花の手入れ", body: <>
          <ul className="list-disc pl-5 space-y-2">
            <li>水を替えるときは、花瓶のぬめりをよく洗います（日比谷花壇）。</li>
            <li>茎の先が茶色くなってきたら、その部分を切り落とします（青山フラワーマーケット）。</li>
            <li>うつむいた花は、紙で巻いて深水に浸けます。水揚げが終わってもうつむいたままのひまわりもあり、個体の特性とFLOWERは説明しています。</li>
            <li>葉の黄化が起こりやすい花として、<Src href={S4.chrysalYellow}>クリザール</Src>はヒマワリを挙げています。黄色くなった葉は取り除いてください。</li>
          </ul>
        </> },
      ]}
      faq={faq}
      related={<>花の中心が目立つ花は<Link href="/guides/echinacea/" className={a}>エキナセアの切り花の手入れ</Link>、長い花穂の花は<Link href="/guides/gladiolus/" className={a}>グラジオラスの切り花の手入れ</Link>、ほかの花の水の量は<Link href="/guides/kabin-mizu/" className={a}>花瓶の水の量</Link>、同じく茎に産毛のある花は<Link href="/guides/gerbera/" className={a}>ガーベラの切り花の手入れ</Link>、花瓶の選び方は<Link href="/guides/kabin/" className={a}>花瓶の選び方</Link>、深水の手順は<Link href="/guides/mizuage/" className={a}>花の水揚げの方法</Link>をご覧ください。花が届くサービスの内容は<Link href="/services/aoyama-flower-market/" className={a}>青山フラワーマーケットの定期便</Link>と<Link href="/services/flower/" className={a}>FLOWER</Link>をご覧ください。</>}
      headline="ひまわりを花瓶で長持ちさせる手入れ｜水の量・茎の切り方・うつむく花の戻し方"
      description="ひまわりを花瓶に生けるときの水の量と手入れを、クリザール・青山フラワーマーケット・日比谷花壇・FLOWER・hanamekuの公式ページで2026年12月4日に確認しました。浅い水にする理由、茎の切り方の違い、うつむいた花の水揚げ方法をまとめています。"
    />
  );
}
