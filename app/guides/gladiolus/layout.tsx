import type { Metadata } from "next";

const title = "グラジオラスの切り花の手入れ｜茎を切る長さと夏の日持ちを公的資料で確認【2026年】｜flowerデリ";
const description = "グラジオラスの切り花の手入れを、農研機構の資料3点とクリザールの公式ページで2026年12月13日に確認しました。茎元を3〜6cm切り戻す理由、下から順に咲く花の扱い、常温と30℃での日持ちの試験結果、延命剤の効果の見方をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/gladiolus/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/gladiolus/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
