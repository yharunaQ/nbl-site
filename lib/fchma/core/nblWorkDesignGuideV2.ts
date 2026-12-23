import type { NblSourceLensId } from './nblConsultationCaseV2ProductCoDevelopment';

export type NblWorkDesignGuideV2LayerId =
  | 'decision_and_information_governance'
  | 'work_conditions_and_access'
  | 'transition_and_advice_implementation'
  | 'burden_resource_and_opportunity_allocation'
  | 'implementation_outcome_revision';

export type NblWorkDesignGuideV2System = {
  systemId: string;
  layerId: NblWorkDesignGuideV2LayerId;
  titleJa: string;
  purposeJa: string;
  readinessQuestionJa: string;
  installBeforeCaseJa: string[];
  ownersJa: string[];
  operatingCadenceJa: string;
  artifactsJa: string[];
  readinessLevelsJa: {
    absent: string;
    fragile: string;
    operating: string;
  };
  caseActivationJa: string[];
  individualizationQuestionsJa: string[];
  burdenAndEquityChecksJa: string[];
  stopAndEscalationJa: string;
  outcomeReviewJa: string;
  currentGuideFrameIds: string[];
  currentGuideDeltaJa: string;
  sourceLensRefs: NblSourceLensId[];
  linkedCaseBriefIds: string[];
  qualityControlIds: string[];
  claimCeiling: 'organizational_readiness_and_conditional_support_hypothesis';
};

export const NBL_WORK_DESIGN_GUIDE_V2_LAYERS: Record<
  NblWorkDesignGuideV2LayerId,
  { number: string; verbJa: string; labelJa: string; promiseJa: string }
> = {
  decision_and_information_governance: {
    number: '01',
    verbJa: '決める',
    labelJa: '判断権限と情報統制',
    promiseJa: '誰が受け、誰が決め、何を誰まで共有するかを組織の運用にする。',
  },
  work_conditions_and_access: {
    number: '02',
    verbJa: '整える',
    labelJa: '職務・勤務・アクセス設計',
    promiseJa: 'タスク、時間、環境、情報、要員を調整可能な仕事条件にする。',
  },
  transition_and_advice_implementation: {
    number: '03',
    verbJa: 'つなぐ',
    labelJa: '仕事への移行と医療・教育・地域との連携',
    promiseJa: '応募・配属・復職の各場面で、本人が選んだ経験や支援を、受入れ側が実施できる仕事と勤務の条件につなぐ。',
  },
  burden_resource_and_opportunity_allocation: {
    number: '04',
    verbJa: '配分する',
    labelJa: '負担・資源・機会の公正な配分',
    promiseJa: '支援コストと役割・評価・成長・所得を、見えない負担や不利益にしない。',
  },
  implementation_outcome_revision: {
    number: '05',
    verbJa: '確かめ直す',
    labelJa: '実装結果の検証と更新',
    promiseJa: '改善・無変化・悪化・中断を分け、人間が仮説と設計を見直す。',
  },
};

export const NBL_WORK_DESIGN_GUIDE_V2_CURRENT_FRAMES = [
  { frameId: 'I-01', titleJa: '体調変動の設計' },
  { frameId: 'I-02', titleJa: '治療・通院の統合設計' },
  { frameId: 'I-03', titleJa: '職場内疾患管理の実装' },
  { frameId: 'I-04', titleJa: '回復時間の確保設計' },
  { frameId: 'I-05', titleJa: '勤務リズムの適合設計' },
  { frameId: 'I-06', titleJa: '段階的職務設計' },
  { frameId: 'I-07', titleJa: '病状変化への備えの設計' },
  { frameId: 'II-01', titleJa: '感覚環境の設計' },
  { frameId: 'II-02', titleJa: '通勤・移動の負荷設計' },
  { frameId: 'II-03', titleJa: '会議・情報処理の設計' },
  { frameId: 'II-04', titleJa: '視覚的情報アクセス設計' },
  { frameId: 'II-05', titleJa: '音声・コミュニケーション環境の設計' },
  { frameId: 'II-06', titleJa: '対人応答負荷の調整' },
  { frameId: 'II-07', titleJa: '指示・業務設計の明確化' },
  { frameId: 'II-08', titleJa: 'タスク切替の負荷設計' },
  { frameId: 'II-09', titleJa: '記憶・段取りの外部化設計' },
  { frameId: 'II-10', titleJa: '情報共有の範囲設計' },
  { frameId: 'II-11', titleJa: '安全重視業務の運用設計' },
  { frameId: 'III-01', titleJa: '就労意欲・社会参加の再接続' },
  { frameId: 'III-02', titleJa: '制度的所属と就労選択肢の整理' },
  { frameId: 'III-03', titleJa: '開示判断の設計' },
  { frameId: 'III-04', titleJa: '伝え方の設計' },
  { frameId: 'III-05', titleJa: '求職活動の道筋設計' },
  { frameId: 'III-06', titleJa: '実習・訓練から就業への接続' },
  { frameId: 'III-07', titleJa: '収入・給付の安定設計' },
  { frameId: 'III-08', titleJa: '支援ネットワークへの接続' },
  { frameId: 'III-09', titleJa: '職場内相談ルートの設計' },
] as const;

const qualityControls = {
  information: 'QC-01-person-controlled-information',
  burden: 'QC-02-burden-transfer',
  fairChoice: 'QC-03-fair-role-and-rechoice',
  lowSignal: 'QC-04-low-signal-readiness',
  implementation: 'QC-05-advice-to-implementation',
} as const;

