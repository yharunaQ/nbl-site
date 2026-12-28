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
    | '連載'
    | '絵物語'
    | '調査ノート'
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

const winterReadings: SearchWork[] = [
  {
    "id": "whose-work-index",
    "href": "/editions/whose-work/work/index.html",
    "title": "「仕事ができる」って、何だろう",
    "summary": "働く難しさは、本人だけを見て分かるか。障害者雇用と就労支援の三十年を、研究者の視点からたどる春名由一郎の連載。",
    "kind": "連載",
    "searchable": "仕事ができる 障害者雇用 就労支援 職業リハビリテーション 春名由一郎"
  },
  {
    "id": "whose-work-1",
    "href": "/editions/whose-work/work/1.html",
    "title": "第1回　店長も、仕事を覚えた ｜ 障害者雇用率に映らない、ジョブコーチの仕事",
    "summary": "品出しでつまずいたのは新人。ジョブコーチの助言で仕事を覚えたのは、教える側でもあった。就労困難性をどう捉えるか。",
    "kind": "連載",
    "searchable": "就労困難性 障害者雇用率 品出し 仕事の教え方 仕事ができない ジョブコーチ"
  },
  {
    "id": "whose-work-2",
    "href": "/editions/whose-work/work/2.html",
    "title": "第2回　「その他庶務」に電話は入りますか ｜ 障害者就労支援士の試験で、何を問うか",
    "summary": "福祉の支援者とハローワークの職員が同じ相談に答えたら。障害者就労支援士、米国の資格、二つの窓口に必要な専門性を考える。",
    "kind": "連載",
    "searchable": "就労支援者の専門性 障害者就労支援士 技能検定 ハローワーク CESP CRC 基礎的研修"
  },
  {
    "id": "whose-work-3",
    "href": "/editions/whose-work/work/3.html",
    "title": "第3回　診察室で求人票を開く日 ｜ ジョブコーチとIPSは、なぜ別々に育ったのか",
    "summary": "働けると分かってから仕事を探すのか。ジョブコーチとIPS、ハローワークのチーム支援と医療連携から考える。",
    "kind": "連載",
    "searchable": "職業準備性モデル 援助付き就業モデル IPS ジョブコーチ 精神障害 治療と仕事の両立 医療連携"
  },
  {
    "id": "whose-work-4",
    "href": "/editions/whose-work/work/4.html",
    "title": "第4回　166人増えたら、何を変えるか ｜ 就職後の支援を、採用前に約束できるか",
    "summary": "障害者就業・生活支援センターの増員案を機に、採用前から本人と企業に就職後の支援を約束する仕組みを考える。",
    "kind": "連載",
    "searchable": "障害者就業・生活支援センター 166人 増員 職場定着 就職前後 本人と企業への一体的支援 雇用と福祉"
  },
  {
    "id": "whose-work-5",
    "href": "/editions/whose-work/work/5.html",
    "title": "第5回　二十人目は、駅前で働きたい ｜ 「本人の希望どおり」なら、選べたと言えるか",
    "summary": "支援者と探した仕事を本人が断ったとき、何が成果として残るか。本人中心の就労支援と、専門職としてのやりがいを考える。",
    "kind": "連載",
    "searchable": "本人中心の就労支援 選び直す やりがい 専門職 誇り 就労継続支援Ｂ型 B型 福祉的就労 一般雇用 フォーラム"
  },
  {
    "id": "whose-work-training",
    "href": "/editions/whose-work/work/training.html",
    "title": "「ハローワークに相談する」で、何点ですか",
    "summary": "ハローワーク内部の人材育成、基礎的研修、技能検定の議論をたどる。",
    "kind": "調査ノート",
    "searchable": "ハローワーク 研修 専門性 人材育成 技能検定 CESP"
  },
  {
    "id": "whose-work-ips",
    "href": "/editions/whose-work/work/ips.html",
    "title": "全47労働局に広がった先で、何が残ったか",
    "summary": "精神科医療とハローワークの連携モデル事業の経過を検討する。",
    "kind": "調査ノート",
    "searchable": "精神科 医療機関 医療連携 モデル事業 IPS 支援終了者"
  },
  {
    "id": "whose-work-team",
    "href": "/editions/whose-work/work/team.html",
    "title": "チームは、いつできるのか",
    "summary": "障害者向けチーム支援の発足から医療との連携、統合後の制度までをたどる。",
    "kind": "調査ノート",
    "searchable": "チーム支援 ハローワーク 制度史 就職前 就職後"
  },
  {
    "id": "whose-work-future-index",
    "href": "/editions/whose-work/future/index.html",
    "title": "赤い椅子と、二つの未来 ｜ Next Being",
    "summary": "AIが私にぴったりの赤い椅子を作ってくれた。街の未来を決める会議にも、私の席はあるだろうか。金曜の２時間から始まる、二つの未来の物語。",
    "kind": "絵物語",
    "searchable": "Next Being 赤い椅子と二つの未来 シンギュラリティ 超知能 AI カーツワイル 金曜の２時間 2036 仕事をつくる 劇場 2045 2053"
  },
  {
    "id": "whose-work-themes",
    "kind": "連載",
    "title": "「仕事ができる」って、何だろう ｜ テーマ別目次と出典",
    "summary": "第４回の政策提言と第５回のやりがいの調査にも、直接進めます。",
    "href": "/editions/whose-work/work/themes.html",
    "searchable": "連載の目次 ５つのテーマ 研究の出典 補足 仕事と支援 就労支援の専門職"
  }
];

export async function getPublicWorkSearchProps(): Promise<{ props: { works: SearchWork[] } }> {
  const songs = await getPublicSongs();
  return {
    props: {
      works: [
        ...winterReadings,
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
