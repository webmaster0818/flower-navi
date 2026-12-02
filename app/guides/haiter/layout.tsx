import type { Metadata } from "next";

const title = "切り花にハイターは使える？花王の公式の使用方法で確認した用途・薄め方・酢と混ぜない注意【2026年】｜flowerデリ";
const description = "「切り花にハイターを入れると長持ちする」という方法について、花王のキッチンハイター公式の製品ページを2026年12月2日に確認しました。公式の用途に切り花・花瓶の水の記載がないこと、薄め方、金属容器に使えないこと、食酢と混ぜると有害なガスが出ることと、延命剤メーカーが案内する方法をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/haiter/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/haiter/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
