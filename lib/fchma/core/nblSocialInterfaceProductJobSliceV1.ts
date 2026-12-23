import { nblVirtualNewsArticles } from '@/lib/content/nblVirtualNews';
import { NBL_CONSULTATION_CASE_V2_PRODUCTION_BRIEFS } from './nblConsultationCaseV2ProductCoDevelopment';
import {
  NBL_WORK_DESIGN_GUIDE_V2_CURRENT_FRAMES,
  NBL_WORK_DESIGN_GUIDE_V2_SYSTEMS,
} from './nblWorkDesignGuideV2';

export type NblAxiomProductJobId =
  | 'home'
  | 'virtual_news'
  | 'consultation_cases'
  | 'work_design_guide'
  | 'reports'
  | 'toolkit'
  | 'condition_window'
  | 'method_and_trust'
  | 'projects'
  | 'site_accountability';

export type NblVerticalSliceProductId =
  | 'consultation_case'
  | 'work_design_guide'
  | 'toolkit'
  | 'virtual_news';

export type NblProjectionDepthId = 'D0' | 'D1' | 'D2' | 'D3';

export type NblProjectionFieldId =
  | 'situation'
  | 'interaction_reframe'
  | 'plural_hypotheses'
  | 'discriminating_question'
  | 'conditional_next_moves'
  | 'person_control'
  | 'actor_authority'
  | 'stop_conditions'
  | 'outcome_revision'
  | 'current_axiom_baseline'
  | 'source_lens_trace'
  | 'cross_product_handoff';

export type NblSocialInterfaceJobContract = {
  primaryActorJa: string;
  startingSituationJa: string;
  defaultFailureJa: string;
  recognitionShiftJa: string;
  nextActionJa: string;
  systemHandoffJa: string;
  depthPromiseJa: string;
  meaningInvariantsJa: string[];
  authorityBoundaryJa: string;
  observableUseSignalJa: string;
  canonicalRefs: string[];
};

export type NblProjectionDepthContract = {
  depthId: NblProjectionDepthId;
  readerPromiseJa: string;
  requiredFields: NblProjectionFieldId[];
  optionalFields: NblProjectionFieldId[];
  hiddenFields: NblProjectionFieldId[];
};

export type NblProductJobProjection = {
  productId: NblVerticalSliceProductId;
  labelJa: string;
  routeOrSurface: string;
  productJobJa: string;
  contract: NblSocialInterfaceJobContract;
  currentBaseline: Array<{ capabilityId: string; descriptionJa: string }>;
  preservedBaselineIds: string[];
  addedCapabilities: Array<{ capabilityId: string; descriptionJa: string }>;
  depthContracts: NblProjectionDepthContract[];
  output: {
    eyebrowJa: string;
    titleJa: string;
    leadJa: string;
    useJa: string;
    contentBlocksJa: string[];
    handoffProductIds: NblVerticalSliceProductId[];
  };
  claimCeilingJa: string;
  prohibitedClaims: string[];
};

const PRODUCT_JOB_IDS: NblAxiomProductJobId[] = [
  'home',
  'virtual_news',
  'consultation_cases',
  'work_design_guide',
  'reports',
  'toolkit',
  'condition_window',
  'method_and_trust',
  'projects',
  'site_accountability',
];

/**
 * Current Axiom product topology. The former eight-issue map is not a current
 * product or module: its public-recognition job was absorbed into Virtual News.
 * Keep that supersession explicit so later planning cannot revive an eleventh
 * product from a historical route or artifact.
 */
export const NBL_CURRENT_AXIOM_PRODUCT_TOPOLOGY_V1 = {
  productJobs: PRODUCT_JOB_IDS,
  embeddedModules: [],
  absorbedLegacyConcepts: [
    {
      legacyConceptId: 'eight_issue_map',
      formerLabelJa: '8つの課題の地図',
      absorbedIntoProductJobId: 'virtual_news' as const,
      currentStatus: 'not_a_current_product_or_module',
      supersessionJa:
        '問題を分かりやすく可視化して社会的な共同認識を作る目的は、NBLバーチャル・ニュースへ吸収された。現行サイトの独立プロダクト又は埋め込みmoduleとして数えない。',
    },
  ],
  crossProductInfrastructure: [
    {
      infrastructureId: 'search',
      path: '/search',
      roleJa: '十のproduct jobsを横断して適切な入口へ導く。独立した意味プロダクトではない。',
    },
  ],
} as const;

