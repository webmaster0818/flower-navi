import type { Metadata } from "next";

const title = "アガパンサスの切り花の手入れ｜日持ちの日数と花が落ちる原因を公的資料で確認【2026年】｜flowerデリ";
const description = "アガパンサスの切り花は、米国の大学の試験で10〜11日もち、栄養剤を入れても日数は変わりませんでした。花がぽろぽろ落ちる原因のエチレン、落ちにくい品種、開いた花が3輪以下の茎を選ぶ理由を2026年12月17日に確認してまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/agapanthus/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/agapanthus/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
