import type { Metadata } from "next";

const title = "ストックの切り花の手入れ｜水揚げ・茎が曲がる理由・日持ちの目安を公式で確認【2026年】｜flowerデリ";
const description = "ストックの切り花の手入れを、FLOWERの公式ページと農研機構の資料で2026年12月5日に確認しました。新聞紙で巻いて深水で水切りする水揚げ、咲き終わった花の間引き、茎が上に曲がる理由、日持ちの目安をまとめています。";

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