const ALL_PROJECTION_FIELDS: NblProjectionFieldId[] = [
  'situation',
  'interaction_reframe',
  'plural_hypotheses',
  'discriminating_question',
  'conditional_next_moves',
  'person_control',
  'actor_authority',
  'stop_conditions',
  'outcome_revision',
  'current_axiom_baseline',
  'source_lens_trace',
  'cross_product_handoff',
];

function depth(
  depthId: NblProjectionDepthId,
  readerPromiseJa: string,
  requiredFields: NblProjectionFieldId[],
  optionalFields: NblProjectionFieldId[],
): NblProjectionDepthContract {
  const visible = new Set([...requiredFields, ...optionalFields]);
  return {
    depthId,
    readerPromiseJa,
    requiredFields,
    optionalFields,
    hiddenFields: ALL_PROJECTION_FIELDS.filter((field) => !visible.has(field)),
  };
}

const SHARED_CANONICAL_REFS = [
  'CC2-PROD-03',
  'WDG2-03',
  'WDG2-08',
  'WDG2-10',
  'VN-team-fairness-work-allocation-redesign',
];

const SHARED_PROHIBITED_CLAIMS = [
  'individual_fact_or_fit',
  'diagnosis_or_medical_judgment',
  'legal_or_hr_finality',
  'support_effect_or_causality',
  'prognosis',
  'expert_adequacy_or_superiority',
  'public_release_approval',
];

const consultationDepths = [
  depth(
    'D0',
    '相談者の一言をそのまま入口にし、本人批判にも同僚批判にも閉じず、次の一問を持ち帰れる。',
    ['situation', 'interaction_reframe', 'discriminating_question', 'cross_product_handoff'],
    ['current_axiom_baseline'],
  ),
  depth(
    'D1',
    '複数の可能性と、答えによって異なる次手を比較できる。',
    [
      'situation',
      'interaction_reframe',
      'plural_hypotheses',
      'discriminating_question',
      'conditional_next_moves',
      'person_control',
      'cross_product_handoff',
    ],
    ['actor_authority', 'stop_conditions'],
  ),
  depth(
    'D2',
    '対話を正式な業務再配分、停止、結果確認へ接続できる。',
    [
      'situation',
      'interaction_reframe',
      'plural_hypotheses',
      'discriminating_question',
      'conditional_next_moves',
      'person_control',
      'actor_authority',
      'stop_conditions',
      'outcome_revision',
      'current_axiom_baseline',
      'cross_product_handoff',
    ],
    ['source_lens_trace'],
  ),
  depth(
    'D3',
    '根拠の部分性、反証、権限、負担移転を含む全構造を検証できる。',
    ALL_PROJECTION_FIELDS,
    [],
  ),
];

const guideDepths = [
  depth(
    'D0',
    '特定の本人を想定しなくても、職場側の準備性を一問で点検できる。',
    ['situation', 'interaction_reframe', 'current_axiom_baseline', 'cross_product_handoff'],
    ['discriminating_question'],
  ),
  depth(
    'D1',
    '仕事の可視化、負担の正式配分、結果の見直しという三つのシステムを選べる。',
    [
      'situation',
      'interaction_reframe',
      'discriminating_question',
      'conditional_next_moves',
      'actor_authority',
      'cross_product_handoff',
    ],
    ['person_control', 'stop_conditions'],
  ),
  depth(
    'D2',
    '担当、運用周期、成果物、停止、結果レビューまで実務へ落とせる。',
    [
      'situation',
      'interaction_reframe',
      'discriminating_question',
      'conditional_next_moves',
      'person_control',
      'actor_authority',
      'stop_conditions',
      'outcome_revision',
      'current_axiom_baseline',
      'cross_product_handoff',
    ],
    ['plural_hypotheses', 'source_lens_trace'],
  ),
  depth(
    'D3',
    '現行ガイドの具体的な27項目との関係と、根拠・限界まで確かめられる。',
    ALL_PROJECTION_FIELDS,
    [],
  ),
];

const toolkitDepths = [
  depth(
    'D0',
    '会議の冒頭で、善意や不満ではなく「移動した仕事」を同じ紙面で見られる。',
    ['situation', 'interaction_reframe', 'current_axiom_baseline', 'cross_product_handoff'],
    ['discriminating_question'],
  ),
  depth(
    'D1',
    '増えた仕事、減らす仕事、担当、期限、見直し日を一枚に置ける。',
    [
      'situation',
      'interaction_reframe',
      'discriminating_question',
      'conditional_next_moves',
      'actor_authority',
      'cross_product_handoff',
    ],
    ['person_control', 'stop_conditions'],
  ),
  depth(
    'D2',
    '本人・同僚・管理者の負担を分け、停止と結果更新を会議記録へ残せる。',
    [
      'situation',
      'interaction_reframe',
      'discriminating_question',
      'conditional_next_moves',
      'person_control',
      'actor_authority',
      'stop_conditions',
      'outcome_revision',
      'current_axiom_baseline',
      'cross_product_handoff',
    ],
    ['plural_hypotheses', 'source_lens_trace'],
  ),
  depth(
    'D3',
    'この道具が判断を代わらず、もとの可能性と根拠へ戻れることを確かめられる。',
    ALL_PROJECTION_FIELDS,
    [],
  ),
];

