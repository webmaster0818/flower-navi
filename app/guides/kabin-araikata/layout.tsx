import type { Metadata } from "next";

const title = "花瓶の洗い方｜ぬめり・水垢・口が細い花瓶の洗い方を公式で比較【2026年】｜flowerデリ";
const description = "花瓶の洗い方を、FLOWER・hanameku・ハイポネックス・日比谷花壇の公式ページで2026年12月6日に確認しました。ぬめりの原因と洗う頻度、水垢の落とし方、口が細い花瓶の洗い方、陶器とガラスの乾かし方を、各社の案内を並べてまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/kabin-araikata/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/kabin-araikata/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