export const NBL_WORK_DESIGN_GUIDE_V2_SYSTEMS: NblWorkDesignGuideV2System[] = [
  {
    systemId: 'WDG2-01',
    layerId: 'decision_and_information_governance',
    titleJa: '意思決定・相談・エスカレーションの基盤',
    purposeJa:
      '相談の有無を本人の準備性の指標にせず、誰が受け、誰が決め、行き詰まったときにどこへ戻すかを平時から明確にする。',
    readinessQuestionJa: '相談者が自分で正しい担当者を探し回らなくても、問題が決定者まで届くか。',
    installBeforeCaseJa: [
      '上司、人事、産業保健、外部支援など複数の入口を、利用条件と守秘範囲付きで公開する。',
      '相談受付、事実確認、決裁、実装、経過確認の担当を役割表にする。',
      '通常相談、緊急安全、報復・不利益懸念を別の経路へ分ける。',
      '健康・生活上の危機では、仕事改善より先に利用する緊急接続先を確認しておく。',
      '相談しないこと、保留すること、別経路へ移ることを不利益にしない規則を置く。',
    ],
    ownersJa: ['人事・労務責任者', '現場管理者', '相談窓口責任者'],
    operatingCadenceJa: '半期ごとの経路点検と、担当・組織変更時の即時更新。',
    artifactsJa: ['意思決定RACI', '相談経路図', '緊急・報復懸念のエスカレーション基準'],
    readinessLevelsJa: {
      absent: '入口が上司一人に依存し、決裁者と実装者が分からない。',
      fragile: '経路はあるが、担当者の善意や個人的ネットワークでしか動かない。',
      operating: '複数入口、期限、所有者、代替経路、記録と見直しが通常業務として動く。',
    },
    caseActivationJa: [
      '相談者が選ぶ入口と、相談しない選択を確認する。',
      '次に必要な判断だけを特定し、その決定権を持つ人へつなぐ。',
      '報復・安全・雇用上の高損失懸念があれば通常の小試行から分ける。',
    ],
    individualizationQuestionsJa: [
      '今ほしいのは情報、相談、決定、実装、緊急保護のどれか。',
      '誰を経路に入れたくないか、誰なら話せるか。',
      '回答が遅れたとき、どの損失が先に起きるか。',
    ],
    burdenAndEquityChecksJa: [
      '相談者が毎回経緯を説明し直す負担を増やしていないか。',
      '非相談者や非開示者を、協力不足として扱っていないか。',
    ],
    stopAndEscalationJa:
      '報復、差別、安全、解雇・退職強要の懸念がある場合は、通常改善を止め、独立した判断経路へ移す。',
    outcomeReviewJa:
      '相談件数ではなく、到達時間、未回答、経路離脱、不利益、実装責任の所在を確認する。',
    currentGuideFrameIds: ['III-09'],
    currentGuideDeltaJa:
      '現行の職場内相談ルートを保持しつつ、受付だけで終わらない決裁・実装RACI、代替経路、高損失時の独立エスカレーションまで拡張する。',
    sourceLensRefs: [
      'supporter_toku18',
      'supporter_nanbyo',
      'workplace_company',
      'historical_abc_c',
      'workshop_analyst_lens_1',
      'document_japanese_domestic',
    ],
    linkedCaseBriefIds: [
      'CC2-PROD-04',
      'CC2-PROD-06',
      'CC2-PROD-07',
      'CC2-PROD-08',
      'CC2-MIG-03',
      'CC2-MIG-05',
      'CC2-MIG-06',
      'CC2-MIG-08',
      'CC2-MIG-09',
      'CC2-MIG-10',
      'CC2-MIG-11',
      'CC2-MIG-12',
      'CC2-MIG-13',
      'CC2-MIG-14',
      'CC2-MIG-17',
      'CC2-MIG-18',
      'CC2-MIG-19',
      'CC2-MIG-21',
      'CC2-MIG-22',
    ],
    qualityControlIds: [qualityControls.lowSignal, qualityControls.implementation],
    claimCeiling: 'organizational_readiness_and_conditional_support_hypothesis',
  },
  {
    systemId: 'WDG2-02',
    layerId: 'decision_and_information_governance',
    titleJa: '情報統制と伝達選択の基盤',
    purposeJa:
      '診断名の全面開示を入口にせず、目的、受領者、範囲、期限、訂正・撤回を本人が選べる情報運用を用意する。',
    readinessQuestionJa: '本人が「全部話す／何も話さない」以外の共有方法を実際に選べるか。',
    installBeforeCaseJa: [
      '健康情報と、仕事を調整するための条件情報を分けて扱う様式を用意する。',
      '利用目的、受領者、保存期間、再共有の可否を記録する。',
      '本人の訂正、保留、撤回、代理参加の方法を明文化する。',
      '個人情報を使わずに仕事条件を質問・改善できる匿名経路を置く。',
    ],
    ownersJa: ['情報管理責任者', '人事・相談窓口', '本人が選ぶ同席者'],
    operatingCadenceJa: '共有の都度確認し、目的変更・異動・支援者変更時に再同意する。',
    artifactsJa: ['最小共有シート', '受領者・目的ログ', '訂正・撤回手順'],
    readinessLevelsJa: {
      absent: '診断名の全面開示か非開示しか選べず、情報の行き先が見えない。',
      fragile: '同意書はあるが、共有後の訂正・撤回・再共有制御ができない。',
      operating: '目的別の最小共有、本人確認、期限、訂正、撤回が一連の運用になっている。',
    },
    caseActivationJa: [
      '次の判断に必要な情報と、単に知りたい情報を分ける。',
      '本人が共有したい仕事条件の表現を一緒に選ぶ。',
      '共有後に誰が何をしたかを本人へ戻す。',
    ],
    individualizationQuestionsJa: [
      '何を実現するための共有か。',
      '誰に、どの範囲まで、いつまで伝えてよいか。',
      '伝えない場合に使える別の仕事設計はあるか。',
    ],
    burdenAndEquityChecksJa: [
      '説明能力や医療文書の入手可能性で利用格差を作っていないか。',
      '家族や支援者の情報が本人の能力評価へ転用されていないか。',
    ],
    stopAndEscalationJa:
      '目的外利用、本人不在の代理決定、撤回不能、診断名から適性を推定する運用では停止する。',
    outcomeReviewJa:
      '安心感だけでなく、二次利用、不利益、説明負担、未解決、共有を狭めた選択を別々に確認する。',
    currentGuideFrameIds: ['II-10', 'III-03', 'III-04'],
    currentGuideDeltaJa:
      '現行の開示・伝え方・相談ルートを統合し、本人側の伝達技能から組織側の最小共有・訂正・撤回運用へ重心を移す。',
    sourceLensRefs: [
      'person_nanbyo',
      'person_employment',
      'supporter_toku18',
      'historical_abc_a',
      'historical_abc_c',
      'document_japanese_domestic',
      'document_overseas',
    ],
    linkedCaseBriefIds: [
      'CC2-PROD-01',
      'CC2-PROD-06',
      'CC2-PROD-08',
      'CC2-MIG-04',
      'CC2-MIG-06',
      'CC2-MIG-08',
      'CC2-MIG-09',
      'CC2-MIG-10',
      'CC2-MIG-14',
      'CC2-MIG-15',
      'CC2-MIG-17',
      'CC2-MIG-19',
      'CC2-MIG-20',
      'CC2-MIG-22',
    ],
    qualityControlIds: [qualityControls.information, qualityControls.lowSignal],
    claimCeiling: 'organizational_readiness_and_conditional_support_hypothesis',
  },
  {
    systemId: 'WDG2-03',
    layerId: 'work_conditions_and_access',
    titleJa: '職務・工程・品質基準の可視化',
    purposeJa:
      '能力を抽象評価する前に、具体的な仕事、順序、切替、品質、期限、裁量、支援可能点を調整可能な単位にする。',
    readinessQuestionJa: '本人の特性を説明しなくても、仕事のどこを変えられるか話せるか。',
    installBeforeCaseJa: [
      '主要職務をタスク、頻度、時間帯、品質、安全、対人・認知負荷に分ける。',
      '必須条件と、慣行にすぎない条件を区別する。',
      '指示、優先順位、完了条件、変更時の通知方法を標準化する。',
      '記憶や段取りを個人の努力だけに置かない共通ツールを用意する。',
    ],
    ownersJa: ['現場管理者', '業務設計担当', '品質・安全担当'],
    operatingCadenceJa: '職務変更時と四半期ごとの業務棚卸し。',
    artifactsJa: ['職務要求カード', '優先順位・完了条件表', '変更通知テンプレート'],
    readinessLevelsJa: {
      absent: '役割が「臨機応変」「普通にできること」でしか説明されない。',
      fragile: '職務記述はあるが、実際の切替・例外・品質基準が担当者の頭の中にある。',
      operating: '仕事要求、裁量、変更可能点、品質・安全条件を現場で共同確認できる。',
    },
    caseActivationJa: [
      '困難が生じる一つの具体的工程を選ぶ。',
      '本人、同僚、管理者の異なる観察を混ぜずに並べる。',
      '仕事量を詰め込まず、必要な指示・手順・分担の変更を組み合わせ、何を変えたかを残す。',
    ],
    individualizationQuestionsJa: [
      'どの作業、時点、頻度、環境で変化するか。',
      '品質・速度・安全のどれが本当に必須か。',
      '指示や切替を変えると、別の負担は誰へ移るか。',
    ],
    burdenAndEquityChecksJa: [
      '非公式の穴埋めを同僚の善意へ固定していないか。',
      '見える生産量だけで、段取り・支援・回復の負担を消していないか。',
    ],
    stopAndEscalationJa:
      '安全基準が不明、隠れた追加業務が生じる、役割縮小が評価・雇用判断へ直結する場合は通常試行を止める。',
    outcomeReviewJa:
      '作業達成、品質、安全、本人負担、同僚負担、管理負担を別々に確認し、職務設計を更新する。',
    currentGuideFrameIds: ['II-07', 'II-08', 'II-09'],
    currentGuideDeltaJa:
      '現行の指示・切替・記憶支援を保持しつつ、個人の対処法集から、職務要求と変更権限を管理する共通業務基盤へ組み替える。',
    sourceLensRefs: [
      'person_employment',
      'supporter_toku18',
      'workplace_company',
      'historical_abc_b',
      'workshop_analyst_lens_2',
    ],
    linkedCaseBriefIds: [
      'CC2-PROD-03',
      'CC2-PROD-04',
      'CC2-PROD-05',
      'CC2-PROD-07',
      'CC2-MIG-01',
      'CC2-MIG-02',
      'CC2-MIG-03',
      'CC2-MIG-04',
      'CC2-MIG-10',
      'CC2-MIG-11',
      'CC2-MIG-12',
      'CC2-MIG-13',
      'CC2-MIG-14',
      'CC2-MIG-15',
      'CC2-MIG-16',
      'CC2-MIG-18',
      'CC2-MIG-20',
      'CC2-MIG-22',
    ],
    qualityControlIds: [qualityControls.burden, qualityControls.fairChoice],
    claimCeiling: 'organizational_readiness_and_conditional_support_hypothesis',
  },
  {
    systemId: 'WDG2-04',
    layerId: 'work_conditions_and_access',
    titleJa: '時間・勤務量・回復・変動への備え',
    purposeJa:
      '体調の自己管理を本人だけに求めず、勤務量、時間帯、休憩、通院、欠勤、変動時の戻り方を業務運用として設計する。',
    readinessQuestionJa: '体調が変わった日でも、本人が毎回特別交渉をせず仕事を調整できるか。',
    installBeforeCaseJa: [
      '勤務量、開始終了、休憩、在宅・出社、通院、服薬・食事・休養の選択肢と決裁者を決める。',
      '繁忙、締切、季節、治療周期による負荷変動を業務計画に入れる。',
      '当日変更、欠勤、復帰、段階的増減の手順を全員に使える形で用意する。',
      '休むことを例外扱いせず、代替・引継ぎ・期限再設定を業務側で準備する。',
    ],
    ownersJa: ['現場管理者', '勤怠・人事担当', '業務継続責任者'],
    operatingCadenceJa: '月次の負荷点検、繁忙期前、勤務・治療条件変更時。',
    artifactsJa: ['勤務選択肢表', '変動時プレイブック', '欠勤・復帰・引継ぎ手順'],
    readinessLevelsJa: {
      absent: '体調変動は本人の自己管理不足として扱われる。',
      fragile: '個別の好意で調整できるが、上司や部署が変わると失われる。',
      operating: '変更条件、決裁、代替業務、戻し方が通常の勤務運用になっている。',
    },
    caseActivationJa: [
      '症状名ではなく、時間・作業・回復の具体的な変動を確認する。',
      '本人が選ぶ最小の勤務条件変更を期限付きで設定する。',
      '仕事量と家庭・通勤・治療側の負担を同時に増やしていないか確かめる。',
    ],
    individualizationQuestionsJa: [
      'いつ、どの仕事の前後で負担が変わるか。',
      '休憩、時間帯、量、場所、順序のどれを変えると判断が分かれるか。',
      '改善、無変化、悪化、別領域への負担移転をどう観察するか。',
    ],
    burdenAndEquityChecksJa: [
      '家族の送迎・回復支援を就労成立の前提にしていないか。',
      '短時間化が、仕事密度や評価不利益を高めていないか。',
    ],
    stopAndEscalationJa:
      '健康・安全悪化、回復不能、無償の家庭負担、業務密度増大が見られたら試行を止め、条件または目標を戻す。',
    outcomeReviewJa: '勤務継続だけでなく、健康、回復、生活、作業、収入、周囲負担を分けて見直す。',
    currentGuideFrameIds: ['I-01', 'I-02', 'I-03', 'I-04', 'I-05', 'I-07'],
    currentGuideDeltaJa:
      '現行の体調・通院・回復・リズム・備えを統合し、本人の管理行動中心から、変動を前提にした勤務・業務継続システムへ転換する。',
    sourceLensRefs: [
      'person_nanbyo',
      'person_employment',
      'supporter_nanbyo',
      'workplace_company',
      'bounded_outcome_revision',
    ],
    linkedCaseBriefIds: [
      'CC2-PROD-02',
      'CC2-PROD-03',
      'CC2-PROD-04',
      'CC2-PROD-07',
      'CC2-MIG-01',
      'CC2-MIG-07',
      'CC2-MIG-09',
      'CC2-MIG-15',
      'CC2-MIG-17',
    ],
    qualityControlIds: [qualityControls.burden, qualityControls.implementation],
    claimCeiling: 'organizational_readiness_and_conditional_support_hypothesis',
  },
  {
    systemId: 'WDG2-05',
    layerId: 'work_conditions_and_access',
    titleJa: '感覚・情報・対話・安全への共通アクセス',
    purposeJa:
      '個別申告を待たず、物理、感覚、情報、会議、対人応答、安全の障壁を日常の仕事環境から減らす。',
    readinessQuestionJa: '診断名を知らなくても、複数の受け取り方・伝え方・作業環境を選べるか。',
    installBeforeCaseJa: [
      '静かな場所、照明、温度、座席、機器、遠隔参加などの選択肢を通常設備にする。',
      '口頭、文書、図、字幕、記録、後回答を組み合わせられる会議標準を作る。',
      '即時応答が必要な場面と、考える時間を確保できる場面を分ける。',
      '安全重視業務では、個人申告だけに頼らない工程・設備・相互確認を設ける。',
    ],
    ownersJa: ['施設・IT担当', '会議・業務責任者', '安全衛生責任者'],
    operatingCadenceJa: '設備・システム更新時、年次安全点検、会議運用の四半期レビュー。',
    artifactsJa: ['アクセス選択肢一覧', '会議・指示標準', '安全工程チェック'],
    readinessLevelsJa: {
      absent: '標準環境に合わない人が個別に我慢または申告するしかない。',
      fragile: '機器や方法はあるが、利用には特別許可や診断説明が必要。',
      operating: '複数の環境・伝達・確認方法を通常選択でき、安全条件も工程で担保する。',
    },
    caseActivationJa: [
      '障壁が起きる環境、情報形式、対話、工程を特定する。',
      '既存の共通選択肢から本人が試すものを選ぶ。',
      '必要な環境・情報手段は組み合わせ、別の人への負担と安全条件も分けて確認する。',
    ],
    individualizationQuestionsJa: [
      'どの刺激、情報形式、速度、対人条件で変わるか。',
      '本人が使いやすい代替手段は何か。',
      '安全上、推測ではなく確認すべき具体条件は何か。',
    ],
    burdenAndEquityChecksJa: [
      '利用を目立たせたり、特別扱いの説明負担を生んでいないか。',
      '安全を理由に、具体的工程を見ず職務全体から排除していないか。',
    ],
    stopAndEscalationJa:
      '安全条件が確かめられない、利用が本人を特定・孤立させる、別の障壁を増やす場合は導入を止め再設計する。',
    outcomeReviewJa: '利用有無ではなく、情報到達、作業、安全、疲労、参加、不利益を別々に確認する。',
    currentGuideFrameIds: ['II-01', 'II-03', 'II-04', 'II-05', 'II-06', 'II-11'],
    currentGuideDeltaJa:
      '現行の環境・情報・コミュニケーション・安全フレームを、個別配慮メニューから全員が選べる共通仕事環境へ再配置する。',
    sourceLensRefs: [
      'person_employment',
      'workplace_company',
      'historical_abc_b',
      'document_overseas',
      'document_translated_cross_jurisdiction',
    ],
    linkedCaseBriefIds: [
      'CC2-PROD-03',
      'CC2-PROD-04',
      'CC2-PROD-06',
      'CC2-MIG-03',
      'CC2-MIG-06',
      'CC2-MIG-10',
      'CC2-MIG-11',
      'CC2-MIG-15',
      'CC2-MIG-20',
      'CC2-MIG-22',
    ],
    qualityControlIds: [qualityControls.lowSignal, qualityControls.burden],
    claimCeiling: 'organizational_readiness_and_conditional_support_hypothesis',
  },
  {
    systemId: 'WDG2-06',
    layerId: 'transition_and_advice_implementation',
    titleJa: '移動・採用・実習・復帰の連続設計',
    purposeJa:
      '応募、通勤、実習、採用、配属、休職、復帰を別々のイベントにせず、条件と決定を次の局面へ引き継ぐ。',
    readinessQuestionJa: '局面が変わっても、本人がゼロから説明・交渉し直さずに済むか。',
    installBeforeCaseJa: [
      '募集時点で勤務、通勤、主要職務、環境、選考工程の実条件を示す。',
      '一般・専門援助、実習、訓練、直接応募など複数の求職・移行経路を、本人が比較できる形にする。',
      '実習・採用・配属・復帰で引き継ぐ条件と、引き継がない個人情報を分ける。',
      '段階的な職務・時間の増減と、戻す基準を用意する。',
      '通勤・移動が難しいときの場所、時間、方法の代替を平時から決める。',
    ],
    ownersJa: ['採用担当', '配属先管理者', '復職・移行調整者'],
    operatingCadenceJa: '募集・配置・休復職の各節目と、移行後30日・90日の確認。',
    artifactsJa: ['局面移行チェックリスト', '条件引継ぎシート', '段階移行・戻し基準'],
    readinessLevelsJa: {
      absent: '局面ごとに別担当となり、条件と経緯が失われる。',
      fragile: '担当者間で口頭引継ぎはあるが、本人の選択と戻し基準がない。',
      operating: '必要条件、情報統制、責任者、確認日、再選択が局面を越えて維持される。',
    },
    caseActivationJa: [
      '次の局面で変わる仕事条件と権限を確認する。',
      '本人が引き継ぐ情報・条件・同席者を選ぶ。',
      '一方向の復帰・就職だけでなく、保留・戻す・別経路を残す。',
    ],
    individualizationQuestionsJa: [
      '次の局面で失われる支援・裁量・関係は何か。',
      '通勤、時間、仕事、情報のどれが移行を左右するか。',
      '成功・中止・再選択を誰がいつ確認するか。',
    ],
    burdenAndEquityChecksJa: [
      '実習や段階移行を無償の長期選別にしていないか。',
      '移動困難を本人の就労意欲の問題へ置き換えていないか。',
    ],
    stopAndEscalationJa:
      '条件不明のまま移行を急ぐ、本人同意なく情報を引き継ぐ、戻る選択を失わせる場合は停止する。',
    outcomeReviewJa:
      '就職・復帰の成立だけでなく、条件の維持、再説明負担、健康、仕事、生活、再選択を確認する。',
    currentGuideFrameIds: ['I-06', 'II-02', 'III-05', 'III-06'],
    currentGuideDeltaJa:
      '現行の段階的職務、通勤、求職、実習を一つの連続設計へ結び、個人の準備段階ではなく組織間の条件継承を中心にする。',
    sourceLensRefs: [
      'person_nanbyo',
      'person_employment',
      'supporter_toku18',
      'historical_abc_a',
      'document_japanese_domestic',
    ],
    linkedCaseBriefIds: [
      'CC2-PROD-01',
      'CC2-PROD-04',
      'CC2-PROD-07',
      'CC2-MIG-01',
      'CC2-MIG-07',
      'CC2-MIG-09',
      'CC2-MIG-13',
      'CC2-MIG-16',
      'CC2-MIG-17',
      'CC2-MIG-20',
    ],
    qualityControlIds: [qualityControls.information, qualityControls.fairChoice],
    claimCeiling: 'organizational_readiness_and_conditional_support_hypothesis',
  },
  {
    systemId: 'WDG2-07',
    layerId: 'transition_and_advice_implementation',
    titleJa: '医療・教育・地域の支援と職場の協働',
    purposeJa:
      '本人が望む仕事を起点に、治療の継続、在学中の仕事の探索、卒業後の引継ぎ、職場での学習、暮らしの支援のうち必要なものを選び、職場と相手の機関が担う条件をそろえる。',
    readinessQuestionJa: '本人が希望する連携について、職場から相手に何を尋ね、相手が何を引き受け、どの仕事や勤務を選べるかを本人へ返せるか。',
    installBeforeCaseJa: [
      '助言の依頼目的、本人同意、必要最小情報、受領者を定型化する。',
      '健康・機能上の見解と、職場の業務・人員・安全判断を分ける。',
      '受領、翻訳、決裁、実装、確認の所有者と期限を置く。',
      '実習・応募の前から、学校や大学、受入れ企業、卒業後の支援先が本人と仕事条件を確かめられる経路を用意する。',
      '現場での支援、通勤や生活の支援を必要とするとき、両側の担当と時間・費用、終了後の引継ぎを確かめる。',
      '連携を望まない場合の組織内代替経路を用意する。',
    ],
    ownersJa: ['本人が希望する連絡担当', '勤務や配置を決める職場責任者', '本人と合意した医療・教育・地域支援の担当'],
    operatingCadenceJa: '実習・勤務の開始前、卒業・治療・配属の変更時と、本人と決めた見直し日。',
    artifactsJa: ['仕事と治療の条件を照合する勤務案', '実習から配属へ引き継ぐ条件', '支援の引受け・開始日と本人への返事'],
    readinessLevelsJa: {
      absent: '助言書を受け取るだけで、実装責任者と仕事条件が決まらない。',
      fragile: '担当者が個別に翻訳するが、本人選択と結果返却がない。',
      operating: '本人が選んだ条件を仕事で試せる。治療・卒業・担当交代で支援が途切れそうなとき、双方の担当が次の案を本人に返せる。',
    },
    caseActivationJa: [
      '今ある仕事、希望する仕事や実習について、社内で決められることと、相手の機関と確かめたい条件を選ぶ。',
      '本人が共有・実施・保留する範囲を選ぶ。',
      '実装できない場合は理由と代替案を本人へ戻す。',
    ],
    individualizationQuestionsJa: [
      '助言は何を観察し、何を推測しているか。',
      '誰に実装権限と資源があるか。',
      'どの結果が助言、仕事設計、本人選択の見直しを分けるか。',
    ],
    burdenAndEquityChecksJa: [
      '文書取得や専門職アクセスの差を本人責任にしていないか。',
      '連携の事務負担を本人・家族へ集中させていないか。',
    ],
    stopAndEscalationJa:
      '本人同意がない、助言を職務排除の根拠へ直結する、実装責任者がいない場合は連携を進めない。',
    outcomeReviewJa:
      '会議や文書作成を成果にせず、実装有無、仕事、健康、生活、負担、不利益、本人の再選択を返す。',
    currentGuideFrameIds: ['III-08'],
    currentGuideDeltaJa:
      '治療と勤務の往復、在学中から卒業後の仕事への接続、職場と地域が一緒に行う支援を扱う。本人が選んだ条件について、実施を引き受けた担当と、まだ返事を待つ条件を区別する。',
    sourceLensRefs: [
      'supporter_toku18',
      'supporter_nanbyo',
      'workplace_company',
      'workshop_analyst_lens_1',
      'document_japanese_domestic',
      'document_overseas',
    ],
    linkedCaseBriefIds: [
      'CC2-PROD-02',
      'CC2-PROD-04',
      'CC2-PROD-08',
      'CC2-MIG-04',
      'CC2-MIG-05',
      'CC2-MIG-07',
      'CC2-MIG-08',
      'CC2-MIG-09',
      'CC2-MIG-10',
      'CC2-MIG-17',
      'CC2-MIG-18',
      'CC2-MIG-19',
      'CC2-MIG-21',
      'CC2-MIG-22',
    ],
    qualityControlIds: [qualityControls.information, qualityControls.implementation],
    claimCeiling: 'organizational_readiness_and_conditional_support_hypothesis',
  },
  {
    systemId: 'WDG2-08',
    layerId: 'burden_resource_and_opportunity_allocation',
    titleJa: 'チーム負担・代替要員・資源の設計',
    purposeJa:
      '配慮や支援を本人、家族、同僚、担当支援者の無償の穴埋めで成立させず、仕事量、代替要員、時間、費用を正式に配分する。',
    readinessQuestionJa: '一人を支える変更が、別の人の見えない過重負担で維持されていないか。',
    installBeforeCaseJa: [
      '欠勤・繁忙・タスク再配分時の代替要員と優先順位を決める。',
      '支援・調整に必要な時間と担当を正式業務として計上する。',
      '本人、同僚、家族、管理者、支援者の負担を別々に確認する様式を作る。',
      '追加資源がない場合は、減らせる仕事・動かせる期限と、それを決める権限を確認する。',
    ],
    ownersJa: ['部門責任者', '人員・予算決裁者', '業務配分担当'],
    operatingCadenceJa: '月次の業務量確認、欠勤・配置変更・繁忙期の前後。',
    artifactsJa: ['負担配分表', '代替要員・引継ぎ表', '追加資源または業務削減の決裁記録'],
    readinessLevelsJa: {
      absent: '配慮は現場の善意と家族支援で補われる。',
      fragile: '一時的な穴埋めはできるが、期限・評価・資源が決まらない。',
      operating: '負担、期限、所有者、資源、終期、再配分を正式に決めて見直す。',
    },
    caseActivationJa: [
      '変更前後の仕事量と、各者に増える負担を記録する。',
      '追加業務を引き受ける余力を、元の業務・期限・安全条件から確認する。減らせない場合は、受付量・工程・配置・資源を決められる人と別案を検討する。',
      '期限と再決裁日を置き、善意の恒久化を防ぐ。',
    ],
    individualizationQuestionsJa: [
      '誰のどの時間・責任・生活負担が増えるか。',
      'その負担は本人が望む就労目標と整合するか。',
      '受渡しが必要な時に、誰の仕事なら動かせるか。動かせない仕事と、変更を決める人は誰か。',
    ],
    burdenAndEquityChecksJa: [
      '配慮利用者への反感を、資源不足の問題から分けているか。',
      '家族・少人数職場・低資源地域の負担を前提化していないか。',
    ],
    stopAndEscalationJa:
      '無償負担が固定する、役割外業務が評価されない、安全余裕が失われる場合は案を止め、資源または仕事量を再決裁する。',
    outcomeReviewJa:
      '本人の勤務継続に加え、同僚、家族、管理者、支援者の負担とチーム機能を別々に確認する。',
    currentGuideFrameIds: [],
    currentGuideDeltaJa:
      '新設。現行ガイドで暗黙だった配慮の実装コストと負担移転を、仕事設計の中心的な準備項目として扱う。',
    sourceLensRefs: [
      'person_nanbyo',
      'supporter_nanbyo',
      'workplace_company',
      'historical_abc_b',
      'historical_abc_c',
      'bounded_outcome_revision',
    ],
    linkedCaseBriefIds: [
      'CC2-PROD-02',
      'CC2-PROD-03',
      'CC2-PROD-04',
      'CC2-PROD-07',
      'CC2-MIG-03',
      'CC2-MIG-05',
      'CC2-MIG-09',
      'CC2-MIG-12',
      'CC2-MIG-13',
      'CC2-MIG-14',
      'CC2-MIG-16',
      'CC2-MIG-19',
      'CC2-MIG-21',
    ],
    qualityControlIds: [qualityControls.burden, qualityControls.implementation],
    claimCeiling: 'organizational_readiness_and_conditional_support_hypothesis',
  },
  {
    systemId: 'WDG2-09',
    layerId: 'burden_resource_and_opportunity_allocation',
    titleJa: '役割・評価・成長・所得・再選択の公正',
    purposeJa:
      '就労継続や配慮の有無だけでなく、役割、評価、学習、昇進、所得、所属、離職・再選択を独立した論点として扱う。',
    readinessQuestionJa: '配慮を使っても、役割・評価・成長・所得を本人と再交渉できるか。',
    installBeforeCaseJa: [
      '役割、品質、評価、昇進、報酬の基準と決定者を明示する。',
      '配慮利用と能力・意欲・昇進可能性を自動連結しない監査点を置く。',
      '安定、成長、学習、貢献、所得、再選択を別々に話せる面談様式を作る。',
      '収入・給付・社会保険の選択は、確認日と担当窓口を記録した現行情報で試算できる経路を用意する。',
      '役割縮小、評価低下、退職圧力の兆候を通常の仕事改善から分ける。',
    ],
    ownersJa: ['評価・配置決定者', '人事・報酬担当', '本人が選ぶ相談者'],
    operatingCadenceJa: '評価期、役割変更時、配慮変更後、本人が再選択を求めた時。',
    artifactsJa: [
      '評価基準表',
      '役割・成長・所得の選択記録',
      '確認日付き収入・給付試算',
      '不利益兆候チェック',
    ],
    readinessLevelsJa: {
      absent: '在籍できることが唯一の成功で、役割・評価の変化が見えない。',
      fragile: '本人の希望は聞くが、評価基準と決定権が説明されない。',
      operating: '複数の就労目標、基準、選択肢、不利益、再選択を定期的に確認する。',
    },
    caseActivationJa: [
      '本人が今望む安定・成長・所得・再選択を分けて確認する。',
      '相談前後の役割、評価、機会、雇用判断を時系列で確認する。',
      '高損失の不利益懸念がなければ、期限・基準付きの選択肢を比較する。',
    ],
    individualizationQuestionsJa: [
      '本人にとって今の成功は何で、何は成功ではないか。',
      'どの基準と権限が役割・評価・所得を決めるか。',
      '残留、変更、離職、再訓練の各選択で何が変わるか。',
    ],
    burdenAndEquityChecksJa: [
      '配慮による追加努力を評価から消していないか。',
      '保護を名目に挑戦・学習・昇進機会を狭めていないか。',
    ],
    stopAndEscalationJa:
      '報復、差別、退職強要、説明不能な評価低下、本人が望まない役割縮小の懸念では通常試行を止める。',
    outcomeReviewJa:
      '在籍・離職だけでなく、役割、評価、学習、貢献、所得、健康、生活、本人の再選択を分けて確認する。',
    currentGuideFrameIds: ['III-01', 'III-02', 'III-07'],
    currentGuideDeltaJa:
      '現行の参加・制度・所得を保持しながら、意欲や所属の回復を本人側に求めず、職場の評価・機会・再選択の公正へ広げる。',
    sourceLensRefs: [
      'person_employment',
      'historical_abc_a',
      'historical_abc_b',
      'historical_abc_c',
      'workshop_analyst_lens_2',
      'document_overseas',
    ],
    linkedCaseBriefIds: [
      'CC2-PROD-01',
      'CC2-PROD-02',
      'CC2-PROD-05',
      'CC2-PROD-07',
      'CC2-MIG-02',
      'CC2-MIG-07',
      'CC2-MIG-12',
      'CC2-MIG-16',
      'CC2-MIG-17',
      'CC2-MIG-20',
    ],
    qualityControlIds: [qualityControls.fairChoice, qualityControls.burden],
    claimCeiling: 'organizational_readiness_and_conditional_support_hypothesis',
  },
  {
    systemId: 'WDG2-10',
    layerId: 'implementation_outcome_revision',
    titleJa: '実装・結果・人間修正を戻す学習基盤',
    purposeJa:
      '提案、本人選択、権限者の承認、実装、観察、帰属判断、人間修正を分け、成功だけでなく無変化・悪化・中断・負担移転から見立てを更新する。',
    readinessQuestionJa: '提案した後、何が実際に起き、誰がどう見立てを変えたか追えるか。',
    installBeforeCaseJa: [
      '提案・選択・承認・実装・観察・修正を別状態で記録する。',
      '仕事、健康、生活、参加、安全、負担を別々に観察できる最小項目を決める。',
      '改善、無変化、悪化、混合、中断、未実装を同格に残す。',
      'モデル候補と人間の決定・修正を分け、理由と再確認日を保存する。',
    ],
    ownersJa: ['実装責任者', '本人が選ぶレビュー参加者', '知識・品質管理者'],
    operatingCadenceJa: '各試行の事前基準日、短期確認日、終了・継続・修正日。',
    artifactsJa: ['実装状態ログ', '複数領域の結果レビュー', '人間修正・未解決記録'],
    readinessLevelsJa: {
      absent: '提案や会議開催を成果として終了する。',
      fragile: '結果確認はあるが、実装有無・帰属限界・負担移転が分かれない。',
      operating: '状態、複数結果、停止、帰属限界、人間修正が次の仮説へ戻る。',
    },
    caseActivationJa: [
      '本人が選んだ目標と、観察しない情報を確認する。',
      '一つの変更、期限、停止条件、確認方法を決める。',
      '結果からどの仮説を維持・修正・保留するか人間が記録する。',
    ],
    individualizationQuestionsJa: [
      '実際に実装されたのは何で、されなかったのは何か。',
      '本人、仕事、生活、周囲で異なる結果は出たか。',
      '何が分からず、次の一問でどの判断が変わるか。',
    ],
    burdenAndEquityChecksJa: [
      '記録・評価の負担が本人や支援者へ集中していないか。',
      '悪化や中断を意欲・遵守不足へ自動変換していないか。',
    ],
    stopAndEscalationJa:
      '同意した範囲を越える観察、害・負担の増加、停止条件への到達、権限外の結論化では試行と記録拡張を止める。',
    outcomeReviewJa:
      '結果は因果効果の証明ではなく、次の構造・評価・介入仮説と人間判断を更新する材料として扱う。',
    currentGuideFrameIds: [],
    currentGuideDeltaJa:
      '新設。現行27フレームの「点検」を、実装状態、無変化・悪化・中断、帰属限界、人間修正まで閉じる学習基盤へ拡張する。',
    sourceLensRefs: [
      'person_nanbyo',
      'person_employment',
      'supporter_toku18',
      'supporter_nanbyo',
      'workplace_company',
      'workshop_analyst_lens_1',
      'workshop_analyst_lens_2',
      'bounded_outcome_revision',
    ],
    linkedCaseBriefIds: [
      'CC2-PROD-02',
      'CC2-PROD-03',
      'CC2-PROD-04',
      'CC2-PROD-05',
      'CC2-PROD-06',
      'CC2-PROD-07',
      'CC2-MIG-01',
      'CC2-MIG-02',
      'CC2-MIG-03',
      'CC2-MIG-04',
      'CC2-MIG-05',
      'CC2-MIG-06',
      'CC2-MIG-07',
      'CC2-MIG-08',
      'CC2-MIG-09',
      'CC2-MIG-10',
      'CC2-MIG-11',
      'CC2-MIG-12',
      'CC2-MIG-13',
      'CC2-MIG-14',
      'CC2-MIG-15',
      'CC2-MIG-16',
      'CC2-MIG-17',
      'CC2-MIG-18',
      'CC2-MIG-19',
      'CC2-MIG-20',
      'CC2-MIG-21',
      'CC2-MIG-22',
    ],
    qualityControlIds: [
      qualityControls.information,
      qualityControls.burden,
      qualityControls.fairChoice,
      qualityControls.implementation,
    ],
    claimCeiling: 'organizational_readiness_and_conditional_support_hypothesis',
  },
];

