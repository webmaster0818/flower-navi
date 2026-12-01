import type { Metadata } from "next";

const title = "枝もの定期便の比較【2026年】SiKiTO・FLOWER・青山花茂の料金・長さ・送料・解約を公式確認｜flowerデリ";
const description = "枝もの定期便3サービスを2026年12月1日に公式サイトで確認して比較しました。1回の料金（SiKiTO 3,500円〜・FLOWER 3,520円・青山花茂 3,850円＋送料）、枝の長さ、頻度、追加料金、解約の締切と、1年間の支払額の試算をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/compare/edamono/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/compare/edamono/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
