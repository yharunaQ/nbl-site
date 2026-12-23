import { dispatches, creditStories, creditTitle } from './employmentDispatches';
import { selectedEdition, featureStories } from './selectedEdition';
import { reportEdition, reportUrl } from './reportEdition';
// Build public search cards on the server. Song files also have editorial and
// local source fields. Only explicitly selected public text enters page props.
import { getPublicSongs } from '@/lib/songs';
import { winterSearchSongs } from './winterSearchSongs';
import { nblVirtualNewsArticles } from './nblVirtualNews';
import { listReportSearchCards } from '@/components/axiom/AxiomNextNblPublicCandidateSiteSurface';

export type SearchWork = {
  id: string;
  title: string;
  href: string;
  summary: string;
  searchable: string;
  kind:
    | '架空ニュース'
    | '音楽'
    | 'NBLレポート'
    | '図解テキスト'
    | '実践テキスト'
    | '総合政策案'
    | '研究抄録'
    | '辞典'
    | '図解'
    | '4コマ'
    | '創作対話・第1弾'
    | '創作講演・第1弾'
    | '創作講演・第2弾';
};

export async function getPublicWorkSearchProps(): Promise<{ props: { works: SearchWork[] } }> {
  const songs = await getPublicSongs();
  return {
    props: {
      works: [
        ...(selectedEdition
          ? reportEdition.map(
              (a): SearchWork => ({
                id: 'report-' + a.id,
                title: a.title,
                kind: 'NBLレポート',
                href: reportUrl(a.id),
                summary: a.summary,
                searchable: [
                  a.label,
                  a.label.startsWith('例題') ? 'ゲーム理論 研究のフロンティア' : '',
                  ...a.parts.map((p) => p[0]),
                ].join(' '),
              }),
            )
          : listReportSearchCards()),
        ...winterSearchSongs.map(
          (song): SearchWork => ({
            id: 'winter-song-' + song.no,
            kind: '音楽',
            title:
              song.title +
              (song.no === 17
                ? '（LUMI・特別公演）'
                : song.no === 26
                  ? '（全員・ラストアンコール）'
                  : ''),
            href: '/editions/winter/venue/index.html#t' + song.no,
            summary: song.summary,
            searchable: song.keywords + ' 第2弾 冬 クリスマス シンギュラリティ前夜 フェス 音楽',
          }),
        ),
        ...nblVirtualNewsArticles
          .filter((a) => !selectedEdition || featureStories.includes(a.slug))
          .map(
            (item): SearchWork => ({
              id: 'fiction-' + item.slug,
              kind: '架空ニュース',
              title: item.title,
              href: item.path,
              summary: item.dek,
              searchable: [
                item.subtitle,
                item.issueLabel,
                selectedEdition
                  ? [
                      ...item.articleSections.map((section) => section.heading),
                      ...creditStories
                        .filter(([figure]) => dispatches[item.slug]?.figure === figure)
                        .map(([, action, result]) => [creditTitle, action, result].join(' ')),
                    ].join(' ')
                  : '',
                '未来 新聞 創作 バーチャルニュース',
              ].join(' '),
            }),
          ),
        ...songs.map(
          (song): SearchWork => ({
            id: 'song-' + song.slug,
            kind: '音楽',
            title: song.title,
            href: '/resources/songs/' + song.slug,
            summary: song.catchphrase || song.campaignTitle,
            searchable: song.campaignTitle + ' 春 音楽 歌詞 第1弾 フェス',
          }),
        ),
      ],
    },
  };
}
