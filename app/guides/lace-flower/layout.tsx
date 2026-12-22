import type { Metadata } from "next";

const title = "レースフラワーの切り花の手入れ｜日持ち10〜15日と栄養剤の効果が分かれた試験結果・樹液の注意【2026年】｜flowerデリ";
const description = "レースフラワーの切り花の日持ちは、米国の大学の試験で品種により10〜15日でした。栄養剤で2日延びた年と、3日短くなった年があります。家庭での使い分け、茎を切るときの樹液の注意、水替えの手順を2026年12月23日に確認してまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/lace-flower/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/lace-flower/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
