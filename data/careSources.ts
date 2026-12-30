// 切り花の手入れガイドで使う公式ページ（すべて 2026-12-03 に開いて確認）
const CK = "https://www.chrysal.com/ja/knowledge";
const CT = "https://www.chrysal.com/ja/tips";
export const SRC = {
  chrysalRose: `${CK}/jinyuenohua/haranoguanlihointo`,
  chrysalTulip: `${CK}/jinyuenohua/chiyuritsufunoguanlihointo`,
  chrysalHydrangea: `${CK}/jinyuenohua/ashisainoguanlihointo`,
  chrysalSunflower: `${CK}/jinyuenohua/himawarinoguanlihointo`,
  chrysalGerbera: `${CK}/jinyuenohua/kaheranoguanlihointo`,
  chrysalLisianthus: `${CK}/jinyuenohua/rishiansasunoguanlihointo`,
  chrysalBentneck: `${CK}/yokuqikiruwenti/haraniqikoruhentonetsukuhahetesukasounaranaiweinitekirukotohahetesuka`,
  chrysalHome: `${CT}/what-are-best-cut-flower-care-tips-consumers`,
  chrysalCut: `${CT}/what-best-way-cut-stem`,
  chrysalWhyCut: `${CT}/why-should-you-cut-stems`,
  chrysalTemp: `${CT}/should-you-place-flowers-warm-or-cold-water`,
  chrysalVase: `${CT}/how-do-you-choose-best-vase-your-bouquet`,
  chrysalLeaves: `${CT}/why-should-you-remove-leaves-vase`,
  chrysalThorns: `${CT}/should-you-remove-thorns-roses`,
  hyponex: "https://www.hyponex.co.jp/plantia/plantia-16997/",
  hyponexProduct: "https://www.hyponex.co.jp/products/products-457/",
  hibiyaType: "https://www.hibiyakadan.com/ext/column/cl-cut-flower/basic-types.html",
  hibiyaBasic: "https://www.hibiyakadan.com/ext/column/cl-cut-flower/basic-care.html",
  hibiyaBouquet: "https://guide.hibiyakadan.com/page.jsp?id=16017453",
  hibiyaMother: "https://www.hibiyakadan.com/item/MOTHER_CARE_BOUQUET.html",
  hanameku: "https://hanameku.jp/shop/information/taking-care",
  lifft: "https://lifft.jp/pages/flowersubscription",
  afmTeiki: "https://www.aoyamaflowermarket.com/ext/teiki.html",
  afmFff: "https://www.aoyamaflowermarket.com/ext/flowergift.html",
  nekohana: "https://nekohana.jp/pages/faq-%E3%82%88%E3%81%8F%E3%81%82%E3%82%8B%E3%81%94%E8%B3%AA%E5%95%8F",
} as const;

// 2026-12-04 に開いて確認した公式ページ（guides/ajisai・shakuyaku・himawari・carnation・gerbera で使用）
const AFM = "https://www.aoyamaflowermarket.com/item/COLUMN_CARE_";
const HC = "https://www.hibiyakadan.com/ext/column/cl-home";
export const SRC1204 = {
  chrysalPeony: `${CK}/jinyuenohua/shaoyaonoguanlihointo`,
  chrysalEthylene: `${CK}/yokuqikiruwenti/touyatsuteechirenniyoruluobianwofangkemasuka`,
  chrysalStem: `${CK}/yokuqikiruwenti/toushitejingkabianseshimasukasounaranaiweinitekirukotohahetesuka`,
  chrysalYellow: `${CK}/yokuqikiruwenti/toushitarayenohuanghuakayizhitekimasuka`,
  afmHydrangea: `${AFM}025.html`,
  afmPeony: `${AFM}018.html`,
  afmSunflower: `${AFM}010.html`,
  afmCarnation: `${AFM}024.html`,
  afmGerbera: `${AFM}023.html`,
  hibiyaHydrangeaAutumn: `${HC}/09-autumn-hydrangea.html`,
  hibiyaHydrangea: `${HC}/06-hydrangea.html`,
  hibiyaCarnation: `${HC}/05-carnation.html`,
  hibiyaMotherBouquet: "https://www.hibiyakadan.com/item/MOTHER_CARE_BOUQUET.html",
  flowerHydrangea: "https://flowr.is/articles/252",
  flowerPeony: "https://flowr.is/articles/153",
  flowerSunflower: "https://flowr.is/articles/296",
  flowerGerbera: "https://flowr.is/articles/315",
  pureflowerCut: "https://www.pure-flower.com/care/care10",
} as const;

