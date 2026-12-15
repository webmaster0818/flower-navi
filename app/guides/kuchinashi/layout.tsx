import type { Metadata } from "next";

const title = "クチナシの切り花の手入れ｜水揚げの方法と日持ちが短い理由を東京都の資料で確認【2026年】｜flowerデリ";
const description = "クチナシの切り花の手入れを、FLOWERの案内と、産地の伊豆大島を担当する東京都の資料で2026年12月16日に確認しました。枝の割り方と水の量、花が数日で黄色くなる理由、切り方を変えてもしおれを防げなかった都の試験結果をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/kuchinashi/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/kuchinashi/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
