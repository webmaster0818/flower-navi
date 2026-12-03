import type { Metadata } from "next";

const title = "ラナンキュラスの切り花の手入れ｜茎の切り方・水の量・茎折れの対策を公式で確認【2026年】｜flowerデリ";
const description = "ラナンキュラスの切り花の手入れを、青山フラワーマーケット・日比谷花壇・FLOWER・クリザールの公式ページと農研機構の資料で2026年12月4日に確認しました。空洞の茎の切り方、花瓶の水の量、茎が折れる原因、涼しい場所に置く理由、日持ちの目安をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/ranunculus/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/ranunculus/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