// 2026-12-04（深夜4時の回）に開いて確認した公式ページ（guides/kochouran・torukokikyou・ranunculus・yuri・dahlia で使用）
export const SRC1204B = {
  chrysalOrchid: `${CK}/jinyuenohua/rannoguanlihointo`,
  chrysalLily: `${CK}/jinyuenohua/yurinoguanlihointo`,
  chrysalPollen: `${CT}/how-remove-pollen-stains-clothing`,
  chrysalBulbosus: "https://www.chrysal.com/ja/products/chrysal-bulbosus-flowerfood",
  afmOrchid: `${AFM}030.html`,
  afmOrchidFeature: "https://www.aoyamaflowermarket.com/item/COLUMN_TODAYS_001.html",
  afmLisianthus: `${AFM}019.html`,
  afmRanunculus: `${AFM}016.html`,
  afmLily: `${AFM}009.html`,
  afmDahlia: `${AFM}021.html`,
  hibiyaOrchid: `${HC}/08-orchid.html`,
  hibiyaLisianthus: `${HC}/09-lisianthus.html`,
  hibiyaRanunculus: `${HC}/02-ranunculus.html`,
  hibiyaLily: `${HC}/07-lily.html`,
  hibiyaDahlia: `${HC}/09-dahlia.html`,
  flowerRanunculus: "https://flowr.is/articles/150",
  flowerLisianthus: "https://flowr.is/collections/4140",
  flowerMix: "https://flowr.is/collections/38265",
  pureflowerCare: "https://www.pure-flower.com/care/care4",
  hanamekuLily: "https://hanameku.jp/shop/information/Liliumelegans",
  naroManual: "https://www.naro.go.jp/publicity_report/publication/files/edcb9923a9466fcdda29000057daa99e.pdf",
  naroEternity: "https://www.naro.go.jp/publicity_report/press/laboratory/nivfs/136828.html",
} as const;

// 2026-12-04（20:00 の回）に開いて確認した公式ページ（guides/sakura・calla・anthurium・sweetpea・delphinium で使用）
export const SRC1204C = {
  chrysalCalla: `${CK}/jinyuenohua/karanoguanlihointo`,
  afmSweetpea: `${AFM}013.html`,
  afmBranch: `${AFM}022.html`,
  afmDelphinium: `${AFM}027.html`,
  afmAnthurium: `${AFM}028.html`,
  hibiyaSakura: `${HC}/03-sakura.html`,
  hibiyaSweetpea: "https://www.hibiyakadan.com/ext/column/cl-home/12-sweetpea.html",
  flowerCalla: "https://flowr.is/collections/11332",
  flowerCallaTokyo: "https://flowr.is/collections/35003",
  flowerDelphinium: "https://flowr.is/collections/42799",
  flowerAnthurium: "https://flowr.is/collections/34879",
} as const;

// 2026-12-05（深夜2時の回）に開いて確認した公式ページ（guides/kiku・anemone・suisen・stock・kasumisou で使用）
export const SRC1205 = {
  chrysalKiku: `${CK}/jinyuenohua/kikunoguanlihointo`,
  afmMum: `${AFM}020.html`,
  afmAnemone: `${AFM}031.html`,
  hibiyaMum: `${HC}/08-mum.html`,
  flowerMum: "https://flowr.is/collections/38572",
  flowerMumAntique: "https://flowr.is/collections/24806",
  flowerAnemone: "https://flowr.is/collections/11149",
  flowerAnemoneNudie: "https://flowr.is/collections/13861",
  flowerSuisen: "https://flowr.is/collections/44694",
  flowerSuisenJapan: "https://flowr.is/collections/27024",
  flowerStock: "https://flowr.is/collections/43500",
  flowerStockYellow: "https://flowr.is/collections/13957",
  flowerKasumi: "https://flowr.is/collections/40734",
  flowerKasumiRainbow: "https://flowr.is/collections/22641",
} as const;

