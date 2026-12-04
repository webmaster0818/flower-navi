import type { Metadata } from "next";

const title = "リンドウの切り花が咲かない理由と手入れ｜開かない系統・日当たり・日持ちの目安を公式で確認【2026年】｜flowerデリ";
const description = "リンドウの切り花が咲かない理由と手入れを、hanameku・FLOWERの公式ページと農研機構の資料で2026年12月5日に確認しました。あまり開かない系統、日の光と開花の関係、延命剤で蕾が開きやすくなること、水の量の案内の違い、日持ちの目安をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/rindou/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/rindou/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
