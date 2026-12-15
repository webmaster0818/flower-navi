import type { Metadata } from "next";

const title = "枝もの（枝物）に合う花瓶の選び方｜枝の長さ別の高さ・口径・重さを販売元2社で比較【2026年】｜flowerデリ";
const description = "枝もの（枝物）に合う花瓶の高さ・口径・重さを、青山花茂本店とSiKiTOの公式サイトで2026年12月16日に確認しました。75〜80cmの枝と100〜120cmの枝に分けて、販売元がすすめる花瓶の寸法と価格を比較し、倒れにくい形と固定の方法をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/edamono-kabin/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/edamono-kabin/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
