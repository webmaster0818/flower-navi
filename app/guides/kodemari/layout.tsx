import type { Metadata } from "next";

const title = "コデマリの水揚げ｜枝の割り方・叩き方・水の量を公式で確認【2026年】｜flowerデリ";
const description = "コデマリの切り花の水揚げを、FLOWERと青山フラワーマーケットの公式ページで2026年12月6日に確認しました。切り口の割り方と叩き方、葉の取り方、水の量と水換え、乾燥対策、栄養剤、花器の高さ、花持ちの目安をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/kodemari/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/kodemari/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
