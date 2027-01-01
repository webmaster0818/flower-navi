import type { Metadata } from "next";

const title = "ヒペリカムの切り花の日持ちは常温で2週間程度｜水揚げ・水の量と実を長持ちさせる方法【2026年】｜flowerデリ";
const description = "ヒペリカムの切り花（実もの）の手入れを、農研機構の資料とFLOWERの公式ページで2026年12月14日に確認しました。枝の切り方と割り、水の量と水換えの間隔、実の褐変を防ぐ延命剤、常温で2週間程度とされる日持ち、実を口にしない理由をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/hypericum/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/hypericum/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
