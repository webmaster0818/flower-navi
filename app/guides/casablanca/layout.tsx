import type { Metadata } from "next";

const title = "カサブランカの切り花の手入れ｜日持ちの目安とつぼみを咲かせる方法を新潟県の試験で確認【2026年】｜flowerデリ";
const description = "カサブランカの切り花の手入れを、新潟県と農研機構の資料、FLOWERの公式ページで2026年12月16日に確認しました。1週間程度とされる日持ち、延命剤でつぼみが大きく咲く一方で葉の黄化が早まる点、届いた日の水揚げ、花粉と香りの扱いをまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/casablanca/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/casablanca/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
