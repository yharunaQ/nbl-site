import issue from '@/content/materials/editions/current.json';

export const currentEditionDate = issue.date;
export const currentEditionPath = '/editions/' + issue.current;
export const researchPages = issue.books.research.pages;
export const BOOK_TEXT_EDITION = '2026年11月22日版';
export const ILLUSTRATED_BOOK_EDITION = '2026年11月25日図解版';
export const ILLUSTRATED_BOOK_PATH = '/editions/2026-11-25-illustrated';
const textEditionPath = '/editions/2026-11-22';

type Volume = BookSlug | 'research' | 'national' | 'local';

export function editionPdf(slug: Volume, illustrated = true) {
  if (slug === 'research' || (isBookSlug(slug) && illustrated)) return `${currentEditionPath}/${slug}.pdf`;
  return `${illustrated ? ILLUSTRATED_BOOK_PATH : textEditionPath}/${slug}.pdf`;
}

export function editionCover(slug: Volume) {
  if (isBookSlug(slug) || slug === 'research') return `${currentEditionPath}/${slug}-cover.webp`;
  return `${ILLUSTRATED_BOOK_PATH}/${slug}-cover.webp`;
}

export const currentBookEditions = {
  textbook: {
    bibliography: 'NBL就労支援の実践テキスト。2026年12月22日版。旧題『働く条件をつくり直す』。全13章を一章一枚で読めるように改稿し、章・節の番号を引き継ぎました。',
    format: '全13章・練習4問',
    pages: 39,
    illustratedPages: issue.books.textbook.pages,
    highlight: { id: 'bookshop-shift', label: '水曜の発注を代わるのは誰か' },
    subtitle: '手を貸すとき、どの仕事を本人の手に残すか。職場で答えが分かれる二つの場面を、一章一枚で読み比べます。',
    start: '得意を仕事に育てるには、誰の勤務を変え、どの貢献に賃金を払うか。現場の判断を一章一枚で考えます。',
    routes: [
      { id: 'reading-contrasts', label: '「助かります」。何を代わってほしかったのか' },
      { id: 'textbook-section-10-5', label: '「いったん辞めれば」と聞かれたら' },
      { id: 'chapter-2', label: '本人が比べたい仕事と暮らしを確かめる' },
      { id: 'chapter-6', label: '勤務時間・仕事量・通院や回復を組み立てる' },
      { id: 'chapter-8', label: '配慮と、次に学ぶ仕事・役割を一緒に考える' },
      { id: 'chapter-11', label: '医療・教育・福祉・職場で支援を引き継ぐ' },
      { id: 'chapter-13', label: '支援を届ける人員と財源を考える' },
    ],
    companion: '実践詳論（2026年11月9日版）',
    companionNote: '実務の場面別に、関係機関の役割や、支援を試す手順を詳しく調べられます。',
    archiveNote: '本編v52。旧章や節を引用・照合するときに参照できます。',
  },
  policy: {
    bibliography: 'NBL総合政策提言。11月22日版をもとに、第147回障害者雇用分科会の意見書案までを反映。',
    format: '要旨・全6節',
    pages: 11,
    illustratedPages: issue.books.policy.pages,
    highlight: { id: 'recognition', label: '在職中に申請できるか。意見書案とNBL案の違い' },
    subtitle: '本人が仕事を選ぶ日までに、仕事の条件と必要な支援をそろえる',
    start: '本人が仕事と暮らしの選択肢を持てるよう、職場の責任、地域の支援体制、国の制度と財源を提案します。',
    routes: [
      { id: 'deadline', label: '木曜に返事が来ても、金曜の応募を失うのはなぜか' },
      { id: 'appeal', label: '支援先に異議を申し立てた人の、明日の同行を確保する' },
      { id: 'orders', label: '一度で終わる注文と、書面だけの発注を見分ける' },
      { id: 'reserve', label: '二つの契約に載った一人。予算を減らすか、増やすか' },
      { id: 'transfer', label: '二人が移ると、地域の雇用は二人増えるか' },
      { id: 'shared-time', label: '同僚の交代にかかる費用を見積もる' },
      { id: 'section-3', label: '既存制度の協定・一括改正・新給付を比べる' },
      { id: 'section-4', label: '福祉的就労、雇用、収入と生活の移行を考える' },
      { id: 'section-5', label: '誰がどの費用を負担し、何を契約するかを調べる' },
      { id: 'section-6', label: '今後の課題と評価の方法を読む' },
      { id: 'section-7', label: '国と地方の権限、人員と財源を考える' },
    ],
    companion: '技術別冊（2026年11月12日版）',
    companionNote: '11月12日閲覧版に対応する制度・費用・評価の詳論と設計例です。',
    archiveNote: '本編v21・全12章。旧章番号を引用・照合するときに参照できます。',
  },
} as const;

export type BookSlug = keyof typeof currentBookEditions;
export type BookSection = {
  id: string;
  title: string;
  html: string;
};
export type BookPlate = {
  section: string;
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  after?: number;
};

export function bookEditionLabel(illustrated: boolean) {
  return currentEditionDate + (illustrated ? '改訂・図解版' : '改訂');
}

export function isBookSlug(slug: string): slug is BookSlug {
  return slug === 'textbook' || slug === 'policy';
}