// 2026-12-05（深夜4時の回）に開いて確認した公式ページ（guides/gloriosa・keitou・scabiosa・rindou・pansy で使用）
export const SRC1205B = {
  hanamekuGloriosa: "https://hanameku.jp/shop/information/Gloriosa",
  hanamekuScabiosa: "https://hanameku.jp/shop/information/Scabiosa",
  hanamekuGentiana: "https://hanameku.jp/shop/information/Gentiana",
  flowerKeitou: "https://flowr.is/collections/55400",
  flowerKeitouSwag: "https://flowr.is/collections/54074",
  flowerKeitouMix: "https://flowr.is/collections/17985",
  flowerScabiosa: "https://flowr.is/collections/44860",
  flowerScabiosaAndalusia: "https://flowr.is/collections/18860",
  flowerKusabana: "https://flowr.is/articles/225",
  flowerRindou: "https://flowr.is/collections/56083",
  flowerPansy: "https://flowr.is/collections/41969",
  flowerPansyEgg: "https://flowr.is/collections/29733",
  hibiyaPansy: `${HC}/02-pansy.html`,
} as const;

// 2026-12-05（20:00 の回）に開いて確認した公式ページ（guides/flower-knife・eucalyptus・dracaena・clematis・habotan で使用）
// 2026-12-29 に開いて確認した公式の読みもの・商品ページ（guides/eucalyptus・kasumisou で使用。スワッグ・ドライフラワーの日持ち）
export const SRC1229 = {
  apSwag: "https://andplants.jp/blogs/magazine/whats-swag",
  apDry: "https://andplants.jp/blogs/magazine/dryflower-howtomake",
  apDryBouquet: "https://andplants.jp/products/dryflower-vase-yellow",
} as const;

// 2026-12-30 に開いて確認した公式ページ（guides/gloriosa・clematis で使用）
export const SRC1230 = {
  mhlwGloriosa: "https://www.mhlw.go.jp/topics/syokuchu/poison/higher_04.html",
  mhlwPlantPoisoning: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/shokuhin/yuudoku/index.html",
  pureflowerCut: "https://www.pure-flower.com/care/care10",
} as const;

export const SRC1205C = {
  afmKnife: `${AFM}008.html`,
  afmScissors: `${AFM}006.html`,
  hanamekuEucalyptus: "https://hanameku.jp/shop/information/Eucalyptus",
  hanamekuDracaena: "https://hanameku.jp/shop/information/Dracaena",
  hanamekuClematis: "https://hanameku.jp/shop/information/Clematishybrida",
  hanamekuHabotan: "https://hanameku.jp/shop/information/Brassicaoleracea",
  flowerEucalyptusAomoji: "https://flowr.is/collections/11606",
  flowerEucalyptusLong: "https://flowr.is/collections/39322",
  flowerEucalyptusBabyBlue: "https://flowr.is/collections/17185",
  flowerClematis: "https://flowr.is/collections/15892",
  flowerClematis10: "https://flowr.is/collections/55356",
  flowerHabotan: "https://flowr.is/collections/11075",
  flowerTropical: "https://flowr.is/collections/55264",
} as const;

// 2026-12-06（深夜2時の回）に開いて確認した公式ページ（guides/doudantsutsuji・yukiyanagi・kabin-araikata・edamono-mizuage・margaret で使用）
export const SRC1206 = {
  afmBranch: `${AFM}022.html`,
  flowerDoudanArticle: "https://flowr.is/articles/226",
  flowerDoudanLong: "https://flowr.is/collections/17316",
  flowerYukiyanagi: "https://flowr.is/articles/261",
  flowerMargaret: "https://flowr.is/collections/11610",
  flowerMargaretArticle: "https://flowr.is/articles/146",
  flowerVaseCare: "https://flowr.is/articles/37",
  flowerVaseBrush: "https://flowr.is/collections/54118",
  hanamekuCare: "https://hanameku.jp/shop/information/taking-care",
  hanamekuArrived: "https://hanameku.jp/shop/information/flowers-arrived",
  hyponex: "https://www.hyponex.co.jp/plantia/plantia-16997/",
  hibiyaBasic: "https://www.hibiyakadan.com/ext/column/cl-cut-flower/basic-care.html",
  lifftMizuage: "https://lifft.jp/blogs/journal/flower_care",
} as const;

