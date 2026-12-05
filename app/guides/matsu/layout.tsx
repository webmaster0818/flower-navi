import type { Metadata } from "next";

const title = "松の切り花の手入れ｜水揚げ・松脂の落とし方・飾る期間を公式で確認【2026年】｜flowerデリ";
const description = "お正月に飾る松の切り花の手入れを、FLOWERと青山フラワーマーケットの公式ページで2026年12月6日に確認しました。届いた松の水揚げ、手に付いた松脂の落とし方、枝物としての切り方、お正月飾りを飾り始める日と片付ける時期をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/matsu/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/matsu/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
