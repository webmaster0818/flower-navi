import type { Metadata } from "next";

const title = "オーニソガラムの切り花の手入れ｜室温別の日持ちと茎の曲がりを防ぐ置き方【2026年】｜flowerデリ";
const description = "オーニソガラムの切り花は日持ちが長く、ブラジルの大学の試験では水道水だけで平均45日もちました。室温20℃・25℃での推定日数、花が咲き進む速さ、横に寝かせると花茎が曲がる理由を2026年12月17日に確認してまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/ornithogalum/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/ornithogalum/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
