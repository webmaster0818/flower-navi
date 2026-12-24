import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'クリスマス・お正月に飾る花のサブスク・花ギフトおすすめ【2026年】｜flowerデリ',
  description: '冬は切り花が長持ちしやすい季節です。クリスマスからお正月に花のサブスクを利用するときの、ギフト対応・日付指定・2026〜2027年の年末年始の休業とお届けの予定を、各サービスの公式のお知らせにもとづいて解説しています。',
  alternates: { canonical: "/guides/christmas-oshogatsu/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], 
    title: 'クリスマス・お正月に飾る花のサブスク・花ギフトおすすめ【2026年】｜flowerデリ',
    description: '冬は花が長持ちしやすい季節です。クリスマスからお正月にかけての花のサブスクについて、ギフト対応・日付指定・年末年始の休業の予定とあわせて解説しています。',
    url: "/guides/christmas-oshogatsu/",
    type: "article",
  },
  twitter: { card: "summary_large_image", title: 'クリスマス・お正月に飾る花のサブスク・花ギフトおすすめ【2026年】｜flowerデリ', description: '冬は花が長持ちしやすい季節です。クリスマスからお正月にかけての花のサブスクを、ギフト対応・年末年始の休業の予定とあわせて解説しています。' },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
