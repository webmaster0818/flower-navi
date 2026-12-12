import type { Metadata } from "next";

const title = "金魚草（キンギョソウ）の切り花の手入れ｜茎が折れる原因とつぼみを咲かせる方法を公的資料で確認【2026年】｜flowerデリ";
const description = "金魚草（キンギョソウ）の切り花の手入れを、農研機構の資料とクリザールの公式ページで2026年12月13日に確認しました。生けて数日後に茎が折れ曲がる原因と対策、横に置くと先が曲がる性質、常温で2週間程度とされる日持ちの条件をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/kingyosou/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/kingyosou/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
