import type { Metadata } from "next";

const title = "エキナセアの切り花の手入れ｜8品種の日持ちと栄養剤・水揚げ剤の効果を大学の試験で確認【2026年】｜flowerデリ";
const description = "エキナセアの切り花は8〜21日もった試験結果があります。米国の大学が調べた8品種の日持ち、栄養剤で日数が延びた品種と水揚げ剤で縮んだ品種、花びらが落ちずに緑色へ変わる終わり方を2026年12月16日に確認してまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/echinacea/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/echinacea/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
