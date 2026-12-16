import type { Metadata } from "next";

const title = "マリーゴールドの切り花の手入れ｜日持ちの日数と栄養剤の使い方を大学の試験で確認【2026年】｜flowerデリ";
const description = "マリーゴールドの切り花の日持ちは1週間前後からです。米国の大学が4品種で測った7.1〜11.8日の試験結果と、栄養剤をすすめる資料・すすめない資料の違い、花の中心が黒ずむ終わりのサインを2026年12月16日に確認してまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/marigold/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/marigold/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
