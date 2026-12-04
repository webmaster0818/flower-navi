import type { ReactNode } from "react";
import Link from "next/link";
import Header from "@/app/components/Header";
import PageHero from "@/app/components/PageHero";

// 切り花の手入れガイド（guides/mizuage・bara・tulip・hanataba・kabin-mizu）の共通の枠。2026-12-03 新設。
// 本文・表・FAQ は各ページで公式ページの記載から個別に書く（ここには文章を置かない）。
export const careLink = "text-[#2F5B43] underline";
export const ext = { target: "_blank", rel: "noopener noreferrer nofollow" } as const;
const h2 = "text-xl md:text-2xl font-bold text-[#1F2420] mb-4 pb-3 border-b-2 border-[#2F5B43]";

export function Src({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} {...ext} className={careLink}>{children}</a>;
}

export function CareTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs md:text-sm border border-[#DEDAD2] bg-white rounded-md overflow-hidden">
        <thead className="bg-[#F3EDE4]">
          <tr>{head.map((h) => <th key={h} className="text-left p-3 font-bold">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-[#DEDAD2] align-top">
              {r.map((c, j) => <td key={j} className={j === 0 ? "p-3 font-bold whitespace-nowrap" : "p-3 min-w-[9rem]"}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

type Props = {
  path: string;
  crumb: string;
  date: string; // 2026-12-03
  modified?: string; // 公開後に本文を変えた日
  dateLabel: string; // 2026年12月3日
  h1: [string, string];
  intro: ReactNode;
  summaryTitle: string;
  summary: ReactNode[];
  sections: { title: string; body: ReactNode }[];
  faq: { q: string; a: string }[];
  related: ReactNode;
  headline: string;
  description: string;
};

export default function CareGuide(p: Props) {
  const url = `https://ohana-delivery.com${p.path}`;
  const iso = `${p.date}T00:00:00+09:00`;
  const org = { "@type": "Organization", name: "flowerデリ" };
  const lds = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://ohana-delivery.com" },
        { "@type": "ListItem", position: 2, name: "ガイド", item: "https://ohana-delivery.com/guides/" },
        { "@type": "ListItem", position: 3, name: p.crumb, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: p.headline,
      description: p.description,
      datePublished: iso,
      dateModified: p.modified ? `${p.modified}T00:00:00+09:00` : iso,
      author: { ...org, url: "https://ohana-delivery.com/about/" },
      publisher: { ...org, url: "https://ohana-delivery.com" },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
  return (
    <>
      <Header />
      {lds.map((ld, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      ))}
      <main>
        <PageHero path={p.path}>
          <div>
            <nav className="text-xs text-[#8a8a8a] mb-4">
              <Link href="/" className="hover:underline">ホーム</Link> / <Link href="/guides/" className="hover:underline">ガイド</Link> / <span className="text-[#4A4F49]">{p.crumb}</span>
            </nav>
            <p className="text-sm text-[#2F5B43] font-medium mb-3 tracking-wide">切り花の手入れ｜{p.dateLabel}公式確認</p>
            <h1 className="text-2xl md:text-4xl font-bold text-[#1F2420] mb-4 leading-tight">
              {p.h1[0]}<br className="hidden md:block" />{p.h1[1]}
            </h1>
            <p className="text-sm md:text-base text-[#4A4F49] leading-relaxed">{p.intro}</p>
          </div>
        </PageHero>

        <section className="py-10 md:py-14 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <div className="border-2 border-[#2F5B43] rounded-md p-6">
              <p className="font-bold text-[#2F5B43] mb-3">{p.summaryTitle}</p>
              <ul className="space-y-2 text-sm text-[#3F443E] leading-relaxed">
                {p.summary.map((s, i) => <li key={i}>・{s}</li>)}
              </ul>
            </div>
          </div>
        </section>

        {p.sections.map((s, i) => (
          <section key={s.title} className={`py-12 md:py-16 ${i % 2 === 0 ? "bg-[#F6F4EF]" : "bg-white"}`}>
            <div className="max-w-4xl mx-auto px-4 text-sm text-[#3F443E] leading-relaxed space-y-4">
              <h2 className={h2}>{s.title}</h2>
              {s.body}
            </div>
          </section>
        ))}

        <section className={`py-12 md:py-16 ${p.sections.length % 2 === 0 ? "bg-[#F6F4EF]" : "bg-white"}`}>
          <div className="max-w-3xl mx-auto px-4">
            <h2 className={h2}>よくある質問</h2>
            <div className="space-y-3">
              {p.faq.map((f, i) => (
                <details key={i} className="bg-[#FAF8F5] rounded-md border border-[#DEDAD2] p-5">
                  <summary className="font-bold text-[#1F2420] cursor-pointer text-sm md:text-base">Q. {f.q}</summary>
                  <p className="mt-3 text-sm text-[#4A4F49] leading-relaxed">A. {f.a}</p>
                </details>
              ))}
            </div>
            <p className="mt-6 text-sm text-[#4A4F49] leading-relaxed">{p.related}</p>
            <p className="mt-8 text-xs text-[#6B6F6A] leading-relaxed">
              掲載内容は{p.dateLabel}に各社の公式ページで確認したものです。出典として示したリンクは各社の公式ページへの通常のリンクで、本ページに申し込み・購入のリンクは設けていません。花の状態や品種、季節によって結果は異なります。延命剤や花瓶をお使いの際は、製品の表示もあわせてご確認ください。
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
