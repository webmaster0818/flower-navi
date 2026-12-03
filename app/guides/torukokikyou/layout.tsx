import type { Metadata } from "next";

const title = "トルコキキョウの切り花の手入れ｜茎の折り方・水の量・つぼみの扱いを公式で確認【2026年】｜flowerデリ";
const description = "トルコキキョウ（リシアンサス）の切り花の手入れを、クリザール・青山フラワーマーケット・日比谷花壇・FLOWERの公式ページと農研機構の資料で2026年12月4日に確認しました。茎を折る水揚げ、花瓶の水の量、つぼみが咲きにくい理由、日持ちの目安をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/torukokikyou/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/torukokikyou/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
