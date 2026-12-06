import type { Metadata } from "next";

const title = "花菖蒲の切り花の手入れ｜水切り・水の量・二番花を咲かせる方法を公式で確認【2026年】｜flowerデリ";
const description = "花菖蒲（ハナショウブ）の切り花の手入れを、FLOWERの公式ページで2026年12月6日に確認しました。届いたときの水切りと水揚げの時間、普段の水の量、つぼみへの霧吹き、咲き終わった花を外して二番花・三番花を咲かせる方法、花持ちの目安をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/hanashobu/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/hanashobu/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
