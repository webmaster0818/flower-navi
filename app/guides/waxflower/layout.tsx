import type { Metadata } from "next";

const title = "ワックスフラワーの切り花の手入れ｜日持ちの日数と花が落ちる原因を公的資料で確認【2026年】｜flowerデリ";
const description = "ワックスフラワーの切り花は、豪州の試験で11.1日もち、エチレンに当たると1日で花が落ちました。果物から離す理由、花に霧吹きをしないほうがよい理由、つぼみと花が混ざった枝の選び方を2026年12月17日に確認してまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/waxflower/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/waxflower/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
