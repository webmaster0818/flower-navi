import type { Metadata } from "next";

const title = "ロスレスブーケとは｜FLOWER（フラワー）の送料込み2,200円のブーケと定期便の料金・解約を公式確認【2026年12月】｜flowerデリ";
const description = "FLOWER（フラワー）のロスレスブーケを2026年12月1日に公式サイトで確認しました。廃棄を出さない売り切りの仕組み、送料込み2,200円の表示、発送までの日数、支払い方法、補償と、花・枝もの・バラの定期便の料金と解約の締切をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services/flower/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/services/flower/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
