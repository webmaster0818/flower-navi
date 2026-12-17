import type { Metadata } from "next";

const title = "葉牡丹（ハボタン）の切り花の日持ちは2週間ほど｜外側の葉を取れば1〜2か月、水の量とにおいの対策【2026年】｜flowerデリ";
const description = "葉牡丹（ハボタン）の切り花の日持ちは2週間ほどで、変色した外側の葉を取っていくと1か月〜2か月ほどになります（hanameku公式）。水の量と水替え、においの原因と対策、新鮮な葉牡丹の選び方、お正月に一緒に飾る花を公式ページで確認しました。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/habotan/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/habotan/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
