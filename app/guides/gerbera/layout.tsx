import type { Metadata } from "next";

const title = "ガーベラの切り花を長持ちさせる手入れ｜水の量・茎の切り方・首が下がったときの水揚げ【2026年】｜flowerデリ";
const description = "ガーベラの切り花の手入れを、クリザール・ハイポネックス・青山フラワーマーケット・日比谷花壇・FLOWER・hanamekuの公式ページで2026年12月4日に確認しました。花瓶の水の量、茎の切り方の違い、首が下がったときの水揚げ、漂白剤の注意をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/gerbera/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/gerbera/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