const virtualNewsDepths = [
  depth(
    'D0',
    '個人の善意で吸収していた仕事を会社の業務表へ戻す未来像を短くつかめる。',
    ['situation', 'interaction_reframe', 'current_axiom_baseline', 'cross_product_handoff'],
    ['discriminating_question'],
  ),
  depth(
    'D1',
    '架空企業の具体的な運用を、現在の上司依存・見えない参加の課題と比べられる。',
    [
      'situation',
      'interaction_reframe',
      'discriminating_question',
      'conditional_next_moves',
      'current_axiom_baseline',
      'cross_product_handoff',
    ],
    ['plural_hypotheses', 'actor_authority'],
  ),
  depth(
    'D2',
    '記事の実装模型を、自組織の相談・設計・会議へ戻して検討できる。',
    [
      'situation',
      'interaction_reframe',
      'plural_hypotheses',
      'discriminating_question',
      'conditional_next_moves',
      'person_control',
      'actor_authority',
      'stop_conditions',
      'outcome_revision',
      'current_axiom_baseline',
      'cross_product_handoff',
    ],
    ['source_lens_trace'],
  ),
  depth(
    'D3',
    '架空記事の根拠、非実在性、言える範囲、他のコンテンツとの整合を確かめられる。',
    ALL_PROJECTION_FIELDS,
    [],
  ),
];

