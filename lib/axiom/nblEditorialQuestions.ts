export const questionsTitle = 'NBLが社会に問うこと';
export const questionsEdition = '2026年12月13日';
export const questionSheetPath = '/editions/questions/2026-12-13-social-questions.txt';

export const editorialQuestions = [
  {
    id: 'practice',
    topic: '雇用の質',
    question: '選べなかった仕事は、誰の記録に残るのか。',
    paragraphs: [
      'この仕事が好きで続けた人も、ほかの仕事を任されなかった人も、雇用の統計では同じ一人です。',
      '本人は次に何を望んだか。職場は学ぶ機会を用意したか。成果は賃金に反映されたか。NBLは、雇用の質をここまで問います。',
    ],
    links: [{ label: '雇用の質と援助付き就業の資料を読む', href: '/theory-method-trust#work-choices' }],
  },
  {
    id: 'knowledge',
    topic: '支援の人手と財源',
    question: '働くための支援を、誰が担い、誰が費用を出すのか。',
    paragraphs: [
      'AIで相談にかかる時間や費用が減ったとしても、帰りの介助を頼めなければ、働きたい時間を選べない人がいます。',
      '夕方の介助者が足りないなら、地域の事業所が共同で人を確保する。採用前の職場訪問に費用が出ないなら、支援機関と委託元が契約を見直す。支援が届かない理由で、変えるべき仕組みは違います。',
    ],
    links: [{ label: '訪問支援の人員と費用を、政策案で見る', href: '/materials/policy#shared-time' }],
  },
  {
    id: 'culture',
    topic: 'AIと富の分配',
    question: 'AIが生む時間と富の使い道を、誰が決めるのか。',
    paragraphs: [
      'AIで生まれた利益を、望む仕事に挑む人の支援に回す。仕事を断った人の暮らしも支える。その配分を決める場に、どちらの人も加われるでしょうか。',
      '架空のニュースでは、市民がやりたい仕事を提案し、企業が応募します。契約を結んでいない参加者にも、企業の共同基金から１年間の生活配当が届きます。投票で決めるのは、三市の追加予算を次の公募に使うか、夕方の介助者を増やすかです。',
    ],
    links: [{ label: '架空ニュース「朝七時に夕飯を」', href: '/toolkit-studio/virtual-news/citizens-invite-employers' }],
  },
] as const;

export const questionSheet = [
  questionsTitle,
  questionsEdition,
  '',
  editorialQuestions.map(item => item.question).join('\n\n'),
].join('\n');
