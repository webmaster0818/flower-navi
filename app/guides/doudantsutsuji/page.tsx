import Link from "next/link";
import CareGuide, { CareTable, Src, careLink as a } from "@/app/components/CareGuide";
import { SRC1206 as S } from "@/data/careSources";

// 2026-12-06 新設（kwexp 深夜2時の回・競合 hanalabo.net の棚卸しから「ドウダンツツジ 花瓶」月472）。
// 手入れの方法は、FLOWER（読みもの・商品ページ）と hanameku の公式ページを 2026-12-06 に開いて確認した記載だけを載せる。
const V = "2026年12月6日";

const faq = [
  { q: "ドウダンツツジを花瓶に入れるとき、水はどのくらい入れますか？", a: "FLOWERの読みものは、枝全体の1/5ほどが水に浸かっている状態をすすめています。同じFLOWERの商品ページは、枝の長さの1/5〜1/4ほどとし、多すぎると枝がぬめりやすく、少なすぎると水を吸えないとしています。hanamekuは、茎が硬い枝ものは花瓶の5〜7割のたっぷりの水を入れるよう案内しています（いずれも2026年12月6日確認）。" },
  { q: "ドウダンツツジの水替えはどのくらいの頻度ですか？", a: "FLOWERの読みものは3日に1回、商品ページは2〜3日に1回としています。暖かくなると水が濁りやすくなるため、気温が高い時期は短い間隔で替えると安心です。水替えのときに枝も洗い流すと、ぬめりを防げます（FLOWER）。" },
  { q: "ドウダンツツジの葉がチリチリになったらどうすればよいですか？", a: "FLOWERは、チリチリに枯れた葉は間引くよう案内しています。乾燥に弱いため、葉にはこまめに霧吹きをし、エアコンの風が直接当たらない場所に飾るとしています。市場から来た時点で枯れている葉がある場合もあると、商品ページに記載されています。" },
  { q: "ドウダンツツジに合う花瓶の大きさは？", a: "FLOWERは、枝と花器のバランスを2:1にすることをすすめ、少し長いと感じるくらいの長さにするとよいとしています。枝は倒れやすいため、安定感のある花器を選びます。低めの花器しかない場合は、枝をカットしてバランスを探すか、切り分けて別々の場所に飾る方法も紹介されています。" },
  { q: "ドウダンツツジの切り枝はいつ出回りますか？", a: "FLOWERの商品ページは、葉を楽しむドウダンツツジを5月から夏の間が旬の枝物としています。FLOWERの読みものによると、白い小花の開花期は4月から5月で、葉が出る前に咲きます。秋には紅葉もします。" },
];

