import type { Metadata } from "next";

const title = "マトリカリアの切り花の手入れ｜延命剤の効き方と水揚げの方法を福岡県の試験で確認【2026年】｜flowerデリ";
const description = "マトリカリアの切り花の手入れを、福岡県農林業総合試験場の研究報告とFLOWERの公式ページで2026年12月15日に確認しました。生ける水に加える糖と抗菌剤で日持ちが延びた試験結果、水が下がりやすい花の水揚げ、枯れた小花の取り方をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/matricaria/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/matricaria/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