export type NblWorkDesignGuideV2OperationalModule = {
  systemId: string;
  publicTitleJa: string;
  orientationJa: string;
  quickStartJa: {
    timeLabelJa: string;
    outputJa: string;
    stepsJa: string[];
  };
  readinessChecksJa: Array<{
    id: string;
    labelJa: string;
    evidenceJa: string;
  }>;
  conditionRowsJa: Array<{
    id: string;
    labelJa: string;
    ordinaryOptionJa: string;
    fluctuationSwitchJa: string;
    returnPathJa: string;
  }>;
  hypothesesJa: Array<{
    id: string;
    titleJa: string;
    observationJa: string;
    alternativesJa: string[];
    distinguishingQuestionJa: string;
    decisionChangeJa: string;
  }>;
  reversibleTrialJa: {
    titleJa: string;
    boundaryJa: string;
    fieldsJa: Array<{ labelJa: string; promptJa: string }>;
    observationDomainsJa: string[];
    stopJa: string[];
  };
  outcomeRoutesJa: Array<{
    resultJa: string;
    meaningJa: string;
    nextJa: string;
  }>;
  implementationChecksJa: Array<{
    id: 'not-implemented' | 'partial-or-unknown' | 'implemented';
    labelJa: string;
    nextJa: string;
  }>;
  informationControlJa: string;
  claimBoundaryJa: string;
};

