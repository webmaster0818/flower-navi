import type { Metadata } from "next";

const title = "芍薬の切り花を咲かせる手入れ｜つぼみの蜜・ほぐし方・花瓶の水の量を公式で確認【2026年】｜flowerデリ";
const description = "芍薬（シャクヤク）の切り花の手入れを、クリザール・青山フラワーマーケット・日比谷花壇・FLOWERの公式ページで2026年12月4日に確認しました。つぼみが咲かない原因、蜜の拭き取り方、ほぐし方、花瓶の水の量、購入時の選び方をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/shakuyaku/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/shakuyaku/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
