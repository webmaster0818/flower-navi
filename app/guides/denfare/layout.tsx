import type { Metadata } from "next";

const title = "デンファレの切り花の日持ちは1〜2週間が目安｜管の外し方・水替え・長持ちさせる手入れ｜flowerデリ";
const description = "デンファレの切り花の日持ちは1〜2週間が目安です。農研機構の資料では、ラン類は常温（23℃）で2週間程度、高温（30℃）で1週間以上とされています。茎の先の管の外し方と切り戻し、延命剤、低温・受粉・エチレンへの注意をまとめています（2026年12月15日確認）。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/denfare/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/denfare/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