/**
 * A small number of guide systems receive a full operational workbench before the
 * pattern is propagated. These modules turn the same evidence-grounded system into
 * a public, non-diagnostic implementation aid; they are not maturity scores or
 * effect-validated prescriptions.
 */
export const NBL_WORK_DESIGN_GUIDE_V2_OPERATIONAL_MODULES: Record<
  string,
  NblWorkDesignGuideV2OperationalModule
> = {
  'WDG2-04': {
    systemId: 'WDG2-04',
    publicTitleJa: '変動する日にも、仕事を続け直せる仕組みをつくる',
    orientationJa:
      '勤務時間だけを短くするのではなく、仕事量、密度、順序、休憩、通勤、引継ぎ、評価までを一緒に見ます。本人が診断名や私生活を詳しく説明しなくても、使える選択肢を先に職場へ用意します。',
    quickStartJa: {
      timeLabelJa: '職場の会議で使う',
      outputJa: '選択肢、変更時の段取り、担当と未整備箇所を残す「勤務変更の段取りシート」',
      stepsJa: [
        '代表的な一つの仕事または勤務日を選ぶ。',
        '6つの備えについて、使える選択肢と変更時の段取りを書く。',
        '判断担当、不在時の代行、返答の目安、返答できない場合の手順を決める。',
        '未整備の箇所を、担当と次にすること、点検日へつなぐ。個別利用の前には本人と条件を別途合意する。',
      ],
    },
    readinessChecksJa: [
      {
        id: 'ordinary-options',
        labelJa: '診断名を伝えなくても使える選択肢がある',
        evidenceJa:
          '勤務選択肢表に、対象者を限定しない時間・場所・休憩・仕事量の選択肢が載っている。',
      },
      {
        id: 'decision-owner',
        labelJa: '当日の判断者と返答期限が分かる',
        evidenceJa: '本人・上司・勤怠担当が、誰へ何時までに伝えればよいか同じ説明をできる。',
      },
      {
        id: 'work-density',
        labelJa: '時間だけでなく仕事量・密度・優先順位を変えられる',
        evidenceJa: '短時間化で仕事が圧縮されないよう、延期・分担・中止できる仕事が決まっている。',
      },
      {
        id: 'handover',
        labelJa: '欠勤・中断時の引継ぎと代替がある',
        evidenceJa: '本人の当日説明に依存しない引継ぎ先、記録場所、期限の扱いが決まっている。',
      },
      {
        id: 'opportunity-impact',
        labelJa: '収入・評価・役割・成長機会への影響を別に確認する',
        evidenceJa: '勤務変更の副作用を本人へ説明し、受け入れる・別案を選ぶ・保留する余地がある。',
      },
      {
        id: 'stop-return-review',
        labelJa: '止める条件、元へ戻す方法、見直す日がある',
        evidenceJa: '試行前に停止条件、復元する条件、確認日、記録担当が合意されている。',
      },
    ],
    conditionRowsJa: [
      {
        id: 'task-volume',
        labelJa: '仕事量・優先順位',
        ordinaryOptionJa: '必須・延期可・分担可を平時から分ける。',
        fluctuationSwitchJa: '当日の量、締切、同時進行数を一段下げる。',
        returnPathJa:
          '本人の希望、回復と業務状況を確認し、維持・再調整・増減を選ぶ。元の量へ戻すことを既定にしない。',
      },
      {
        id: 'schedule',
        labelJa: '開始・終了・勤務日',
        ordinaryOptionJa: '時差、短時間、在宅、連続勤務を避ける選択肢を示す。',
        fluctuationSwitchJa:
          '開始延期、早退、勤務日の入替の判断者と、不在時の代行・連絡方法を決める。',
        returnPathJa:
          '日数、時間、仕事量の組合せを記録して調整する。切り分けて試せる場合も、必要な配慮を外して比較しない。',
      },
      {
        id: 'break-recovery',
        labelJa: '休憩・回復',
        ordinaryOptionJa:
          '休憩場所と取り方を選べる。決まった時刻の休憩だけで足りるか、必要時に中断できる方法も確かめる。',
        fluctuationSwitchJa:
          '保存して再開できる仕事と、その場の交代が必要な仕事を分ける。休憩の追加で仕事密度を上げない。',
        returnPathJa: '回復時間を先に削らず、持続性を確認してから変更する。',
      },
      {
        id: 'commute-treatment-life',
        labelJa: '通勤・治療・生活との衝突',
        ordinaryOptionJa: '通勤混雑、通院日、生活責任と勤務の衝突を予定段階で確認する。',
        fluctuationSwitchJa: '移動・待機・家庭負担を含む一日の総負荷から勤務条件を変える。',
        returnPathJa: '家族の無償支援や回復時間の削減に置き換わっていないか再確認する。',
      },
      {
        id: 'handover-return',
        labelJa: '引継ぎ・欠勤・復帰',
        ordinaryOptionJa:
          '途中の状態を残す方法を用意し、交代が必要な仕事では必要時の受入余力と期限の扱いも決める。',
        fluctuationSwitchJa: '本人の追加説明なしで、保留・代替・連絡が動く。',
        returnPathJa: '休んだ分を一括で戻さず、作業状態・決定事項・本人が望む役割へ再接続する。',
      },
      {
        id: 'pay-role-growth',
        labelJa: '収入・評価・役割・成長',
        ordinaryOptionJa: '勤務条件と、賃金・評価・役割・学習機会を別項目で説明する。',
        fluctuationSwitchJa: '一時的な変更を能力や意欲の評価へ自動変換しない。',
        returnPathJa: '本人が望む役割や機会へ再接続する判断日を置く。',
      },
    ],
    hypothesesJa: [
      {
        id: 'schedule-recovery-mismatch',
        titleJa: '勤務リズムと回復のずれ',
        observationJa: '特定の曜日、時間帯、連続勤務の後に働きづらさが強くなる。',
        alternativesJa: ['時間帯そのものより仕事内容が重い', '通勤や治療後の回復不足が重なる'],
        distinguishingQuestionJa:
          '同じ仕事量で時間帯だけを変えた日と、同じ時間帯で仕事量だけを変えた日はどう違うか。',
        decisionChangeJa: '勤務時刻を変えるか、仕事量・順序を変えるかが分かれる。',
      },
      {
        id: 'density-handover-conflict',
        titleJa: '短時間化による仕事密度と引継ぎの衝突',
        observationJa: '勤務時間を短くしたのに、急ぎや残務が増えて回復しない。',
        alternativesJa: ['業務の総量が変わっていない', '引継ぎや優先順位の決定権が曖昧'],
        distinguishingQuestionJa:
          '減らした時間の分、どの仕事がなくなり、誰へ移り、期限はどう変わったか。',
        decisionChangeJa: '時間変更を続けるか、業務量・権限・代替要員を先に直すかが分かれる。',
      },
      {
        id: 'total-life-burden',
        titleJa: '通勤・治療・生活を含む総負担の蓄積',
        observationJa: '職場では対応できていても、帰宅後や休日の回復負担が増える。',
        alternativesJa: ['通勤負荷が大きい', '家庭責任や治療日との組合せが変動する'],
        distinguishingQuestionJa: '勤務時間外に、誰のどの負担や回復時間が増減しているか。',
        decisionChangeJa:
          '職場内の休憩だけでなく、場所・勤務日・家族負担の移転を見直すかが分かれる。',
      },
      {
        id: 'information-opportunity-risk',
        titleJa: '情報共有・評価・収入への不安で選択肢を使えない',
        observationJa: '制度や選択肢はあるが、利用や相談が遅れる。',
        alternativesJa: ['共有範囲が本人に見えない', '評価・役割・収入への影響が説明されていない'],
        distinguishingQuestionJa:
          '誰に何が伝わり、利用後の評価・収入・役割がどう扱われると分かれば選べるか。',
        decisionChangeJa: '勤務条件より先に、情報統制と不利益防止の運用を直すかが分かれる。',
      },
    ],
    reversibleTrialJa: {
      titleJa: '実施前に、変更する条件と見直し方を合意する',
      boundaryJa:
        '本人が選び、実装権限を持つ人が合意できる範囲だけで試します。医療・安全上の判断が必要な場合は職場だけで決めません。',
      fieldsJa: [
        {
          labelJa: '本人が守りたいこと',
          promptJa: '仕事、健康、生活、収入、参加のうち今回優先するもの',
        },
        {
          labelJa: '組み合わせて変える条件',
          promptJa: '時間、仕事量、休憩、引継ぎなど、同時に必要な変更とその理由',
        },
        {
          labelJa: '変えない条件と解釈の限界',
          promptJa:
            '無理なく切り分けられる場合は変更を絞る。複数を変えた結果を一つの条件の効果と断定しない',
        },
        { labelJa: '期間と確認日', promptJa: '試す期間、途中確認、終了または更新を決める日' },
        { labelJa: '判断者と実装担当', promptJa: '承認、現場実装、記録、緊急時の担当' },
        { labelJa: '情報の範囲', promptJa: '共有してよい仕事条件と、共有しない個人情報' },
      ],
      observationDomainsJa: [
        '本人の健康・回復',
        '仕事の実行',
        '生活・家族負担',
        '収入・評価・機会',
        '同僚・管理者の負担',
      ],
      stopJa: [
        '健康・安全の悪化',
        '本人が停止を希望',
        '仕事密度や残業の増大',
        '家族・同僚への未合意の負担移転',
        '評価・収入・役割の予期しない不利益',
      ],
    },
    implementationChecksJa: [
      {
        id: 'not-implemented',
        labelJa: 'まだ実施できていない',
        nextJa:
          '担当者不在、代替要員不足、期限の未変更など、職場側で実施できなかった理由を先に直します。試していない案を「効果がなかった」と扱いません。本人が実施を選ばなかった場合も、不従順や失敗とは扱いません。',
      },
      {
        id: 'partial-or-unknown',
        labelJa: '一部だけ・まだ分からない',
        nextJa:
          '予定と実際の違い、誰のどの様子が分かっていないかを確認します。無変化と決めつけず、安全を確保したうえで、追加確認・再調整・保留のどれにするか本人と決めます。',
      },
      {
        id: 'implemented',
        labelJa: '実施し、様子を確認できた',
        nextJa:
          'ここで初めて、実施した条件で何が変わったかを分けて見ます。勤務が続いたことだけで成功とせず、健康・生活・仕事の質・機会・周囲の負担を確かめます。',
      },
    ],
    outcomeRoutesJa: [
      {
        resultJa: '改善した',
        meaningJa: 'この条件と期間では役立った可能性。誰にでも効く方法とはまだ言えない。',
        nextJa:
          '本人が続けたいか、無理なく続くかを確認する。他の人へ自動適用せず、選択肢と担当手順に改善点を戻す。',
      },
      {
        resultJa: '変わらなかった',
        meaningJa:
          '本人の努力不足ではなく、変えた条件・観察期間・目標のどれかが合っていない可能性。',
        nextJa:
          '実施内容と観察期間を確かめたうえで、別の見立て・条件の組合せ・目標を検討する。元の条件へ戻すことを自動的に選ばない。',
      },
      {
        resultJa: '悪化した・中断した',
        meaningJa: '安全、健康、仕事、生活、機会のどこが悪化したかを分ける。',
        nextJa:
          '問題のある作業・変更を止め、安全な代替や必要な専門経路へつなぐ。元の条件が安全とは限らず、同じ試行を自動反復しない。',
      },
      {
        resultJa: '一部は良いが別の負担が増えた',
        meaningJa: '混合結果。得られた利益と、移った負担を同じ成功指標にまとめない。',
        nextJa: '利益を残せるか検討し、負担を受けた人・領域と一緒に条件を組み直す。',
      },
    ],
    informationControlJa:
      'このページでは診断名、症状、個別事情を入力・送信・保存しません。チェックはこの画面内だけの一時的な確認です。実際の相談では、本人が共有する情報と相手を選び、共有しない選択を残します。',
    claimBoundaryJa:
      'これは組織準備と条件付き支援仮説をつくるための道具です。診断、個人の適性、法的結論、医療判断、効果保証、唯一の正解を示しません。',
  },
};

