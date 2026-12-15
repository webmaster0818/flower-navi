import type { Metadata } from "next";

const title = "日比谷花壇オンラインショップの配送料・お届け日数・支払い方法【2026年12月】｜flowerデリ";
const description = "日比谷花壇のフラワーギフト通販（hibiyakadan.com）の配送料、お届けまでの日数、クイック配送、時間帯指定、届けられない地域、支払い方法、年末年始のお届け不可期間を、2026年12月15日に公式サイトで確認してまとめました。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services/hibiya-kadan/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/services/hibiya-kadan/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
