import type { Metadata } from "next";

export const metadata: Metadata = {
  title: '花のサブスクの解約方法｜5社の締切・最低回数・違約金を表で比較｜flowerデリ',
  description: 'bloomee（ブルーミー）・medelu・AND PLANTS・hanameku・日本総合園芸の解約の締切、最低受取回数、違約金、スキップの可否を1つの表で比べられます。解約の手順と、解約せずに休止する方法も載せています。',
  alternates: { canonical: "/guides/kaiyaku/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], 
    title: '花のサブスクの解約方法｜5社の締切・最低回数・違約金を表で比較｜flowerデリ',
    description: 'bloomee（ブルーミー）・medelu・AND PLANTS・hanameku・日本総合園芸の解約の締切、最低受取回数、違約金、スキップの可否を1つの表で比べられます。解約の手順と、解約せずに休止する方法も載せています。',
    url: "/guides/kaiyaku/",
    type: "article",
  },
  twitter: { card: "summary_large_image", title: '花のサブスクの解約方法｜5社の締切・最低回数・違約金を表で比較｜flowerデリ', description: 'bloomee（ブルーミー）・medelu・AND PLANTS・hanameku・日本総合園芸の解約の締切、最低受取回数、違約金、スキップの可否を1つの表で比べられます。解約の手順と、解約せずに休止する方法も載せています。' },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
