import type { Metadata } from "next";

const title = "フリージアの切り花の手入れ｜葉の間引き・水の量・つぼみを咲かせるコツを公式で確認【2026年】｜flowerデリ";
const description = "フリージアの切り花の手入れを、FLOWERの公式ページで2026年12月6日に確認しました。届いたときの深水での水揚げ、普段の浅めの水量、葉の間引き、しおれたつぼみの取り方、出回る時期と花持ちの目安をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/freesia/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/freesia/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
