import type { Metadata } from "next";

const title = "桃の花（ハナモモ）の切り花の手入れ｜枝の割り方・延命剤・日持ちを公的資料で確認【2026年】｜flowerデリ";
const description = "桃の花（ハナモモ）の切り枝の手入れを、農研機構の資料と青山フラワーマーケットの公式ページで2026年12月14日に確認しました。枝の切り方と割りの入れ方、深水に生ける理由、延命剤でつぼみを咲かせる方法、常温で5日間以上とされる日持ちをまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/hanamomo/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/hanamomo/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
