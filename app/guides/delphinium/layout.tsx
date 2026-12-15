import type { Metadata } from "next";

const title = "デルフィニウムの切り花の日持ちは10日間程度｜水揚げの方法と水の量【2026年】｜flowerデリ";
const description = "デルフィニウムの切り花の日持ちは、適切に処理されたもので常温10日間程度、高温で1週間程度が目安です（農研機構のマニュアル）。花瓶の水は浅めにし、元気がないときは水切りや湯揚げをします（青山フラワーマーケット・FLOWERの案内）。葉の取り方と置き場所も出典つきでまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/delphinium/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/delphinium/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
