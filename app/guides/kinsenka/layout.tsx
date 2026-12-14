import type { Metadata } from "next";

const title = "キンセンカの切り花の手入れ｜日持ちの日数と2番目以降の花を咲かせる方法を公的資料で確認【2026年】｜flowerデリ";
const description = "キンセンカの切り花の手入れを、農研機構の資料とFLOWERの公式ページで2026年12月15日に確認しました。常温で5日間以上とされる日持ち、延命剤が2番目以降の花の開花に効く理由、日持ちの終わりの見分け方、産地をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/kinsenka/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/kinsenka/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
