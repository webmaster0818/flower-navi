import type { Metadata } from "next";

const title = "ソリダゴの切り花の手入れ｜日持ちの日数とつぼみまで咲かせる延命剤の使い方を公的資料で確認【2026年】｜flowerデリ";
const description = "ソリダゴの切り花の手入れを、農研機構の資料で2026年12月15日に確認しました。常温で2週間程度とされる日持ち、延命剤でつぼみの開花が進む理由、下葉を取る理由、日持ちの終わりの見分け方、産地をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/solidago/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/solidago/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
