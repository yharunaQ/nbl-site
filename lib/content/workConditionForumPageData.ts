// Build-time article loading stays outside the browser UI module.
import { forumReadings } from './forumReadings';
import { selectedEdition } from './selectedEdition';
import type { GetStaticPaths, GetStaticProps } from 'next';
import {
  getWorkConditionForumPresentationById,
  workConditionForumArticleFileName,
  workConditionForumPresentations,
} from '@/lib/falconLab/workConditionForum';
import {
  parseStructuredArticleMarkdown,
  type WorkConditionForumTextPageProps,
} from '@/components/workConditionForum/TextPage';

// Only the short labels change here. Keep the source explanations alongside them.
const conditionHeadings: Record<string, string> = {
  仕事条件語: '仕事の条件を表す言葉',
  本人便益: '本人にとっての変化',
  連絡トリガー: '連絡する目安',
  見直しリズム: '見直す時期',
  更新リズム: '記録を更新する時期',
  利用境界: '記録を使える範囲',
  強みの信号: '得意なことに気づく手がかり',
  根拠スパン: '根拠になった発言や記録',
  候補出力: 'AIが挙げた案',
  未確認文脈: 'まだ確かめていない事情',
  反証仮説: '別の説明の可能性',
  レビュー担当: '確認する人',
  最終的な人間判断: '人が決めること',
  相談アクセス: '相談のしやすさ',
  レビュー循環: '結果を次の見直しに生かす方法',
  証拠状態: '根拠の確かさ',
  役割明確性: '役割が明確か',
  職場での確認問い: '職場で確かめること',
  フィードバックループ: '現場の声を制度に返す方法',
  政策語: '政策で使われる言葉',
  役割価値: 'その仕事が役に立つ場面',
  確認境界: '別途確認する範囲',
};
export const getStaticPaths: GetStaticPaths = () => {
  return {
    paths: workConditionForumPresentations.map((presentation) => ({
      params: { id: presentation.id },
    })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<WorkConditionForumTextPageProps> = async (context) => {
  const id = String(context.params?.id ?? '');
  const presentation = getWorkConditionForumPresentationById(id);

  if (!presentation) {
    return { notFound: true };
  }

  const [{ readFile }, path] = await Promise.all([import('node:fs/promises'), import('node:path')]);
  const articlePath = path.join(
    process.cwd(),
    'docs',
    'nbl-workspace',
    'work-condition-forum',
    'structured-articles',
    workConditionForumArticleFileName(presentation),
  );
  const markdown = await readFile(articlePath, 'utf8');

  const article = parseStructuredArticleMarkdown(markdown);
  const reading = selectedEdition && forumReadings[id];
  if (reading) {
    // Retain the work-specific checklist. The new questions follow the same three roles.
    // Fail visibly if the source changes shape, rather than silently dropping them.
    const lists = article.sections
      .flatMap((section) => section.blocks)
      .filter((block) => block.type === 'list');
    const conditions = lists.find((block) => block.items.length >= 7);
    const questions = lists.find(
      (block) =>
        block.items.length === 3 && block.items.every((item) => /^[^：:]+[：:]/.test(item)),
    );
    if (!conditions || !questions) throw new Error('Review the presentation sections for ' + id);
    const items = conditions.items.map((item) =>
      item.replace(/^([^：]+)：/, (prefix, term) =>
        conditionHeadings[term] ? conditionHeadings[term] + '：' : prefix,
      ),
    );
    article.sections = [
      {
        heading: reading.question,
        blocks: [
          { type: 'paragraph', text: reading.discussion },
          { type: 'paragraph', text: reading.test },
        ],
      },
      { heading: '検討した' + conditions.items.length + '項目', blocks: [{ type: 'list', items }] },
      { heading: '会場への問い', blocks: [{ type: 'list', items: reading.audience }] },
    ];
  }
  return { props: { presentation, article } };
};
