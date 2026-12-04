import type { Metadata } from "next";

const title = "スイートピーの切り花の手入れ｜茎の切り方・水の量・日持ちの目安を公式で確認【2026年】｜flowerデリ";
const description = "スイートピーの切り花の手入れを、青山フラワーマーケット・日比谷花壇の公式ページと農研機構の資料で2026年12月4日に確認しました。茎の切り方、傷んだ花の取り方、花瓶の水の量、置き場所、日持ちの目安をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/sweetpea/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/sweetpea/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
