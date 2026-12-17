import type { Metadata } from "next";

const title = "松の切り花の日持ちと手入れ｜お正月に飾る期間は12月28日〜1月7日の11日間、水揚げ・松脂の落とし方【2026年】｜flowerデリ";
const description = "お正月に飾る松の切り花は、12月28日から松の内の1月7日まで飾ると11日間になります。長持ちさせる水揚げと水替え、手に付いた松脂の落とし方、飾り始めを避ける日、一緒に飾る南天・千両・葉牡丹の意味を、花店3社の公式ページで確認しました。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/matsu/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/matsu/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
