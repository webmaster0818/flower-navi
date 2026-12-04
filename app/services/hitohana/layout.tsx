import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'ヒトハナ（HitoHana）の退会方法と定期便の解約｜料金1,320円〜・スキップ・運営会社を公式確認【2026年12月】｜flowerデリ',
  description: 'ヒトハナ（HitoHana）の退会は、ログイン後「会員情報の変更」ページ下部から自分で手続きします（未完了の注文があると不可・取り消し不可・定期便も同時に解約）。定期便だけをやめるならマイページの『解約』から（お届け日の3日前0時締切）。料金1,320円〜・スキップも公式確認。',
  alternates: { canonical: "/services/hitohana/" },
  openGraph: { images: [{ url: "https://ohana-delivery.com/og-default.png", width: 1200, height: 630, alt: "flowerデリ" }], 
    title: 'ヒトハナ（HitoHana）の退会方法と定期便の解約｜料金1,320円〜・スキップ・運営会社を公式確認【2026年12月】｜flowerデリ',
    description: 'ヒトハナ（HitoHana）の退会は、ログイン後「会員情報の変更」ページ下部から自分で手続きします（未完了の注文があると不可・取り消し不可・定期便も同時に解約）。定期便だけをやめるならマイページの『解約』から（お届け日の3日前0時締切）。料金1,320円〜・スキップも公式確認。',
    url: "/services/hitohana/",
    type: "article",
  },
  twitter: { card: "summary_large_image", title: 'ヒトハナ（HitoHana）の退会方法と定期便の解約｜料金1,320円〜・スキップ・運営会社を公式確認【2026年12月】｜flowerデリ', description: 'ヒトハナ（HitoHana）の退会は、ログイン後「会員情報の変更」ページ下部から自分で手続きします（未完了の注文があると不可・取り消し不可・定期便も同時に解約）。定期便だけをやめるならマイページの『解約』から（お届け日の3日前0時締切）。料金1,320円〜・スキップも公式確認。' },
};

export default function SegmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
