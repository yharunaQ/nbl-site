export const employmentTasks = {
  ask: {
    href: '/ask-for-work',
    audience: '働く人・探す人',
    title: '相談で頼みたいことを伝える',
    summary:
      '自分で進めたい。条件だけ聞いてほしい。まだ連絡しないでほしい。自分の言葉で伝える一通をつくれます。',
    reference: '/case-readings',
    referenceTitle: '相談事例　その一言の、つづき。',
    more: '同じ言葉から始まる二つの相談を読む',
  },
  work: {
    href: '/plan-work',
    audience: '職場の責任者',
    title: '早く帰る日の仕事を組み直す',
    summary: '残る仕事は何分か。減らす仕事と引き受ける人を決め、本人と相談する案にします。',
    reference: '/work-design-views-guide',
    referenceTitle: '仕事設計ガイド（10テーマ）',
    more: '教え方や評価など、ほかの仕事設計を調べる',
  },
  support: {
    href: '/plan-support',
    audience: '支援機関の責任者',
    title: '来週の訪問を引き受けられるか',
    summary: '職員の予定と費用を照らして、今すぐ返事ができることと、決裁が必要なことを分けます。',
    reference: '/support-organization-checklist',
    referenceTitle: '支援者・機関チェックリスト　担当が休んだら？',
    more: '今回届いた支援と次の勤務を点検する',
  },
} as const;
export type EmploymentTask = keyof typeof employmentTasks;
