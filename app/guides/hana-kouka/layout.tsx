import type { Metadata } from "next";

const title = "花を飾る効果とは｜ストレスを和らげる働きを農研機構・千葉大学の実験で確認【2026年】｜flowerデリ";
const description = "花を飾る効果について、農研機構のプレスリリースと千葉大学の資料を2026年12月16日に確認しました。花の画像で血圧が最大3.4％、ストレスホルモンが約21％下がった実験の人数と条件、生花と画像の違いのほか、花や緑が環境に役立つ理由も国土交通省と環境省の資料でまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/hana-kouka/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/hana-kouka/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
