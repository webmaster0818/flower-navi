import type { Metadata } from "next";

const title = "千日紅（センニチコウ）の切り花の手入れ｜日持ちの日数と栄養剤の要否・ドライの作り方【2026年】｜flowerデリ";
const description = "千日紅（センニチコウ）の切り花の日持ちは7〜14日が目安で、試験では平均19.3日もった品種もあります。栄養剤を入れても日数が変わらなかった結果、花の選び方、逆さに吊るすドライフラワーの作り方を米国の大学の資料で2026年12月16日に確認しました。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/sennichikou/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/sennichikou/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
