import type { Metadata } from "next";

const title = "花瓶の水の量はどのくらい？花の種類別の深水・浅水を公式で比較【2026年】｜flowerデリ";
const description = "花瓶に入れる水の量を、hanameku・日比谷花壇・ハイポネックス・クリザールの公式ページで2026年12月3日に確認しました。基本の割合、バラ・ガーベラ・アジサイなど10種類の深水と浅水、継ぎ足しの目安、会社によって案内が異なる花をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/kabin-mizu/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/kabin-mizu/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
