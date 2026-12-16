import type { Metadata } from "next";

const title = "アマリリスの切り花の手入れ｜日持ちの日数とつぼみの選び方を試験結果で確認【2026年】｜flowerデリ";
const description = "アマリリスの切り花は、約30℃の部屋でも水だけで7日もった試験があります。色づいたつぼみで買うほうが長くもつ理由、冷蔵は3日までにしたい理由、糖の効果が試験で分かれた点を2026年12月17日に確認してまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/amaryllis/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/amaryllis/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