export const NBL_CC2_PROD_03_PRODUCT_JOB_SLICE_V1 = {
  sliceId: 'CC2-PROD-JOB-SLICE-01',
  version: 'v1-2026-08-19',
  lane: 'Axiom Development',
  status: 'integrated_preview_candidate',
  titleJa: '善意の穴埋めを、正式な仕事設計へ戻す',
  socialProblemJa:
    '配慮への賛否として語ると、本人、同僚、管理者の間を移動した仕事と、誰が決め直すべきかが見えなくなる。',
  canonicalMeaningJa:
    '同僚の負担を本人の価値・能力・配慮の正当性へ結びつけず、通常の繁忙、短期の相互支援、固定化した非公式な穴埋めを区別する。仕事、担当、期限、権限、評価、資源を正式に再配分し、本人参加、同僚負担、仕事品質、管理負担を別々に確認して見直す。',
  canonicalRefs: SHARED_CANONICAL_REFS,
  regressionGuard: {
    decisionJa:
      '新しい内容は、現行サイトの具体的な記事、27のガイド項目、共有ツール、相談入口を短い理念文へ置き換えない。その具体性を守った上で、一つの課題を四つの使い方でつなぎ、答えで変わる次手、権限、停止、結果の見直しを加える。',
    failureConditionsJa: [
      '現行Virtual News記事を短い未来像へ置換する。',
      '現行27フレームの具体的な職場行動を抽象原則へ圧縮する。',
      'toolkitを読み物又は注意書きにし、会議で残る成果物を作らない。',
      '相談事例を一つの正解又は配慮推奨へ閉じる。',
      'Virtual Newsへ役割を吸収済みの旧構想を、現行製品又はmoduleとして再び分ける。',
    ],
  },
  projections: [
    {
      productId: 'consultation_case',
      labelJa: '相談事例2.0',
      routeOrSurface: '/preview/consultation-case-v2-production-set',
      productJobJa: '部分的な相談語を保ったまま、責任帰属を急がず、次の判断を変える問いへほどく。',
      contract: {
        primaryActorJa: '負担を感じている同僚、相談を受ける管理者・支援者、役割変更を受ける本人',
        startingSituationJa: '「配慮には賛成だが、穴埋めがいつも私たちに来る」という相談が出た。',
        defaultFailureJa: '本人への非難、同僚の理解不足、又は配慮の正当性の二択に閉じる。',
        recognitionShiftJa:
          '人の態度から、移動した仕事・正式性・所有者・期限・評価・資源の設計へ移る。',
        nextActionJa: '正式な再配分か見えない穴埋めかを問い、答えに応じて異なる次手を選ぶ。',
        systemHandoffJa:
          'WDG2-03、WDG2-08、WDG2-10を開き、業務表・負担配分・結果レビューへ接続する。',
        depthPromiseJa:
          'まず相談の言葉と一問をつかみ、必要に応じて複数の可能性、実装条件、根拠と反対材料まで進める。',
        meaningInvariantsJa: [
          '同僚負担を本人の価値や能力の証明にしない。',
          '通常繁忙、短期相互支援、固定化した穴埋めを区別する。',
          '本人参加、同僚負担、仕事品質、管理負担を別結果として扱う。',
        ],
        authorityBoundaryJa: '業務配分・人員・評価は管理者が決め、支援者は負担構造の可視化まで。',
        observableUseSignalJa: '相談後の記録に、移動した仕事、決定者、期限、見直し日が残る。',
        canonicalRefs: SHARED_CANONICAL_REFS,
      },
      currentBaseline: [
        {
          capabilityId: 'CASE-current-partial-utterance',
          descriptionJa: '相談者の短い言葉から入る。',
        },
        {
          capabilityId: 'CASE-current-structural-reading',
          descriptionJa: '本人の問題だけでなく仕事条件へ読み替える。',
        },
        { capabilityId: 'CASE-current-next-step', descriptionJa: '読後に相談又は設計へ進める。' },
      ],
      preservedBaselineIds: [
        'CASE-current-partial-utterance',
        'CASE-current-structural-reading',
        'CASE-current-next-step',
      ],
      addedCapabilities: [
        {
          capabilityId: 'CASE-v2-plural-falsifiable',
          descriptionJa: '三つの反証可能な可能性を並べる。',
        },
        {
          capabilityId: 'CASE-v2-decision-changing-question',
          descriptionJa: '答えで次手が変わる一問を置く。',
        },
        {
          capabilityId: 'CASE-v2-burden-outcome-split',
          descriptionJa: '本人・同僚・管理・仕事の結果を分ける。',
        },
      ],
      depthContracts: consultationDepths,
      output: {
        eyebrowJa: '相談の一言から',
        titleJa: '「配慮に賛成」と「このままでは続かない」を、対立にしない。',
        leadJa:
          'まず、誰が悪いかではなく、どの仕事がどこへ移り、それが正式に決められたかを確認します。',
        useJa: '初回相談、管理者面談、支援者との事前整理で使う。',
        contentBlocksJa: [
          '可能性A：業務再配分の所有者・期限・評価が未設計。',
          '可能性B：全員共通の繁忙・欠員問題が重なっている。',
          '逆の可能性：短期の相互支援は妥当で、固定化だけが問題。',
          '判断を変える一問：正式な再配分ですか、見えない穴埋めですか。誰が決め、いつ見直し、評価へどう反映しますか。',
        ],
        handoffProductIds: ['work_design_guide', 'toolkit', 'virtual_news'],
      },
      claimCeilingJa: '架空事例に基づく構造・支援仮説候補。',
      prohibitedClaims: SHARED_PROHIBITED_CLAIMS,
    },
    {
      productId: 'work_design_guide',
      labelJa: '仕事設計ガイド2.0',
      routeOrSurface: '/preview/consultation-case-v2-production-set',
      productJobJa:
        '個別相談の前から、仕事と負担を正式に配分し、結果から見直せる組織基盤を整える。',
      contract: {
        primaryActorJa: '現場管理者、人事・労務、業務設計、人員・予算決裁者、支援機関の責任者',
        startingSituationJa:
          '配慮は行われるが、移動した仕事、代替要員、評価、見直しが担当者の善意に依存する。',
        defaultFailureJa: '本人の準備性又は同僚の理解を改善対象にし、組織の仕事設計を残す。',
        recognitionShiftJa:
          '配慮の理解から、職務可視化・資源配分・結果更新の三つの平時インフラへ移る。',
        nextActionJa: '業務表、負担配分表、実装状態ログのうち未整備な一つをownerと期限付きで作る。',
        systemHandoffJa:
          '個別相談ではCC2-PROD-03を起動し、会議ではtoolkit、将来像の共有ではVirtual Newsを使う。',
        depthPromiseJa:
          'まず職場側の準備を一問で確かめ、必要に応じて三つの仕組み、担当・周期・成果物、現行27項目との関係まで進める。',
        meaningInvariantsJa: [
          '特定の障害者がいなくても整備できる。',
          '現行27フレームの具体的な仕事・環境・参加設計を失わない。',
          '追加業務と同時に減らす仕事、資源、期限、再決裁日を決める。',
        ],
        authorityBoundaryJa:
          '組織準備と条件付き支援仮説であり、個別配慮、雇用、法務、医療の最終判断をしない。',
        observableUseSignalJa:
          'owner、運用周期、成果物、停止条件、結果レビュー日が通常業務として残る。',
        canonicalRefs: SHARED_CANONICAL_REFS,
      },
      currentBaseline: [
        {
          capabilityId: 'GUIDE-current-27-concrete-frames',
          descriptionJa: '27の具体的な職場行動を持つ。',
        },
        {
          capabilityId: 'GUIDE-current-workplace-readiness-shift',
          descriptionJa: '本人ではなく職場・支援側の準備性を問う。',
        },
        {
          capabilityId: 'GUIDE-current-condition-detail',
          descriptionJa: '病気・障害固有の詳細を仕事条件へ結ぶ。',
        },
      ],
      preservedBaselineIds: [
        'GUIDE-current-27-concrete-frames',
        'GUIDE-current-workplace-readiness-shift',
        'GUIDE-current-condition-detail',
      ],
      addedCapabilities: [
        {
          capabilityId: 'GUIDE-v2-formal-operating-system',
          descriptionJa: '担当・周期・成果物を組織運用へ固定する。',
        },
        {
          capabilityId: 'GUIDE-v2-burden-resource-allocation',
          descriptionJa: '負担、代替要員、資源、減らす仕事を正式配分する。',
        },
        {
          capabilityId: 'GUIDE-v2-outcome-human-revision',
          descriptionJa: '実装・無変化・悪化・中断・人間修正を戻す。',
        },
      ],
      depthContracts: guideDepths,
      output: {
        eyebrowJa: '相談が起きる前から',
        titleJa: '三つの仕組みを、平時の仕事インフラにする。',
        leadJa: '仕事を見える単位にし、支援コストを正式に配分し、結果から設計を更新します。',
        useJa: '人事・管理職・支援機関の体制点検、運用設計、管理職研修で使う。',
        contentBlocksJa: [
          '仕事の分け方・進め方：職務、工程、品質基準を見える単位にする。',
          'チームの負担と応援体制：代替要員、資源、減らす仕事を同時に決める。',
          '試した結果の振り返り：実装、無変化、悪化、中断、人間修正を次の設計へ戻す。',
        ],
        handoffProductIds: ['consultation_case', 'toolkit', 'virtual_news'],
      },
      claimCeilingJa: '組織準備と条件付き支援仮説の開発候補。',
      prohibitedClaims: SHARED_PROHIBITED_CLAIMS,
    },
    {
      productId: 'toolkit',
      labelJa: 'ツールキット',
      routeOrSurface: '/preview/consultation-case-v2-production-set#product-job-slice',
      productJobJa:
        '会議参加者が同じ対象を見ながら、移動した仕事と次の決定を一枚に残せるようにする。',
      contract: {
        primaryActorJa: '本人が参加するケース会議、職場会議、支援者会議の進行役と参加者',
        startingSituationJa:
          '不満、善意、配慮、忙しさの言葉はあるが、移動した仕事と判断者が同じ表にない。',
        defaultFailureJa: '説明資料を読んで終わる、又は本人と同僚のどちらが正しいかを決める。',
        recognitionShiftJa:
          '態度の議論から、増えた仕事・減らす仕事・owner・期限・見直し日の共同作業へ移る。',
        nextActionJa: '「見えない穴埋めを仕事設計へ戻す1枚」を会議で埋め、未決事項を権限者へ渡す。',
        systemHandoffJa: '背景理解は相談事例、組織整備は設計ガイド、将来像はVirtual Newsへ戻る。',
        depthPromiseJa:
          'まず共有図で同じ対象を見て、必要に応じて記入欄、停止・結果確認、もとの根拠まで進める。',
        meaningInvariantsJa: [
          '本人・同僚・管理者の観察を混ぜない。',
          '追加する仕事だけでなく、減らす・延期する仕事を決める。',
          '会議成果物は判断を代替せず、権限者と本人参加へ渡す。',
        ],
        authorityBoundaryJa: '会議道具は業務配分、配慮、評価、雇用の最終判断を行わない。',
        observableUseSignalJa:
          '会議後に業務、担当、減らす仕事、期限、決裁者、見直し日の空欄が残らない。',
        canonicalRefs: SHARED_CANONICAL_REFS,
      },
      currentBaseline: [
        {
          capabilityId: 'TOOL-current-shared-cognitive-object',
          descriptionJa: '図解や4コマを同じ対象として共有する。',
        },
        {
          capabilityId: 'TOOL-current-meeting-training-use',
          descriptionJa: '会議・研修・記録で使う。',
        },
        {
          capabilityId: 'TOOL-current-nonjudgment-boundary',
          descriptionJa: '判断代替ではない認知補助物として扱う。',
        },
      ],
      preservedBaselineIds: [
        'TOOL-current-shared-cognitive-object',
        'TOOL-current-meeting-training-use',
        'TOOL-current-nonjudgment-boundary',
      ],
      addedCapabilities: [
        {
          capabilityId: 'TOOL-v2-work-allocation-sheet',
          descriptionJa: '移動した仕事を一枚へ記録する。',
        },
        {
          capabilityId: 'TOOL-v2-decision-owner-and-review',
          descriptionJa: '決裁者・期限・見直し日を必須にする。',
        },
        {
          capabilityId: 'TOOL-v2-multiactor-outcome',
          descriptionJa: '本人・同僚・管理・仕事の結果を分ける。',
        },
      ],
      depthContracts: toolkitDepths,
      output: {
        eyebrowJa: '会議で残す一枚',
        titleJa: '見えない穴埋めを、仕事設計へ戻す1枚',
        leadJa: '誰かの善意を責めず、移動した仕事を正式な決定へ戻すための会議道具です。',
        useJa: '15〜30分の職場会議、ケース会議、研修演習で使う。',
        contentBlocksJa: [
          '1. いま増えた・移動した仕事は何か。',
          '2. 本人・同僚・管理者はそれぞれ何を観察しているか。',
          '3. 追加するなら、何を減らす・延期するか。',
          '4. 誰が決め、誰が実装し、いつ見直すか。',
          '5. 本人参加、仕事品質、同僚負担、管理負担をどう分けて確認するか。',
          '6. 無償負担、安全余裕、評価不利益が生じたらどこで止めるか。',
        ],
        handoffProductIds: ['consultation_case', 'work_design_guide', 'virtual_news'],
      },
      claimCeilingJa: '会議・研修用の認知補助物。',
      prohibitedClaims: SHARED_PROHIBITED_CLAIMS,
    },
    {
      productId: 'virtual_news',
      labelJa: 'NBLバーチャル・ニュース',
      routeOrSurface: '/toolkit-studio/virtual-news/team-fairness-work-allocation-redesign',
      productJobJa: '未実現の組織運用を架空ニュースとして具体化し、現在の議論と設計へ戻す。',
      contract: {
        primaryActorJa: '経営、人事、管理職、支援組織、地域連携者、社会課題に関心を持つ読者',
        startingSituationJa:
          '配慮後の同僚負担は見えるが、会社として別の運用を具体的に想像しにくい。',
        defaultFailureJa: '美談、企業批判、実在ニュース、又は配慮効果の証明として読む。',
        recognitionShiftJa:
          '「理解ある人」を増やす話から、移動した仕事を業務表・資源・評価へ戻す実装模型へ移る。',
        nextActionJa:
          '自組織との違いを一つ選び、相談事例、設計ガイド、会議道具で現在の条件を確認する。',
        systemHandoffJa: '架空記事から、相談事例・設計ガイド・toolkitへ直接戻す。',
        depthPromiseJa:
          'まず未来像を短くつかみ、必要に応じて架空記事、実装模型と現在への戻り先、根拠・限界・整合まで進める。',
        meaningInvariantsJa: [
          '実在ニュース、導入事例、効果実証と誤認させない。',
          '既存記事の具体的な業務表、運用、負担移転、議論の問いを残す。',
          '社会問題の可視化と共同認識づくりを、Virtual News自身の仕事として扱う。',
        ],
        authorityBoundaryJa: '架空の実装模型であり、個別配慮、現行法、効果、企業評価を確定しない。',
        observableUseSignalJa:
          '読者が記事の賛否ではなく、自組織で不足するowner・業務表・資源・見直し条件を一つ特定する。',
        canonicalRefs: SHARED_CANONICAL_REFS,
      },
      currentBaseline: [
        {
          capabilityId: 'VN-current-counterfactual-article',
          descriptionJa: '未実現の制度・企業運用を架空記事で具体化する。',
        },
        {
          capabilityId: 'VN-current-implementation-detail',
          descriptionJa: '業務表、手順、負担移転、議論の問いを具体化する。',
        },
        {
          capabilityId: 'VN-current-return-to-action',
          descriptionJa: '読後に相談・設計・会議へ戻す。',
        },
        {
          capabilityId: 'VN-current-public-recognition',
          descriptionJa:
            '複雑で古い問題を架空の具体像にし、読者が組織・制度の別の姿を共同で考えられるようにする。',
        },
      ],
      preservedBaselineIds: [
        'VN-current-counterfactual-article',
        'VN-current-implementation-detail',
        'VN-current-return-to-action',
        'VN-current-public-recognition',
      ],
      addedCapabilities: [
        {
          capabilityId: 'VN-v2-exact-case-guide-binding',
          descriptionJa: '記事を一つの相談事例と三つの準備システムへ直接つなぐ。',
        },
        {
          capabilityId: 'VN-v2-outcome-revision-return',
          descriptionJa: '未来像を結果更新と人間修正へ戻す。',
        },
        {
          capabilityId: 'VN-v2-cross-product-consistency',
          descriptionJa: '他の三製品と、失ってはならない見方と言える範囲を共有する。',
        },
      ],
      depthContracts: virtualNewsDepths,
      output: {
        eyebrowJa: '実装されたらニュースになる',
        titleJa: '配慮の後、誰が何を引き受けたか。架空企業N社、「見えない応援」を業務表に戻す',
        leadJa:
          '善意で吸収されていた代理対応、確認、待機を会社の仕事として記録し、資源・評価・見直しへ戻す架空記事です。',
        useJa: '経営会議、管理職研修、地域・支援組織との構想対話で使う。',
        contentBlocksJa: [
          '現行の全記事本文と、組織の柱、手順、負担移転、議論の問いを短縮せず保つ。',
          '架空記事の中で、上司依存、見えにくい参加、学びの循環を具体的な組織運用としてつなぐ。',
          '読後は、同じ課題を扱う相談事例、三つの準備システム、会議用1枚へ戻す。',
        ],
        handoffProductIds: ['consultation_case', 'work_design_guide', 'toolkit'],
      },
      claimCeilingJa: '架空の組織実装模型と公共討議の材料。',
      prohibitedClaims: SHARED_PROHIBITED_CLAIMS,
    },
  ] satisfies NblProductJobProjection[],
} as const;

