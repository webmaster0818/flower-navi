// 「サービス名 口コミ」「サービス名 評判」の受け皿（/services/<slug>/）に載せる、出典つき口コミ傾向。
// 架空の口コミ・星評価・体験談は書かない。各項目は sources に挙げた公開情報の傾向要約のみ。

export type ReviewSource = { label: string; url?: string; note?: string; checkedAt: string };

export type ReviewEvidenceData = {
  id: string;
  shortName: string;
  updatedAt: string;
  /** 冒頭の要点ボックスの見出し（ページごとに個別の文言） */
  verdictTitle: string;
  verdict: string;
  intro: string;
  positive: string[];
  negative: string[];
  prosCons: { point: string; merit: string; demerit: string }[];
  method: string;
  sources: ReviewSource[];
  /** 実際に使ったレビュー記事での観察（花持ち・届いた本数など）。記事名・URL・確認日つきで要約のみ */
  observations?: { title: string; lead: string; items: { text: string; source: string; url: string; checkedAt: string }[] };
};

export const REVIEW_EVIDENCE: ReviewEvidenceData[] = [
  {
    id: "bloomee",
    shortName: "bloomee（ブルーミー）",
    verdictTitle: "ブルーミーの評判は「手軽さ」と「花の状態・4回の条件」で分かれる",
    updatedAt: "2026年12月28日",
    verdict:
      "ポスト投函で受け取れる手軽さと「花代980円〜」の始めやすさを評価する声が多い一方、口コミサイトでは「花がしおれていた・同じ花が続く」「最初の4回は解約できず、途中解約料がかかる」「解約がわかりにくい」といった厳しい声も目立ちます。4回（お試しなら送料込みで総額5,460円）受け取ることを前提とする場合は有力な候補ですが、1〜2回だけ試したい方には適していません。",
    intro:
      "ブルーミーの口コミ・評判を、口コミサイト（みん評）と、実際に利用した記事・SNS投稿を引用しているレビュー記事から整理しました。良い声と悪い声を分けて傾向だけを要約し、料金や解約条件は公式サイトで確認した値と照らし合わせています。",
    positive: [
      "ポストに届く（半投函）ので、不在が多くても受け取れる",
      "花代980円〜で「花のある暮らし」を始めやすい",
      "季節の花が届き、自分では選ばない花に出会える",
      "ポストに入る小ぶりの花束で、花瓶ひとつで飾れる",
    ],
    negative: [
      "花がしおれていた、同じ花が続くなど、品質にばらつきがある（夏場のポスト投函で増えやすい）",
      "最初の4回は受け取りが必要で、4回未満の解約は途中解約料がかかる",
      "解約の手続きがわかりにくい、問い合わせの返信が遅い",
      "送料が毎回別にかかり（お試しは実質1,365円/回）、「980円」の印象より高い",
      "本数が少なく「しょぼい」と感じる人もいる",
    ],
    // メリット・デメリットの表はページ側（#merit-demerit）にまとめている
    prosCons: [],
    method:
      "2026年10月14日に「ブルーミー 口コミ」「ブルーミー 評判」で上位に出る口コミサイト・レビュー記事を確認し、複数のサイトで繰り返し挙がっている内容だけを傾向としてまとめました。件数・点数と公式の条件は2026年12月15日に見直しています。SNSの個別の声は傾向に含めず、時期を付けて別に掲載しています。",
    sources: [
      { label: "みん評「ブルーミーライフ」", url: "https://minhyo.jp/bloomeelife", note: "掲載562件。個別の口コミには、品質（しおれ・同じ花）・解約・問い合わせ対応への不満が多く見られます", checkedAt: "2026年10月14日" },
      { label: "漁師のおさむ（Amebaブログ）のみん評の集計記事", url: "https://ameblo.jp/fisherman036/entry-12981196014.html", note: "みん評の★の内訳と、話題ごとの投稿数（2026年10月10日時点）", checkedAt: "2026年12月15日" },
      { label: "bloomee公式 お問い合わせページ", url: "https://bloomeelife.com/contacts/new", note: "スキップの締切、4回の数え方、年末年始の予定", checkedAt: "2026年12月15日" },
      { label: "花と私（hanatowatashi.com）のブルーミー実体験レビュー", url: "https://hanatowatashi.com/bloomee/", note: "自腹レビュー＋SNS投稿の引用", checkedAt: "2026年10月14日" },
      { label: "サブスクスタイル（subsc-style.jp）のブルーミー口コミ記事", url: "https://subsc-style.jp/bloomee-kuchikomi/", note: "5回分の実物写真、送料込みの金額への注意", checkedAt: "2026年10月14日" },
      { label: "bloomee公式 特定商取引法に基づく表記", url: "https://bloomeelife.com/contacts/law", note: "途中解約料・請求日・品質保証の申請期限", checkedAt: "2026年12月15日" },
      { label: "bloomee公式トップ（料金表・お届け方法）", url: "https://bloomeelife.com/", note: "運営：ユーザーライク株式会社。プランはお試し・グリーン・ベーシックの3つです（「体験」「レギュラー」の表記はありません）", checkedAt: "2026年12月15日" },
      { label: "かおりハピネス（kaori-happiness.jp）のお試しプラン4回レビュー", url: "https://kaori-happiness.jp/bloomee-review/", note: "2022年9月に4回受け取った記録です。届いた花の種類・状態を回ごとに記録しています", checkedAt: "2026年10月15日" },
      { label: "メモノテ（memo-note.jp）のbloomee 1年利用レビュー", url: "https://memo-note.jp/bloomee/", note: "季節ごとの花持ち・問い合わせ対応の体験", checkedAt: "2026年10月15日" },
      { label: "Nana's Petunia（nanas-petunia.com）のお試しプラン4回レビュー", url: "https://nanas-petunia.com/bloomee_review/", note: "4回分の花材・本数・梱包を記録（記事内の情報は2026年3月時点）", checkedAt: "2026年10月20日" },
      { label: "GFGreen お花（gfgreenblog.com）のブルーミー約3年半利用レビュー", url: "https://gfgreenblog.com/bloomee/bloomee-review/", note: "花の長さ・花持ち・ボリュームの変化を記録", checkedAt: "2026年10月20日" },
    ],
  },
  {
    id: "andplants",
    shortName: "AND PLANTS（アンドプランツ）",
    verdictTitle: "AND PLANTSの口コミで評価される梱包・植物の状態と不満点",
    updatedAt: "2026年12月29日",
    verdict:
      "「アンドプランツ」の口コミは観葉植物の通販としての声が大半で、梱包の丁寧さ・植物の状態の良さ・発送前に写真で確認できる点が高評価、価格の高さ・品切れ・コバエや茎折れの報告が不満点です。花の定期便（2026年5月から「AND FLOWER」ブランド）は送料込み1,980円〜・いつでも解約できる都度払いで、実際に注文した記事では「傷や折れがなく届いた」「咲きかけの花が数日で満開になった」と状態の良さが評価される一方、「次回の決済前に手続きが必要」「イメージよりボリュームが少ない」という声もあります（2026年10月15日確認）。件数が表示されている掲載先は、楽天市場の公式ショップ「【公式】アンドプランツ」のショップ評価4.77（822件）、Yahoo!ショッピング「アンドプランツ ヤフー店」のストア評価4.75（4件）、花を単品で注文できる公式アプリ「アンドフラワー」の App Store 評価4.6（39件）です（いずれも2026年12月14日確認）。楽天・Yahoo!は観葉植物を中心としたショップ全体の評価、アプリは単品注文の評価で、花の定期便だけの評価ではありません（楽天は多くの商品に「レビュー特典あり」の表示があります）。",
    intro:
      "アンドプランツは観葉植物の通販が本業で、花の定期便はその一部です。口コミも観葉植物についてのものが中心のため、観葉植物と花の定期便に分けて、出典を示しながら傾向を整理しました。",
    positive: [
      "梱包が丁寧で、植物・花の状態が良いまま届く",
      "発送前に実物の写真で確認できる（観葉植物）",
      "鉢・プランターのデザインがおしゃれで、鉢代・植え替え代込み",
      "パーソナル診断やLINE相談など初心者向けのサポートがある",
    ],
    negative: [
      "ほかの通販・花のサブスクより価格がやや高い",
      "人気の品種は品切れしていることがある",
      "コバエの発生、茎折れ・鉢の割れといった配送トラブルの報告がある",
      "花の定期便は交換申請の期限が到着後1日以内と短い",
    ],
    prosCons: [
      { point: "料金", merit: "花の定期便は送料込み1,980円〜（6〜8本）", demerit: "bloomee・medeluの最安プランより高め" },
      { point: "頻度・受け取り", merit: "1週・2週・4週ごとから選べる", demerit: "届く曜日は金〜日曜から選択（エリアによる）" },
      { point: "解約", merit: "最低回数の記載なし・いつでも解約可能", demerit: "スキップは決済完了前の注文のみ（決済はお届け約1週間前）" },
      { point: "交換", merit: "写真をメール・LINEで送れば交換に対応", demerit: "生花は到着後1日以内（観葉植物は14日以内）" },
      { point: "定期便以外の買い方", merit: "公式アプリ「ANDFLOWER」で季節の花を1,980円〜（送料無料の表記）の単品で注文でき、到着日も複数の候補から選べる（2026年10月17日公式確認）", demerit: "沖縄・離島は対象外。定期便とは別の注文方法" },
      { point: "初回特典", merit: "定期便ページに初回500円オフクーポンの案内あり", demerit: "適用条件は申込画面で要確認" },
    ],
    method:
      "2026年10月14日に「アンドプランツ 口コミ」「アンドプランツ 評判」で上位の記事を確認しました。口コミの出典（SNS投稿・自腹購入など）が示されている記事を優先し、複数の記事で共通する内容だけを傾向としてまとめています。",
    sources: [
      { label: "レビュー100（review100.heteml.net）のAND PLANTS口コミ記事", url: "https://review100.heteml.net/andplants/", note: "良い口コミ・悪い口コミを、出典URL・投稿日を付記して掲載", checkedAt: "2026年10月14日" },
      { label: "ケトとむぎとハレ（keto-mugito-hare.com）の購入レビュー", url: "https://keto-mugito-hare.com/rebiew-plants-ec/life/", note: "自費で購入した際の写真を掲載", checkedAt: "2026年10月14日" },
      { label: "AND PLANTS公式 花の定期便ページ", url: "https://andplants.jp/collections/subscription-flower", note: "プラン・頻度・解約・スキップ条件", checkedAt: "2026年12月29日" },
      { label: "AND PLANTS公式 返品・交換規定", url: "https://andplants.jp/pages/returned", note: "生花1日以内・観葉植物14日以内", checkedAt: "2026年12月29日" },
      { label: "PR TIMES「AND FLOWER」ブランド独立のお知らせ（株式会社Domuz・2026年5月18日）", url: "https://prtimes.jp/main/html/rd/p/000000080.000048183.html", note: "AND PLANTSは2021年5月に誕生・花事業（2021年12月ドライフラワー、2022年11月生花ギフト）を2026年5月18日にAND FLOWERとして独立。会社概要：2018年10月設立・神奈川県川崎市中原区", checkedAt: "2026年11月10日" },
      { label: "THE BRIDGE「Domuz、3億円を調達」（2024年7月25日）", url: "https://thebridge.jp/2024/07/domuz-jpy300m-round-funding", note: "リード投資家ギフティ・累積調達額4.4億円", checkedAt: "2026年11月10日" },
      { label: "楽天市場「【公式】アンドプランツ」ショップ評価", url: "https://www.rakuten.co.jp/andplants/", note: "ショップ評価4.77（822件。10月20日時点は756件、11月22日時点は798件、12月3日時点は807件）。観葉植物を中心としたショップ全体の評価で、多くの商品ページに「レビュー特典あり」の表示", checkedAt: "2026年12月14日" },
      { label: "Yahoo!ショッピング「アンドプランツ ヤフー店」ストア評価", url: "https://store.shopping.yahoo.co.jp/andplants/", note: "ストア評価4.75（4件）。件数が少ないため傾向の判断材料にはしていません", checkedAt: "2026年12月14日" },
      { label: "AND PLANTS公式 アンドフラワーアプリの案内ページ", url: "https://andplants.jp/pages/andflower-app", note: "1,980円から（送料無料の表記）・新商品を日替わりで発売・到着日を指定可能・沖縄と離島は対象外・到着時に枯れていた場合は交換か返金", checkedAt: "2026年10月17日" },
      { label: "花と私（hanatowatashi.com）のAND PLANTS花の定期便 注文レビュー", url: "https://hanatowatashi.com/and-plants/", note: "ミディアムプランを注文した記録です。届いた本数・花材・梱包を写真で記録し、X投稿1件を引用しています", checkedAt: "2026年10月15日" },
      { label: "App Store「アンドフラワー お花の通販・花束が届く花屋アプリ」（DOMUZ CO., LTD.）", url: "https://apps.apple.com/jp/app/id6751482449", note: "評価4.6（39件。11月22日時点は38件）。単品注文のアプリの評価で、花の定期便の評価ではありません。Google Play 版は評価の表示がありませんでした（10月20日確認）", checkedAt: "2026年12月14日" },
      { label: "AND PLANTS公式マガジン「AND PLANTS（アンドプランツ）の評判｜実際の口コミを忖度なしに紹介」", url: "https://andplants.jp/blogs/magazine/andplants-reputation", note: "事業者が公式サイトに寄せられた声から選んで紹介する記事（2026年10月30日付）。悪い口コミとして「値段が高い」「樹形を選べない・思っていた樹形と違った」「開封したら倒れていた」、良い口コミとして「植え替え済みで届く」「梱包が丁寧」「ペットがいても楽しめる」を挙げ、倒れていた場合は到着後14日以内なら同じ植物に無料交換と案内しています。件数・評価点の記載はなく、観葉植物についての内容です。事業者の選定のため、傾向の判断は第三者の記事・掲載元を優先しています", checkedAt: "2026年12月29日" },
      { label: "PR TIMES「アンドプランツ、植物を迎えたあとの“育てる日々”を支える公式アプリを提供開始」（株式会社Domuz・2026年7月17日）", url: "https://prtimes.jp/main/html/rd/p/000000082.000048183.html", note: "植物ケアアプリ（iOS／Android・基本利用無料、一部有料機能あり）：水やりの目安の通知、育て方の確認、写真によるAIの状態診断、チャット相談。AND PLANTS以外で購入した植物も登録可", checkedAt: "2026年10月29日" },
      { label: "あはよくば50（はてなブログ）のアンドプランツ花の定期便 口コミ記事", url: "https://awayokuba50.hatenablog.com/entry/2025/02/12/154105", note: "ネット上の口コミの要約（投稿元の明記なし）", checkedAt: "2026年10月15日" },
    ],
    observations: {
      title: "花の定期便を実際に注文した記事からわかること",
      lead: "「アンドプランツ 口コミ」で見つかる声の多くは観葉植物についてのものです。花の定期便そのものについては、実際に注文したレビュー記事の記録を要約しました（筆者個人の観察で、時期・地域で変わります）。",
      items: [
        { text: "ミディアムプラン（公式の目安8〜10本）を注文したところ、届いたのは9本（スプレーバラ・ラナンキュラス・スイートピー・チューリップなど）でした。切り口にジェル、茎に湿らせたペーパーが巻かれた状態で、傷や折れはありませんでした。咲きかけだったラナンキュラスは、飾って数日で満開になりました。栄養剤とフラワーガイド（花の名前・手入れ方法）が同封されていました。", source: "花と私「AND PLANTSの定期便を注文してみた！私の感想とみんなの口コミ」", url: "https://hanatowatashi.com/and-plants/", checkedAt: "2026年10月15日" },
        { text: "インターネット上の声として、「つぼみで届き、家で少しずつ開くのが楽しい」「1週間以上きれいな状態で楽しめた」「送料込みでこの価格ならアリ」が紹介される一方、「解約やスキップは次回の決済前に手続きしないといけない」「解約方法が少し分かりにくかった」「ボリュームたっぷりの花束をイメージしていたら少し違った」という声も挙がっています（記事内で投稿元の明記はありません）。", source: "あはよくば50「アンドプランツのお花の定期便は本当にお得?」", url: "https://awayokuba50.hatenablog.com/entry/2025/02/12/154105", checkedAt: "2026年10月15日" },
      ],
    },
  },
  {
    id: "hanameku",
    shortName: "ハナメク（hanameku）",
    verdictTitle: "ハナメクの口コミで評価される点と初回解約・締切の注意点",
    updatedAt: "2026年12月28日",
    verdict:
      "1,210円（税込・送料込）でポストに届く手軽さと、花持ちの良さ・パステル調の色合いを評価する声が多い一方、「花材がかぶる」「蕾やしおれ気味で届くことがある」という声もあります。最低回数の記載はありませんが、初回（1回目）は解約できない点と、締切（公式FAQは「お届け予定日の10日前」、ライトプランの商品ページは「9日前」）に注意が必要です。",
    intro:
      "ハナメクの口コミ・評判を、SNS投稿を日付を付記して引用しているレビュー記事から整理しました。ネット上の記事には旧価格（858円）や終了したスタンダードプランの情報が残っているものが多いため、料金・条件は2026年10月14日に公式サイトで確認した値に統一しています。",
    positive: [
      "2週間たっても元気など、花持ちが良い",
      "パステル調の色合いがかわいく、自分では選ばない色に出会える",
      "1,210円（税込・送料込）でポストに届き、受け取りが楽",
      "キャラクターなどのコラボ便が楽しい",
    ],
    negative: [
      "続けていると花材がかぶることがある",
      "蕾の状態や、しおれ気味で届くことがある（水揚げで回復したという声も）",
      "花の名前が書かれていない",
      "初回は解約できず、解約・スキップの締切は10日前（公式FAQ。ライトプランの商品ページは9日前）",
    ],
    prosCons: [
      { point: "料金", merit: "ライト1,210円（税込・送料込）で追加費用なし", demerit: "セルフアレンジは地域別の追加送料あり（北海道・九州550円など）" },
      { point: "受け取り", merit: "ライトはポスト投函", demerit: "セルフアレンジは宅配（沖縄・離島は配送不可）" },
      { point: "花の量", merit: "ライトは3〜4本で飾りやすい", demerit: "ボリューム重視ならセルフアレンジ（S 1〜8本・L 1〜12本）" },
      { point: "解約", merit: "最低回数の記載なし", demerit: "初回は解約不可です。締切はお届け予定日の10日前（公式FAQ。ライトプランの商品ページは9日前）です" },
      { point: "品質保証", merit: "写真を添えて申請すれば、返金または代替品で対応", demerit: "到着日を含めて3日以内の申請が必要" },
    ],
    method:
      "2026年10月14日に、「ハナメク 口コミ」「ハナメク 評判」の検索で上位の記事を確認しました。X・Instagramの投稿を日付を付記して引用している記事を優先し、複数の記事に共通する内容のみを傾向としてまとめています（2019〜2022年の旧ブランド時代の投稿は参考扱い）。",
    sources: [
      { label: "ohanaomana のハナメク徹底レビュー", url: "https://ohanaomana.com/hanameku-review/", note: "X埋め込み11件・Instagram3件", checkedAt: "2026年10月14日" },
      { label: "isshin48 のハナメク口コミ記事", url: "https://isshin48.com/hanameku-reviews/", note: "X投稿を、投稿日を付記して引用（2024年）", checkedAt: "2026年10月14日" },
      { label: "nanas-petunia のハナメク本音レビュー", url: "https://nanas-petunia.com/hanameku_review/", note: "実際に使ったレビュー", checkedAt: "2026年10月14日" },
      { label: "hanameku公式 よくある質問", url: "https://hanameku.jp/shop/faq", note: "初回解約不可・締切", checkedAt: "2026年10月14日" },
      { label: "hanameku公式 特定商取引法に基づく表記", url: "https://hanameku.jp/shop/law_info", note: "運営：and factory株式会社（2026年6月にnarrative株式会社から承継）", checkedAt: "2026年10月14日" },
      { label: "コスパ部（cospabu.com）のhanameku利用レビュー", url: "https://cospabu.com/service.php?id=189", note: "ライトプラン・旧スタンダードプランを受け取った記録", checkedAt: "2026年10月15日" },
    ],
    observations: {
      title: "受け取ったレビュー記事からわかる、届く花と状態",
      lead: "「ハナメク 口コミ」で見つかるレビュー記事のうち、実際に受け取った記録が書かれているものを要約しました（筆者個人の観察で、時期・地域で変わります）。",
      items: [
        { text: "ライトプランを2回受け取った記録では、各回3本（1回目：カスミソウ・スイートピー・ポリシャス、2回目：ガーベラ・シャリンバイ・カール竹）でした。下処理済みで、そのまま生けても長持ちしましたが、本数は少なく、ボリュームは控えめです。生け方・水換えのリーフレットは付いていましたが、花の名前がわかる資料はありませんでした。", source: "nanas-petunia「【口コミ評判】hanameku(ハナメク)を徹底検証」", url: "https://nanas-petunia.com/hanameku_review/", checkedAt: "2026年10月15日" },
        { text: "ライトプランは、茎がエコゼリーで給水された状態でポストに届き、生け方の説明書と栄養剤が同梱されていました。枯れや傷みはないものの、少し元気がない状態で届き、花瓶に生けるとすぐに元気になったとのことです。受け取り日時は指定できず、予定日から前後することがあるとされています。", source: "コスパ部「hanamekuの口コミは？使ってみてわかった注意点」", url: "https://cospabu.com/service.php?id=189", checkedAt: "2026年10月15日" },
      ],
    },
  },
  {
    id: "medelu",
    shortName: "medelu（メデル）",
    verdictTitle: "medeluの口コミで評価される価格・コースと寄せられる不満点",
    updatedAt: "2026年12月16日",
    verdict:
      "748円（税込・送料込）〜の価格と、部屋のテイストで選べるコース・花のセンスの良さを評価する声が多い一方、「Miniは本数が少ない」「暑い時期は花持ちが短い・しおれて届いた」「日付指定ができない」という声もあります。公式に「最低回数縛りなし」と明記されており（2026年11月22日確認）、決済日前日の木曜までに手続きすれば次回から止められるため、試しやすいサービスです。",
    intro:
      "メデルの口コミ・評判を、X投稿を引用しているレビュー記事と、編集部のアンケートを掲載している記事から整理しました。インターネット上には旧価格（698円）の記事も残っているため、料金・条件は2026年10月14日に公式サイトで確認した値に統一しています。",
    positive: [
      "花のセンスが良く、かわいい花が届く",
      "鮮度が良く長持ちする",
      "部屋のテイストに合わせてコースを選べる",
      "748円（送料込）〜で始めやすい",
    ],
    negative: [
      "Miniは3〜4本で、ボリュームを求める人には物足りない",
      "暑い時期は花持ちが短い・しおれて届いたことがある",
      "同じような花が続くことがある",
      "お届け日の指定ができない",
    ],
    prosCons: [
      { point: "料金", merit: "Mini 748円〜（税込・送料込）", demerit: "北海道・東北のLite以上は遠隔地送料が加算" },
      { point: "受け取り", merit: "Mini・Liteはポスト投函。Lite以上は時間指定ができる（北海道・東北は不可）", demerit: "日付指定はできない。Liteは箱が大きく、ポストに入らないと手渡しになる" },
      { point: "花の量", merit: "Mini 3〜4本〜Basic 6〜9本まで4サイズ", demerit: "Miniは小ぶり" },
      { point: "解約", merit: "公式に「最低回数縛りなし」と明記。スキップは3回先まで可能", demerit: "締切は、決済日（前週金曜）の前日の木曜です" },
      { point: "品質保証", merit: "枯れていた場合は送料込みで全額返金", demerit: "到着当日中に写真の送付が必要です。交換はありません" },
    ],
    method:
      "2026年10月14日に、「メデル 花 口コミ」「medelu 口コミ」「メデル 評判」の検索で上位の記事を確認しました（「メデル」単体ではヘアケア商品など別ブランドと重なるため、花の定期便の記事のみを対象としています）。投稿の出典を確認できる記事を優先し、複数の記事に共通する内容を傾向としてまとめています。",
    sources: [
      { label: "花と私（hanatowatashi.com）のmedelu実体験レビュー", url: "https://hanatowatashi.com/medelu/", note: "2025年11月〜2026年5月のX投稿を引用", checkedAt: "2026年10月14日" },
      { label: "mamagirl のmedelu口コミ記事", url: "https://mamagirl.jp/0000309161", note: "編集部アンケート（20〜40代20名・2023年9月）", checkedAt: "2026年10月14日" },
      { label: "ohanaomana のmedeluレビュー", url: "https://ohanaomana.com/medelu-review/", note: "X埋め込み12件", checkedAt: "2026年10月14日" },
      { label: "medelu公式 プラン・コース一覧", url: "https://medelu.flowers/courses", note: "コース別の料金・本数・お届け曜日の候補（ANYROOM 748〜2,330円・NATURAL 1,330〜2,330円・MODERN 1,670〜2,680円）", checkedAt: "2026年11月22日" },
      { label: "medelu公式 トップページ・medeluについて・特定商取引法に基づく表記", url: "https://medelu.flowers/", note: "最低回数縛りなし・お試しで1回だけの利用も可、お届け頻度は毎週・隔週、支払いはクレジットカードのみ、沖縄県・一部離島を除く全国配送、株式会社hanamiの100％出資会社", checkedAt: "2026年11月22日" },
      { label: "medelu公式ヘルプ（品質保証）", url: "https://medelu.zendesk.com/hc/ja/articles/6849530091791", note: "到着当日中の申請で全額返金", checkedAt: "2026年12月3日" },
      { label: "medelu公式ヘルプ（ポスト投函について）", url: "https://medelu.zendesk.com/hc/ja/articles/6908274570511", note: "箱のサイズ、手渡しになる条件、夏・冬のポスト投函の注意点", checkedAt: "2026年12月3日" },
    ],
  },
];

export function findReviewEvidence(id: string): ReviewEvidenceData {
  const d = REVIEW_EVIDENCE.find((r) => r.id === id);
  if (!d) throw new Error(`reviewEvidence: ${id} がありません`);
  return d;
}
