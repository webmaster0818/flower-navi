import type { Metadata } from "next";

const title = "ひまわりを花瓶で長持ちさせる手入れ｜水の量・茎の切り方・うつむく花の戻し方【2026年】｜flowerデリ";
const description = "ひまわりを花瓶に生けるときの水の量と手入れを、クリザール・青山フラワーマーケット・日比谷花壇・FLOWER・hanamekuの公式ページで2026年12月4日に確認しました。浅い水にする理由、茎の切り方の違い、うつむいた花の水揚げ方法をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/himawari/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/himawari/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