// 2026-12-06（深夜4時の回）に開いて確認した公式ページ（guides/matsu・smoketree・fuyu・lilac で使用）
export const SRC1206B = {
  afmBranch: `${AFM}022.html`,
  afmNewYear10: "https://www.aoyamaflowermarket.com/item/COLUMN_SEASON_046.html",
  afmNewYearDeco: "https://www.aoyamaflowermarket.com/item/COLUMN_SEASON_002.html",
  flowerNewYear: "https://flowr.is/collections/41772",
  hibiyaNewYear: "https://www.hibiyakadan.com/item/LIFESTYLE_Z_0097.html", // 2026-12-17 確認
  flowerSmoke: "https://flowr.is/articles/228",
  flowerSmokeGrower: "https://flowr.is/articles/227",
  flowerLilac: "https://flowr.is/articles/201",
  flowerLilacCare: "https://flowr.is/articles/175",
  hyponex: "https://www.hyponex.co.jp/plantia/plantia-16997/",
  hibiyaSweetpea: "https://www.hibiyakadan.com/ext/column/cl-home/12-sweetpea.html",
  hibiyaPansy: "https://www.hibiyakadan.com/ext/column/cl-home/02-pansy.html",
  chrysalHome: "https://www.chrysal.com/ja/tips/what-are-best-cut-flower-care-tips-consumers",
  chrysalTemp: "https://www.chrysal.com/ja/tips/should-you-place-flowers-warm-or-cold-water",
  chrysalFactors: "https://www.chrysal.com/ja/tips/what-factors-determine-vase-life-flowers",
} as const;

// 2026-12-06（20時の回）に開いて確認した公式ページ（guides/viburnum・hanashobu・ume・kodemari・freesia で使用）
export const SRC1206C = {
  afmBranch: `${AFM}022.html`,
  flowerTinus: "https://flowr.is/collections/12549",
  flowerCompacta: "https://flowr.is/collections/20352",
  flowerSnowball: "https://flowr.is/collections/46817",
  flowerLilacSnowball: "https://flowr.is/collections/47876",
  flowerHanashobu: "https://flowr.is/collections/47913",
  flowerHanashobuArticle: "https://flowr.is/articles/101",
  flowerUme: "https://flowr.is/collections/40683",
  lifftBranch: "https://lifft.jp/blogs/journal/%E5%AD%A3%E7%AF%80%E3%82%92%E6%84%9F%E3%81%98%E3%82%8B%E6%9E%9D%E3%82%82%E3%81%AE%E9%A3%BE%E3%82%8A%E6%96%B9%E3%82%AC%E3%82%A4%E3%83%89-%E9%95%B7%E6%8C%81%E3%81%A1%E3%81%95%E3%81%9B%E3%82%8B%E6%89%8B%E5%85%A5%E3%82%8C%E3%81%AE%E7%A7%98%E8%A8%A3",
  flowerKodemari: "https://flowr.is/collections/42737",
  flowerKodemariArticle: "https://flowr.is/articles/291",
  flowerFreesiaYellow: "https://flowr.is/collections/41948",
  flowerFreesiaPink: "https://flowr.is/collections/44703",
  flowerFreesiaArticle: "https://flowr.is/articles/207",
} as const;

