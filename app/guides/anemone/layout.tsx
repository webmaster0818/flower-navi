import type { Metadata } from "next";

const title = "アネモネの切り花の手入れ｜茎の切り方・水の量・花が開閉する理由を公式で確認【2026年】｜flowerデリ";
const description = "アネモネの切り花の手入れを、青山フラワーマーケットとFLOWERの公式ページで2026年12月5日に確認しました。空洞の茎の切り方、浅水にする理由、茎が曲がったときの対処、光と温度で花が開閉する性質と飾る場所をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/anemone/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/anemone/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
