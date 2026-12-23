import { employmentDictionary } from '@/lib/axiom/nblEmploymentDictionary';
import {
  buildAxiomToolkitInfographicShareItems,
  listedToolkitImage,
} from '@/components/axiom/AxiomNextNblPublicCandidateSiteSurface';
import { forumReadings } from './forumReadings';
import { selectedEdition } from './selectedEdition';
import { policyDecisions } from './policyDecisions';
// Published titles and reader introductions only. Do not send the underlying
// HTML, working notes, presenter metadata or restricted research to search.
import guide from '@/content/materials/editions/guide.json';
import textbook from '@/content/materials/editions/textbook.json';
import policy from '@/content/materials/editions/policy.json';
import research from '@/content/materials/research.json';
import { workConditionForumPresentations } from '@/lib/falconLab/workConditionForum';
import { seminarList } from '@/lib/workChoiceForumSeminars';
import { firstForumReadings, secondForumReadings } from '@/lib/materials/textbookReadings';
import type { ReadingIndex } from './searchReadingIndex';
import { getPublicWorkSearchProps } from './siteSearchWorks';

const text = (raw: string) =>
  raw
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .trim();

function chapters(entries: { id: string; title: string; html: string }[]): ReadingIndex['lesson'] {
  return entries.flatMap(({ id, title, html }): ReadingIndex['lesson'] => {
    if (id === 'revision' && title.includes('改訂記録')) return [];
    const children = Array.from(
      html.matchAll(/<h[23] id="([a-z0-9-]+)"[^>]*>(.*?)<\/h[23]>/g),
      ([, anchor, label]): [string, string, string] => [anchor, text(label), title],
    );
    const lead = html.match(/^<p><strong>(.*?)<\/strong><\/p>/)?.[1];
    return [
      [
        id,
        title,
        lead
          ? text(lead)
          : children
              .map((item) => item[1])
              .slice(0, 2)
              .join(' ／ ') || '本文と関連資料を読む',
      ],
      ...children,
    ];
  });
}

const guideTerms: Record<number, string> = {
  11: '弱視・全盲',
  12: '難聴・補聴器',
  14: '構音障害',
  15: '車いす・義手',
  16: '慢性疼痛',
  17: '心不全・ペースメーカー',
  18: '呼吸器',
  19: '血液透析・腹膜透析',
  20: 'ストーマ・自己導尿',
  22: 'HIV',
  25: '発達障害・感覚過敏',
  26: 'ADHD・学習障害',
  28: '双極性障害',
  32: 'クローン病',
  33: '多発性硬化症',
  34: '糖尿病',
};

export async function getCandidateSearchProps() {
  const { props } = await getPublicWorkSearchProps();
  const readings: ReadingIndex = {
    guide: guide
      .filter((p) => p.no >= 5 && p.no <= 60)
      .map((p) => ['p' + p.no, p.title, (guideTerms[p.no] ?? p.group) + '　' + p.lead]),
    lesson: chapters(textbook),
    proposal: selectedEdition ? policyDecisions : chapters(policy),
    abstract: research.entries.map(({ id, title, subtitle, html }) => {
      const question = html.match(/<h2[^>]*>問い<\/h2><p>(.*?)<\/p>/)?.[1];
      return [id, title, selectedEdition && question ? text(question) : subtitle];
    }),
    first: workConditionForumPresentations.map(({ id, title }) =>
      selectedEdition
        ? [id, forumReadings[id].question, title + '　' + forumReadings[id].lead]
        : [id, title, firstForumReadings[id]?.[1] ?? '講演を読む'],
    ),
    second: seminarList.map(({ id, title }) => [
      id,
      title,
      secondForumReadings[id]?.[1] ?? '講演を読む',
    ]),
  };
  if (selectedEdition) {
    readings.terms = employmentDictionary.map(({ term, meaning }) => [term, meaning]);
    readings.pictures = buildAxiomToolkitInfographicShareItems()
      .filter((item) => listedToolkitImage(item.imageSrc.split('/').pop()!))
      .map((item) => [item.id, item.title, item.description, item.imageAlt.includes('4コマ')]);
  }
  return { props: { ...props, readings } };
}
