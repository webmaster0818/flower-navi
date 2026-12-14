import type { Metadata } from "next";

const title = "アイリスの切り花の手入れ｜切り戻す長さと球根切り花用の栄養剤を公式で確認【2026年】｜flowerデリ";
const description = "アイリスの切り花の手入れを、クリザールとFLOWERの公式ページ、青山フラワーマーケットの案内で2026年12月15日に確認しました。茎元を2〜5cm切り戻す手順、球根切り花用の栄養剤、置き場所、水の継ぎ足し方、花が保つ日数をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/iris/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/iris/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
