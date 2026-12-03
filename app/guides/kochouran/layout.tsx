import type { Metadata } from "next";

const title = "胡蝶蘭の切り花の手入れ｜水の量・飾り方・日持ちの目安を公式で確認【2026年】｜flowerデリ";
const description = "胡蝶蘭（コチョウラン）の切り花の手入れを、クリザール・青山フラワーマーケット・日比谷花壇の公式ページと農研機構の資料で2026年12月4日に確認しました。茎の切り方、花瓶の水の量、切り花の日持ちが2週間程度とされる理由、花がしおれる原因をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/kochouran/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/kochouran/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
