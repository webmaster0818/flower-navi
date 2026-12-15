import type { Metadata } from "next";

const title = "アリウムの切り花の手入れ｜日持ちの日数と茎の黄変・エチレンの注意点を熊本県の試験で確認【2026年】｜flowerデリ";
const description = "アリウムの切り花の手入れを、熊本県農業研究センターの品種「丹頂」の試験結果で2026年12月15日に確認しました。25℃で小花が半分開くまで約11〜12日という日持ちの目安、日持ちの終わりの見分け方、エチレンの影響、出回る時期をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/allium/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/allium/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
