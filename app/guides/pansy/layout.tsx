import type { Metadata } from "next";

const title = "パンジーの切り花の手入れ｜茎の切り方・花がら摘み・飾る場所を公式で確認【2026年】｜flowerデリ";
const description = "パンジーの切り花の手入れを、日比谷花壇・FLOWERの公式ページで2026年12月5日に確認しました。短く柔らかい茎の切り方、咲き終わった花を摘む理由、水替え、置き場所、切り花用に出回る茎の長い品種をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/pansy/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/pansy/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
