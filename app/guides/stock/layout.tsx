import type { Metadata } from "next";

const title = "ストックの切り花の日持ちは10日間程度｜水揚げの方法と茎が曲がる理由【2026年】｜flowerデリ";
const description = "ストックの切り花の日持ちは、常温で10日間程度が目安です（農研機構のマニュアル）。水が下がりやすい花のため、新聞紙で巻いて深水で水切りします（FLOWERの案内）。茎を切り戻した場合の試験結果、咲き終わった花の間引き、茎が上に曲がる理由も、出典つきでまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/stock/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/stock/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
