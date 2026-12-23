// A reader may start at any of these decisions. A path is not a sequence of required steps.
export const pathGroups = [
  { id: 'practice', title: '仕事を選ぶ', subtitle: '選ばなかったのか、選ぶ前に道が閉じたのか。' },
  { id: 'knowledge', title: '支援を届ける', subtitle: '約束した日に、誰がどこで動けるか。' },
  { id: 'culture', title: '仕事と利益を分ける', subtitle: 'やり方が変わった後も、誰の仕事と発言が残るか。' },
] as const;

export type ReadingPath = {
  id: string;
  group: (typeof pathGroups)[number]['id'];
  title: string;
  contrast: string;
  links: [string, string, string][];
};
const consult = (id: string) => '/case-readings?case=' + id + '#case-detail';
const guide = (id: string) => '/work-design-views-guide?system=WDG2-' + id + '#guide-detail';
const support = (id: string) => '/support-organization-checklist?theme=' + id + '&view=organization#support-workbench';
const lesson = (id: string) => '/materials/textbook#textbook-section-' + id;
const policy = (id: string) => '/materials/policy#' + id;
const evidence = (id: string) => '/materials/research/' + id;
const song = (no: number) => '/editions/winter/venue/index.html#t' + no;

// A link back to the same question from each practice tool. The topic is public.
// Do not append entered text, current answers or a consultation identifier.
const topicsByEntry: Record<string, string> = {
  'attendance-before-applying': 'apply', 'job-condition-placement-comparison': 'apply',
  'health-time-and-morning-variation': 'stay', 'coworker-burden-redesign': 'relief',
  'accommodation-exit-risk': 'objection', 'no-consultation-low-signal': 'silence',
  'person-controlled-coordination': 'voice', 'role-evaluation-growth': 'credit',
  'WDG2-01': 'silence', 'WDG2-02': 'stay', 'WDG2-03': 'credit', 'WDG2-04': 'relief',
  'WDG2-05': 'silence', 'WDG2-06': 'apply', 'WDG2-07': 'coverage',
  'WDG2-08': 'coverage', 'WDG2-09': 'credit', 'WDG2-10': 'order',
  choice: 'voice', work: 'apply', employer: 'order', adjustment: 'relief',
  continuity: 'objection', life: 'stay', network: 'coverage', learning: 'credit',
};
export function relatedScene(entry: string) {
  return readingPaths.find(scene => scene.id === topicsByEntry[entry]);
}

