import type { Metadata } from "next";

const title = "モナルダの切り花の手入れ｜日持ち8.7日と栄養剤で9.5日に延びた試験結果・小花が落ちたあとの飾り方【2026年】｜flowerデリ";
const description = "モナルダの切り花の日持ちは、米国の大学の試験で平均8.7日、栄養剤を使うと平均9.5日でした。上の小花が落ちたあとも飾れる理由、切り頃の咲き具合、届いてからの手入れを2026年12月22日に確認してまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/monarda/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/monarda/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
