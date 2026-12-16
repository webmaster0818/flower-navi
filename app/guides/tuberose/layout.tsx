import type { Metadata } from "next";

const title = "チューベローズの切り花の手入れ｜つぼみが開かない理由と日持ちの日数を公的資料で確認【2026年】｜flowerデリ";
const description = "チューベローズの切り花は、糖を与えない場合で3〜4日、糖と薬剤の処理で最長10日ほどという試験結果があります。上のつぼみが開かない理由、開いた花の多い茎を選ぶ目安、摘んだ花の使い方を2026年12月17日に確認してまとめました。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/tuberose/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/tuberose/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