export const readingPaths: ReadingPath[] = [
  {
    id: 'apply', group: 'practice', title: '返事を待つと、応募が締め切られる',
    contrast: '応募は正午まで。帰りの介助の返事は夕方。介助が未定でも応募できると分かれば、先に応募するか、返事を聞いて決めるかを本人が選べます。後者なら、誰が回答を早められるでしょう。',
    links: [
      ['相談事例', '撮影の仕事を見てから決めたい', consult('attendance-before-applying')],
      ['実例', '松江で、出勤初日に介助が届くまで', '/first-day-assistance'],
      ['依頼文をつくる', '応募を決める前に、条件だけ聞いてほしい', '/ask-for-work'],
      ['政策案', '締切までに返すことと、後で決められること', policy('deadline')],
      ['研究抄録', '最初の面談より前に待った時間', evidence('NBL-RK-0110')],
    ],
  },
  {
    id: 'stay', group: 'practice', title: '通院が増えた。今の仕事を続けたい',
    contrast: '通院日は交代してくれても、翌朝までに同じ量を一人で仕上げるなら、休めるでしょうか。勤務の調整を頼む相手と、病気のことを伝えたい相手は、別に選べます。',
    links: [
      ['相談事例', '通院の後や午前中に体調が変わる', consult('health-time-and-morning-variation')],
      ['職場で', '時間を短くした日の仕事量を見直す', guide('04')],
      ['難病と仕事', '職場に伝える前に考えたいこと', '/employment-rare-disease#workplace'],
      ['図解テキスト', '透析に通う日に、どの仕事を引き継ぐか', '/materials/guide#p19'],
      ['12月の特集', '在職中の人と個別認定をめぐる議論', '/december-brief'],
    ],
  },
  {
    id: 'silence', group: 'practice', title: '相談がない。困っていないのだろうか',
    contrast: '今のままでよい人も、受付が閉まる時刻まで働いている人も、相談件数には現れません。もう一度事情を尋ねる前に、勤務後でも申し込めるかを自分たちで確かめられます。',
    links: [
      ['相談事例', '本人から声がないときの関わり方', consult('no-consultation-low-signal')],
      ['支援機関で', '希望を聞ける機会があるかを点検する', support('choice')],
      ['NBLレポート', '相談が半分に減った。窓口を半分にしてよいか', '/articles-social-questions?article=after-hiring-blank#full-article-reader'],
      ['政策案', '別の仕事が決まっても失った機会は残る', policy('lost-options')],
      ['研究抄録集', '件数を比べる前に確かめること', evidence('reading-guide#before-the-count')],
    ],
  },
  {
    id: 'relief', group: 'knowledge', title: '休めた人と、休めなかった同僚がいる',
    contrast: '受付を代わった同僚が、休憩中も電話を受けていました。応援の人数を増やす前に、注文を受ける時間を動かせるか。動かせない仕事なら、誰の勤務を確保するか。',
    links: [
      ['短編', '書店で発注し、水曜の二人の返事を聞く', '/bookshop'],
      ['音楽フェス', '20　お互いさま、何名さま？', song(20)],
      ['相談事例', '配慮に賛成でも、穴埋めが続く', consult('coworker-burden-redesign')],
      ['職場で', '交代する人の仕事と費用を決める', guide('08')],
      ['分担を試す', '早く帰る日、残る仕事はあと何分か', '/plan-work'],
    ],
  },
  {
    id: 'coverage', group: 'knowledge', title: '二つの訪問に、同じ人が代行で入っている',
    contrast: '同じ事業所の相談を二度数えても、支援先は増えません。一方、同じ事業所から二つの依頼が同時に来れば、一人では足りないことがあります。数えるのは職場か、仕事か、勤務できる人か。',
    links: [
      ['支援機関で', '他機関と分担した日の勤務を確かめる', support('network')],
      ['研究抄録集', '復職支援の103事業所と配慮の201事業所は足せるか', evidence('reading-guide#overlapping-evidence')],
      ['勤務を試す', '来週の訪問を引き受けられるか', '/plan-support'],
      ['政策案', '1,200万円の見積りを勤務表に戻してみる', policy('reserve')],
      ['会議で', '様式4　今の支援を保ちながら予算を組み直す', '/practice-workbook?form=book4#workbook-form'],
    ],
  },
  {
    id: 'objection', group: 'knowledge', title: '支援先に異議を伝えたら、明日の同行は？',
    contrast: '話を聞く窓口を別にしても、翌朝の支援が途切れる心配は残ります。本人が今の担当を希望する場合と、担当を替えたい場合。誰ならどちらの希望も聞けるでしょう。',
    links: [
      ['相談事例', '職場で配慮を相談した後、仕事が減った', consult('accommodation-exit-risk')],
      ['支援機関で', '職場や担当が替わるときに支援をつなぐ', support('continuity')],
      ['実践テキスト', '11.5　「また相談に来ていい」と「戻れる」', lesson('11-5')],
      ['創作講演', '支援を失う心配なく声を上げるには', '/events/work-choice-forum/lecture/drafting-4'],
      ['政策案', '異議を調べる人と同行を手配する人', policy('appeal')],
    ],
  },
  {
    id: 'credit', group: 'culture', title: '手順を改善したら、評価される件数が減った',
    contrast: '返品の原因を見つけた人ほど、返品処理の件数で評価すると不利になります。注文自体が減った可能性も確かめた上で、予防や教える仕事を誰の実績として残しますか。',
    links: [
      ['短編', '傷に気づいた人は、次の会議に呼ばれるか', '/edition-inspection'],
      ['職場で', '役割と評価を組み直す', guide('09')],
      ['架空の新聞', 'その仕事、誰の成績になりましたか', '/virtual-news#credit'],
      ['担当表の記入例', '同僚に教えた20分を、どう評価するか', '/edition-ict#shift-example'],
      ['実践テキスト', '8.5　作業を減らした人を、どう評価するか', lesson('8-5')],
      ['現場の記録', '仕事の幅が広がった後、処遇はどう変わったか', '/virtual-news/reality#mp-agro-warehouse-job-and-pay'],
    ],
  },
  {
    id: 'order', group: 'culture', title: '試作が売れた。来月も収入になるか',
    contrast: '一度の注文が仕事になることと、その仕事で毎月暮らせることには隔たりがあります。発注を分ければ参加できるのか。調整にかかる時間を引いた後、誰の手元にいくら残るのか。',
    links: [
      ['架空ニュース', '印刷会社に届いた二度目の注文', '/toolkit-studio/virtual-news/print-shop-route-check'],
      ['現場の記録', '香川で動いた受託単価と、確認できない個人の賃金', '/virtual-news/reality#kagawa-shared-orders-business-support'],
      ['創作講演', '一度の包装改善にも、働いた人の取り分を', '/events/work-choice-forum/lecture/orders-1'],
      ['見積書を読む', '検品の注文が減ったら、改善の工夫に値段はつくか', '/edition-inspection#estimate'],
      ['政策案', '発注の実態と、制度上の扱い', policy('orders')],
      ['研究抄録', '納品できるのに応募できない契約', evidence('NBL-RK-0133')],
    ],
  },
  {
    id: 'voice', group: 'culture', title: '仕事を引き受けなかった人にも、一票あるか',
    contrast: '希望の仕事が生まれても、介助が間に合わず見送る人がいます。支援の予算を決める会議が就職した人だけで開かれたら、その経験はどこから伝わるでしょう。',
    links: [
      ['架空ニュース', '朝七時の食堂と、夕方の介助をめぐる住民投票', '/toolkit-studio/virtual-news/citizens-invite-employers'],
      ['悪魔の辞典', '「自己決定」を読み直す', '/employment-dictionary#term-' + encodeURIComponent('自己決定')],
      ['相談事例', '自分のことを話す会議で、どう参加するか', consult('person-controlled-coordination')],
      ['2036年の思考実験', '仕事を断った人も、富の使い道を決められるか', '/theory-method-trust#nbl-future'],
      ['研究抄録', '政策の費用と便益は誰に帰るか', evidence('NBL-RK-0140')],
      ['音楽フェス', '22　未来が相談に来たよ', song(22)],
    ],
  },
];
