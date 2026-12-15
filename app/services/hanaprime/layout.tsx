import type { Metadata } from "next";

const title = "ハナプライム（HanaPrime）の口コミ・評判｜定期便の口コミの確認結果と料金・解約【2026年12月】｜flowerデリ";
const description = "ハナプライム（HanaPrime）の口コミ・評判を2026年12月15日に確認しました。お花の定期便の口コミは、確認した範囲（公式の定期便ページ・Web検索）では0件でした。定期便の料金980円〜4,980円、解約方法、年末年始に届かない日も公式サイトで確認しています。";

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
