import type { Metadata } from "next";

const title = "ストレリチア（極楽鳥花）の切り花の日持ちは常温で1週間以上｜長持ちさせる手入れとつぼみの咲かせ方【2026年】｜flowerデリ";
const description = "ストレリチア（極楽鳥花）の切り花の手入れを、農研機構の資料とFLOWERの公式ページで2026年12月15日に確認しました。常温で1週間以上とされる日持ち、切り戻しと延命剤、固いつぼみを咲かせる方法、花びらに見える部分が萼である点をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/strelitzia/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/strelitzia/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
