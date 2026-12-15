import type { Metadata } from "next";

const title = "ダリアの切り花の水の量は2〜3cmの浅水｜水揚げの手順と日持ちの目安【2026年】｜flowerデリ";
const description = "ダリアの切り花は、花瓶の水を2〜3cmほどの浅水にし、毎日替えます（FLOWERの案内）。届いた直後だけは深めの水に2〜3時間浸けます。日持ちは、比較的長い品種で常温1週間程度が目安です（農研機構）。葉の取り方、茎の切り方、傷んだ花びらの扱いも出典つきでまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/dahlia/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/dahlia/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
