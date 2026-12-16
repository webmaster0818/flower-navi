import type { Metadata } from "next";

const title = "ポインセチアの切り花の手入れ｜品種別の日持ちと寒さを避ける置き場所・樹液の注意【2026年】｜flowerデリ";
const description = "ポインセチアの切り花は、試験で20日以上もった品種がある一方、約10〜17日で終わる品種もありました。2℃の冷蔵で傷む品種、家庭での置き場所、肌や目につけたくない白い樹液の扱いを、大学と米国農務省の資料で2026年12月17日に確認しました。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/poinsettia/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/poinsettia/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