export function validateNblCc2Prod03ProductJobSliceV1(): string[] {
  const errors: string[] = [];
  const topology = NBL_CURRENT_AXIOM_PRODUCT_TOPOLOGY_V1;
  const slice = NBL_CC2_PROD_03_PRODUCT_JOB_SLICE_V1;
  const expectedProductIds: NblVerticalSliceProductId[] = [
    'consultation_case',
    'work_design_guide',
    'toolkit',
    'virtual_news',
  ];

  if (topology.productJobs.length !== 10 || new Set(topology.productJobs).size !== 10)
    errors.push('current Axiom topology must contain ten distinct product jobs');
  if (
    topology.embeddedModules.length !== 0 ||
    topology.absorbedLegacyConcepts.length !== 1 ||
    topology.absorbedLegacyConcepts[0].legacyConceptId !== 'eight_issue_map' ||
    topology.absorbedLegacyConcepts[0].absorbedIntoProductJobId !== 'virtual_news' ||
    topology.absorbedLegacyConcepts[0].currentStatus !== 'not_a_current_product_or_module' ||
    (topology.productJobs as readonly string[]).includes('eight_issue_map')
  )
    errors.push(
      'eight-issue map must remain superseded by Virtual News, not a current module or job',
    );

  if (
    slice.projections.length !== 4 ||
    JSON.stringify(slice.projections.map((item) => item.productId).sort()) !==
      JSON.stringify([...expectedProductIds].sort())
  )
    errors.push('vertical slice must contain the four fixed product jobs exact-once');

  const caseBrief = NBL_CONSULTATION_CASE_V2_PRODUCTION_BRIEFS.find(
    (item) => item.briefId === 'CC2-PROD-03',
  );
  if (!caseBrief) errors.push('CC2-PROD-03 canonical brief is missing');
  const guideIds = new Set(NBL_WORK_DESIGN_GUIDE_V2_SYSTEMS.map((item) => item.systemId));
  for (const guideId of ['WDG2-03', 'WDG2-08', 'WDG2-10']) {
    if (!guideIds.has(guideId)) errors.push(`${guideId} canonical guide system is missing`);
  }
  const currentFrames = NBL_WORK_DESIGN_GUIDE_V2_CURRENT_FRAMES.map((item) => item.frameId).sort();
  const mappedFrames = NBL_WORK_DESIGN_GUIDE_V2_SYSTEMS.flatMap(
    (item) => item.currentGuideFrameIds,
  ).sort();
  if (JSON.stringify(currentFrames) !== JSON.stringify(mappedFrames))
    errors.push('work-design projection must preserve all current 27 frames exact-once');

  const virtualNews = nblVirtualNewsArticles.find(
    (article) => article.slug === 'team-fairness-work-allocation-redesign',
  );
  if (!virtualNews) {
    errors.push('current Virtual News work-allocation article is missing');
  } else {
    const requiredCurrentArticleCollections: ReadonlyArray<readonly unknown[]> = [
      virtualNews.keyPoints,
      virtualNews.articleSections,
      virtualNews.systemPillars,
      virtualNews.procedureSteps,
      virtualNews.burdenShiftCards,
      virtualNews.discussionQuestions,
      virtualNews.relatedLinks,
    ];
    if (requiredCurrentArticleCollections.some((items) => items.length === 0))
      errors.push('current Virtual News article must not be replaced by a thinner projection');
  }

  const sharedRefs = JSON.stringify([...slice.canonicalRefs].sort());
  const recognitionShifts = new Set<string>();
  const useSignals = new Set<string>();
  for (const projection of slice.projections) {
    if (JSON.stringify([...projection.contract.canonicalRefs].sort()) !== sharedRefs)
      errors.push(`${projection.productId} must bind the same canonical refs`);
    if (projection.contract.meaningInvariantsJa.length < 3)
      errors.push(`${projection.productId} must preserve at least three meaning invariants`);
    if (
      !projection.contract.primaryActorJa ||
      !projection.contract.startingSituationJa ||
      !projection.contract.defaultFailureJa ||
      !projection.contract.recognitionShiftJa ||
      !projection.contract.nextActionJa ||
      !projection.contract.systemHandoffJa ||
      !projection.contract.depthPromiseJa ||
      !projection.contract.authorityBoundaryJa ||
      !projection.contract.observableUseSignalJa
    )
      errors.push(`${projection.productId} has an incomplete social-interface job contract`);

    recognitionShifts.add(projection.contract.recognitionShiftJa);
    useSignals.add(projection.contract.observableUseSignalJa);

    const baselineIds = projection.currentBaseline.map((item) => item.capabilityId).sort();
    if (
      baselineIds.length < 3 ||
      JSON.stringify(baselineIds) !== JSON.stringify([...projection.preservedBaselineIds].sort())
    )
      errors.push(
        `${projection.productId} must preserve every fixed current-Axiom baseline capability`,
      );
    if (projection.addedCapabilities.length < 2)
      errors.push(
        `${projection.productId} must add material capability beyond the current baseline`,
      );
    const addedIds = projection.addedCapabilities.map((item) => item.capabilityId);
    if (addedIds.some((item) => baselineIds.includes(item)))
      errors.push(
        `${projection.productId} added capability ids must be distinct from the baseline`,
      );

    if (
      projection.depthContracts.length !== 4 ||
      new Set(projection.depthContracts.map((item) => item.depthId)).size !== 4
    )
      errors.push(`${projection.productId} must expose D0-D3 exact-once`);
    for (const depthContract of projection.depthContracts) {
      const partition = [
        ...depthContract.requiredFields,
        ...depthContract.optionalFields,
        ...depthContract.hiddenFields,
      ].sort();
      if (
        partition.length !== ALL_PROJECTION_FIELDS.length ||
        new Set(partition).size !== ALL_PROJECTION_FIELDS.length ||
        JSON.stringify(partition) !== JSON.stringify([...ALL_PROJECTION_FIELDS].sort())
      )
        errors.push(
          `${projection.productId}/${depthContract.depthId} must partition all fields exact-once`,
        );
      if (
        (depthContract.depthId === 'D2' || depthContract.depthId === 'D3') &&
        ['person_control', 'actor_authority', 'stop_conditions', 'outcome_revision'].some(
          (field) => !depthContract.requiredFields.includes(field as NblProjectionFieldId),
        )
      )
        errors.push(`${projection.productId}/${depthContract.depthId} lost a governance invariant`);
    }

    if (projection.output.handoffProductIds.length !== 3)
      errors.push(`${projection.productId} must hand off to the other three product jobs`);
    if (projection.prohibitedClaims.length !== SHARED_PROHIBITED_CLAIMS.length)
      errors.push(`${projection.productId} must retain the shared claim ceiling`);
  }

  if (recognitionShifts.size !== 4 || useSignals.size !== 4)
    errors.push('the four projections must perform distinct social-interface jobs');

  return errors;
}
