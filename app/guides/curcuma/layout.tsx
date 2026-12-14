import type { Metadata } from "next";

const title = "クルクマの切り花の手入れ｜茎の切り戻しと霧吹きで日持ちを延ばす方法を静岡県の資料で確認【2026年】｜flowerデリ";
const description = "クルクマの切り花の手入れを、静岡県の試験研究の資料とFLOWERの公式ページで2026年12月15日に確認しました。茎を切り戻してから生ける理由、苞（ほう）の乾燥を防ぐ霧吹き、日持ちの目安、出回る時期と産地をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/curcuma/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/curcuma/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