export const NBL_WORK_DESIGN_GUIDE_V2 = {
  version: 'v6-alpha-current30-complete-2026-08-17',
  sourceBaselinePath: 'docs/guidebook/jac-27-frame-edition.md',
  titleJa: '仕事設計ガイド2.0',
  promiseJa:
    '本人だけの努力に頼らず、日々の困りごとから、職場・支援側で共通して使える仕事の選択肢と対応の段取りを整える。個別の相談には、その基盤を使い、足りなければ整えながら対応する。',
  scopeJa:
    '10テーマは、共通基盤を探すための現在の整理であり、就労支援の全問題を10の対策へ還元したものではありません。ガイドは共通して用意できる段取り・選択肢、相談事例はそれを本人・仕事・資源・制度に合わせて使う個別対応を主に扱います。基盤の完成を相談の前提にせず、職場で取り組める一つから始めます。',
  classificationAxisJa:
    '10の準備システムを、職場・支援組織が主として何を運用する責任を持つかで、決める・整える・つなぐ・配分する・確かめ直すの5区分に整理します。複数区分に関係するシステムも、主たる責任と成果物で一か所に置きます。',
  crossCuttingRuleJa:
    '本人統制、公正、停止・エスカレーション、負担移転、人間による見直しは一つの区分だけの責任ではなく、全10システムにかかる品質条件です。5区分は必須の時系列手順でもありません。',
  currentGuideAuditJa:
    '現行27フレームの参照IDを10テーマへ対応づけています。この対応と件数の検査は、具体的条件・反例・判断の違いを全件継承できたことの検証ではありません。実際の相談と仕事設計で、元の詳細が次の判断へ残っているかを確認します。旧コア由来の効果順位・因果表現、障害種別からの近道、固定的な数値処方、本人の自己管理へ負担を寄せる記述は、根拠と役割を再監査せず継承しません。',
  systems: NBL_WORK_DESIGN_GUIDE_V2_SYSTEMS,
  currentFrames: NBL_WORK_DESIGN_GUIDE_V2_CURRENT_FRAMES,
  sourceLensCount: 14,
  seedCaseCount: 8,
  migratedCurrentEntryCount: 30,
  newMigrationCaseCount: 22,
  existingCanonicalAliasCount: 6,
  currentEntryCarryingCaseCount: 25,
  canonicalPreviewCaseCount: 30,
  claimCeilingJa:
    '組織準備と条件付き支援仮説の開発候補。個人の事実、診断、適性、現行法、効果、因果、予後、専門性認証、公開承認を確定しない。',
} as const;

