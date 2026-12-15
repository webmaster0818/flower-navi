import type { Metadata } from "next";

const title = "コスモスの切り花の手入れ｜日持ちの日数と延命剤の効果を農研機構の試験で確認【2026年】｜flowerデリ";
const description = "コスモスの切り花の手入れを、農研機構の試験報告とFLOWERの公式ページで2026年12月15日に確認しました。23℃で約6日、延命剤と同じ成分の液で約9日とされる日持ち、暑い部屋で短くなる日数、水替えと置き場所の目安をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/cosmos/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/cosmos/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
