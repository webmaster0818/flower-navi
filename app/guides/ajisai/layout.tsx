import type { Metadata } from "next";

const title = "紫陽花の切り花を長持ちさせる手入れ｜水揚げ・ワタ取り・しおれたときの戻し方【2026年】｜flowerデリ";
const description = "紫陽花（アジサイ）の切り花の手入れを、クリザール・青山フラワーマーケット・日比谷花壇・FLOWER・hanamekuの公式ページで2026年12月4日に確認しました。茎のワタの取り方、花瓶の水の量、しおれた紫陽花の戻し方、適切な手入れで3週間とされる日持ちをまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/ajisai/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/ajisai/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
