import type { Metadata } from "next";

const title = "梅の枝を花瓶に飾る方法｜割りの入れ方・水の量・置き場所を公式で確認【2026年】｜flowerデリ";
const description = "梅の枝を花瓶に飾るときの手入れを、FLOWER・青山フラワーマーケット・LIFFTの公式ページで2026年12月6日に確認しました。枝の太さ別の割りの入れ方、花瓶の水の量と水換えの間隔、乾燥を避ける置き場所、花器の選び方をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/ume/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/ume/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
