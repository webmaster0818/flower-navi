import type { Metadata } from "next";

const title = "スカビオサの切り花の手入れ｜湯揚げ・首が曲がる理由・日持ちの目安を公式で確認【2026年】｜flowerデリ";
const description = "スカビオサの切り花の手入れを、FLOWER・hanamekuの公式ページと農研機構の資料で2026年12月5日に確認しました。細い茎の扱い、しおれたときの湯揚げ、首が曲がって見える理由、葉の整理、日持ちの目安をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/scabiosa/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/scabiosa/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
