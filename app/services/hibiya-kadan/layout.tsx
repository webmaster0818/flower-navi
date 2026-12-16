import type { Metadata } from "next";

const title = "日比谷花壇の口コミ・評判｜通販の良い声・気になる声と配送料・お届け日数【2026年12月】｜flowerデリ";
const description = "日比谷花壇の通販の口コミ・評判を2026年12月16日に確認しました。良い声は老舗の安心感と花の状態、気になる声は写真との違いと花の傷みです。公式サイトの記載と照らし合わせ、配送料、お届け日数、届けられない地域、年末年始のお届け不可期間もまとめています。";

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
