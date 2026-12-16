import type { Metadata } from "next";

const title = "ジニア（百日草）の切り花の手入れ｜日持ちの日数と冷蔵・栄養剤の注意を試験結果で確認【2026年】｜flowerデリ";
const description = "ジニア（百日草）の切り花の日持ちは5〜10日が目安です。米国の大学が14品種で測った日数、水だけと栄養剤の比較、約1℃の冷蔵で花びらが傷んだ結果、吸水スポンジで日持ちが短くなった結果を2026年12月16日に確認してまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/zinnia/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/zinnia/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
