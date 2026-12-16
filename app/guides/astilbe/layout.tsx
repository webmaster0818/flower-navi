import type { Metadata } from "next";

const title = "アスチルベの切り花の手入れ｜日持ちの日数としおれたときの戻し方を公的資料で確認【2026年】｜flowerデリ";
const description = "アスチルベの切り花の日持ちは、米国の大学の試験で平均5.9〜6.2日でした。栄養剤で3日延びた品種と変わらなかった品種の違い、しおれた花を戻すときに糖を入れない理由、半分ほど咲いた穂を選ぶ目安を2026年12月17日に確認しています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/astilbe/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/astilbe/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
