import type { Metadata } from "next";

const title = "枝ものの水揚げ方法｜割りの入れ方・皮の削り方・水の量を公式5社で比較【2026年】｜flowerデリ";
const description = "枝もの（枝物）の水揚げ方法を、青山フラワーマーケット・hanameku・ハイポネックス・LIFFT・FLOWERの公式ページで2026年12月6日に確認しました。枝の太さ別の割りの入れ方、皮を削る・木槌で砕く方法、深水の量と時間、花瓶の水の量を5社の案内で比較しています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/edamono-mizuage/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/edamono-mizuage/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
