import type { Metadata } from "next";

const title = "切り花延命剤の使い方｜メーカー公式の分量と、花の定期便に付く鮮度保持剤を確認【2026年】｜flowerデリ";
const description = "切り花延命剤（鮮度保持剤）の使い方を、クリザール・アース製薬のメーカー公式の記載と、青山フラワーマーケット・bloomee・LIFFT・ネコハナの公式案内で2026年12月2日に確認しました。薄める倍率・小袋1袋あたりの水の量・継ぎ足しの目安・使えない花器と、定期便に延命剤が付くかどうかをまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/enmeizai/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/enmeizai/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
