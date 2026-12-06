import type { Metadata } from "next";

const title = "ビバーナムの切り花の手入れ｜スノーボール・ティナスの水揚げと水の量を公式で確認【2026年】｜flowerデリ";
const description = "ビバーナム（スノーボール・ティナス・コンパクタ）の切り花の手入れを、FLOWERの公式ページで2026年12月6日に確認しました。枝の切り方と割り、ワタの取り方、水の量、水換えの間隔、栄養剤の扱いの違い、しおれたときの対処をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/viburnum/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/viburnum/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
