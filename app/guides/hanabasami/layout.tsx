import type { Metadata } from "next";

const title = "花ばさみのおすすめと選び方｜アルス・坂源の公式の価格・長さ・重さで比較【2026年】｜flowerデリ";
const description = "花の定期便で届いた花の水切り・切り戻しに使う花ばさみを、刃物メーカーのアルスと坂源の公式サイトで2026年12月2日に確認して比較しました。アルスの花ばさみ4本の税込価格・全長・刃長・重さ・刃の材質と、坂源の花鋏（華道用・左利き用・ステンレス）の種類、メーカー公式のお手入れ方法をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/hanabasami/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/hanabasami/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
