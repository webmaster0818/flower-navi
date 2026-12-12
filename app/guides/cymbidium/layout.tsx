import type { Metadata } from "next";

const title = "シンビジウムの切り花の手入れ｜日持ちの目安と花を傷めない扱い方を公的資料で確認【2026年】｜flowerデリ";
const description = "シンビジウムの切り花の手入れを、農研機構の資料とクリザールの公式ページで2026年12月13日に確認しました。常温で2週間程度とされる日持ち、茎の切り戻し方、花の中心の花粉塊に触れない理由、ほかのランとの置き場所の違いをまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/cymbidium/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/cymbidium/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
