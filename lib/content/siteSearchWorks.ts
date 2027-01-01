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

const memoirReadings: SearchWork[] = [
  {
    "id": "nanbyo-index",
    "kind": "連載",
    "href": "/editions/nanbyo/index.html",
    "title": "難病と雇用率、ここからが本番だ",
    "summary": "通院の日は遅番にした。治療が続き、仕事も順調だ。この人には支援が要るだろうか。春名由一郎が、難病の就労支援と雇用率をめぐる三十年をたどる。全15回と冊子PDF。",
    "searchable": "春名由一郎 手記 手帳なし 難病患者 障害者雇用率 雇用率算入 冊子 PDF ダウンロード 研究者の手記 難病と仕事 三十年"
  },
  {
    "id": "nanbyo-00",
    "kind": "連載",
    "href": "/editions/nanbyo/00.html",
    "title": "「軽症」の二文字で、逆戻り？｜春名由一郎の手記 序",
    "summary": "治療の効果で「軽症」を保てる人がいる。十三年前の難病対策委員会で交わされた言葉と、2026年12月の雇用率算入案を読み合わせる。",
    "searchable": "春名由一郎 手記 逆戻り 軽症 難病対策委員会 序文"
  },
  {
    "id": "nanbyo-01",
    "kind": "連載",
    "href": "/editions/nanbyo/01.html",
    "title": "誰でも一緒、で終わりますか｜春名由一郎の手記 第1回",
    "summary": "誰にでも起こることは、障害にならないか",
    "searchable": "春名由一郎 手記 障害者手帳 疲労 難病 手帳なし 見えない障害"
  },
  {
    "id": "nanbyo-02",
    "kind": "連載",
    "href": "/editions/nanbyo/02.html",
    "title": "百の仕事と、たった一つの仕事｜春名由一郎の手記 第2回",
    "summary": "職業選択の幅と、働く人の参加をどう測るか",
    "searchable": "春名由一郎 手記 適職 職業選択 ICF 参加 本人の希望"
  },
  {
    "id": "nanbyo-03",
    "kind": "連載",
    "href": "/editions/nanbyo/03.html",
    "title": "治療のおかげで働ける。その逆は？｜春名由一郎の手記 第3回",
    "summary": "仕事の調整で、治療を続ける条件はどう変わるか",
    "searchable": "春名由一郎 手記 治療と仕事の両立 医療連携 難病患者就職サポーター"
  },
  {
    "id": "nanbyo-04",
    "kind": "連載",
    "href": "/editions/nanbyo/04.html",
    "title": "雇ったことがないと、雇えない｜春名由一郎の手記 第4回",
    "summary": "雇用率に数えられない間に、何が進んだか",
    "searchable": "春名由一郎 手記 雇用管理 マニュアル モデル事業 雇用経験"
  },
  {
    "id": "nanbyo-05",
    "kind": "連載",
    "href": "/editions/nanbyo/05.html",
    "title": "雇用率は、もう古い？｜春名由一郎の手記 第5回",
    "summary": "差別を禁じたら、雇用率の役目は終わるか",
    "searchable": "春名由一郎 手記 雇用義務 差別禁止 合理的配慮 積極的差別是正措置"
  },
  {
    "id": "nanbyo-06",
    "kind": "連載",
    "href": "/editions/nanbyo/06.html",
    "title": "先に「オープン」にするのは誰か｜春名由一郎の手記 第6回",
    "summary": "病名を話す前に、会社が示せることは何か。雇用率のための自己申告と配慮の相談を考える。",
    "searchable": "春名由一郎 手記 自己開示 病名を伝える オープン クローズ 難病 自己申告 採用"
  },
  {
    "id": "nanbyo-07",
    "kind": "連載",
    "href": "/editions/nanbyo/07.html",
    "title": "「同等」とは、何と何が同じなのか｜春名由一郎の手記 第7回",
    "summary": "退職予防に使える認定とは。ドイツとフランスの現地調査から、職を得るときと失いそうなときを考える。",
    "searchable": "春名由一郎 手記 退職予防 離職防止 ドイツ フランス 同等認定 雇用継続 在職中"
  },
  {
    "id": "nanbyo-08",
    "kind": "連載",
    "href": "/editions/nanbyo/08.html",
    "title": "薬が効く。配慮が効く。何が違う？｜春名由一郎の手記 第8回",
    "summary": "困らずに済んでいる人の何が変わったのか",
    "searchable": "春名由一郎 手記 薬 合理的配慮 ADA 治療の効果"
  },
  {
    "id": "nanbyo-09",
    "kind": "連載",
    "href": "/editions/nanbyo/09.html",
    "title": "来年も、この仕事を引き受けられるか｜春名由一郎の手記 第9回",
    "summary": "症状に波があっても、長く続く困難とは何か",
    "searchable": "春名由一郎 手記 体調の波 症状の変動 病気の進行 先の見えにくさ"
  },
  {
    "id": "nanbyo-10",
    "kind": "連載",
    "href": "/editions/nanbyo/10.html",
    "title": "私が「四つ目の手帳」を考えたわけ｜春名由一郎の手記 第10回",
    "summary": "医療受給者証で、仕事上の支障を見分けられるか",
    "searchable": "春名由一郎 手記 難病手帳 登録者証 受給者証 軽症 No.172"
  },
  {
    "id": "nanbyo-11",
    "kind": "連載",
    "href": "/editions/nanbyo/11.html",
    "title": "疲れやすさを聞いてもらえる人は誰か｜春名由一郎の手記 第11回",
    "summary": "「軽症高額」に該当する人は、雇用率の対象人数を試算するときにどう扱われたか。",
    "searchable": "春名由一郎 手記 軽症高額該当者 軽症高額 医療費助成 重症度基準 推計 87.1％ No.172"
  },
  {
    "id": "nanbyo-12",
    "kind": "連載",
    "href": "/editions/nanbyo/12.html",
    "title": "国の資料で、とんちを三つ｜春名由一郎の手記 第12回",
    "summary": "筋の通る説明をつなぐと、なぜ話がかみ合わないのか",
    "searchable": "春名由一郎 手記 一般的な職場 重み付け 就労困難性"
  },
  {
    "id": "nanbyo-13",
    "kind": "連載",
    "href": "/editions/nanbyo/13.html",
    "title": "判定が届く前に、求人が消えたら｜春名由一郎の手記 第13回",
    "summary": "個別認定の手続そのものが生む不利益をどう防ぐか",
    "searchable": "春名由一郎 手記 個別判定 認定待ち 就職活動 手続 申請 英国 WCA"
  },
  {
    "id": "nanbyo-14",
    "kind": "連載",
    "href": "/editions/nanbyo/14.html",
    "title": "個別評価の出番は、ここだ｜春名由一郎の手記 第14回",
    "summary": "職場を整えても残る企業負担をどう補うか。ドイツとフランスの制度を手がかりに考える。",
    "searchable": "春名由一郎 手記 企業負担 雇用負担 補償 助成金 精神障害 雇用管理 独仏 フランス"
  },
  {
    "id": "nanbyo-15",
    "kind": "連載",
    "href": "/editions/nanbyo/15.html",
    "title": "十三年前の一文に、続きを書く｜春名由一郎の手記 第15回",
    "summary": "就労困難性が一人ずつ違うのに、なぜ雇用率の対象を広くできるのか",
    "searchable": "春名由一郎 手記 制度改革 就職 就業継続 就労困難性 個別評価 職業リハビリテーション"
  },
  {
    "id": "nanbyo-16",
    "kind": "連載",
    "href": "/editions/nanbyo/16.html",
    "title": "「軽症」の人にも、仕事の話を聞くか｜春名由一郎の手記 別紙",
    "summary": "「軽症」の人にも仕事の話を聞くか。会議で認定の条件を考えるための問いを一枚にまとめた。",
    "searchable": "春名由一郎 手記 議論のための一枚 別紙 退職予防 採用 支援"
  }
];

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
        ...memoirReadings,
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
