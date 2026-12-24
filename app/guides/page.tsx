import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/app/components/Header";
import PageHero from "@/app/components/PageHero";

const TITLE = "花のサブスク・定期便のガイド一覧【2026年】始め方・お手入れ・行事・観葉植物｜flowerデリ";
const DESC = "当サイトでは、花のサブスク（定期便）の使い方をテーマ別のガイドとして掲載しています。始める前の判断材料、届いた花を長持ちさせる手入れ、贈り物や行事の準備、観葉植物と法人での利用について、57本のガイドから目的に合うものをお選びいただけます。数値は公式サイトで確認した値のみを掲載しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/guides/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }],  title: TITLE, description: DESC, url: "/guides/", type: "website" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
};

const groups: { heading: string; note: string; items: { href: string; label: string; desc: string }[] }[] = [
  {
    heading: "始める前の判断材料を確認する",
    note: "「続けられるか不安」「思ったより地味だったらどうしよう」といった迷いがある方は、こちらからお読みください。やめた方の理由と解約手順を事前に把握しておくと、申し込み後のミスマッチを防ぎやすくなります。",
    items: [
      { href: "/guides/beginner/", label: "花サブスク初心者ガイド", desc: "サービスの選び方から申し込み、最初の受け取りまでの流れを解説します。" },
      { href: "/guides/merit-demerit/", label: "メリット・デメリット", desc: "メリット7つとデメリット5つを挙げ、向いている方と向いていない方を整理します。" },
      { href: "/guides/shoboi/", label: "「しょぼい」「ひどい」という評判の検証", desc: "実際に届く花の本数と品質を検証し、期待との差が生じる要因を説明します。" },
      { href: "/guides/yameta/", label: "やめた理由5選", desc: "飽きた、費用に見合わない、花が好みでないといった理由を取り上げ、続けるかどうかの判断基準をまとめています。" },
      { href: "/guides/kaiyaku/", label: "解約方法まとめ", desc: "主要サービスの解約手順と、締め日・違約金に関する注意点を解説します。" },
    ],
  },
  {
    heading: "届いた花を長持ちさせる",
    note: "同じ花でも、届いた日の扱いによって持ちが変わります。まずは水切りと花瓶選びをご確認ください。",
    items: [
      { href: "/guides/flower-care/", label: "長持ちさせる方法7選", desc: "水切り・水換え・置き場所など、届いた日に行う作業を手順に沿って解説します。" },
      { href: "/guides/nagamochi/", label: "切り花を長持ちさせる方法10選", desc: "栄養剤・温度管理・花瓶の清潔さなど、寿命を延ばす具体的な方法を解説します。" },
      { href: "/guides/mizuage/", label: "花の水揚げの方法", desc: "水切り・深水・湯揚げの手順と、メーカーによる見解の違いを公式の案内で比較します。" },
      { href: "/guides/hanataba/", label: "花束をもらったら最初にすること", desc: "包装の外し方、茎を切る長さ、花束に合う花瓶の高さをまとめています。" },
      { href: "/guides/kabin-mizu/", label: "花瓶の水の量", desc: "基本の割合と、バラ・ガーベラなど10種類の深水・浅水を公式の案内で比較します。" },
      { href: "/guides/bara/", label: "バラの切り花の手入れ", desc: "茎の切り方、トゲの扱い、花首が曲がるベントネックの予防をまとめています。" },
      { href: "/guides/tulip/", label: "チューリップの切り花の手入れ", desc: "曲がった茎の直し方と、花瓶の水の量についての案内の違いを解説します。" },
      { href: "/guides/ajisai/", label: "紫陽花の切り花の手入れ", desc: "茎のワタの取り方、水の量、しおれた紫陽花の戻し方を公式の案内でまとめています。" },
      { href: "/guides/shakuyaku/", label: "芍薬の切り花の手入れ", desc: "つぼみが咲かない原因と、蜜の拭き取り方・ほぐし方を解説します。" },
      { href: "/guides/himawari/", label: "ひまわりの切り花の手入れ", desc: "花瓶の水を浅くする理由と、茎の切り方についての案内の違いを比較します。" },
      { href: "/guides/carnation/", label: "カーネーションの切り花の手入れ", desc: "水折りの手順、水の量、エチレンを避ける置き場所をまとめています。" },
      { href: "/guides/gerbera/", label: "ガーベラの切り花の手入れ", desc: "水の量と、首が下がったときの水揚げの手順を各社の案内で比較します。" },
      { href: "/guides/yuri/", label: "ユリの切り花の手入れ", desc: "花粉を取る時期と、服についた花粉の落とし方、水の量の案内の違いをまとめています。" },
      { href: "/guides/torukokikyou/", label: "トルコキキョウの切り花の手入れ", desc: "茎を折る水揚げと、つぼみが咲きにくい理由、日持ちの目安を解説します。" },
      { href: "/guides/kochouran/", label: "胡蝶蘭の切り花の手入れ", desc: "切り花と鉢植えの手入れの違い、水の量、花がしおれる原因をまとめています。" },
      { href: "/guides/ranunculus/", label: "ラナンキュラスの切り花の手入れ", desc: "空洞の茎の切り方と、茎が折れる原因・対策を公式の案内で解説します。" },
      { href: "/guides/dahlia/", label: "ダリアの切り花の手入れ", desc: "葉の取り方、水の量、日持ちの目安と日持ちのよい品種をまとめています。" },
      { href: "/guides/sakura/", label: "桜の切り花の手入れ", desc: "枝の切り方と割りの入れ方、深水にする理由、乾燥を避ける置き場所をまとめています。" },
      { href: "/guides/calla/", label: "カラーの切り花の手入れ", desc: "浅水と切り戻しの案内、湿地性と畑地性の日持ちの違いを公式の資料で解説します。" },
      { href: "/guides/anthurium/", label: "アンスリウムの切り花の手入れ", desc: "水を少なめにする理由と、苞（ほう）の傷を防ぐ扱い方をまとめています。" },
      { href: "/guides/sweetpea/", label: "スイートピーの切り花の手入れ", desc: "茎を真っすぐ切る理由、弱った花の取り方、日持ちの目安をまとめています。" },
      { href: "/guides/delphinium/", label: "デルフィニウムの切り花の手入れ", desc: "葉の取り方と水揚げ、高温多湿を避ける飾り方、日持ちの目安を解説します。" },
      { href: "/guides/kiku/", label: "菊（マム）の切り花の手入れ", desc: "茎を手で折る理由と水揚げ、会社ごとに異なる水の量、日持ちの目安をまとめています。" },
      { href: "/guides/anemone/", label: "アネモネの切り花の手入れ", desc: "空洞の茎の切り方と浅水にする理由、光と温度で花が開閉する性質を解説します。" },
      { href: "/guides/suisen/", label: "水仙（スイセン）の切り花の手入れ", desc: "切り口の粘液の扱い、他の花と生けるときの注意、延命剤の要否をまとめています。" },
      { href: "/guides/stock/", label: "ストックの切り花の手入れ", desc: "新聞紙で巻く水揚げと咲き終わった花の間引き、茎が上に曲がる理由を解説します。" },
      { href: "/guides/kasumisou/", label: "かすみ草の切り花の手入れ", desc: "浅水で生ける案内とドライフラワーにする時期、日持ちの目安をまとめています。" },
      { href: "/guides/gloriosa/", label: "グロリオサの切り花の手入れ", desc: "花粉を早めに取る理由と先が丸まった葉の扱い、寒さに弱い性質をまとめています。" },
      { href: "/guides/keitou/", label: "ケイトウの切り花の手入れ", desc: "葉を間引く理由と水の量、落ちてくる黒い粒の正体、日持ちの目安を解説します。" },
      { href: "/guides/scabiosa/", label: "スカビオサの切り花の手入れ", desc: "しおれたときの湯揚げの方法と、首が曲がって見える理由をまとめています。" },
      { href: "/guides/rindou/", label: "リンドウの切り花が咲かない理由と手入れ", desc: "あまり開かない系統と日の光の関係、水の量の案内の違いを解説します。" },
      { href: "/guides/pansy/", label: "パンジーの切り花の手入れ", desc: "短く柔らかい茎の切り方と花がら摘み、飾る場所をまとめています。" },
      { href: "/guides/eucalyptus/", label: "ユーカリの切り花の手入れ", desc: "浅水で生ける案内と枯れやすい新芽の扱い、季節ごとの日持ちの目安をまとめています。" },
      { href: "/guides/dracaena/", label: "ドラセナの切り花の手入れ", desc: "水揚げの方法と、寒さに弱い葉ものの冬の置き場所を解説します。" },
      { href: "/guides/clematis/", label: "クレマチスの切り花の手入れ", desc: "しおれたときの水揚げの方法と、折れやすい茎・花弁の扱いをまとめています。" },
      { href: "/guides/habotan/", label: "葉牡丹（ハボタン）の切り花の手入れ", desc: "においが強くなる原因と対策、色が悪くなった葉の取り方を解説します。" },
      { href: "/guides/doudantsutsuji/", label: "ドウダンツツジを花瓶に飾る方法", desc: "水の量と水替えの間隔、花器とのバランス、乾燥を防ぐ葉水をまとめています。" },
      { href: "/guides/yukiyanagi/", label: "ユキヤナギ（雪柳）の切り花の手入れ", desc: "細い枝の切り方と割りの入れ方、花びらが散り始めたときの扱いを解説します。" },
      { href: "/guides/margaret/", label: "マーガレットの切り花の手入れ", desc: "水下がりしやすい花の水揚げと湯揚げの手順、日持ちの目安をまとめています。" },
      { href: "/guides/smoketree/", label: "スモークツリーの水揚げ", desc: "かぶれへの注意と枝の割り方、霧吹きでの保湿とドライにする手順をまとめています。" },
      { href: "/guides/lilac/", label: "ライラックの水揚げ", desc: "うつむく花を紙で巻く方法と、深めの水量・水換えの頻度を解説します。" },
      { href: "/guides/matsu/", label: "松の切り花の手入れ", desc: "お正月の松の水揚げと松脂の落とし方、飾り始める日と片付ける時期をまとめています。" },
      { href: "/guides/viburnum/", label: "ビバーナム（スノーボール）の切り花の手入れ", desc: "ワタの取り方と、種類によって異なる水の量・栄養剤の扱いをまとめています。" },
      { href: "/guides/kodemari/", label: "コデマリの水揚げ", desc: "切り口の割り方と叩き方、たっぷりの水で活ける理由と花持ちの目安を解説します。" },
      { href: "/guides/ume/", label: "梅の枝を花瓶に飾る方法", desc: "太さ別の割りの入れ方と花瓶の水の量、乾燥を避ける置き場所をまとめています。" },
      { href: "/guides/hanashobu/", label: "花菖蒲の切り花の手入れ", desc: "水切りと浅めの水量、咲き終わった花を外して二番花を咲かせる方法を解説します。" },
      { href: "/guides/alstroemeria/", label: "アルストロメリアの切り花の手入れ", desc: "花より先に葉が黄色くなる理由と、試験で確かめられた日持ちの日数をまとめています。" },
      { href: "/guides/cymbidium/", label: "シンビジウムの切り花の手入れ", desc: "花の中心の花粉塊に触れない理由と、切り戻し方、日持ちの目安を解説します。" },
      { href: "/guides/gladiolus/", label: "グラジオラスの切り花の手入れ", desc: "茎を切る長さ、23℃と30℃での日持ちの差、延命剤の効果の見方を解説します。" },
      { href: "/guides/bluestar/", label: "ブルースターの切り花の手入れ", desc: "切り口から出る白い汁の洗い方とかぶれへの注意、花の色が変わる理由をまとめています。" },
      { href: "/guides/kingyosou/", label: "金魚草の切り花の手入れ", desc: "生けて数日後に茎が折れる原因と、つぼみを咲かせる延命剤の使い方を解説します。" },
      { href: "/guides/hanamomo/", label: "桃の花（ハナモモ）の切り花の手入れ", desc: "枝の割り方と深水、延命剤でつぼみを咲かせる理由、常温での日持ちをまとめています。" },
      { href: "/guides/aster/", label: "アスター（エゾギク）の切り花の手入れ", desc: "傷みやすい葉の取り方と咲きそうにないつぼみの扱い、クジャクアスターとの違いを解説します。" },
      { href: "/guides/hypericum/", label: "ヒペリカムの切り花の手入れ", desc: "実の褐変を防ぐ延命剤と水の量の目安、実を口にしない理由をまとめています。" },
      { href: "/guides/campanula/", label: "カンパニュラの切り花の手入れ", desc: "延命剤でつぼみの花が大きくなる理由と、エチレンへの注意、出典ごとの日持ちを解説します。" },
      { href: "/guides/statice/", label: "スターチスの切り花の手入れ", desc: "花茎が黄色くなる理由と、飾ったまま自然にドライになる仕組み、産地をまとめています。" },
      { href: "/guides/denfare/", label: "デンファレの切り花の手入れ", desc: "管の外し方と切り戻し、低温と受粉・エチレンへの注意、日持ちの日数を解説します。" },
      { href: "/guides/iris/", label: "アイリスの切り花の手入れ", desc: "茎元を切り戻す長さと球根切り花用の栄養剤、水の継ぎ足し方をまとめています。" },
      { href: "/guides/strelitzia/", label: "ストレリチア（極楽鳥花）の切り花の手入れ", desc: "固いつぼみを咲かせる方法と、花びらに見える部分が萼である点、日持ちを解説します。" },
      { href: "/guides/kinsenka/", label: "キンセンカの切り花の手入れ", desc: "延命剤が2番目以降の花の開花に効く理由と、日持ちの終わりの見分け方をまとめています。" },
      { href: "/guides/curcuma/", label: "クルクマの切り花の手入れ", desc: "茎を切り戻してから生ける理由と、苞の乾燥を防ぐ霧吹き、日持ちの目安を解説します。" },
      { href: "/guides/solidago/", label: "ソリダゴの切り花の手入れ", desc: "下葉を取る理由と、延命剤でつぼみの開花が進む仕組み、日持ちの日数をまとめています。" },
      { href: "/guides/casablanca/", label: "カサブランカの切り花の手入れ", desc: "延命剤でつぼみが大きく咲く一方、葉の黄化が早まる試験結果と、花粉・香りの扱いをまとめています。" },
      { href: "/guides/bupleurum/", label: "ブプレウルムの切り花の手入れ", desc: "延命剤を使わず水だけで生ける理由と、水だけと延命剤の成分で比べた日持ちの日数を解説します。" },
      { href: "/guides/christmasrose/", label: "クリスマスローズの切り花の手入れ", desc: "40℃のお湯で行う湯揚げの手順と、花器の8割ほどの深水にする理由、日持ちの目安をまとめています。" },
      { href: "/guides/kuchinashi/", label: "クチナシの切り花の手入れ", desc: "枝の割り方と水の量、切り方を変えてもしおれを防げなかった東京都の試験結果を解説します。" },
      { href: "/guides/poinsettia/", label: "ポインセチアの切り花の手入れ", desc: "約10日から35日まで開く品種別の日持ちと、冷蔵を避ける理由、白い樹液の扱いを解説します。" },
      { href: "/guides/ornithogalum/", label: "オーニソガラムの切り花の手入れ", desc: "水道水だけで平均45日もった試験結果と、横に寝かせると花茎が曲がる理由をまとめています。" },
      { href: "/guides/amaranthus/", label: "アマランサスの切り花の手入れ", desc: "3品種で測った日持ちと、栄養剤で約6日延びた試験結果、垂れる穂に合う花瓶を解説します。" },
      { href: "/guides/lace-flower/", label: "レースフラワーの切り花の手入れ", desc: "10〜15日の日持ちと、栄養剤で延びた年と縮んだ年の試験結果、茎を切るときの樹液の注意を解説します。" },
      { href: "/guides/monarda/", label: "モナルダの切り花の手入れ", desc: "平均8.7日の日持ちと栄養剤で9.5日に延びた試験結果、上の小花が落ちたあとの飾り方を解説します。" },
      { href: "/guides/amaryllis/", label: "アマリリスの切り花の手入れ", desc: "つぼみで選ぶほうが長くもつ理由と、冷蔵できる日数、糖の効果が分かれた試験結果をまとめています。" },
      { href: "/guides/agapanthus/", label: "アガパンサスの切り花の手入れ", desc: "10〜11日という日持ちの試験結果と、花が落ちる原因、落ちにくい品種を解説します。" },
      { href: "/guides/astilbe/", label: "アスチルベの切り花の手入れ", desc: "2品種の日持ちと、しおれた穂を栄養剤なしのぬるま湯で戻す理由をまとめています。" },
      { href: "/guides/tuberose/", label: "チューベローズの切り花の手入れ", desc: "つぼみが開かない理由と、糖や薬剤の処理による日持ちの違いを比べています。" },
      { href: "/guides/waxflower/", label: "ワックスフラワーの切り花の手入れ", desc: "エチレンで花が落ちた試験結果と、果物や湿気を避けて飾る方法を解説します。" },
      { href: "/guides/marigold/", label: "マリーゴールドの切り花の手入れ", desc: "4品種で測った日持ちの日数と、栄養剤をすすめる資料・すすめない資料の違いを比べています。" },
      { href: "/guides/zinnia/", label: "ジニア（百日草）の切り花の手入れ", desc: "14品種の日持ちと、冷蔵や吸水スポンジで日持ちが短くなった試験結果をまとめています。" },
      { href: "/guides/echinacea/", label: "エキナセアの切り花の手入れ", desc: "8品種の日持ちと、栄養剤が向き水揚げ剤が向かない理由、終わりの見分け方を解説します。" },
      { href: "/guides/sennichikou/", label: "千日紅（センニチコウ）の切り花の手入れ", desc: "栄養剤を使わず水だけで飾れる理由と、長く飾れる花の選び方、乾かし方をまとめています。" },
      { href: "/guides/cosmos/", label: "コスモスの切り花の手入れ", desc: "23℃と30℃で比べた日持ちの日数と、延命剤の成分で日数が延びた試験結果をまとめています。" },
      { href: "/guides/annabelle/", label: "アナベルの切り花の手入れ", desc: "アジサイの切り花で確かめられた日持ちの日数と、染めたアナベルが早く萎れる場合の条件をまとめています。" },
      { href: "/guides/allium/", label: "アリウムの切り花の手入れ", desc: "小花が半分開くまでの日数と、茎が黄色くなる割合を温度別に比べた試験結果をまとめています。" },
      { href: "/guides/nigella/", label: "ニゲラの切り花の手入れ", desc: "水切りと湯揚げの手順と、花びらに見える萼片が落ちる原因になるエチレンの避け方を解説します。" },
      { href: "/guides/matricaria/", label: "マトリカリアの切り花の手入れ", desc: "生ける水に加える糖と抗菌剤で日持ちが延びた試験結果と、水揚げの手順をまとめています。" },
      { href: "/guides/nagamochi-shurui/", label: "長持ちする切り花の種類", desc: "農研機構の一覧から40品目の日持ちの日数を、長い順に並べて比較します。" },
      { href: "/guides/freesia/", label: "フリージアの切り花の手入れ", desc: "葉の間引きと萎れたつぼみの取り方、深水から浅水への切り替えをまとめています。" },
      { href: "/guides/fukkatsu/", label: "しおれた切り花を復活させる方法", desc: "深い水に浸ける時間と湯揚げの温度を比較し、花の種類別の戻し方をまとめています。" },
      { href: "/guides/kabin-okibasho/", label: "花瓶の置き場所", desc: "玄関・リビング・窓際などの向き不向きと、23℃と30℃で変わる日持ちの日数をまとめています。" },
      { href: "/guides/hana-kouka/", label: "花を飾る効果", desc: "ストレスを和らげる働きを確かめた農研機構と千葉大学の実験の人数・条件・結果を解説します。" },
      { href: "/guides/fuyu/", label: "冬の切り花の手入れ", desc: "暖房の風を避ける理由と生ける水の温度、水換えの間隔を4社の案内で比較します。" },
      { href: "/guides/edamono-mizuage/", label: "枝ものの水揚げ方法", desc: "枝の太さ別の割りの入れ方と皮の削り方、水の量を5社の案内で比較します。" },
      { href: "/guides/enmeizai/", label: "切り花延命剤の使い方", desc: "メーカー公式の分量と継ぎ足しの目安、花の定期便に延命剤が付くかどうかをまとめています。" },
      { href: "/guides/kabin-araikata/", label: "花瓶の洗い方", desc: "ぬめり・水垢・口が細い花瓶の洗い方と乾かし方を、各社の案内で比較します。" },
      { href: "/guides/haiter/", label: "切り花にハイターは使えるか", desc: "花王の公式の使用方法で確認した用途・薄め方と、酢と混ぜてはいけない注意点を解説します。" },
      { href: "/guides/hanabasami/", label: "花ばさみの選び方", desc: "アルス・坂源の公式の価格・長さ・重さを比較し、茎の切り方の公式案内をまとめています。" },
      { href: "/guides/flower-knife/", label: "フローリストナイフの使い方", desc: "花ばさみとの違いと安全な持ち方、茎を切る角度の公式案内をまとめています。" },
      { href: "/guides/kabin/", label: "花瓶の選び方とおすすめ15選", desc: "素材・サイズ・予算別に、届く花の量に合った花瓶の選び方を解説します。" },
      { href: "/guides/kabin-ikekata/", label: "花瓶の生け方", desc: "花と花瓶の長さの比率を4社で比較し、花が倒れないように固定する方法をまとめています。" },
      { href: "/guides/kabin-daiyou/", label: "花瓶の代用になるもの", desc: "グラス・空き瓶・ペットボトルに合う花と、延命剤と相性の悪い金属製の容器を整理しています。" },
      { href: "/guides/edamono-kabin/", label: "枝ものに合う花瓶の選び方", desc: "75〜80cmと100〜120cmの枝に合う花瓶の高さ・口径・価格を、販売元2社の公式サイトで比較します。" },
      { href: "/guides/seasonal-flowers/", label: "季節の花カレンダー", desc: "月別に届く代表的な花と、季節に合わせた飾り方を紹介します。" },
    ],
  },
  {
    heading: "贈り物や行事に合わせて選ぶ",
    note: "行事の花は、日程から逆算して注文する必要があります。各ガイドに準備の目安となる時期を記載しています。",
    items: [
      { href: "/guides/present/", label: "プレゼントに贈る", desc: "ギフトに対応したサービスの比較と、贈り方の手順を解説します。" },
      { href: "/guides/mothers-day/", label: "母の日に贈る", desc: "予算別の選び方と、当日に間に合わせるための注文時期を解説します。" },
      { href: "/guides/chichi-no-hi/", label: "父の日に贈る", desc: "bloomee の4週分と LIFFT のギフトチケットで、定期便の花を贈る方法と届く時期を解説します。" },
      { href: "/guides/keirou-no-hi/", label: "敬老の日に贈る", desc: "一度きりの花束ではなく、毎月届く形で贈る方法を紹介します。" },
      { href: "/guides/obon/", label: "お盆・新盆（初盆）の花", desc: "お供えに適した花と避けるべき花、月遅れ盆の日程から逆算した注文時期を解説します。" },
      { href: "/guides/ohigan/", label: "お彼岸の花", desc: "2027年の春彼岸・秋彼岸の日程と中日、間に合わせるための注文時期を解説します。" },
      { href: "/guides/christmas-oshogatsu/", label: "クリスマス・お正月の花", desc: "冬は切り花が長持ちしやすい季節です。松・千両・葉牡丹を使ったお正月のアレンジも紹介します。" },
      { href: "/guides/butsudan/", label: "仏壇の仏花", desc: "仏花に適した花と避けるべき花、交換の周期に合った配送頻度の考え方を解説します。" },
      { href: "/guides/furusato-nouzei/", label: "ふるさと納税で受け取る", desc: "花の定期便の返礼品の探し方と、控除上限額の確認手順を解説します。" },
    ],
  },
  {
    heading: "暮らし方に合わせて選ぶ",
    note: "部屋の広さや生活リズムによって、続けやすい量とプランは異なります。",
    items: [
      { href: "/guides/hitorigurashi/", label: "一人暮らし向け", desc: "少量プランを中心に、費用と手軽さの観点から比較します。" },
      { href: "/guides/dansei/", label: "男性向け", desc: "一人暮らしの部屋に花を置く際の飾り方と、選びやすいサービスを紹介します。" },
      { href: "/guides/oshare/", label: "おしゃれに飾る", desc: "デザイン性とアレンジの傾向から選ぶ方法を紹介します。" },
    ],
  },
  {
    heading: "観葉植物と法人での利用",
    note: "切り花ではなく観葉植物を置きたい場合や、オフィスで導入する場合は、こちらをご覧ください。",
    items: [
      { href: "/guides/kanyou-shokubutsu/", label: "観葉植物の育て方と置き場所", desc: "日当たりの見極め方、水やりの頻度、葉の状態から原因を確認する方法を解説します。" },
      { href: "/guides/kanyou-shokubutsu-ryokin/", label: "観葉植物のサブスク・レンタル料金の考え方", desc: "金額を左右する5つの条件、初期費用と月額の内訳、予算から選ぶ手順を解説します。" },
      { href: "/guides/houjin-office/", label: "オフィス向けの導入ガイド", desc: "数人から十数人規模のオフィスにおける置き場所、メンテナンスの有無、管理の負担を解説します。" },
    ],
  },
];

