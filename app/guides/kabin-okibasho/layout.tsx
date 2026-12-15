import type { Metadata } from "next";

const title = "花瓶の置き場所はどこがよい？玄関・リビング・窓際の向き不向きを農研機構の資料で確認【2026年】｜flowerデリ";
const description = "花瓶の置き場所を、農研機構の品質管理マニュアルと日持ちの試験、農林水産省の広報誌で2026年12月16日に確認しました。玄関・リビング・窓際・キッチンの向き不向き、避けたい温度・風・光の条件、23℃と30℃で変わる日持ちの日数をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/kabin-okibasho/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/kabin-okibasho/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
