import type { Metadata } from "next";

const title = "ドウダンツツジを花瓶に飾る方法｜水の量・水替え・花器とのバランスを公式で確認【2026年】｜flowerデリ";
const description = "ドウダンツツジを花瓶に飾る方法を、FLOWERの読みものと商品ページ、hanamekuの公式ページで2026年12月6日に確認しました。枝の切り方と割りの入れ方、水の量と水替えの頻度（ページによる違い）、花器とのバランス、乾燥への対策をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/doudantsutsuji/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/doudantsutsuji/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
