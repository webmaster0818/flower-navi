import type { Metadata } from "next";

const title = "アマランサスの切り花の手入れ｜3品種の日持ちと栄養剤の効果・垂れる穂の飾り方【2026年】｜flowerデリ";
const description = "アマランサスの切り花の日持ちは、米国の大学の試験で平均7.3日・9.9日・10.6日でした。水揚げ剤と栄養剤の併用で約6日延びた結果、穂が重みで垂れる品種の飾り方、買うときの咲き具合を2026年12月17日に確認してまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/amaranthus/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/amaranthus/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
