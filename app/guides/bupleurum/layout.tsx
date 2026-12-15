import type { Metadata } from "next";

const title = "ブプレウルムの切り花の手入れ｜延命剤を使わず水だけで生ける理由を農研機構の試験で確認【2026年】｜flowerデリ";
const description = "ブプレウルムの切り花の手入れを、農研機構の試験報告と品質管理マニュアルで2026年12月16日に確認しました。水だけで約9日、延命剤と同じ成分の液では約4日とされる日持ち、黄色くなる苞葉、暑い部屋での日数、毎日の水替えの方法をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/bupleurum/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/bupleurum/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
