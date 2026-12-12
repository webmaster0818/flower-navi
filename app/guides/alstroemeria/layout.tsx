import type { Metadata } from "next";

const title = "アルストロメリアの切り花の手入れ｜日持ちの日数と葉が黄色くなる理由を公的資料で確認【2026年】｜flowerデリ";
const description = "アルストロメリアの切り花の手入れを、農研機構の資料とクリザールの公式ページで2026年12月13日に確認しました。常温で2週間程度とされる日持ちの試験結果、茎を切る長さ、花より先に葉が黄色くなる理由と対策、汁液に触れるときの注意をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/alstroemeria/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/alstroemeria/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
