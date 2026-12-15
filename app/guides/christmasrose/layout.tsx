import type { Metadata } from "next";

const title = "クリスマスローズの切り花の手入れ｜湯揚げの手順と水の量・日持ちの目安【2026年】｜flowerデリ";
const description = "クリスマスローズの切り花の手入れを、FLOWERの案内と三重県・福岡県の資料で2026年12月16日に確認しました。40℃のお湯で行う湯揚げの手順、花器の8割ほどの深水にする理由、日持ちの目安、うつむいて咲く花の飾り方をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/christmasrose/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/christmasrose/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
