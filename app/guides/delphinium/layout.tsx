import type { Metadata } from "next";

const title = "デルフィニウムの切り花の手入れ｜水揚げ・水の量・日持ちの目安を公式で確認【2026年】｜flowerデリ";
const description = "デルフィニウムの切り花の手入れを、青山フラワーマーケット・FLOWERの公式ページと農研機構の資料で2026年12月4日に確認しました。葉の取り方、茎の切り方、水揚げ、花瓶の水の量、置き場所、日持ちの目安をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/delphinium/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/delphinium/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
