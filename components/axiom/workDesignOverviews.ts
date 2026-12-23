import type { workDesignReadingOrder } from './workDesignEntryPoints';

export const workDesignStepLabels = {
  change: '職場で整えること',
  choice: '本人が選べること',
  together: '一緒に決めること',
  review: '試した後の見直し',
} as const;

export type WorkDesignPart = keyof typeof workDesignStepLabels;
type Overview = {
  situation: string;
  branches: readonly { when: string; action: string }[];
  check: string;
  decisions: Record<WorkDesignPart, string>;
};

export const workDesignOverviews: Record<(typeof workDesignReadingOrder)[number], Overview> = {
  'WDG2-01': {
    situation: '終業間際の依頼について相談されたら',
    branches: [
      { when: '断ってよい基準を知りたい', action: '窓口が基準を説明し、上司に伝えるかは本人が選ぶ' },
      { when: '締切を翌朝に動かしたい', action: '上司が依頼元と締切を決め、窓口が本人に返す' },
    ],
    check: '決めた内容と未決の点を本人に返す。翌朝の依頼が実際に変わったかも確かめる。',
    decisions: {
      change: '相談を受けた人が返事の日を約束する',
      choice: '説明を聞くか、変更を頼むかを選ぶ',
      together: '上司に伝える内容を本人と決める',
      review: '返事の後、依頼の締切が変わったかを見る',
    },
  },
  'WDG2-02': {
    situation: '終業後の依頼を避けたいとき',
    branches: [
      { when: '同僚が翌日の担当を組む', action: '連絡できる時間と残る仕事を知らせる' },
      { when: '上司が勤務変更を検討する', action: '何の情報が必要かを説明し、本人が共有範囲を決める' },
    ],
    check: '引継ぎに必要な条件が届き、本人が伝えたくない事情は守られたかを確かめる。',
    decisions: {
      change: '勤務を組む人に必要な情報を絞る',
      choice: '相手ごとに、伝える内容を変えられる',
      together: '急な依頼の割当ては上司が決める',
      review: '引継ぎと予定表の閲覧範囲を確かめる',
    },
  },
  'WDG2-03': {
    situation: '受注一覧の照合が途中で止まったら',
    branches: [
      { when: '別の依頼も「急ぎ」で届いた', action: '依頼者同士で優先順位を決め、最新版を一か所に残す' },
      { when: '終わりの基準が分からない', action: '見本を示し、どこまで確認すれば完了かをそろえる' },
    ],
    check: '再び依頼が重なった日に、やり直しと確認役の残業を比べる。',
    decisions: {
      change: '依頼する側が順番と完了基準をそろえる',
      choice: '見本で確かめるか、一件一緒に試すか',
      together: '手順を学ぶ時間を勤務内に取る',
      review: '手戻りと確認役の残業を照らし合わせる',
    },
  },
  'WDG2-04': {
    situation: '午後の通院で早く帰る日',
    branches: [
      { when: 'その時間にも電話が入る', action: '班長が交代担当を決め、その人の元の仕事を減らす' },
      { when: '集計は翌朝でも間に合う', action: '締切を移し、本人が続けたい受注確認を残す' },
    ],
    check: '早く帰れた日に、自宅に集計が残らず、交代者も休憩を取れたかを確かめる。',
    decisions: {
      change: '当日必要な受注確認と、延期できる集計を分ける',
      choice: '続けたい担当・収入・休み方から勤務案を選ぶ',
      together: '交代者の仕事量と本人に残す役割を決める',
      review: '帰宅後の残務と翌日の回復も確かめる',
    },
  },
  'WDG2-05': {
    situation: '会議の後も、古い指示で仕事が進むとき',
    branches: [
      { when: 'その場では聞けたが、後で確認できない', action: '依頼者が担当・期限・完了基準を記録に残す' },
      { when: '静かな作業席に変更の連絡が届かない', action: '本人と合図を選び、急ぎの連絡や警報が届くか試す' },
    ],
    check: '次の変更が作業前に届き、本人が安全に仕事を進められたかを確かめる。',
    decisions: {
      change: '決定事項を一か所に残し、更新も伝える',
      choice: '資料・席・返答の方法を実際の作業で試す',
      together: '指示の更新者と録音の扱いを決める',
      review: '変更が届いた時刻と記録係の負担を見る',
    },
  },
  'WDG2-06': {
    situation: '実習でできた受注確認を配属先で始めるとき',
    branches: [
      { when: '午後は電話も入り、照合が中断する', action: '受入れ側が担当を分けるか、再開する手順を用意する' },
      { when: '実習中に質問できた人が配属先にいない', action: '質問先と代行者を決め、教える時間を勤務に入れる' },
    ],
    check: '配属後の忙しい日にも、引き継いだ条件が使えたかを本人と振り返る。',
    decisions: {
      change: '配属先で変わる工程と質問先を並べる',
      choice: '新しい条件を試すか、返事を保留するか',
      together: '通勤・勤務時間と仕事量を照合する',
      review: '繁忙時にも道具や支援を使えたかを見る',
    },
  },
  'WDG2-07': {
    situation: '注文入力で迷うとき、誰とどこを見直すか',
    branches: [
      { when: '注文票によって数量や品番の位置が違う', action: '現場責任者が帳票をそろえ、照合しやすくなるか試す' },
      { when: '票をそろえても、照合の仕方をつかみにくい', action: '本人が望めば支援者と工程を見て、注文票や教え方を変える' },
    ],
    check: '本人が選んだ案を試し、どの場面で助かったかを聞く。必要なら職場の段取りや支援を組み直す。',
    decisions: {
      change: '迷う工程を見て、見本と指導時間を用意する',
      choice: '覚えたい仕事と、支援者に見てもらう範囲を選ぶ',
      together: '社内で直す手順と、外部に頼む仕事・費用を分ける',
      review: '見本を実際に使えたか、照合が楽になったかを分ける',
    },
  },
  'WDG2-08': {
    situation: '終業前の検品を同僚が代わるとき',
    branches: [
      { when: '出荷準備の一部は翌朝でも間に合う', action: '班長が集計の締切を移し、検品に入る時間をつくる' },
      { when: '検品も出荷も当日中に終える必要がある', action: '責任者が応援要員と費用を確かめ、引き受ける量を決め直す' },
    ],
    check: '検品と出荷の納期、二人の退勤時刻を並べ、無理のない分担か確かめる。',
    decisions: {
      change: '代行者に加える仕事と外す仕事を対にする',
      choice: '検品のどの役割を残したいかを伝える',
      together: '忙しい時間帯と一日分の人手不足を区別する',
      review: '納期と、実際に休めた時間を両方見る',
    },
  },
  'WDG2-09': {
    situation: '受注担当者に後輩の指導を頼むとき',
    branches: [
      { when: '本人が指導を試してみたい', action: '上司が受注件数を減らし、教えた仕事も評価に入れる' },
      { when: '今は受注確認に専念したい', action: '担当を保ち、照合の品質や引継ぎの成果で評価する' },
    ],
    check: '次の面談で、本人が選んだ役割と、実際に評価された仕事を照らし合わせる。',
    decisions: {
      change: '教える時間の分だけ件数目標を調整する',
      choice: '今の役割を続ける案と処遇を比べる',
      together: '指導中に入る受注の引受け手を決める',
      review: '実際の評価に指導の仕事が入ったかを見る',
    },
  },
  'WDG2-10': {
    situation: '休憩を増やしたのに疲れが変わらないとき',
    branches: [
      { when: '交代者がおらず、実際には休めなかった', action: '責任者が代行を手配し、休憩を取れるか確かめる' },
      { when: '休めたが、戻ると同じ量の仕事が残っていた', action: '締切と仕事量を調整し、勤務後の負担も聞く' },
    ],
    check: '確かめた結果を本人に返し、続ける・条件を変える・中止する案を一緒に比べる。',
    decisions: {
      change: '予定した休憩と、実際に取れた休憩を分ける',
      choice: '伝えたい結果と、次に試す条件を選ぶ',
      together: '他部署にも必要な代行・締切の条件を渡す',
      review: '実施できたかで次に変える箇所を判断する',
    },
  },
};
