import type { Metadata } from "next";

const title = "ハナプライム（HanaPrime）の口コミ・評判｜楽天レビュー3件の内容とお花の定期便の料金・解約【2026年12月】｜flowerデリ";
const description = "ハナプライム（HanaPrime）の口コミ・評判を2026年12月15日に確認しました。楽天市場のショップレビューは3件で、いずれも星5（梱包の丁寧さ・発送の早さ）。お花の定期便に限った口コミは、確認した範囲では0件でした。定期便の料金980円〜4,980円、解約方法、年末年始に届かない日も公式サイトで確認しています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/services/hanaprime/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/services/hanaprime/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
