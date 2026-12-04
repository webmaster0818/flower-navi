import type { Metadata } from "next";

const title = "桜の切り花の手入れ｜枝の切り方・割り・深水を公式で確認【2026年】｜flowerデリ";
const description = "桜の切り花（枝もの）の手入れを、青山フラワーマーケット・日比谷花壇の公式ページと農研機構の資料で2026年12月4日に確認しました。枝の切り方と割りの入れ方、花瓶の水の量、置き場所、延命剤を使う理由をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/sakura/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/sakura/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
