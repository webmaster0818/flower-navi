import type { Metadata } from "next";

const title = "チューリップの切り花の手入れ｜曲がった茎の直し方と花瓶の水の量を公式で確認【2026年】｜flowerデリ";
const description = "チューリップの切り花の手入れを、クリザール・日比谷花壇・hanameku・ハイポネックスの公式ページで2026年12月3日に確認しました。茎の切り方、曲がった茎をまっすぐにする方法、花瓶の水の量についての案内の違い、湯揚げを避ける理由をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/tulip/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/tulip/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
