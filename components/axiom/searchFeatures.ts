// Collection pages, special features and exercises with their own address.
// Individual songs, chapters, illustrations, lectures and terms come from the works.
export const searchFeatures = [
  {
    id: 'guide-p4',
    kind: '図解テキスト',
    title: '障害・病気と支援ニーズの24項目',
    summary: '見え方、聞こえ方、疲れ、体調の波。どんな仕事で何が変わるか、職場の場面から確かめます。',
    href: '/materials/guide#p4',
    searchable: '障害種類 障害別 目次 病名 治療',
  },
  {
    id: 'game',
    kind: 'NBLレポート',
    title: '特集　障害者雇用のゲーム理論',
    summary:
      '「支援が決まれば採用します」「採用が決まれば支援します」。先に約束できるのは誰か。三つの思考実験と結論。',
    href: '/articles-social-questions#game-theory',
    searchable: '例題 約束 契約 予算 研究 フロンティア',
  },
  {
    id: 'credit',
    kind: '架空ニュース',
    title: 'その仕事、誰の成績になりましたか',
    summary: '教えた人、注文をつないだ人、間違いを防いだ人。五つの職場で、記録に残った実績を追います。',
    href: '/virtual-news#credit',
    searchable: 'バーチャルニュース 特集 評価 成果 教える',
  },
  {
    id: 'news-notes',
    kind: '記者向け別冊',
    title: '取材の種',
    summary: '架空の新聞から生まれた13の取材案。現実のどこで、誰に、何を聞けば確かめられるでしょう。',
    href: '/virtual-news/reporting',
    searchable: '記者 メディア 新聞 テレビ 取材ネタ 報道 バーチャルニュース',
  },
  {
    id: 'friday',
    kind: '職場の演習',
    title: '金曜の２時間　AIで浮いた時間は誰のもの？',
    summary: '早く帰る、新しい仕事を引き受ける。選び方で自分の給料や同僚の仕事はどう変わるでしょう。',
    href: '/work-and-ai#friday',
    searchable: '時短 金曜日 賃金 自由時間 利益 超知能 働き方改革',
  },
  {
    id: 'estimate',
    kind: '職場の演習',
    title: '傷が減った。検品の注文は半分に？',
    summary:
      '不良品を減らした工夫にも値段がつくか。事業所からメーカーへの見積書と、本人への返事を考えます。',
    href: '/edition-inspection#estimate',
    searchable: 'A型 検品 受注 単価 見積もり 見積書 工賃',
  },
  {
    id: 'shift',
    kind: '職場の演習',
    title: '同僚に教えた20分を、担当表にどう書くか',
    summary: '入力の件数が少ない火曜日。教えた仕事と、次からも教えたいかという希望を分けて記録します。',
    href: '/edition-ict#shift-example',
    searchable: '火曜 教えた時間 評価 介護施設 端末 記入例',
  },
  {
    id: 'readings-comic',
    kind: 'マンガ',
    title: '相談窓口の二人',
    summary: '急に席を外す必要がある。受付は代わってもらえた。相談の途中だったら？',
    href: '/readings#comic',
    searchable: '中断 再開 休憩 受付 交代 3コマ',
  },
  {
    id: 'forum-declaration',
    kind: '創作フォーラム',
    title: '第2弾　共同宣言',
    summary:
      '今の職場を守りたい人と、次の仕事に移りたい人。五つの分科会で出た異論を、宣言にどう反映したか。',
    href: '/events/work-choice-forum#declaration',
    searchable: 'フォーラム第2弾 共同宣言 討議 雇用と福祉 反対意見',
  },
] as const;
