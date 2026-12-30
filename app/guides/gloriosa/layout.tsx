import type { Metadata } from "next";

const title = "グロリオサの切り花の手入れ｜花粉の取り方・葉の扱い・日持ちの目安を公式で確認【2026年】｜flowerデリ";
const description = "グロリオサの切り花の手入れを、hanamekuの公式ページと農研機構の資料で2026年12月5日に確認しました。花粉を早めに取る理由、先端が丸まった葉の扱い、水替え、寒さに弱い性質と置き場所、日持ちの目安に加え、厚生労働省が示す毒性と飾るときの注意をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/gloriosa/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/gloriosa/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
