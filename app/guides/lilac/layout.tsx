import type { Metadata } from "next";

const title = "ライラックの水揚げ｜葉の取り方・紙の巻き方・水の量を公式で確認【2026年】｜flowerデリ";
const description = "ライラックの切り花の水揚げを、FLOWERの公式ページで2026年12月6日に確認しました。余分な葉の取り方、うつむいた花をまっすぐにする紙の巻き方、枝の切り方と割り、深水の時間、普段の水の量と水換えの頻度、飾る場所をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/lilac/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/lilac/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
