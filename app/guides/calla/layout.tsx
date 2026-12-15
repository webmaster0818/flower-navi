import type { Metadata } from "next";

const title = "カラーの切り花の水の量は浅水｜日持ちの目安と切り戻しの方法【2026年】｜flowerデリ";
const description = "カラーの切り花は、花瓶の水を浅めに入れます。茎が柔らかく溶けやすいためです（FLOWERの案内）。日持ちは、湿地性カラーが常温で1週間程度、畑地性カラーが1週間以上とされています（農研機構のマニュアル）。茎の切り戻し方と置き場所も、公式ページと公的資料の出典つきでまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/calla/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/calla/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