// 2026-12-13（深夜2時の回）に開いて確認した公式・公的資料（guides/alstroemeria・cymbidium・gladiolus・bluestar・kingyosou で使用）
export const SRC1213 = {
  naroManual: "https://www.naro.go.jp/publicity_report/publication/files/edcb9923a9466fcdda29000057daa99e.pdf",
  naroSeason: "https://www.naro.go.jp/publicity_report/publication/files/NIFS11-03.pdf",
  naroCold: "https://www.naro.go.jp/publicity_report/publication/files/nivfs_kiribana_teionkanri_gijutsu.pdf",
  naroSnap: "https://www.naro.go.jp/project/results/laboratory/flower/2008/flower08-08.html",
  maffKaki: "https://www.e-stat.go.jp/stat-search/files?page=1&layout=datalist&lid=000001492530",
  chrysalAlstro: `${CK}/jinyuenohua/arusutoromerianoguanlihointo`,
  chrysalAlstroFood: "https://www.chrysal.com/ja/products/chrysal-lilium-alstroemeria-flowerfood",
  chrysalYellow: `${CK}/yokuqikiruwenti/toushitarayenohuanghuakayizhitekimasuka`,
  chrysalGladiolus: `${CK}/jinyuenohua/kurashiorasunoguanlihointo`,
  chrysalOrchid: `${CK}/jinyuenohua/rannoguanlihointo`,
  chrysalStretch: `${CK}/yokuqikiruwenti/jingkatuzhangsurunohatoushitetesukasounaranaiweinitekirukotohahetesuka`,
  chrysalHome: `${CT}/what-are-best-cut-flower-care-tips-consumers`,
  chrysalTemp: `${CT}/should-you-place-flowers-warm-or-cold-water`,
  chrysalLeaves: `${CT}/why-should-you-remove-leaves-vase`,
} as const;

// 2026-12-14（20:00 の回）に開いて確認した公式・公的資料（guides/hanamomo・hypericum・campanula・statice・aster で使用）
export const SRC1214 = {
  naroManual: "https://www.naro.go.jp/publicity_report/publication/files/edcb9923a9466fcdda29000057daa99e.pdf",
  maffKaki: "https://www.e-stat.go.jp/stat-search/files?page=1&layout=datalist&lid=000001492530",
  afmCare: `${AFM}005.html`,
  afmBranch: `${AFM}022.html`,
  flowerHypericum: "https://flowr.is/articles/267",
  flowerHypericumBranch: "https://flowr.is/collections/24077",
  flowerStatice: "https://flowr.is/articles/218",
  flowerCampanula: "https://flowr.is/articles/235",
  flowerMomo: "https://flowr.is/articles/312",
  flowerAster: "https://flowr.is/articles/277",
} as const;

// 2026-12-15（深夜2時の回）に開いて確認した公式・公的資料（guides/denfare・iris・strelitzia・kinsenka・nagamochi-shurui で使用）
export const SRC1215 = {
  naroManual: "https://www.naro.go.jp/publicity_report/publication/files/edcb9923a9466fcdda29000057daa99e.pdf",
  afmCare: `${AFM}005.html`,
  chrysalOrchid: `${CK}/jinyuenohua/rannoguanlihointo`,
  chrysalIris: `${CK}/jinyuenohua/airisunoguanlihointo`,
  chrysalBulbosus: "https://www.chrysal.com/ja/products/chrysal-bulbosus-flowerfood",
  flowerIris: "https://flowr.is/articles/75",
  flowerKinsenka: "https://flowr.is/articles/156",
  flowerDenfare: "https://flowr.is/articles/289",
  flowerStrelitzia: "https://flowr.is/articles/290",
} as const;

// 2026-12-15 に開いて確認した公的資料（guides/bara・calla・stock・hanataba の水切れ・低温・日持ちの試験値で使用）
export const SRC1215C = {
  naroTeion: "https://www.naro.go.jp/publicity_report/publication/files/nivfs_kiribana_teionkanri_gijutsu.pdf",
  nagasakiBentneck: "https://www.pref.nagasaki.jp/e-nourin/nougi/theme/result/H17seika-jyouhou/sidou/S-17-11.pdf",
  fukuokaRose: "https://www.farc.pref.fukuoka.jp/farc/seika/seikah2-6/5-42.pdf",
  tottoriStock: "https://www.pref.tottori.lg.jp/secure/1289920/sutokkuhinsituhozi.pdf",
  chibaCalla: "https://www.pref.chiba.lg.jp/ninaite/shikenkenkyuu/documents/r5n0508.pdf",
} as const;

// 2026-12-15（深夜4時の回）に開いて確認した公式・公的資料（guides/curcuma・solidago で使用）
export const SRC1215B = {
  naroManual: "https://www.naro.go.jp/publicity_report/publication/files/edcb9923a9466fcdda29000057daa99e.pdf",
  afmCare: `${AFM}005.html`,
  shizuokaCurcuma: "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/025/694/643.pdf",
  shizuokaCurcumaSeika: "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/058/829/05-kurukumakaimenn.pdf",
  flowerCurcuma: "https://flowr.is/articles/29",
  flowerCurcumaMist: "https://flowr.is/articles/34",
  flowerCurcumaKotoba: "https://flowr.is/articles/143",
  maffSolidago: "https://www.maff.go.jp/j/seisan/gizyutu/hukyu/h_zirei/brand/attach/pdf/kyusyu210525-7.pdf",
} as const;

