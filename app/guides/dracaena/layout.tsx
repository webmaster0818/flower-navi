import type { Metadata } from "next";

const title = "ドラセナの切り花の手入れ｜水揚げ・置き場所・日持ちの目安を公式で確認【2026年】｜flowerデリ";
const description = "ドラセナの切り花（葉もの）の手入れを、hanamekuとFLOWERの公式ページで2026年12月5日に確認しました。水揚げの方法、寒さに弱い性質と冬の置き場所、日当たりの考え方、日持ちの目安、ペットへの注意をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/dracaena/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/dracaena/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
