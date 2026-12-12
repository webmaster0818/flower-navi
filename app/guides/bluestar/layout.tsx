import type { Metadata } from "next";

const title = "ブルースターの切り花の手入れ｜白い汁の洗い方と水揚げを公的資料で確認【2026年】｜flowerデリ";
const description = "ブルースターの切り花の手入れを、農研機構の資料とクリザールの公式ページで2026年12月13日に確認しました。切り口から出る白い汁の扱いと洗い方、かぶれへの注意、常温で10日間以上とされる日持ち、花が青からピンクに変わる理由をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/bluestar/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/bluestar/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
