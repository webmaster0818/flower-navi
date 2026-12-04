import type { Metadata } from "next";

const title = "アンスリウムの切り花の手入れ｜水の量・苞の傷・置き場所を公式で確認【2026年】｜flowerデリ";
const description = "アンスリウムの切り花の手入れを、青山フラワーマーケット・FLOWERの公式ページで2026年12月4日に確認しました。茎の切り方、花瓶の水を少なめにする理由、苞（ほう）の傷を防ぐ扱い方、置き場所をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/anthurium/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/anthurium/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
