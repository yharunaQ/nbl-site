import { IllustratedLinks } from './IllustratedLinks';
import { employmentTasks, type EmploymentTask } from './employmentTasks';
// Keep the same three destinations in both places. The second link follows the
// reason for visiting: prepare something today, or browse the full collection.
const tools = [
  {
    key: 'ask',
    action: '相談で頼みたいことを一通にする',
    title: '相談事例',
    audience: '働く人と相談相手に',
    art: 'entrance',
    side: 'right',
    scene:
      '書店員の「水曜の休み、もういいです」。同僚に気兼ねしているのか、仕入れる本を選ぶ会議に戻りたいのか。',
    use: '休みの相談、応募の前、家族の送迎。場面を選び、同じ一言から始まる二通りの会話を読み比べます。',
    browse: '立場や言葉から30事例を探す',
    index: '/case-readings#case-browser',
  },
  {
    key: 'work',
    action: '早く帰る日の分担を試算する',
    title: '仕事設計ガイド',
    audience: '仕事を任せる職場に',
    art: 'shop',
    side: 'left',
    scene:
      '店長が休みの日も、常連の注文を受けたい。共通の手順と、一人ひとりの得意を生かす働き方を組み合わせます。',
    use: '仕事の分け方、教え方、評価の仕方。人の持ち味を生かし、事業にも役立つ工夫を選んで、職場で試す案を作ります。',
    browse: '10の設計図から選ぶ',
    index: '/work-design-views-guide#guide-browser',
  },
  {
    key: 'support',
    action: '来週の訪問の人員と費用を確かめる',
    title: '支援者・機関チェックリスト',
    audience: '支援者と管理者に',
    art: 'visit',
    side: 'right',
    scene:
      '水曜の面接には、担当者が休みを振り替えて同行しました。次は誰が、勤務時間内に行けますか。',
    use: '本人が望んだ日に支援は届いたか。実際の一件と次の勤務表を照らし合わせ、担当や代わりの人、時間と費用を点検します。',
    browse: '8テーマの解説を読む',
    index: '/materials/support',
  },
] as const satisfies ReadonlyArray<{
  key: EmploymentTask;
  action: string;
  title: string;
  audience: string;
  art: string;
  side: 'left' | 'right';
  scene: string;
  use: string;
  browse: string;
  index: string;
}>;

export default function PracticeTools({ library = false }: { library?: boolean }) {
  return (
    <IllustratedLinks
      lazy={library}
      write={!library}
      items={tools.map((tool) => ({
        id: 'tool-' + tool.key,
        title: tool.title,
        label: tool.audience,
        art: '/editions/2026-12-22/primer/' + tool.art + '.jpg',
        side: tool.side,
        description: library ? tool.use : tool.scene,
        href: employmentTasks[tool.key].reference,
        more: library ? tool.browse : tool.action,
        moreHref: library ? tool.index : employmentTasks[tool.key].href,
      }))}
    />
  );
}
