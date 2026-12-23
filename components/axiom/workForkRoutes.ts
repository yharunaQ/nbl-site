export const firstDayAssistance = {
  slug: 'first-day-assistance',
  href: '/preview/axiom-next-nbl-v2/first-day-assistance',
  title: '入社初日の介助は、応募を決める前に確かめられるか',
  summary: '松江のデザイナーは、通勤と勤務中の介助を使いながら、出社と在宅を組み合わせた。あなたの地域では、応募前に誰からどんな返事がもらえるだろう。',
  searchable: '松江 松江市 デザイナー 応募前 入社 初日 通勤 職場 在宅 介助 送迎 就労支援 特別事業 地域',
} as const;

export const employmentQualitySource = 'https://www.mhlw.go.jp/content/11704000/001743737.pdf#page=7';

export const nextSiteHome = {
  title: 'AIが働くほど、私たちは自由になれるか。｜Next Being Lab',
  summary: '2036年、もし仕事の大半をAIに任せられたら。NBLは障害者雇用と就労支援の研究から、誰もが望む仕事と暮らしを選べる社会を提案します。現場で使える道具、政策案、物語と音楽を公開しています。',
  image: '/images/axiom/who-decides.webp',
  smallImage: '/images/axiom/who-decides-768.webp',
  imageWidth: 1672,
  imageHeight: 941,
  imageAlt: '左では係の人が赤い上着の人に札を渡し、席を指さしている。右では同じ人が椅子を持ち寄り、住民がまちの模型を囲んで話し合っている。',
} as const;

const base = '/preview/axiom-next-nbl-v2';
export const homeGuides = {
  employment: { id: 'site-overview', href: '/employment', title: '障害者雇用・就労支援',
    lead: '働き方を相談する。職場の仕事を組み直す。地域で支援を届ける。' },
  futureWork: { id: 'work-and-ai', href: '/work-and-ai', title: '働き方改革・超知能時代の仕事',
    lead: 'AIに仕事を任せて生まれた時間と富を、誰のために使うか。' },
} as const;

export const regionalMaterialProductionHref = `${base}/projects#regional-material-production`;
export const nextSiteFlagships = [
  {
    audience: '働く人と相談相手',
    title: 'これからの働き方を相談したい',
    name: '相談事例',
    body: 'やってみたいこと、誰に何を聞くかをメモに。返事を聞いてから選び直せます。',
    href: `${base}/case-readings`,
    relatedHref: `${base}/case-readings?case=attendance-before-applying#case-detail`,
    topicAction: '出社・在宅・保留などの案を持ち、聞きたいことと相手を自分で選ぶ。',
  },
  {
    audience: '仕事を任せる職場',
    title: '本人の希望を職場の仕事につなげたい',
    name: '仕事設計ガイド',
    body: '必要な仕事と本人の希望を照らし、工程、教える時間、評価や賃金の案を会議に持ち込めます。',
    href: `${base}/work-design-views-guide`,
    relatedHref: `${base}/work-design-views-guide?system=WDG2-06&fromCase=attendance-before-applying#guide-detail`,
    topicAction: '出社と在宅それぞれで任せる工程や設備、評価を考え、返事ができる日を示す。',
  },
  {
    audience: '支援者・機関・地域',
    title: '担当が替わる日も支援を届けたい',
    name: '支援実践・体制改善ツール',
    body: '担当者と代行の勤務、費用の支払元を確かめ、機関や地域で決めたいことを一枚にまとめます。',
    href: `${base}/support-organization-checklist`,
    relatedHref: `${base}/support-organization-checklist?theme=network&view=organization&fromCase=attendance-before-applying#support-workbench`,
    topicAction: '通勤と勤務中の介助を担う人、時間、代行、支払元を会議の議題にする。',
  },
] as const;

export const workForkEditions = {
  'edition-inspection': {
    issue: 'inspection',
    title: '傷に気づいた人が、次の商品会議にいない。',
    summary: 'A型事業所からメーカーに届く返品報告は「傷あり、三個」。箱を開けた青野さんには、その三個に共通するものが見えていた。',
    image: '/images/nbl-issue-inspection-two-workplaces.webp',
    imageWidth: 1536,
    imageHeight: 1024,
    imageAlt: '左は返品された弁当箱の角を調べる青野さん。右は別の建物で写真と仕切りを見比べるメーカーの設計担当者。',
    searchable: '創刊号 検品 傷 箱 商品会議 包装 返品 A型事業所 発注企業 特例子会社 親会社 仕事 参加 評価 会議 上演 台本',
  },
  'edition-ict': {
    issue: 'ict',
    title: '入力担当。けれど、操作を教わっているのは誰？',
    summary: '介護施設の事業所報告を手がかりに、同僚に端末操作を教える時間が勤務や評価に表れているかを考える。',
    image: '/images/nbl-issue-ict-cover.webp',
    imageWidth: 1200,
    imageHeight: 800,
    imageAlt: '介護施設の職員が、同僚に端末操作を説明する架空の場面を描いたイラスト。',
    searchable: '第2号 役割 評価 岩手 JEED 端末 タブレット 介護 入力 仕事 ICT 操作 教える',
  },
} as const;

export type WorkForkEditionSlug = keyof typeof workForkEditions;

export function isWorkForkEditionSlug(slug: string): slug is WorkForkEditionSlug {
  return Object.prototype.hasOwnProperty.call(workForkEditions, slug);
}
