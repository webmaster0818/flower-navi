import type { Metadata } from "next";

const title = "アスター（エゾギク）の切り花の手入れ｜日持ちの日数と葉の傷みへの対策を公的資料で確認【2026年】｜flowerデリ";
const description = "アスター（エゾギク）の切り花の手入れを、農研機構の資料とFLOWER・青山フラワーマーケットの公式ページで2026年12月14日に確認しました。常温で2週間程度とされる日持ち、傷みやすい葉の取り方、咲きそうにないつぼみの扱い、延命剤の効果、クジャクアスターとの違いをまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/aster/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/aster/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
