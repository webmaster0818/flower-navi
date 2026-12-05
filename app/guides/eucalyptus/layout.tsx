import type { Metadata } from "next";

const title = "ユーカリの切り花の手入れ｜水の量・新芽の扱い・日持ちの目安を公式で確認【2026年】｜flowerデリ";
const description = "ユーカリの切り花の手入れを、hanamekuとFLOWERの公式ページで2026年12月5日に確認しました。浅水で生ける案内、枯れやすい新芽の扱い、水揚げの方法、季節ごとの日持ちの目安、ペットへの注意をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/eucalyptus/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/eucalyptus/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
