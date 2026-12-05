import type { Metadata } from "next";

const title = "スモークツリーの水揚げ｜割りの入れ方・水の量・ドライにする方法を公式で確認【2026年】｜flowerデリ";
const description = "スモークツリーの切り花の水揚げを、FLOWERの公式ページで2026年12月6日に確認しました。かぶれへの注意、葉の取り方、枝の割りの入れ方、深水の時間、水の量と水換えの頻度、霧吹きによる保湿、ドライフラワーにする手順をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/smoketree/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/smoketree/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
