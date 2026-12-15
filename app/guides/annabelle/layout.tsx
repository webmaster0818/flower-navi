import type { Metadata } from "next";

const title = "アナベルの切り花の手入れ｜水揚げとしおれたときの戻し方、染めた花の注意点を確認【2026年】｜flowerデリ";
const description = "アナベル（アジサイの品種）の切り花の手入れを、長野県野菜花き試験場と農研機構の試験結果、FLOWERの公式ページで2026年12月15日に確認しました。水揚げの手順、しおれたときの戻し方、染色した花の日持ち、ドライにする際の注意をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/annabelle/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/annabelle/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
