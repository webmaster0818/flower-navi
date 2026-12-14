import type { Metadata } from "next";

const title = "スイートピーの水の量は花瓶の半分が目安｜切り花の手入れ・茎の切り方・日持ちを公式で確認【2026年12月】｜flowerデリ";
const description = "スイートピーの花瓶の水の量は、青山フラワーマーケットの案内では花瓶の半分が目安です（日比谷花壇の花の種類別の手入れでは深水）。水は毎日替えます。茎の切り方、傷んだ花の取り方、置き場所、日持ちの目安も、公式ページと農研機構の資料で確認してまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/sweetpea/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/sweetpea/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
