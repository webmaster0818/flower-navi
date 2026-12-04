import type { Metadata } from "next";

const title = "カラーの切り花の手入れ｜水の量・切り戻し・日持ちの目安を公式で確認【2026年】｜flowerデリ";
const description = "カラーの切り花の手入れを、クリザール・FLOWERの公式ページと農研機構の資料で2026年12月4日に確認しました。花瓶の水の量、茎の切り戻し、置き場所、湿地性と畑地性の日持ちの違いをまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/calla/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/calla/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
