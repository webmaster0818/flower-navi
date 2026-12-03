import type { Metadata } from "next";

const title = "カーネーションの切り花の手入れ｜水揚げ・水の量・エチレン対策を公式で確認【2026年】｜flowerデリ";
const description = "カーネーションの切り花の手入れを、クリザール・ハイポネックス・青山フラワーマーケット・日比谷花壇・ピュアフラワーの公式ページで2026年12月4日に確認しました。水折りの手順、花瓶の水の量、エチレンで日持ちが縮まる理由、状態のよい花の見分け方をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/carnation/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/carnation/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
