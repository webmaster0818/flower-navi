import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'ブルーミー（旧ブルーミーライフ）の口コミ・評判｜悪い口コミの件数と対応、メリット・デメリット【2026年12月】｜flowerデリ',
  description: 'ブルーミーの口コミ・評判を件数つきで整理。みん評は★付き480件の約71%が★1（第三者の集計・2026年10月時点）で、不満は「花のしおれ」「同じ花が続く」「4回前の解約料」。良い声はポスト受け取りの手軽さです。公式の品質保証・スキップの締切、値段（送料込み1回1,365円〜）、メリット・デメリットも掲載。',
  alternates: { canonical: "/services/bloomee/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], 
    title: 'ブルーミー（旧ブルーミーライフ）の口コミ・評判｜悪い口コミの件数と対応、メリット・デメリット【2026年12月】｜flowerデリ',
    description: 'ブルーミーの口コミ・評判を件数つきで整理。みん評は★付き480件の約71%が★1（第三者の集計・2026年10月時点）で、不満は「花のしおれ」「同じ花が続く」「4回前の解約料」。良い声はポスト受け取りの手軽さです。公式の品質保証・スキップの締切、値段（送料込み1回1,365円〜）、メリット・デメリットも掲載。',
    url: "/services/bloomee/",
    type: "article",
  },
  twitter: { card: "summary_large_image", title: 'ブルーミー（旧ブルーミーライフ）の口コミ・評判｜悪い口コミの件数と対応、メリット・デメリット【2026年12月】｜flowerデリ', description: 'ブルーミーの口コミ・評判を件数つきで整理。みん評は★付き480件の約71%が★1（第三者の集計・2026年10月時点）で、不満は「花のしおれ」「同じ花が続く」「4回前の解約料」。良い声はポスト受け取りの手軽さです。公式の品質保証・スキップの締切、値段（送料込み1回1,365円〜）、メリット・デメリットも掲載。' },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
