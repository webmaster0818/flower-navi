import type { Metadata } from "next";

const title = "水仙（スイセン）の切り花の日持ちは常温で1週間程度｜水の量・切り口の粘液・手入れ｜flowerデリ";
const description = "水仙の切り花の日持ちは、常温で1週間程度が目安です（農研機構・ニホンスイセン）。花瓶の水は浅めにし、切り口から出る粘液は洗い流してから生けます。他の花と一緒に生けるときの注意、延命剤の要否、花の毒性もまとめています（2026年12月5日確認）。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/suisen/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/suisen/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