// 2026-12-15（20:00 の回）に開いて確認した公式・公的資料（guides/cosmos・annabelle・allium・nigella・matricaria で使用）
export const SRC1215D = {
  naroManual: "https://www.naro.go.jp/publicity_report/publication/files/edcb9923a9466fcdda29000057daa99e.pdf",
  naroVaseLife: "https://www.naro.go.jp/publicity_report/publication/archive/files/NIFS15-02.pdf",
  afmCare: `${AFM}005.html`,
  afmHydrangea: `${AFM}025.html`,
  flowerCosmos: "https://flowr.is/articles/198",
  flowerHydrangea: "https://flowr.is/articles/252",
  flowerHydrangeaMonth: "https://flowr.is/articles/13",
  flowerHydrangeaDry: "https://flowr.is/articles/21",
  flowerKusabana: "https://flowr.is/articles/225",
  flowerYuage: "https://flowr.is/articles/8",
  hortjHydrangea: "https://www.jstage.jst.go.jp/article/hortj/84/2/84_MI-016/_article/-char/ja/",
  maffTeamAnnabelle: "https://www.maff.go.jp/j/seisan/kaki/flower/attach/pdf/f_japanflower-212.pdf",
  fukuokaNigella: "https://www.jstage.jst.go.jp/article/fafrc/11/0/11_9/_article/-char/ja/",
  kumamotoAllium930: "https://www.pref.kumamoto.jp/uploaded/attachment/144770.pdf",
  kumamotoAllium931: "https://www.pref.kumamoto.jp/uploaded/attachment/144771.pdf",
  kumamotoAllium932: "https://www.pref.kumamoto.jp/uploaded/attachment/144941.pdf",
  kumamotoAllium746: "https://www.pref.kumamoto.jp/uploaded/attachment/224734.pdf",
} as const;

// 2026-12-16（深夜2時の回）に開いて確認した公式・公的資料（guides/casablanca・hana-kouka・fukkatsu・kabin-okibasho・bupleurum で使用）
export const SRC1216 = {
  naroManual: "https://www.naro.go.jp/publicity_report/publication/files/edcb9923a9466fcdda29000057daa99e.pdf",
  naroVaseLife: "https://www.naro.go.jp/publicity_report/publication/archive/files/NIFS15-02.pdf",
  naroStress: "https://www.naro.go.jp/publicity_report/press/laboratory/nivfs/135407.html",
  mlitHeat: "https://www.mlit.go.jp/kisha/kisha03/04/040625_.html",
  envPollinator: "https://www.env.go.jp/press/102177.html",
  chibaFlower: "https://www.h.chiba-u.jp/lab/fc/naturetherapy/pdf/flower2015.pdf",
  maffAff: "https://www.maff.go.jp/j/pr/aff/2106/spe1_04.html",
  niigataLily: "https://www.pref.niigata.lg.jp/site/nogyo-navi/flower-lily.html",
  naganoKamiina: "https://www.pref.nagano.lg.jp/kamichi/nosei-aec/r6/hananoosewa.html",
  naganoFlower: "https://www.pref.nagano.lg.jp/enchiku/sangyo/nogyo/engei-suisan/kaki/flower-market-2.html",
  hyponex: "https://www.hyponex.co.jp/plantia/plantia-16997/",
  afmCare: `${AFM}005.html`,
  flowerCasablanca: "https://flowr.is/articles/219",
  flowerLily: "https://flowr.is/articles/53",
  flowerKusabana: "https://flowr.is/articles/225",
  flowerBottle: "https://flowr.is/articles/174",
  flowerIdea: "https://flowr.is/articles/148",
  flowerHydrangea: "https://flowr.is/articles/252",
  flowerGerbera: "https://flowr.is/articles/315",
  flowerTulip: "https://flowr.is/articles/119",
} as const;

