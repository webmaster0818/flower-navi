import type { Metadata } from "next";

const title = "ニゲラの切り花の手入れ｜水揚げの手順と花が落ちる原因を福岡県の試験で確認【2026年】｜flowerデリ";
const description = "ニゲラの切り花の手入れを、福岡県農林業総合試験場の研究報告とFLOWERの公式ページで2026年12月15日に確認しました。水切りと湯揚げの手順、ふだんの水の量、花びらに見える萼片が落ちる原因になるエチレンと、その避け方をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/nigella/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/nigella/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
