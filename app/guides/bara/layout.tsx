import type { Metadata } from "next";

const title = "バラの切り花の首が曲がる原因と対処｜日持ちの目安・水揚げ・トゲの扱い【2026年】｜flowerデリ";
const description = "バラの切り花の首が曲がる症状（ベントネック）は、花首の水分不足や茎の詰まり、早すぎる収穫で起こります。長崎県・農研機構・クリザールの資料をもとに、原因と家庭でできる予防をまとめました。日持ちの目安（常温で10日間程度）、茎を切る長さ、水の量、トゲの扱いも掲載しています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/bara/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/bara/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