// 2026-12-16（深夜4時の回）に開いて確認した公式・公的資料（guides/kabin-daiyou・christmasrose・edamono-kabin・kabin-ikekata・kuchinashi で使用）
const HANAMO = "https://www.aoyamahanamohonten.jp";
const SIKITO = "https://sikito.com";
const TOKYO = "https://www.sangyo-rodo.metro.tokyo.lg.jp/documents/d/sangyo-rodo";
export const SRC1216B = {
  hanamoVase: `${HANAMO}/blog/about-vases`,
  hanamo02: `${HANAMO}/c/tools/TO-002`,
  hanamo03: `${HANAMO}/c/tools/TO-003`,
  hanamo05: `${HANAMO}/c/tools/TO-005`,
  hanamo06: `${HANAMO}/c/tools/TO-006`,
  hanamo07: `${HANAMO}/c/tools/TO-007`,
  hanamo09: `${HANAMO}/c/tools/TO-009`,
  hanamo10: `${HANAMO}/c/tools/TO-010`,
  hanamo11: `${HANAMO}/c/tools/TO-011`,
  sikitoChoose: `${SIKITO}/blogs/magazine/interior_howtochoose_vase`,
  sikitoGuide: `${SIKITO}/blogs/magazine/edamono-guide`,
  sikitoBalloon: `${SIKITO}/products/balloon`,
  sikitoCube: `${SIKITO}/products/cube`,
  sikitoFagot: `${SIKITO}/products/fagot`,
  sikitoEda: `${SIKITO}/products/edavase`,
  sikitoPod: `${SIKITO}/products/eda-pod-nagare`,
  chrysalVase: `${CT}/how-do-you-choose-best-vase-your-bouquet`,
  chrysalHome: `${CT}/what-are-best-cut-flower-care-tips-consumers`,
  afmFood: `${AFM}007.html`,
  flowerPoint: "https://flowr.is/articles/5",
  flowerDepth: "https://flowr.is/articles/12",
  flowerGardeniaMonth: "https://flowr.is/articles/15",
  flowerLily: "https://flowr.is/articles/53",
  flowerHellebore: "https://flowr.is/articles/70",
  flowerPoppy: "https://flowr.is/articles/95",
  flowerIdea: "https://flowr.is/articles/148",
  flowerBottle: "https://flowr.is/articles/174",
  flowerHelleboreKotoba: "https://flowr.is/articles/222",
  flowerGardenia: "https://flowr.is/articles/249",
  flowerPet: "https://flowr.is/collections/47909",
  mhlwSuisen: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000075843.html",
  mieHellebore: "https://www.pref.mie.lg.jp/fukyuc/hp/31298030021.htm",
  fukuokaHellebore: "https://www.farc.pref.fukuoka.jp/farc/seika/h19a/07-05.pdf",
  tokyoGardenia23: `${TOKYO}/22_r6_tyuukan_oosimaenngeisakumotu`,
  tokyoGardenia24: `${TOKYO}/22_chukan_oshimatokusanengeisakumotsuniokeruseisanshinkogijutsutaisaku_syousai-pdf`,
  tokyoOshima: `${TOKYO}/b8d4e38fb3e2b266672c3f929a50130b`,
  tokyoFukyu: "https://www.agri.metro.tokyo.lg.jp/fukyu_info/inf2025tosho.pdf",
} as const;

// 2026-12-16（20:00の回）に開いて確認した大学の試験報告・普及資料（guides/marigold・zinnia・echinacea・sennichikou で使用）。いずれも英語の公開資料で、日数は米国の試験の値
const NCSU = "https://cutflowers.ces.ncsu.edu/postharvest-trials-by-year";
const MSU = "https://extension.msstate.edu/publications";
export const SRC1216E = {
  ncsu2002: `${NCSU}/2002-postharvest-trials/`,
  ncsu2004: `${NCSU}/2004-postharvest-trials/`,
  ncsu2005: `${NCSU}/2005-postharvest-trials/`,
  ncsu2006: `${NCSU}/2006-postharvest-trials/`,
  ncsu2009: `${NCSU}/2009-postharvest-trials/`,
  ncsu2010: `${NCSU}/2010-postharvest-trials/`,
  ncsu2011: `${NCSU}/2011-postharvest-trials/`,
  ncsu2012: `${NCSU}/2012-postharvest-trials/`,
  ncsuZinnia: "https://hortscans.ces.ncsu.edu/uploads/o/p/optimizi_51cb122429a7c.pdf",
  msuMarigold: `${MSU}/marigolds-tagetes-erecta-for-the-farmer-florist`,
  msuZinnia: `${MSU}/zinnias-zinnia-elegans-for-the-farmer-florist`,
  msuCare: `${MSU}/mississippi-grown-cut-flowers-care-guide`,
  usuGomphrena: "https://extension.usu.edu/productionhort/research/gomphrena-cut-flower-production-in-utah",
  isuCare: "https://yardandgarden.extension.iastate.edu/how-to/how-harvest-condition-and-care-cut-flowers",
} as const;

