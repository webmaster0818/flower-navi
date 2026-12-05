import type { Metadata } from "next";

const title = "クレマチスの切り花の手入れ｜水揚げ・水の量・日持ちの目安を公式で確認【2026年】｜flowerデリ";
const description = "クレマチスの切り花の手入れを、hanamekuとFLOWERの公式ページで2026年12月5日に確認しました。水切りと根元を叩く水揚げ、深水で生ける案内、折れやすい茎と花弁の扱い、置き場所、日持ちの目安をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/clematis/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/clematis/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
