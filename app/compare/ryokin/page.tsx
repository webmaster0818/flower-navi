import PageHero from "@/app/components/PageHero";
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/app/components/Header";
import SiteFooter from "@/app/components/SiteFooter";
import { SERVICES, type Service } from "@/data/services";

// 本文の最終更新日（scripts/sync-freshness.mjs が sitemap lastmod に合わせる）。料金の確認日は下の confirmedAt で各サービスの verifiedAt から出す
const MODIFIED = "2026年12月5日";

export const metadata: Metadata = {
  title: "花の定期便 料金比較表｜送料込みの総額・最低支払額・1本あたりの単価で比較",
  description:
    "花のサブスク（定期便）の料金を、月額ではなく〈送料込みの1回あたりの総額・最低受取回数までの総額・1本あたりの単価〉で比較しています。bloomee・medelu・AND PLANTS・hanamekuの最新料金を、公式サイトでの確認日を付記して掲載しています。",
  alternates: { canonical: "/compare/ryokin/" },
};

// 2026-12-05: 表の見出しは「1回総額（送料込）」だが、services.ts の cheapest.price は bloomee だけ送料別（お試しプラン980円＋送料385円）で、
// 980円のまま表示・並べ替え・最低支払額（×4回）に使っていた。このページでは送料別のサービスに1回あたりの送料を足して出す。
// bloomee の送料385円（お試し・グリーン）は 2026-12-05 に公式トップの料金表（bloomeelife.com）で確認。他3社は services.ts の shippingNote のとおり送料込み。
const SHIP_EXTRA: Record<string, number> = { bloomee: 385 };
const total = (s: Service) => s.cheapest.price + (SHIP_EXTRA[s.id] ?? 0);
const minTotal = (s: Service) => total(s) * (s.minDeliveries ?? 1);
function perStem(s: Service) {
  const m = s.cheapest.flowers.match(/(\d+)/);
  return Math.round(total(s) / (m ? parseInt(m[1], 10) : 1));
}

// 安い順（送料込み最安）
const sorted = [...SERVICES].sort((a, b) => total(a) - total(b));

function yen(n: number) {
  return n.toLocaleString("ja-JP");
}

// 2026-10-25: 料金の確認日は一律の定数（旧「2026年6月27日」）ではなく、表示している各サービスの services.ts verifiedAt を出す。
// 対象サービスの確認日が全部同じならその日付、違えば「サービス名は日付」を並べる。
function confirmedAt(list: Service[]) {
  const ds = [...new Set(list.map((s) => s.verifiedAt))];
  return ds.length === 1 ? ds[0] : list.map((s) => `${s.name}は${s.verifiedAt}`).join("、");
}
const noMinimum = SERVICES.filter((s) => s.minDeliveries === null);

