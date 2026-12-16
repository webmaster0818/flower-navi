import Link from "next/link";
import type { Metadata } from "next";
import PageHero from "@/app/components/PageHero";
import Header from "@/app/components/Header";
import { serviceGuides } from "@/data/serviceGuides";

const SITE_URL = "https://ohana-delivery.com";

export const metadata: Metadata = {
  title: "サービス別の解約方法ガイド｜花のサブスク7サービスを1社ずつ解説｜flowerデリ",
  description: "bloomee・AND PLANTS・LIFFT・HitoHana・タスハナ・ハナメク・日本総合園芸の7サービスの解約方法を、1社ずつ別のページで解説します。口コミ・評判は、各サービスの詳細ページに出典を明記してまとめています。",
  alternates: { canonical: "/service-guides/" },
};

export default function ServiceGuidesIndexPage() {
  const url = `${SITE_URL}/service-guides/`;
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "ホーム", item: SITE_URL },
              { "@type": "ListItem", position: 2, name: "サービス別ガイド", item: url },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: serviceGuides.map((g, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: g.title,
              url: `${SITE_URL}/service-guides/${g.slug}/`,
            })),
          }),
        }}
      />

      <div className="min-h-screen bg-[#F6F4EF]">
        <Header />
        <main className="max-w-4xl mx-auto px-4 py-8">
          <nav className="text-xs text-[#6B6F6A] mb-4">
            <Link href="/" className="hover:underline">トップ</Link> &gt; サービス別ガイド
          </nav>

          <PageHero bleed path={"/service-guides/"}>
            <h1 className="text-2xl md:text-3xl font-bold text-[#1F2420] mb-4 leading-snug">
              サービス別 解約方法ガイド
            </h1>
            <p className="text-base text-[#4A4F49] leading-relaxed">
              サービスごとの解約方法をまとめています。申し込み前の最終確認にご活用ください。
              各サービスの口コミ・評判は、料金や解約条件とあわせてサービス詳細ページにまとめています。
              締切や違約金を複数のサービスで比べたい方と、medeluの解約方法を知りたい方は、
              <Link href="/guides/kaiyaku/" className="text-[#2F5B43] underline mx-1">花のサブスクの解約方法（5社の比較表）</Link>
              をご覧ください。
            </p>
          </PageHero>

          <section className="mb-10 bg-white border border-[#DEDAD2] rounded-md p-5">
            <h2 className="text-base font-bold text-[#1F2420] mb-3">料金・解約条件と口コミ・評判（出典を明記）はサービス詳細ページに掲載しています</h2>
            <ul className="grid sm:grid-cols-2 gap-2 text-sm">
              <li><Link href="/services/bloomee/" className="text-[#2F5B43] underline">ブルーミー（bloomee）の口コミ・評判</Link></li>
              <li><Link href="/services/medelu/" className="text-[#2F5B43] underline">メデル（medelu）の口コミ・評判</Link></li>
              <li><Link href="/services/and-plants/" className="text-[#2F5B43] underline">アンドプランツ（AND PLANTS）の口コミ・評判</Link></li>
              <li><Link href="/services/hanameku/" className="text-[#2F5B43] underline">ハナメク（hanameku）の口コミ・評判</Link></li>
              <li><Link href="/services/hitohana/" className="text-[#2F5B43] underline">ヒトハナ（hitohana）の口コミ・評判</Link></li>
              <li><Link href="/services/lifft/" className="text-[#2F5B43] underline">LIFFT（リフト）の口コミ・評判</Link></li>
              <li><Link href="/services/tasuhana/" className="text-[#2F5B43] underline">タスハナ（+hana）の口コミ・評判</Link></li>
              <li><Link href="/services/nihon-sogo-engei/" className="text-[#2F5B43] underline">花の定期便（日本総合園芸）の料金・コース</Link></li>
              <li><Link href="/services/aoyama-flower-market/" className="text-[#2F5B43] underline">青山フラワーマーケットの定期便の料金・送料</Link></li>
              <li><Link href="/services/pureflower/" className="text-[#2F5B43] underline">ピュアフラワーの料金・配達エリア</Link></li>
              <li><Link href="/services/nekohana/" className="text-[#2F5B43] underline">ネコハナ（猫と暮らす家庭向け）の料金・解約条件</Link></li>
              <li><Link href="/services/hananohi/" className="text-[#2F5B43] underline">ハナノヒ（日比谷花壇）の料金・使える店舗</Link></li>
              <li><Link href="/services/hibiya-kadan/" className="text-[#2F5B43] underline">日比谷花壇オンラインショップ（花を贈る通販）の配送料・お届け日数</Link></li>
              <li><Link href="/services/hanaprime/" className="text-[#2F5B43] underline">ハナプライム（HanaPrime）の口コミ・評判と定期便の料金</Link></li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-xl md:text-2xl font-bold text-[#1F2420] mb-6 pb-3 border-b-2 border-[#2F5B43]">
              {serviceGuides.length} ガイド一覧
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {serviceGuides.map((g) => (
                <Link
                  key={g.slug}
                  href={`/service-guides/${g.slug}/`}
                  className="block bg-white border border-[#DEDAD2] rounded-md p-5 hover:border-[#2F5B43] transition-colors"
                >
                  <p className="text-xs text-[#2F5B43] font-bold mb-1">
                    {g.intent === "kaiyaku" ? "解約" : "口コミ"}
                  </p>
                  <h3 className="font-bold text-[#1F2420] mb-2 leading-snug">{g.title}</h3>
                  <p className="text-sm text-[#4A4F49] leading-relaxed line-clamp-3">{g.description}</p>
                  <p className="mt-3 text-xs text-[#2F5B43] font-bold">詳細を確認する →</p>
                </Link>
              ))}
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
