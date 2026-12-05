import type { Metadata } from "next";

const title = "葉牡丹（ハボタン）の切り花の手入れ｜水の量・においの対策・日持ちの目安を公式で確認【2026年】｜flowerデリ";
const description = "葉牡丹（ハボタン）の切り花の手入れを、hanamekuとFLOWERの公式ページで2026年12月5日に確認しました。水の量と水替え、においが強くなる原因と対策、色が悪くなった葉の取り方、日持ちの目安をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/habotan/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/habotan/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
