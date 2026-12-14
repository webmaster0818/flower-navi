import type { Metadata } from "next";

const title = "デンファレの切り花の手入れ｜日持ちの日数と低温・受粉への注意を公的資料で確認【2026年】｜flowerデリ";
const description = "デンファレ（デンドロビウム・ファレノプシス）の切り花の手入れを、農研機構の資料・クリザール・FLOWERの公式ページで2026年12月15日に確認しました。常温で2週間程度とされる日持ち、管の外し方と切り戻し、低温と受粉・エチレンへの注意をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/denfare/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/denfare/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
