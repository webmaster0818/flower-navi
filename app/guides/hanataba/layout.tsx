import type { Metadata } from "next";

const title = "花束をもらったら最初にすること｜長持ちさせる手順と花瓶の大きさを公式で確認【2026年】｜flowerデリ";
const description = "花束をもらった後の手順を、日比谷花壇・青山フラワーマーケット・クリザールの公式ページで2026年12月3日に確認しました。包装と保水ジェルの外し方、茎を切る長さ、花束に合う花瓶の高さ、大きな花束の分け方、長持ちさせる水替えの頻度をまとめています。";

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
