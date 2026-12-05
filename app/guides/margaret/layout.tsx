import type { Metadata } from "next";

const title = "マーガレットの切り花の手入れ｜水揚げ・湯揚げ・日持ちの目安を公式で確認【2026年】｜flowerデリ";
const description = "マーガレットの切り花の手入れを、FLOWERとLIFFTの公式ページで2026年12月6日に確認しました。届いたときの水揚げ、しおれたときの湯揚げの手順、水の量と水替え、細い花首の扱い方、日持ちの目安をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/margaret/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/margaret/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
