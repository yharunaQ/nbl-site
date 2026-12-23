import type { SearchWork } from './siteSearchWorks';

// Serialize a chapter, abstract or lecture once. Paths and genre labels belong
// to the collection and need not travel with every row of the static index.
export const collections = {
  guide: ['図解テキスト', '/materials/guide#'],
  lesson: ['実践テキスト', '/materials/textbook#'],
  proposal: ['総合政策案', '/materials/policy#'],
  abstract: ['研究抄録', '/materials/research/'],
  first: ['創作講演・第1弾', '/events/work-condition-forum/text/'],
  second: ['創作講演・第2弾', '/events/work-choice-forum/lecture/'],
} as const;
export type ReadingIndex = Record<keyof typeof collections, [string, string, string][]> & {
  terms?: [term: string, meaning: string][];
  pictures?: [id: string, title: string, description: string, comic: boolean][];
};
export function searchReadings(index: ReadingIndex): SearchWork[] {
  const sections = (Object.keys(collections) as (keyof typeof collections)[]).flatMap((key) => {
    const [kind, prefix] = collections[key];
    return index[key].map(([id, title, summary]) => ({
      id: key + '-' + id,
      kind,
      title,
      summary,
      href: prefix + id,
      searchable:
        (id.startsWith('NBL-RK-') ? id + ' 抄録' + Number(id.slice(-4)) : '') +
        (key === 'first'
          ? ' フォーラム第1弾 ' + id + (id === 'VF-02' ? ' 支援機器' : '')
          : key === 'second'
            ? ' フォーラム第2弾'
            : ''),
    }));
  });
  const terms = (index.terms ?? []).map(
    ([title, summary]): SearchWork => ({
      id: 'term-' + title,
      kind: '辞典',
      title,
      summary,
      href: '/employment-dictionary#term-' + encodeURIComponent(title),
      searchable: '悪魔の辞典 用語集',
    }),
  );
  const pictures = (index.pictures ?? []).map(
    ([id, title, summary, comic]): SearchWork => ({
      id: 'picture-' + id,
      title,
      summary,
      kind: comic ? '4コマ' : '図解',
      href: '/toolkit-studio?image=' + encodeURIComponent(id) + '#toolkit-selected-infographic-library',
      searchable: [
        comic ? 'マンガ 4コマ' : '図解',
        id.startsWith('ibd-') ? 'IBD 炎症性腸疾患' : id.startsWith('collagen-') ? '膠原病' : '',
      ].join(' '),
    }),
  );
  return [...sections, ...terms, ...pictures];
}
