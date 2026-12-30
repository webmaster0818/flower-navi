import type { Metadata } from "next";

export const metadata: Metadata = {
  title: '花のサブスクは「しょぼい」「ひどい」？届く本数と送料込み料金を5サービスで比較【2026年】',
  description: '花のサブスクが「しょぼい」と感じやすいのは1回1,000円前後の最安プラン（3〜5本程度）。送料込みの料金と届く本数を5サービスで比べ、農林水産省の調査で見る予算の目安と、不満が生じる原因・選び方を解説します。',
  alternates: { canonical: "/guides/shoboi/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], 
    title: '花のサブスクは「しょぼい」「ひどい」？届く本数と送料込み料金を5サービスで比較【2026年】｜flowerデリ',
    description: '花のサブスクが「しょぼい」と感じやすいのは1回1,000円前後の最安プラン（3〜5本程度）。送料込みの料金と届く本数を5サービスで比べ、農林水産省の調査で見る予算の目安と、不満が生じる原因・選び方を解説します。',
    url: "/guides/shoboi/",
    type: "article",
  },
  twitter: { card: "summary_large_image", title: '花のサブスクは「しょぼい」「ひどい」？届く本数と送料込み料金を5サービスで比較【2026年】｜flowerデリ', description: '花のサブスクが「しょぼい」と感じやすいのは1回1,000円前後の最安プラン（3〜5本程度）。送料込みの料金と届く本数を5サービスで比べ、農林水産省の調査で見る予算の目安と、不満が生じる原因・選び方を解説します。' },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
