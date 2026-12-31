import type { Metadata } from "next";

const title = "菊（マム）の切り花の水の量と手入れ｜茎の折り方・水揚げ・日持ちの目安【2026年】｜flowerデリ";
const description = "菊（マム）の花瓶の水は、5cm程度の浅水より多めにします。菊は水を吸い上げる勢いが強いためです。会社ごとの水の量の案内、茎を手で折る理由、水揚げ、置き場所、日持ちの目安を、花の販売会社の公式ページと農研機構の資料で確認しました。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/kiku/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/kiku/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
