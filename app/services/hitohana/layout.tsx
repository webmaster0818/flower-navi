import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'ひとはな（HitoHana）の退会方法｜3つの手順と定期便だけを解約する方法【2026年12月】｜flowerデリ',
  description: 'HitoHana（ひとはな・ヒトハナ）の退会は、ログイン後に「会員情報の変更」ページ下部の「退会をご希望の方はこちら」から手続きします。未完了の注文があると退会できず、退会すると定期便も同時に解約されます。会員のまま定期便だけをやめる場合は、マイページの『解約』からお届け日の3日前0時までに手続きします。',
  alternates: { canonical: "/services/hitohana/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], 
    title: 'ひとはな（HitoHana）の退会方法｜3つの手順と定期便だけを解約する方法【2026年12月】｜flowerデリ',
    description: 'HitoHana（ひとはな・ヒトハナ）の退会は、ログイン後に「会員情報の変更」ページ下部の「退会をご希望の方はこちら」から手続きします。未完了の注文があると退会できず、退会すると定期便も同時に解約されます。会員のまま定期便だけをやめる場合は、マイページの『解約』からお届け日の3日前0時までに手続きします。',
    url: "/services/hitohana/",
    type: "article",
  },
  twitter: { card: "summary_large_image", title: 'ひとはな（HitoHana）の退会方法｜3つの手順と定期便だけを解約する方法【2026年12月】｜flowerデリ', description: 'HitoHana（ひとはな・ヒトハナ）の退会は、ログイン後に「会員情報の変更」ページ下部の「退会をご希望の方はこちら」から手続きします。未完了の注文があると退会できず、退会すると定期便も同時に解約されます。会員のまま定期便だけをやめる場合は、マイページの『解約』からお届け日の3日前0時までに手続きします。' },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
