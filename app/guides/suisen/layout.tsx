import type { Metadata } from "next";

const title = "水仙（スイセン）の切り花の手入れ｜切り口の粘液・水の量・日持ちの目安を公式で確認【2026年】｜flowerデリ";
const description = "水仙（スイセン）の切り花の手入れを、FLOWERの公式ページと農研機構の資料で2026年12月5日に確認しました。切り口から出る粘液の扱い、他の花と一緒に生けるときの注意、水の量、延命剤の要否、日持ちの目安をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/suisen/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/suisen/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
