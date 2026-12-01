import type { Metadata } from "next";

const title = "ロスフラワーの定期便の比較【2026年】タスハナ・FORESTYの料金・1本あたりの単価・解約条件を公式確認｜flowerデリ";
const description = "規格外などで廃棄されるはずだった花（ロスフラワー）の定期便、タスハナとFORESTYを2026年12月1日に公式サイトで確認しました。送料込みの1回の料金、1本あたりの単価、お届け方法、配送できない地域、5回継続の条件と解約料を比較しています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/compare/loss-flower/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/compare/loss-flower/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
