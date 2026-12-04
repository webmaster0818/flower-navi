import type { Metadata } from "next";

const title = "かすみ草の切り花の手入れ｜水の量・ドライフラワーにする時期・日持ちの目安を公式で確認【2026年】｜flowerデリ";
const description = "かすみ草（カスミソウ）の切り花の手入れを、FLOWERの公式ページと農研機構の資料で2026年12月5日に確認しました。茎の扱い方、花瓶の水の量、延命剤で蕾が開く理由、独特のにおい、ドライフラワーにする時期、日持ちの目安をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/kasumisou/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/kasumisou/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
