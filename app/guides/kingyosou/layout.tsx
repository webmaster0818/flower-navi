import type { Metadata } from "next";

const title = "金魚草（キンギョソウ）の切り花の水揚げと手入れ｜茎が折れる原因とつぼみを咲かせる方法【2026年】｜flowerデリ";
const description = "金魚草（キンギョソウ）の水揚げは比較的よく、茎元を2cm以上斜めに切り戻して生けます。数日後に茎が折れ曲がる原因と対策、つぼみを咲かせる延命剤の使い方、常温で2週間程度とされる日持ちの条件を、農研機構の資料とクリザールの公式ページで確認しました。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/kingyosou/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/kingyosou/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
