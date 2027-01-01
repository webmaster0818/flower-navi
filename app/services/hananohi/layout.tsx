import type { Metadata } from "next";

const title = "ハナノヒ（日比谷花壇）の解約・退会方法｜12/1のLINE移行後の手順と料金・使える店舗【2026年12月】｜flowerデリ";
const description = "日比谷花壇「ハナノヒ」の解約・退会方法を2026年12月7日に公式で確認。旧アプリの自動更新は12月31日が最終日で、以降は自動解約です。LINEミニアプリの新システムは毎月1日更新・解約後60日は同プラン再購入不可。月額1,320円〜・店頭受け取りのみ。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services/hananohi/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/services/hananohi/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
