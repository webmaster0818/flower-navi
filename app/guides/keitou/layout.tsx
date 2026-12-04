import type { Metadata } from "next";

const title = "ケイトウの切り花の手入れ｜葉を取る理由・水の量・黒い粒の正体・日持ちの目安を公式で確認【2026年】｜flowerデリ";
const description = "ケイトウ（鶏頭）の切り花の手入れを、FLOWERの公式ページと農研機構の資料で2026年12月5日に確認しました。葉を間引く理由、水揚げ後の水の量、落ちてくる黒い粒、系統ごとの水揚げの違い、日持ちの目安をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/keitou/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/keitou/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
