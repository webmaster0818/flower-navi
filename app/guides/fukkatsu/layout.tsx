import type { Metadata } from "next";

const title = "しおれた切り花を復活させる方法｜深水・湯揚げの時間と花の種類別の手順を公式で比較【2026年】｜flowerデリ";
const description = "しおれた切り花を復活させる方法を、農研機構・長野県・農林水産省の資料とFLOWER・ハイポネックスの公式ページで2026年12月16日に確認しました。深い水に浸ける時間、湯揚げの温度と秒数の違い、花の種類別の手順、元に戻らない場合の見分け方をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/fukkatsu/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/fukkatsu/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