// 2026-12-17（深夜2時の回）に開いて確認した公的機関・大学の資料（guides/agapanthus・astilbe・tuberose・waxflower・amaryllis で使用）。いずれも英語の資料で、日数は海外の試験の値
const PHT = "https://phtnet.agri.cmu.ac.th/research/view-abstract.asp?research_id=";
export const SRC1217N = {
  usda66: "https://www.ars.usda.gov/arsuserfiles/oc/np/commercialstorage/commercialstorage.pdf",
  osuCare: "https://pods.okstate.edu/fact-sheets/HLA-6426pod.pdf",
  qldWax: "https://era.dpi.qld.gov.au/id/eprint/9746/1/Responses%20of%20Native%20Australian%20Cut%20Flowers%20to%20Treatment%20with%201-Methylcyclopropene%20and%20Ethylene.pdf",
  bariAmaryllis: "https://banglajol.info/index.php/BJAR/article/view/28217",
  phtAmaryllis: `${PHT}mg413`,
  phtTuberoseSts: `${PHT}md576`,
  phtTuberoseSugar: `${PHT}mc242`,
  phtTuberoseLoose: `${PHT}mg242`,
  phtTuberoseTap: `${PHT}wk618`,
  ncsu2004: `${NCSU}/2004-postharvest-trials/`,
  ncsu2012: `${NCSU}/2012-postharvest-trials/`,
  msuCare: `${MSU}/mississippi-grown-cut-flowers-care-guide`,
  isuCare: "https://yardandgarden.extension.iastate.edu/how-to/how-harvest-condition-and-care-cut-flowers",
} as const;

// 2026-12-17（深夜4時の回）に開いて確認した大学・公的機関の資料（guides/poinsettia・ornithogalum・amaranthus で使用）。いずれも英語の資料で、日数は海外の試験の値
export const SRC1217D = {
  usda66: SRC1217N.usda66,
  osuCare: SRC1217N.osuCare,
  msuCare: SRC1217N.msuCare,
  msuPoinsettia: `${MSU}/selecting-and-maintaining-poinsettias`,
  phtPoinsettia: `${PHT}re1100`,
  phtOrnithogalum: `${PHT}wv098`,
  scieloOrnithogalum: "https://www.scielo.br/j/oh/a/WgbfQ5pzksYjhSzkcZPFy9k/?lang=en",
  ncsu2010: `${NCSU}/2010-postharvest-trials/`,
  ncsu2012: `${NCSU}/2012-postharvest-trials/`,
} as const;

// 2026-12-22（深夜2時の回）に開いて確認した大学の資料（guides/monarda で使用）。いずれも英語の資料で、日数は米国の試験の値
export const SRC1222N = {
  ncsu2009: SRC1216E.ncsu2009,
  osuCare: SRC1217N.osuCare,
  msuCare: SRC1217N.msuCare,
} as const;

// 2026-12-23（深夜4時の回）に開いて確認した大学の資料（guides/lace-flower で使用）。いずれも英語の資料で、日数は米国の試験の値
export const SRC1223D = {
  ncsu2004: SRC1216E.ncsu2004,
  ncsu2005: SRC1216E.ncsu2005,
  ncsu2012: SRC1216E.ncsu2012,
  afe421: "https://hortscans.ces.ncsu.edu/uploads/e/v/evaluati_5202b307e71cd.pdf",
  msuCare: SRC1217N.msuCare,
} as const;
