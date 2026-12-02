import type { Metadata } from "next";

const title = "父の日に花を贈るなら定期便のギフト｜bloomee 4週分・LIFFT ギフトチケットの料金と届く日を公式確認【2027年】｜flowerデリ";
const description = "2027年の父の日（6月20日）に花の定期便を贈る方法をまとめました。bloomeeの「季節のお花 4週分」（16,940円・送料無料）とLIFFTのギフトチケット（1か月3,850円〜）の料金・届く時期・届かない地域・メッセージカードの扱いを、2026年12月2日に公式サイトで確認しています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/chichi-no-hi/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/chichi-no-hi/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
