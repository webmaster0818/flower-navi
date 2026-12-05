import Link from "next/link";
import CareGuide, { CareTable, Src, careLink as a } from "@/app/components/CareGuide";
import { SRC1205C as S } from "@/data/careSources";

// 2026-12-05 新設（kwexp 20:00 の回・競合 hanalabo.net の棚卸しから「葉牡丹 切り花」月208）。
// 手入れの方法は、hanameku と FLOWER の公式ページを 2026-12-05 に開いて確認した記載だけを載せる。
const V = "2026年12月5日";

const faq = [
  { q: "葉牡丹の切り花がくさいのはなぜですか？", a: "hanamekuは、ハボタンはキャベツや白菜のような匂いが特徴で、生けておくと徐々に匂いが強く感じられるようになるとしています。原因はハボタンから出る匂いと水が傷んだ匂いで、こまめに水を替えると水が傷みにくくなり、不快な匂いを和らげられると案内しています（2026年12月5日確認）。" },
  { q: "葉牡丹の花瓶の水はどのくらい入れますか？", a: "FLOWERは、花瓶の水は浅水〜中水で、汚れやすいのでこまめに水替えするよう案内しています。" },
  { q: "葉牡丹の切り花は何日もちますか？", a: "hanamekuは、葉が変色して傷み出すため日持ちは2週間ほどとしています。変色してきた外側の葉を取っていけば、1ヵ月〜2ヵ月ほど日持ちさせられるとしています。家庭での日数は購入時の状態や室温で変わります。" },
  { q: "葉牡丹の葉が黄色くなったらどうすればよいですか？", a: "FLOWERは、黄色くなった部分はやさしく取り除くと長持ちすると案内しています。hanamekuも、外側の葉から色が悪くなるので外側の葉を取るよう案内しています。" },
  { q: "葉牡丹はいつ出回りますか？", a: "hanamekuは、出回り時期を11月〜12月としています。お正月の飾りやアレンジによく使われる花材です。" },
];

export default function Page() {
  return (
    <CareGuide
      path="/guides/habotan/"
      crumb="葉牡丹の切り花の手入れ"
      date="2026-12-05"
      dateLabel={V}
      h1={["葉牡丹（ハボタン）の切り花の手入れ", "水の量・においの対策・日持ちの目安を公式で確認"]}
      intro={<>葉牡丹（ハボタン）はアブラナ科アブラナ属の植物で、キャベツの一種であるケールを品種改良して作られました（hanameku）。飾りに使うのは花ではなく、色づいた葉の部分です。出回り時期は11月〜12月です（hanameku）。当サイトは{V}に、<strong>hanamekuの花材紹介ページと、FLOWERの葉牡丹のブーケの商品ページ</strong>で、葉牡丹の手入れと日持ちの目安を確認しました。</>}
      summaryTitle={`葉牡丹の切り花の手入れの要点（${V}公式確認）`}
      summary={[
        <><strong>水揚げは水切りで、茎は斜めに切ります</strong>（hanameku）。</>,
        <><strong>水は浅水〜中水にし、こまめに替えます。</strong>水が汚れやすいためです（FLOWER）。</>,
        <><strong>色が悪くなった外側の葉は取ります</strong>（hanameku・FLOWER）。</>,
        <><strong>においが気になるときは、水替えと延命剤で水の傷みを抑えます</strong>（hanameku）。</>,
      ]}
      sections={[
        { title: "届いた葉牡丹を生ける手順", body: <>
<ol className="list-decimal pl-5 space-y-2">
            <li><strong>茎を斜めに切り、水切りする</strong>：ハボタンは水揚げのよい花材です（hanameku）。</li>
            <li><strong>浅水〜中水で生ける</strong>：花瓶の水は浅水〜中水にします（FLOWER）。</li>
            <li><strong>こまめに水を替える</strong>：汚れやすいためです（FLOWER・hanameku）。</li>
            <li><strong>黄色くなった部分を取る</strong>：黄色くなった花びら（飾りに使う葉の部分）は、やさしく取り除くと長持ちします（FLOWER）。外側の葉から色が悪くなるため、外側の葉を取ります（hanameku）。</li>
          </ol>
          <p className="text-xs text-[#6B6F6A]">出典：<Src href={S.hanamekuHabotan}>hanameku「ハボタン」のご紹介</Src>／<Src href={S.flowerHabotan}>FLOWER「新年に飾れる葉牡丹のブーケ」のハボタンのお手入れ方法</Src></p>
        </> },
        { title: "においが強くなる原因と対策", body: <>
<p>hanamekuは、ハボタンはキャベツや白菜のような匂いが特徴で、生けておくと徐々に匂いを強く感じるようになり、不快に感じる人もいるとしています。原因と対策は次のとおりです。</p>
<CareTable head={["原因", "対策（hanamekuの案内）"]} rows={[
            ["ハボタンから出る匂い", "（ハボタン自体の匂いへの対策の記載はない）"],
            ["水が傷んだ匂い", "こまめに水を交換して、水を傷みにくくする"],
            ["水の汚れ・傷み", "切り花用の延命剤を使う。延命剤には水の汚れや傷みを予防する作用が含まれている"],
          ]} />
          <p>FLOWERも、ハボタンは汚れやすいのでこまめに水替えするよう案内しています。延命剤の分量は<Link href="/guides/enmeizai/" className={a}>切り花延命剤の使い方</Link>をご覧ください。</p>
        </> },
        { title: "葉牡丹の日持ちの目安と選び方", body: <>
<CareTable head={["手入れ", "日持ちの目安（hanameku）"]} rows={[
            ["そのまま飾る", "2週間ほど（葉が変色して傷み出すため）"],
            ["変色してきた外側の葉を取っていく", "1ヵ月〜2ヵ月ほど"],
          ]} />
          <p>hanamekuは、ハボタンは外側の葉から色を変えながら開いていき、続けて中の葉も開くとしています。葉を取ると小さくなりますが、色が悪くなった葉を取ることできれいな状態を保てます。選ぶときは、開いているものより中心に葉が多く集まっているもののほうが新鮮で長持ちするとしています。</p>
          <p>品種の分け方について、hanamekuは丸葉系・ちりめん系・サンゴ系の3つと、高性（切り花やアレンジメント向き）・中型・小型の大きさを紹介しています。FLOWERの葉牡丹のブーケは、フリンジ系とフェザーホワイトを合わせ、カーネーション・ユーカリ・雲龍柳と組んでいます（{V}確認）。</p>
        </> },
      ]}
      faq={faq}
      related={<>年末年始の花の準備は<Link href="/guides/christmas-oshogatsu/" className={a}>クリスマス・お正月の花</Link>、葉牡丹と合わせる花材の手入れは<Link href="/guides/kiku/" className={a}>菊（マム）</Link>・<Link href="/guides/carnation/" className={a}>カーネーション</Link>・<Link href="/guides/eucalyptus/" className={a}>ユーカリ</Link>の各ページをご覧ください。花が届くサービスの内容は<Link href="/services/hanameku/" className={a}>hanameku</Link>・<Link href="/services/flower/" className={a}>FLOWER</Link>をご覧ください。</>}
      headline="葉牡丹（ハボタン）の切り花の手入れ｜水の量・においの対策・日持ちの目安を公式で確認"
      description="葉牡丹（ハボタン）の切り花の手入れを、hanamekuとFLOWERの公式ページで2026年12月5日に確認しました。水の量と水替え、においが強くなる原因と対策、色が悪くなった葉の取り方、日持ちの目安をまとめています。"
    />
  );
}