// 料金比較ページは検討段階が浅いため、成果地点が手前のプログラム(affiliateUrlEarly)があればそちらを使う。
export default function RyokinPage() {
  const faq = [
    {
      q: "花のサブスクの料金は、何を基準に比較すればよいですか？",
      a: "月額ではなく、〈送料込みの1回あたりの総額〉〈最低受取回数までに支払う総額〉〈1本あたりの単価〉の3点で比較することをおすすめします。月額が安く見えても、送料や最低継続回数によって総額が変わるためです。",
    },
    {
      q: "送料込みで最も安い花の定期便はどれですか？",
      a: `送料込みの1回あたりの総額では、${sorted[0].name}の${sorted[0].cheapest.name}（${yen(
        total(sorted[0])
      )}円）が最安です（${confirmedAt([sorted[0]])}時点・公式確認）。あわせて、最低受取回数や本数もご確認ください。`,
    },
    {
      q: "最低受取回数の条件がある場合、総額はどのように考えればよいですか？",
      a: "最低受取回数の条件があるサービスでは、最安プランの価格に最低受取回数を掛けた金額が、実質的な最低支払額となります。当サイトの表では、この最低受取回数までの総額も掲載しています。回数の条件がないサービスは、1回分の支払いのみで解約できます。",
    },
  ];

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "花の定期便 料金比較表（送料込み総額・最低支払額・1本単価）",
    description: "花のサブスクの料金を、送料込みの総額・最低支払額・1本あたりの単価で比較しています。公式サイトでの確認日を付記しています。",
    dateModified: "2026-12-05",
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <Header />
      <main className="max-w-[960px] mx-auto px-4 py-8 lg:py-12">
        <nav className="text-[11px] text-[#6B6F6A] mb-4">
          <Link href="/" className="hover:underline">トップ</Link> ＞ 料金比較
        </nav>
        <PageHero bleed path="/compare/ryokin/">
          <h1 className="text-2xl md:text-3xl font-bold text-[#1F2420] leading-tight mb-3">
            花の定期便 料金比較表｜送料込みの総額・最低支払額・1本あたりの単価で比較
          </h1>
          <p className="text-xs text-[#6B6F6A] mb-6">最終更新：{MODIFIED}／料金は各公式サイトで確認した値です。</p>
        </PageHero>

        {/* AEO 即答ブロック */}
        <div className="bg-[#F4F8F5] border border-[#D7E6DC] rounded-lg p-4 mb-8">
          <p className="text-sm text-[#1F2420] leading-relaxed">
            花のサブスクは、月額ではなく
            <strong>〈送料込みの1回あたりの総額〉〈最低受取回数までの総額〉〈1本あたりの単価〉</strong>で比較することをおすすめします。
            送料込みの最安は<strong>{sorted[0].name}（{yen(total(sorted[0]))}円・{sorted[0].cheapest.name}）</strong>です。
            まず試してみたい場合は、回数の条件がないサービスをおすすめします（{confirmedAt(noMinimum)}時点・公式確認）。
          </p>
          <p className="text-xs text-[#6B6F6A] leading-relaxed mt-2">
            このページは、4社の料金を送料込みの同じ基準で並べる比較表です。ブルーミー1社の値段（3プランの1回の値段・毎週/隔週の月額の目安・単品購入との差）を知りたい方は、
            <Link href="/services/bloomee/#price" className="text-[#2F5B43] underline">ブルーミーの値段・料金プラン</Link>をご覧ください。表のブルーミーは、お試しプラン980円に送料385円を足した1回1,365円で比べています（2026年12月5日 公式確認）。
          </p>
        </div>

        {/* 料金マスター表（スマホは横スクロール） */}
        <div className="overflow-x-auto mb-3">
          <table className="w-full min-w-[680px] text-sm border-collapse">
            <thead>
              <tr className="bg-[#2F5B43] text-white">
                <th className="p-3 text-left">サービス</th>
                <th className="p-3 text-left">最安プラン</th>
                <th className="p-3 text-right">1回総額<br />(送料込)</th>
                <th className="p-3 text-right">1本単価<br />(目安)</th>
                <th className="p-3 text-left">最低受取回数</th>
                <th className="p-3 text-right">最低支払額</th>
                <th className="p-3 text-center">公式</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((s: Service, i) => (
                <tr key={s.id} className={i % 2 ? "bg-[#FAFBFA]" : "bg-white"}>
                  <td className="p-3 border-b border-[#DEDAD2] font-bold">
                    <Link href={s.servicePath} className="text-[#2F5B43] underline">{s.name}</Link>
                    {s.id === "bloomee" && (
                      <Link href="/services/bloomee/#price" className="block text-[11px] font-normal text-[#2F5B43] underline mt-1">ブルーミーの値段（3プラン・単品購入）</Link>
                    )}
                  </td>
                  <td className="p-3 border-b border-[#DEDAD2]">
                    {s.cheapest.name}<br /><span className="text-[11px] text-[#6B6F6A]">{s.cheapest.flowers}・{s.shippingNote}</span>
                  </td>
                  <td className="p-3 border-b border-[#DEDAD2] text-right font-bold text-[#B0694F]">
                    {yen(total(s))}円
                    {SHIP_EXTRA[s.id] && <span className="block text-[11px] font-normal text-[#6B6F6A]">{yen(s.cheapest.price)}円＋送料{yen(SHIP_EXTRA[s.id])}円</span>}
                  </td>
                  <td className="p-3 border-b border-[#DEDAD2] text-right">約{yen(perStem(s))}円/本</td>
                  <td className="p-3 border-b border-[#DEDAD2]">{s.minDeliveries ? `${s.minDeliveries}回継続` : "回数の条件なし"}</td>
                  <td className="p-3 border-b border-[#DEDAD2] text-right">{yen(minTotal(s))}円</td>
                  <td className="p-3 border-b border-[#DEDAD2] text-center">
                    <a href={s.affiliateUrlEarly ?? s.affiliateUrl} target="_blank" rel="sponsored nofollow noopener noreferrer" className="inline-block bg-[#2F5B43] text-white text-xs font-bold px-3 py-2 rounded-md hover:bg-[#234534]">公式へ</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-[#6B6F6A] mb-8">
          ※価格は税込で、各公式サイトで{confirmedAt(sorted)}に確認した最安プランです（ブルーミーの料金・送料は2026年12月5日にも公式の料金表で確認）。送料が別にかかるサービスは、1回あたりの送料を足した金額で比べています。送料の扱い・最低受取回数・本数はプランや地域によって異なります。ご利用前に、公式サイトにて最新情報をご確認ください。
          {SERVICES.filter((s) => s.note).map((s) => (
            <span key={s.id} className="block mt-1">・{s.name}：{s.note}</span>
          ))}
        </p>

        {/* FAQ */}
        <h2 className="text-xl font-bold text-[#1F2420] mb-4 pb-2 border-b-2 border-[#2F5B43]">よくある質問</h2>
        <div className="space-y-3 mb-10">
          {faq.map((f) => (
            <details key={f.q} className="border border-[#DEDAD2] rounded-lg p-4 bg-white">
              <summary className="font-bold text-sm cursor-pointer text-[#1F2420]">Q. {f.q}</summary>
              <p className="text-sm text-[#4A4F49] mt-2 leading-relaxed">A. {f.a}</p>
            </details>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <Link href="/compare/cheap/" className="text-sm text-[#2F5B43] underline">安い花のサブスクの比較を見る ＞</Link>
          <Link href="/compare/post-delivery/" className="text-sm text-[#2F5B43] underline">ポスト投函できる定期便を見る ＞</Link>
        </div>
      
        {/* ハブ&スポーク: 関連ページ網 */}
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-6 pb-3 border-b-2 border-[#2F5B43]">目的別の比較・サービス別ガイド</h2>
            <div className="grid md:grid-cols-3 gap-6 text-sm">
              <div>
                <h3 className="font-bold text-[#2F5B43] mb-3">比較で選ぶ</h3>
                <ul className="space-y-2 text-[#4A4F49]">
                  <li><a href="/compare/cheap/" className="hover:text-[#2F5B43] underline">安い順の比較</a></li>
                  <li><a href="/compare/500yen/" className="hover:text-[#2F5B43] underline">500円台から始められる最安プランの比較</a></li>
                  <li><a href="/compare/ichirinzashi/" className="hover:text-[#2F5B43] underline">一輪挿しに合う少量プラン</a></li>
                  <li><a href="/compare/souryou-muryou/" className="hover:text-[#2F5B43] underline">送料無料で比較</a></li>
                  <li><a href="/compare/post-delivery/" className="hover:text-[#2F5B43] underline">ポスト投函で受け取る</a></li>
                  <li><a href="/guides/keirou-no-hi/" className="hover:text-[#2F5B43] underline">敬老の日のギフト（2026年は9月21日）</a></li>
                  <li><a href="/know-guides/summer-care/" className="hover:text-[#2F5B43] underline">夏の花を長持ちさせる方法</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-[#2F5B43] mb-3">2社の比較</h3>
                <ul className="space-y-2 text-[#4A4F49]">
                  <li><a href="/compare/bloomee-vs-medelu/" className="hover:text-[#2F5B43] underline">ブルーミー vs メデル</a></li>
                  <li><a href="/vs/hanameku-vs-medelu/" className="hover:text-[#2F5B43] underline">ハナメク vs メデル</a></li>
                  <li><a href="/vs/bloomee-vs-and-plants/" className="hover:text-[#2F5B43] underline">ブルーミー vs AND PLANTS</a></li>
                  <li><a href="/vs/medelu-vs-and-plants/" className="hover:text-[#2F5B43] underline">メデル vs AND PLANTS</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-[#2F5B43] mb-3">口コミ・解約を確認</h3>
                <ul className="space-y-2 text-[#4A4F49]">
                  <li><a href="/services/bloomee/" className="hover:text-[#2F5B43] underline">ブルーミーの口コミ・評判</a></li>
                  <li><a href="/services/medelu/" className="hover:text-[#2F5B43] underline">メデルの口コミ・評判</a></li>
                  <li><a href="/services/hanameku/" className="hover:text-[#2F5B43] underline">ハナメクの口コミ・評判</a></li>
                  <li><a href="/services/and-plants/" className="hover:text-[#2F5B43] underline">アンドプランツの口コミ・評判</a></li>
                  <li><a href="/services/hanaprime/" className="hover:text-[#2F5B43] underline">ハナプライムの口コミ・評判</a></li>
                  <li><a href="/service-guides/bloomee-kaiyaku/" className="hover:text-[#2F5B43] underline">ブルーミーの解約方法</a></li>
                  <li><a href="/service-guides/hanameku-kaiyaku/" className="hover:text-[#2F5B43] underline">ハナメクの解約方法</a></li>
                  <li><a href="/service-guides/and-plants-kaiyaku/" className="hover:text-[#2F5B43] underline">AND PLANTSの解約方法</a></li>
                  <li><a href="/service-guides/lifft-kaiyaku/" className="hover:text-[#2F5B43] underline">LIFFTの解約方法</a></li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
