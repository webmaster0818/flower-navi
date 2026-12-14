import type { Metadata } from "next";

const title = "スターチスの切り花の手入れ｜日持ちの日数と花茎の黄変・ドライになる理由を公的資料で確認【2026年】｜flowerデリ";
const description = "スターチス（スターチス・シヌアータ）の切り花の手入れを、農研機構の資料・農林水産省の統計・FLOWERの公式ページで2026年12月14日に確認しました。常温で2週間以上とされる日持ち、花茎が黄色くなる理由、自然にドライフラワーになる仕組み、産地をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/statice/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/statice/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
