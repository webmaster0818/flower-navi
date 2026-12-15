import type { Metadata } from "next";

const title = "花瓶の代用になるもの｜グラス・空き瓶・ペットボトルの使い分けと避けたい容器【2026年】｜flowerデリ";
const description = "花瓶の代わりに使える家の容器を、花の会社5社の案内で2026年12月16日に確認しました。グラス・空き瓶・ペットボトル・小皿に合う花の長さと水の深さ、延命剤と相性の悪い金属製の容器、飲食用の器を使うときの注意をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/kabin-daiyou/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/kabin-daiyou/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
