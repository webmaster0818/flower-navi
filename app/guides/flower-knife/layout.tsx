import type { Metadata } from "next";

const title = "フローリストナイフ（フラワーナイフ）の使い方｜花ばさみとの違い・安全な持ち方を公式で確認【2026年】｜flowerデリ";
const description = "フローリストナイフ（フラワーナイフ）の使い方を、青山フラワーマーケットとクリザール・ジャパンの公式ページで2026年12月5日に確認しました。花ばさみとの違い、開閉と持ち方の注意、茎の切り方、刃物の手入れをまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/flower-knife/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/flower-knife/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
