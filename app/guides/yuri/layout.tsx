import type { Metadata } from "next";

const title = "ユリの切り花の手入れ｜花粉の取り方・服についた花粉・水の量を公式で確認【2026年】｜flowerデリ";
const description = "ユリ（百合）の切り花の手入れを、クリザール・日比谷花壇・青山フラワーマーケットなどの公式ページと農研機構の資料で2026年12月4日に確認しました。花粉を取る時期と方法、服に花粉がついたときの落とし方、花瓶の水の量、延命剤の要否をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/yuri/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/yuri/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