export default function Page() {
  return (
    <CareGuide
      path="/guides/doudantsutsuji/"
      crumb="ドウダンツツジを花瓶に飾る方法"
      date="2026-12-06"
      dateLabel={V}
      h1={["ドウダンツツジを花瓶に飾る方法", "水の量・水替え・花器とのバランスを公式で確認"]}
      intro={<>ドウダンツツジは、ツツジ科ドウダンツツジ属の落葉低木です（FLOWER）。切り枝は葉を楽しむ枝ものとして出回り、FLOWERは5月から夏の間を旬としています。当サイトは{V}に、<strong>FLOWERのドウダンツツジのお世話方法（読みもの）と商品ページ、hanamekuの切り花の手入れページ</strong>を開き、花瓶に飾るときの水の量・水替え・花器の選び方を確認しました。同じFLOWERでも、読みものと商品ページで水の量と水替えの間隔の書き方が少し異なるため、両方を並べて掲載しています。</>}
      summaryTitle={`ドウダンツツジを花瓶に飾るときの要点（${V}公式確認）`}
      summary={[
        <><strong>切り口を斜めに切り、縦に割りを入れます。</strong>太い枝は十字に割ります（FLOWER）。</>,
        <><strong>届いたら、容器の8割ほどの水に2〜4時間つけて水揚げします</strong>（FLOWER）。</>,
        <><strong>花瓶の水は、枝の長さの1/5〜1/4ほどが目安です</strong>（FLOWER）。hanamekuは枝もの全般で花瓶の5〜7割としています。</>,
        <><strong>水替えは2〜3日に1回</strong>（商品ページ）〜<strong>3日に1回</strong>（読みもの）。葉には霧吹きをします（FLOWER）。</>,
      ]}
      sections={[
        { title: "届いたドウダンツツジを生ける手順", body: <>
<ol className="list-decimal pl-5 space-y-2">
            <li><strong>葉を間引く</strong>：チリチリに枯れた葉と、水に浸かる部分の枝や葉を取り除きます。元気な葉に水分が届きやすくなります（FLOWER）。</li>
            <li><strong>切り口を斜めに切り、縦に割りを入れる</strong>：太い枝は十字に切り込みを入れます。繊維が多く出ていると水を吸いやすいため、枝の表面の皮を削ぐ方法もすすめられています（FLOWER）。枝は硬いので、ハサミやナイフの扱いに注意します。</li>
            <li><strong>深水で水揚げする</strong>：安定感のある容器に8割ほど水を入れ、2〜4時間ほどおきます。深水にすると水圧で水を吸い上げられます（FLOWER）。</li>
            <li><strong>花瓶に生ける</strong>：水の量は次の節の目安を参考にします。</li>
          </ol>
          <p>FLOWERの商品ページは、枝物にはまれに虫や虫の卵が付いていることがあるとして、届いたら下向きに振るか、シャワーで優しく洗い流すことをすすめています。</p>
          <p className="text-xs text-[#6B6F6A]">出典：<Src href={S.flowerDoudanArticle}>FLOWER「清涼感たっぷり。ドウダンツツジのお世話方法」</Src>／<Src href={S.flowerDoudanLong}>FLOWER「ドウダンツツジ（ロングサイズ）」商品ページ</Src></p>
        </> },
        { title: "花瓶の水の量と水替えの目安（ページごとの違い）", body: <>
<p>当サイトが{V}に確認した3ページの記載を並べました。FLOWERの2ページは同じ会社の案内ですが、数字の書き方が少し異なります。</p>
<CareTable head={["確認したページ", "水の量", "水替え・切り戻し"]} rows={[
            ["FLOWER 読みもの", "枝全体の1/5ほどが水に浸かる状態（やや深め）", "3日に1回。3〜7日に1回、切り口を切り直す"],
            ["FLOWER 商品ページ", "枝の長さの1/5〜1/4ほど。多すぎると枝がぬめりやすく、少なすぎると水を吸えない", "2〜3日に1回。暖かくなると水が濁りやすい"],
            ["hanameku（枝もの全般）", "茎が硬い枝ものは花瓶の5〜7割のたっぷりの水", "水換えの都度、花器を洗う"],
          ]} />
          <p>FLOWERの読みものは、水替えのときに枝も洗い流すとぬめりを防げるとしています。暖かい時期の水の濁りには、切り花用の延命剤など水を清潔に保つ用品も使えます。延命剤の分量は<Link href="/guides/enmeizai/" className={a}>切り花延命剤の使い方</Link>、花瓶の洗い方は<Link href="/guides/kabin-araikata/" className={a}>花瓶の洗い方</Link>をご覧ください。</p>
          <p className="text-xs text-[#6B6F6A]">出典：<Src href={S.flowerDoudanArticle}>FLOWER 読みもの</Src>／<Src href={S.flowerDoudanLong}>FLOWER 商品ページ</Src>／<Src href={S.hanamekuCare}>hanameku「切り花を長持ちさせるには？」</Src></p>
        </> },
        { title: "花器の選び方と飾る場所", body: <>
<CareTable head={["項目", "公式の案内"]} rows={[
            ["枝と花器のバランス", "2:1がおすすめ。少し長いと感じるくらいの長さにする（FLOWER）"],
            ["花器の形", "枝は倒れやすいため、安定感のある花器を選ぶ（FLOWER）"],
            ["低めの花器しかない場合", "枝をカットしてバランスを探す。切り分けて別々の場所に飾ってもよい（FLOWER）"],
            ["飾る場所", "乾燥に弱いため、エアコンの風が直接当たらない場所（FLOWER）"],
            ["葉の手入れ", "こまめに霧吹きで葉水をする（FLOWER）"],
          ]} />
          <p>なお、hanamekuは一般的な切り花について、花瓶の高さと花瓶から出ている花の長さを1:1にするとバランスよく仕上がるとしています。枝ものは枝ぶりを見せるため、FLOWERは花器より長めの2:1をすすめています。花瓶の選び方は<Link href="/guides/kabin/" className={a}>花瓶の選び方</Link>もご覧ください。</p>
          <p className="text-xs text-[#6B6F6A]">出典：<Src href={S.flowerDoudanArticle}>FLOWER 読みもの</Src>／<Src href={S.hanamekuArrived}>hanameku「お花が届いた♪慌てないための下準備と飾り方のコツ」</Src></p>
        </> },
      ]}
      faq={faq}
      related={<>花瓶の高さと口径は<Link href="/guides/edamono-kabin/" className={a}>枝ものに合う花瓶の選び方</Link>、ほかの枝ものの手入れは<Link href="/guides/edamono-mizuage/" className={a}>枝ものの水揚げ方法</Link>・<Link href="/guides/yukiyanagi/" className={a}>ユキヤナギ</Link>・<Link href="/guides/sakura/" className={a}>桜</Link>・<Link href="/guides/eucalyptus/" className={a}>ユーカリ</Link>の各ページをご覧ください。ドウダンツツジが届くことのある定期便は<Link href="/compare/edamono/" className={a}>枝もの定期便の比較</Link>で、料金・長さ・品種指定の可否を比べています。</>}
      headline="ドウダンツツジを花瓶に飾る方法｜水の量・水替え・花器とのバランスを公式で確認"
      description="ドウダンツツジを花瓶に飾る方法を、FLOWERの読みものと商品ページ、hanamekuの公式ページで2026年12月6日に確認しました。枝の切り方と割りの入れ方、水の量と水替えの頻度（ページによる違い）、花器とのバランス、乾燥への対策をまとめています。"
    />
  );
}