export function validateNblWorkDesignGuideV2(): string[] {
  // Inventory/reference and field-shape checks only. These do not establish
  // semantic inheritance, exhaustive expertise, or feasibility of an arrangement.
  const errors: string[] = [];
  const systems = NBL_WORK_DESIGN_GUIDE_V2_SYSTEMS;
  const systemIds = systems.map((item) => item.systemId);
  const expectedFrameIds = NBL_WORK_DESIGN_GUIDE_V2_CURRENT_FRAMES.map(
    (item) => item.frameId,
  ).sort();
  const mappedFrameIds = systems.flatMap((item) => item.currentGuideFrameIds).sort();
  const sourceLensIds = new Set(systems.flatMap((item) => item.sourceLensRefs));
  const caseBriefIds = new Set(systems.flatMap((item) => item.linkedCaseBriefIds));
  const expectedLayerMembership: Record<NblWorkDesignGuideV2LayerId, string[]> = {
    decision_and_information_governance: ['WDG2-01', 'WDG2-02'],
    work_conditions_and_access: ['WDG2-03', 'WDG2-04', 'WDG2-05'],
    transition_and_advice_implementation: ['WDG2-06', 'WDG2-07'],
    burden_resource_and_opportunity_allocation: ['WDG2-08', 'WDG2-09'],
    implementation_outcome_revision: ['WDG2-10'],
  };

  if (systems.length !== 10) errors.push(`expected 10 readiness systems, found ${systems.length}`);
  if (new Set(systemIds).size !== systemIds.length)
    errors.push('work design guide system ids must be unique');
  if (JSON.stringify(mappedFrameIds) !== JSON.stringify(expectedFrameIds))
    errors.push('all 27 current guide frames must be mapped exact-once');
  if (sourceLensIds.size !== 14)
    errors.push(`all 14 closed source lenses must be represented, found ${sourceLensIds.size}`);
  if (caseBriefIds.size !== 30)
    errors.push(
      `all 30 canonical preview cases must link to the guide, found ${caseBriefIds.size}`,
    );
  for (const layerId of Object.keys(expectedLayerMembership) as NblWorkDesignGuideV2LayerId[]) {
    const actual = systems
      .filter((item) => item.layerId === layerId)
      .map((item) => item.systemId)
      .sort();
    const expected = [...expectedLayerMembership[layerId]].sort();
    if (JSON.stringify(actual) !== JSON.stringify(expected))
      errors.push(`${layerId} must retain its primary-function exact membership`);
  }

  for (const item of systems) {
    if (item.installBeforeCaseJa.length < 4)
      errors.push(`${item.systemId} needs at least four before-case infrastructure actions`);
    if (item.ownersJa.length < 2 || item.artifactsJa.length < 3)
      errors.push(`${item.systemId} must name owners and operational artifacts`);
    if (item.caseActivationJa.length < 3 || item.individualizationQuestionsJa.length < 3)
      errors.push(`${item.systemId} must connect readiness to case individualization`);
    if (item.burdenAndEquityChecksJa.length < 2)
      errors.push(`${item.systemId} must retain burden and equity checks`);
    if (
      !item.stopAndEscalationJa ||
      !item.outcomeReviewJa ||
      !item.currentGuideDeltaJa ||
      item.sourceLensRefs.length < 3
    )
      errors.push(`${item.systemId} lost a boundary, delta, or multi-lens trace`);
  }

  for (const module of Object.values(NBL_WORK_DESIGN_GUIDE_V2_OPERATIONAL_MODULES)) {
    if (!systemIds.includes(module.systemId))
      errors.push(`${module.systemId} operational module has no matching guide system`);
    if (module.readinessChecksJa.length < 6 || module.conditionRowsJa.length < 6)
      errors.push(`${module.systemId} operational module lost a readiness or condition dimension`);
    if (module.hypothesesJa.length < 3 || module.outcomeRoutesJa.length < 4)
      errors.push(
        `${module.systemId} operational module must preserve plural hypotheses and outcome revision`,
      );
    if (
      module.reversibleTrialJa.observationDomainsJa.length < 5 ||
      module.reversibleTrialJa.stopJa.length < 4 ||
      !module.informationControlJa ||
      !module.claimBoundaryJa
    )
      errors.push(
        `${module.systemId} operational module lost authority, stop, or information boundaries`,
      );
  }

  return errors;
}
