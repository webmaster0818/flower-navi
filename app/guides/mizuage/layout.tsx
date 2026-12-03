import type { Metadata } from "next";

const title = "花の水揚げの方法｜水切り・深水・湯揚げの手順をメーカー公式で比較【2026年】｜flowerデリ";
const description = "切り花の水揚げの方法（水切り・水折り・深水・割る・湯揚げ）を、ハイポネックス・クリザールと、hanameku・日比谷花壇・LIFFTなどの公式ページで2026年12月3日に確認しました。茎を切る長さ、吸水させる時間、湯揚げに対する各社の見解の違いをまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/mizuage/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/mizuage/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
