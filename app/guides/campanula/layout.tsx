import type { Metadata } from "next";

const title = "カンパニュラの切り花の手入れ｜日持ちの日数とつぼみを咲かせる延命剤を公的資料で確認【2026年】｜flowerデリ";
const description = "カンパニュラの切り花の手入れを、農研機構の資料とFLOWER・青山フラワーマーケットの公式ページで2026年12月14日に確認しました。茎の切り戻し、延命剤でつぼみの花が大きくなる理由、エチレンへの注意、出典によって異なる日持ちの日数をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/campanula/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/campanula/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
