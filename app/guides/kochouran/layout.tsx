import type { Metadata } from "next";

const title = "胡蝶蘭の切り花の日持ちは2週間程度｜長持ちさせる水の量・飾り方・霧吹き【2026年】｜flowerデリ";
const description = "胡蝶蘭（コチョウラン）の切り花の日持ちは2週間程度で、鉢植えの花（1か月以上）より短くなります。長持ちさせる水の量と茎の切り方、霧吹き、花瓶での飾り方、花がしおれる原因を、農研機構の資料と花店・クリザールの公式ページで確認しました。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/kochouran/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/kochouran/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
