import type { Metadata } from "next";

const title = "菊（マム）の切り花の手入れ｜茎の折り方・水揚げ・日持ちの目安を公式で確認【2026年】｜flowerデリ";
const description = "菊（マム）の切り花の手入れを、クリザール・青山フラワーマーケット・日比谷花壇・FLOWERの公式ページと農研機構の資料で2026年12月5日に確認しました。葉の取り方、茎を手で折る理由、水揚げ、花瓶の水の量、置き場所、日持ちの目安をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/kiku/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/kiku/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
