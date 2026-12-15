import type { Metadata } from "next";

const title = "花束をもらったら最初にすること｜長持ちさせる手順・花瓶の大きさ・冷蔵庫での保管【2026年】｜flowerデリ";
const description = "花束をもらったら、包装と保水剤を外し、茎を切り直して花瓶に移します。生花を冷蔵庫に入れてよいかを、農研機構と福岡県の試験の温度と日数で確認しました。花束に合う花瓶の高さ、大きな花束の分け方、水替えの頻度も、日比谷花壇などの公式ページの出典つきでまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/hanataba/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/hanataba/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
