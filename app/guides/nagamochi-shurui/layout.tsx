import type { Metadata } from "next";

const title = "長持ちする切り花の種類｜40品目の日持ち日数を農研機構の一覧で比較【2026年】｜flowerデリ";
const description = "長持ちする切り花の種類を、農研機構花き研究所の品質管理マニュアルにある40品目の一覧で2026年12月15日に確認しました。常温14日のキク類・スターチス・ケイトウから5日の品目まで、日数別に並べ、延命剤の効果と各花の手入れページをまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/nagamochi-shurui/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/nagamochi-shurui/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
