import type { Metadata } from "next";

const title = "ユキヤナギ（雪柳）の切り花の手入れ｜水揚げ・割りの入れ方・花持ちの目安を公式で確認【2026年】｜flowerデリ";
const description = "ユキヤナギ（雪柳）の切り花の手入れを、FLOWERと青山フラワーマーケットの公式ページで2026年12月6日に確認しました。枝の切り方と割りの入れ方、深水で生ける理由、乾燥への注意、花持ちの目安と花びらが散り始めたときの扱いをまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/yukiyanagi/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/yukiyanagi/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
