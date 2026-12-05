import type { Metadata } from "next";

const title = "冬の切り花の手入れ｜暖房・置き場所・水換えの頻度を公式で比較【2026年】｜flowerデリ";
const description = "冬に切り花を長持ちさせる方法を、ハイポネックス・日比谷花壇・クリザール・FLOWERの公式ページで2026年12月6日に確認しました。暖房の風を避ける理由、水が凍る場所の注意、生ける水の温度、気温が低い時期の水換えの間隔を会社ごとに比較しています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/fuyu/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/fuyu/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
