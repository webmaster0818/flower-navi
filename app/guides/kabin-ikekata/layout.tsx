import type { Metadata } from "next";

const title = "花瓶の生け方｜花と花瓶のバランスと、花が倒れないように固定する方法【2026年】｜flowerデリ";
const description = "花瓶に花を生けるときのバランスと固定の方法を、青山花茂本店・FLOWER・クリザール・SiKiTOの4社の案内で2026年12月16日に確認しました。花の長さの比率の違い、花瓶の形ごとの生けやすさ、テープや枝で花を留める手順をまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/kabin-ikekata/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/kabin-ikekata/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
