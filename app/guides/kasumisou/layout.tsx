import type { Metadata } from "next";

const title = "かすみ草の水の量は浅水｜切り花の日持ち・手入れとドライフラワーにする時期【2026年】｜flowerデリ";
const description = "かすみ草の切り花は、花瓶の水を浅めに入れます（FLOWERの案内）。日持ちの目安は常温で2週間以上、高温で10日程度です（農研機構のマニュアル）。水が濁りやすい理由、延命剤で蕾が開くこと、においの原因、ドライフラワーにする時期を、公式ページと公的資料の出典つきでまとめています。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/kasumisou/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], title, description, url: "/guides/kasumisou/", type: "article" },
  twitter: { card: "summary_large_image", title, description },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
