import type { Metadata } from "next";

const title = "バラの切り花を長持ちさせる手入れ｜水揚げ・トゲ・ベントネックを公式で確認【2026年】｜flowerデリ";
const description = "バラの切り花の水揚げと手入れを、クリザール・日比谷花壇・ハイポネックスの公式ページで2026年12月3日に確認しました。茎を切り戻す長さ、花瓶の水の量、トゲを取るかどうか、花首が曲がるベントネックの原因と予防をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/bara/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/bara/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
