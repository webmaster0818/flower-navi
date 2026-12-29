import type { Metadata } from "next";

const title = "ユーカリの切り花の水の量は浅水｜日持ちの目安とスワッグにした場合の期間・新芽の扱い【2026年】｜flowerデリ";
const description = "ユーカリの切り花は浅水で生けます（hanameku・FLOWERの案内）。日持ちの目安は春〜夏で3週間ほど、秋〜冬で1か月くらいです（hanameku）。スワッグにした場合の日持ち、枯れやすい新芽の扱い、水揚げの方法、ペットへの注意も公式ページで確認してまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/eucalyptus/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/eucalyptus/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