export default function GuidesIndexPage() {
  const all = groups.flatMap((g) => g.items);
  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "花のサブスク・定期便のガイド一覧",
    itemListElement: all.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.label,
      url: `https://ohana-delivery.com${it.href}`,
    })),
  };

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }} />
      <main>
        <PageHero path="/guides/">
          <div className="max-w-5xl mx-auto px-4 text-center">
            <p className="text-sm text-[#2F5B43] font-medium mb-3 tracking-wide">ガイド一覧</p>
            <h1 className="text-2xl md:text-4xl font-bold text-[#1F2420] mb-4 leading-tight">
              花のサブスク・定期便のガイド【2026年】<br className="hidden md:block" />
              始め方・お手入れ・行事・観葉植物
            </h1>
            <p className="text-sm md:text-base text-[#4A4F49] max-w-2xl mx-auto leading-relaxed">
              当サイトのガイドでは、サービスの比較ではなく、<strong>使い方と判断の方法</strong>をまとめています。
              始める前の検討事項、届いた花の手入れ、行事の準備、観葉植物と法人での利用について、目的に合うものからお読みください。
            </p>
          </div>
        </PageHero>

        {groups.map((g, gi) => (
          <section key={gi} className={gi % 2 === 0 ? "py-12 md:py-16 bg-white" : "py-12 md:py-16 bg-[#F6F4EF]"}>
            <div className="max-w-3xl mx-auto px-4">
              <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-2 pb-3 border-b-2 border-[#2F5B43]">{g.heading}</h2>
              <p className="text-sm text-[#4A4F49] leading-relaxed mb-6">{g.note}</p>
              <div className="grid gap-4">
                {g.items.map((it) => (
                  <Link key={it.href} href={it.href} className="block bg-white rounded-md border border-[#DEDAD2] p-5 hover:border-[#2F5B43] transition">
                    <p className="font-bold text-[#2F5B43] mb-1">{it.label}</p>
                    <p className="text-sm text-[#4A4F49] leading-relaxed">{it.desc}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ))}

        <section className="py-12 bg-white">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="text-lg md:text-xl font-bold text-[#1F2420] mb-4">各サービスを比較する</h2>
            <p className="text-sm text-[#4A4F49] leading-relaxed mb-5">
              料金と送料を合わせた総額で、各社を比較いただけます。
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/compare/" className="bg-[#2F5B43] text-white font-bold px-6 py-3 rounded-lg text-sm hover:opacity-90 transition">比較ガイド一覧を見る</Link>
              <Link href="/compare/ryokin/" className="bg-white border border-[#2F5B43] text-[#2F5B43] font-bold px-6 py-3 rounded-lg text-sm hover:bg-[#F6F4EF] transition">料金比較表を見る</Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
