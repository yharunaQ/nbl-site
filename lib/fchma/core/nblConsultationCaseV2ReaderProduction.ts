import {
  NBL_CONSULTATION_CASE_V2_CONTRIBUTION_LEDGER,
  NBL_CONSULTATION_CASE_V2_DESIGN_GUIDE_UNITS,
  NBL_CONSULTATION_CASE_V2_HUMAN_REVIEW_PACKETS,
  NBL_CONSULTATION_CASE_V2_PRODUCTION_BRIEFS,
  validateNblConsultationCaseV2ProductCoDevelopment,
  type NblConsultationProductBrief,
  type NblDesignGuideUnit,
} from './nblConsultationCaseV2ProductCoDevelopment';
import {
  NBL_CONSULTATION_CASE_V2_MIGRATION_ALIASES,
  NBL_CONSULTATION_CASE_V2_MIGRATION_BRIEFS,
  validateNblConsultationCaseV2MigrationBatch,
  type NblConsultationCaseV2MigrationAlias,
  type NblConsultationCaseV2MigrationBrief,
} from './nblConsultationCaseV2MigrationBatch';
import {
  NBL_WORK_DESIGN_GUIDE_V2,
  NBL_WORK_DESIGN_GUIDE_V2_LAYERS,
  NBL_WORK_DESIGN_GUIDE_V2_SYSTEMS,
  validateNblWorkDesignGuideV2,
  type NblWorkDesignGuideV2LayerId,
  type NblWorkDesignGuideV2System,
} from './nblWorkDesignGuideV2';
import {
  NBL_CONSULTATION_PHASE_LABELS,
  NBL_CONSULTATION_POSITION_LABELS,
} from './nblConsultationCaseV2PortfolioAudit';
import {
  NBL_CC2_PROD_03_PRODUCT_JOB_SLICE_V1,
  NBL_CURRENT_AXIOM_PRODUCT_TOPOLOGY_V1,
  validateNblCc2Prod03ProductJobSliceV1,
} from './nblSocialInterfaceProductJobSliceV1';
import {
  NBL_SYSTEMATIC_LEARNING_PILOT_V1,
  validateNblSystematicLearningPilotV1,
} from './nblSystematicLearningPilotV1';

export type NblConsultationCaseV2ReaderCase = {
  caseId: string;
  sourceBriefId: string;
  gapId: string;
  titleJa: string;
  openingJa: string;
  readerJa: string;
  phaseJa: string;
  risk: NblConsultationProductBrief['risk'];
  doNotConcludeJa: string;
  possibilities: NblConsultationProductBrief['hypotheses'];
  turningQuestionJa: string;
  branches: Array<
    NblConsultationProductBrief['branches'][number] & {
      guideSystemId: string;
      guideTitleJa: string;
    }
  >;
  personControlJa: string;
  authorityBoundaryJa: string;
  stopConditionsJa: string;
  outcomeRevisionJa: string;
  guideUnitIds: string[];
  infrastructureSystemIds: string[];
  knowledgeLayerCount: number;
  sourceLensCount: number;
  knowledgeBasis: Array<{
    layerId: string;
    labelJa: string;
    statusJa: string;
    useJa: string;
  }>;
  portfolioRole: 'gap_regression' | 'current_portfolio_migration';
  migrationRoute: 'none' | 'new_canonical' | 'existing_canonical_alias';
  legacyEntries: NblConsultationCaseV2MigrationBrief['legacyEntries'];
  aliasResolutions: NblConsultationCaseV2MigrationAlias[];
  currentQuestionJa?: string;
  migrationDeltaJa?: string;
  mergeRefutationJa?: string;
};

const KNOWLEDGE_LAYER_READER_LABELS = {
  respondent_data: '本人・就労経験から見えること',
  supporter_data: '支援実践から見えること',
  external_evidence: '国内外の資料から見えること',
  implementation_actor_conditions: '職場実装と結果から見えること',
} as const;

export type NblConsultationCaseV2ReaderGuide = NblWorkDesignGuideV2System & {
  readerTitleJa: string;
  caseTitlesJa: string[];
};

export type NblConsultationCaseV2CaseProtocol = NblDesignGuideUnit & {
  mappedSystemId: string;
};

export type NblWorkDesignGuideV2ReaderLayer = {
  number: string;
  actionJa: string;
  labelJa: string;
  questionJa: string;
};

export type NblConsultationCaseV2IntegratedReviewDecision = {
  reviewId: string;
  product: 'consultation_case_v2' | 'work_design_guide_v2';
  labelJa: string;
  baselineGapJa: string;
  v2DecisionJa: string;
  founderCheckJa: string;
  notMetJa: string;
  caseBriefIds: string[];
  guideSystemIds: string[];
};

/**
 * Reader-facing navigation vocabulary. The canonical expert taxonomy remains in
 * nblWorkDesignGuideV2.ts; these labels translate it without changing system
 * membership, evidence, or claim authority.
 */
export const NBL_WORK_DESIGN_GUIDE_V2_READER_LAYERS: Record<
  NblWorkDesignGuideV2LayerId,
  NblWorkDesignGuideV2ReaderLayer
> = {
  decision_and_information_governance: {
    number: '01',
    actionJa: '相談を受け、決める',
    labelJa: '相談と情報の扱い',
    questionJa: '相談はどこへ届き、誰が決め、情報をどこまで扱うか。',
  },
  work_conditions_and_access: {
    number: '02',
    actionJa: '仕事を整える',
    labelJa: '仕事と働く環境',
    questionJa: '仕事内容、時間、環境、情報、安全を調整できるか。',
  },
  transition_and_advice_implementation: {
    number: '03',
    actionJa: '変化をつなぐ',
    labelJa: '採用・復職・支援連携',
    questionJa: '場面が変わっても、支援や助言を職場の実行につなげられるか。',
  },
  burden_resource_and_opportunity_allocation: {
    number: '04',
    actionJa: '負担と機会を配分する',
    labelJa: 'チームの支え方と機会',
    questionJa: '支援の負担を押しつけず、役割・評価・成長の機会を守れるか。',
  },
  implementation_outcome_revision: {
    number: '05',
    actionJa: '結果から見直す',
    labelJa: '振り返りと改善',
    questionJa: '試した結果から、見立てと仕事の設計を更新できるか。',
  },
};

export const NBL_WORK_DESIGN_GUIDE_V2_READER_TITLES: Record<string, string> = {
  'WDG2-01': '相談の入口と決め方',
  'WDG2-02': '情報の伝え方・守り方',
  'WDG2-03': '仕事の分け方・進め方',
  'WDG2-04': '時間・仕事量・体調変動への備え',
  'WDG2-05': '働く環境・情報・安全へのアクセス',
  'WDG2-06': '採用・実習・復職・異動をつなぐ',
  'WDG2-07': '医療・教育・就労支援との連携',
  'WDG2-08': 'チームの負担と応援体制を整える',
  'WDG2-09': '役割・評価・成長機会を公平にする',
  'WDG2-10': '試した結果を振り返り改善する',
};

function readerGuideTitle(systemId: string): string {
  return NBL_WORK_DESIGN_GUIDE_V2_READER_TITLES[systemId] ?? '';
}

const slugByBriefId: Record<string, string> = {
  'CC2-PROD-01': 'recruitment-information-choice',
  'CC2-PROD-02': 'family-life-burden',
  'CC2-PROD-03': 'coworker-burden-redesign',
  'CC2-PROD-04': 'professional-advice-to-workplace',
  'CC2-PROD-05': 'role-evaluation-growth',
  'CC2-PROD-06': 'no-consultation-low-signal',
  'CC2-PROD-07': 'accommodation-exit-risk',
  'CC2-PROD-08': 'person-controlled-coordination',
  'CC2-MIG-01': 'health-time-and-morning-variation',
  'CC2-MIG-02': 'evaluation-role-learning',
  'CC2-MIG-03': 'quality-error-safety-boundary',
  'CC2-MIG-04': 'support-plan-to-workplace-implementation',
  'CC2-MIG-05': 'training-to-workplace-use-and-revision',
  'CC2-MIG-06': 'workplace-information-request-boundary',
  'CC2-MIG-07': 'return-to-work-staged-recovery',
  'CC2-MIG-08': 'support-response-with-person-control',
  'CC2-MIG-09': 'medical-life-work-person-governed-bridge',
  'CC2-MIG-10': 'person-words-without-proxy-takeover',
  'CC2-MIG-11': 'workplace-owned-priority-change',
  'CC2-MIG-12': 'short-time-role-outcome-evaluation',
  'CC2-MIG-13': 'ojt-as-teaching-work-system',
  'CC2-MIG-14': 'manager-accommodation-operating-system',
  'CC2-MIG-15': 'sensory-environment-work-contact',
  'CC2-MIG-16': 'trial-success-condition-transfer',
  'CC2-MIG-17': 'person-workplace-authorized-options',
  'CC2-MIG-18': 'policy-to-workplace-implementation',
  'CC2-MIG-19': 'person-governed-regional-support-path',
  'CC2-MIG-20': 'job-condition-placement-comparison',
  'CC2-MIG-21': 'small-workplace-support-entry',
  'CC2-MIG-22': 'shared-work-system-distinct-specialist-paths',
};

const systemByCaseProtocolId: Record<string, string> = {
  'GUIDE-01': 'WDG2-02',
  'GUIDE-02': 'WDG2-08',
  'GUIDE-03': 'WDG2-09',
  'GUIDE-04': 'WDG2-01',
  'GUIDE-05': 'WDG2-07',
};

const allCanonicalBriefs: Array<NblConsultationProductBrief | NblConsultationCaseV2MigrationBrief> =
  [...NBL_CONSULTATION_CASE_V2_PRODUCTION_BRIEFS, ...NBL_CONSULTATION_CASE_V2_MIGRATION_BRIEFS];

function buildReaderCase(
  brief: NblConsultationProductBrief | NblConsultationCaseV2MigrationBrief,
): NblConsultationCaseV2ReaderCase {
  const guideSystemById = new Map(
    NBL_WORK_DESIGN_GUIDE_V2_SYSTEMS.map((guide) => [guide.systemId, guide]),
  );
  const guideUnitIds = [...new Set(brief.branches.map((branch) => branch.guideUnitId))];
  const infrastructureSystemIds = NBL_WORK_DESIGN_GUIDE_V2_SYSTEMS.filter((system) =>
    system.linkedCaseBriefIds.includes(brief.briefId),
  ).map((system) => system.systemId);
  const aliasResolutions = NBL_CONSULTATION_CASE_V2_MIGRATION_ALIASES.filter(
    (alias) => alias.targetBriefId === brief.briefId,
  );
  const isNewMigration = 'legacyEntries' in brief;
  const legacyEntries = [
    ...(isNewMigration ? brief.legacyEntries : []),
    ...aliasResolutions.map((alias) => alias.legacyEntry),
  ];
  const primaryAlias = aliasResolutions[0];

  return {
    caseId: slugByBriefId[brief.briefId],
    sourceBriefId: brief.briefId,
    gapId: brief.gapId,
    titleJa: brief.titleJa,
    openingJa: brief.openingFragmentJa,
    readerJa: NBL_CONSULTATION_POSITION_LABELS[brief.primaryPositionId],
    phaseJa: NBL_CONSULTATION_PHASE_LABELS[brief.phaseId],
    risk: brief.risk,
    doNotConcludeJa: brief.partialPerspectiveJa,
    possibilities: brief.hypotheses,
    turningQuestionJa: brief.discriminatingQuestionJa,
    branches: brief.branches.map((branch) => ({
      ...branch,
      guideSystemId: branch.readinessSystemId ?? systemByCaseProtocolId[branch.guideUnitId] ?? '',
      guideTitleJa: readerGuideTitle(
        guideSystemById.get(branch.readinessSystemId ?? systemByCaseProtocolId[branch.guideUnitId])
          ?.systemId ?? '',
      ),
    })),
    personControlJa: brief.personControlJa,
    authorityBoundaryJa: brief.authorityBoundaryJa,
    stopConditionsJa: brief.stopConditionsJa,
    outcomeRevisionJa: brief.outcomeRevisionJa,
    guideUnitIds,
    infrastructureSystemIds,
    knowledgeLayerCount: brief.knowledgeLayers.length,
    sourceLensCount: new Set(brief.sourceLensRefs).size,
    knowledgeBasis: brief.knowledgeLayers.map((layer) => ({
      layerId: layer.layerId,
      labelJa: KNOWLEDGE_LAYER_READER_LABELS[layer.layerId],
      statusJa: layer.status === 'partial' ? 'この視点は部分的' : 'この視点を保持',
      useJa: layer.useJa,
    })),
    portfolioRole: 'portfolioRole' in brief ? brief.portfolioRole : ('gap_regression' as const),
    migrationRoute: isNewMigration
      ? 'new_canonical'
      : primaryAlias
        ? 'existing_canonical_alias'
        : 'none',
    legacyEntries,
    aliasResolutions,
    currentQuestionJa: isNewMigration ? brief.currentQuestionJa : primaryAlias?.currentQuestionJa,
    migrationDeltaJa: isNewMigration ? brief.migrationDeltaJa : primaryAlias?.migrationDeltaJa,
    mergeRefutationJa: isNewMigration ? brief.mergeRefutationJa : primaryAlias?.mergeRefutationJa,
  };
}

const readerCases = allCanonicalBriefs.map(buildReaderCase);

const readerGuides: NblConsultationCaseV2ReaderGuide[] = NBL_WORK_DESIGN_GUIDE_V2_SYSTEMS.map(
  (guide) => ({
    ...guide,
    readerTitleJa: readerGuideTitle(guide.systemId),
    caseTitlesJa: guide.linkedCaseBriefIds.map(
      (briefId) => allCanonicalBriefs.find((brief) => brief.briefId === briefId)?.titleJa ?? '',
    ),
  }),
);

const caseProtocols: NblConsultationCaseV2CaseProtocol[] =
  NBL_CONSULTATION_CASE_V2_DESIGN_GUIDE_UNITS.map((protocol) => ({
    ...protocol,
    mappedSystemId: systemByCaseProtocolId[protocol.guideUnitId],
  }));

/**
 * Six material decisions for concise Founder review. These are not scores and
 * do not approve individual cases or systems. Each item makes the current-to-v2
 * decision delta and its falsifier visible before opening representative detail.
 */
export const NBL_CONSULTATION_CASE_V2_INTEGRATED_REVIEW_DECISIONS: NblConsultationCaseV2IntegratedReviewDecision[] =
  [
    {
      reviewId: 'SUBSTANCE-REVIEW-01',
      product: 'consultation_case_v2',
      labelJa: '情報統制と本人参加',
      baselineGapJa:
        '現行版では、開示するか・連携するかを相談テーマにできても、共有の目的・相手・範囲・撤回と、共有しない代替経路を一つの判断として比べにくかった。',
      v2DecisionJa:
        '本人の拒否・保留・撤回を有効な分岐にし、必要な仕事条件だけを扱う経路と、共有しないまま職場側を整える経路を分けた。',
      founderCheckJa:
        '本人が「共有しない」を選んだときにも、相談と職場改善が止まらず、本人抜きの連携へ戻らないか。',
      notMetJa: 'どの分岐も結局「必要な情報を伝える」「関係者で連携する」に一本化されるなら未達。',
      caseBriefIds: ['CC2-PROD-01', 'CC2-PROD-08'],
      guideSystemIds: [],
    },
    {
      reviewId: 'SUBSTANCE-REVIEW-02',
      product: 'consultation_case_v2',
      labelJa: '離職・役割縮小の高損失境界',
      baselineGapJa:
        '現行版では、配慮後の役割縮小や評価低下も通常の調整改善として続け、離職・配置・雇用判断の損失を止める境界が弱かった。',
      v2DecisionJa:
        '通常の小さな試行を止める条件を先に置き、本人の雇用選択と、独立した権限を持つ判断経路を通常改善から分離した。',
      founderCheckJa:
        '取り返しにくい役割・評価・雇用の縮小が始まる前に、通常改善を止めて別の判断へ切り替えられるか。',
      notMetJa: '注意書きが増えただけで、止める行為・担当・次の判断経路が変わらないなら未達。',
      caseBriefIds: ['CC2-PROD-07'],
      guideSystemIds: [],
    },
    {
      reviewId: 'SUBSTANCE-REVIEW-03',
      product: 'consultation_case_v2',
      labelJa: '本人以外への負担移転',
      baselineGapJa:
        '現行版では、本人の就労継続や目の前の問題解消を中心に見ると、家族・同僚・管理者への無償負担や役割機会の縮小を成功の陰に隠しやすかった。',
      v2DecisionJa:
        '本人、家族、同僚、職場の結果と負担を分け、改善・無変化・悪化・混合結果から見立てと仕事設計を更新する。',
      founderCheckJa:
        '一人の改善を、別の人への恒常的な負担や役割縮小で買っていないかを、次の設計判断に戻せるか。',
      notMetJa:
        '就労継続や本人側の改善だけで成功とし、負担の担い手・期間・代替要員を見ないなら未達。',
      caseBriefIds: ['CC2-PROD-02', 'CC2-PROD-03'],
      guideSystemIds: [],
    },
    {
      reviewId: 'SUBSTANCE-REVIEW-04',
      product: 'work_design_guide_v2',
      labelJa: '個別相談の前に整える準備性',
      baselineGapJa:
        '現行ガイドは具体的な実務を示した一方、問題が起きてから個々の担当者が動く形になりやすく、責任者・運用周期・成果物・代替要員が均一には定まっていなかった。',
      v2DecisionJa:
        '特定の障害者を想定する前から、担当、会議や点検の周期、記録・手順・一覧などの成果物、未整備から運用までの現在地を持つ。',
      founderCheckJa:
        '病名や個人情報がなくても、職場・支援側が今週から一つ整えられる具体性があるか。',
      notMetJa:
        '本人の開示や困りごとの発生を待たないと開始できない、または理念だけで担当と成果物が残らないなら未達。',
      caseBriefIds: [],
      guideSystemIds: ['WDG2-01', 'WDG2-03', 'WDG2-08'],
    },
    {
      reviewId: 'SUBSTANCE-REVIEW-05',
      product: 'work_design_guide_v2',
      labelJa: '個別事例で異なる次手を選ぶ',
      baselineGapJa:
        '現行ガイドの具体策は有用だが、特性・病名・困りごとから一つの配慮へ近道すると、本人の目標、情報選択、仕事条件の違いを落とす恐れがあった。',
      v2DecisionJa:
        '本人の目標と情報統制、具体的な仕事・時間・環境条件を確かめる一問から、複数の可逆的な次手へ分岐させる。',
      founderCheckJa: '同じ相談語でも、答えによって実施主体・仕事条件・共有範囲が本当に変わるか。',
      notMetJa:
        '何を答えても同じ配慮や専門機関紹介へ着地する、または本人の選択が確認項目だけなら未達。',
      caseBriefIds: [],
      guideSystemIds: ['WDG2-02', 'WDG2-04', 'WDG2-07'],
    },
    {
      reviewId: 'SUBSTANCE-REVIEW-06',
      product: 'work_design_guide_v2',
      labelJa: '現行の具体性を保った実質改訂',
      baselineGapJa:
        '現行27フレームには実用的な職場行動がある一方、旧コア由来の効果順位、固定処方、診断名からの近道と、権限・負担・結果更新の欠落が混在していた。',
      v2DecisionJa:
        '具体的な行動は残し、効果の断定や一律処方を外し、担当権限、停止条件、負担配分、結果からの見直しを追加した。',
      founderCheckJa:
        '現場で使える具体性を落とさず、うまくいかない・害がある・負担が移る場合に止めて見直せるか。',
      notMetJa:
        '倫理的な理念に抽象化して実務が消える、または「有効な支援」として一律処方が戻るなら未達。',
      caseBriefIds: [],
      guideSystemIds: ['WDG2-06', 'WDG2-09', 'WDG2-10'],
    },
  ];

export const NBL_CONSULTATION_CASE_V2_READER_PRODUCTION = {
  version: 'v12-public-candidate-reader-ia-2026-08-18',
  lane: 'Axiom Development preview',
  cases: readerCases,
  guides: readerGuides,
  guide: NBL_WORK_DESIGN_GUIDE_V2,
  guideLayers: NBL_WORK_DESIGN_GUIDE_V2_LAYERS,
  guideReaderLayers: NBL_WORK_DESIGN_GUIDE_V2_READER_LAYERS,
  guideReaderPurposeJa:
    '組織を採点するためではなく、今どこが人に依存しているかを見つけ、次に整える一つを選ぶためのガイドです。',
  guideReaderClassificationJa:
    '10の準備システムを、利用者が探したい対象で5つの点検領域に分けます。専門上の分類と内容は残し、入口だけを日常語にします。',
  guideUseLoopJa: ['現在地を知る', '次に整える一つを選ぶ', '個別事例で起動する', '結果から見直す'],
  guideMaturityLabelsJa: {
    absent: '未整備',
    fragile: '人に依存',
    operating: '仕組みとして運用',
  },
  caseProtocols,
  reviewPackets: NBL_CONSULTATION_CASE_V2_HUMAN_REVIEW_PACKETS,
  integratedReviewDecisions: NBL_CONSULTATION_CASE_V2_INTEGRATED_REVIEW_DECISIONS,
  contributionLedger: NBL_CONSULTATION_CASE_V2_CONTRIBUTION_LEDGER,
  currentAxiomProductTopology: NBL_CURRENT_AXIOM_PRODUCT_TOPOLOGY_V1,
  productJobSlice: NBL_CC2_PROD_03_PRODUCT_JOB_SLICE_V1,
  learningPilot: NBL_SYSTEMATIC_LEARNING_PILOT_V1,
  readerPromiseJa:
    '相談の短い言葉だけで本人や対応を決めず、職場・支援側の準備基盤と照らし、次の判断を変える一問と答えによって異なる次手を見つける。',
  productBoundaryJa:
    'すべて架空の相談入口から作った開発候補です。個別相談への回答、診断・適性・法的判断、配慮や雇用の最終判断、効果が確認された支援方法を示すものではありません。',
  evidenceBoundaryJa:
    '本人、支援者、職場、過去調査、国内外資料は、それぞれ異なる一部を見ています。一つを全体像にせず、重なる点、食い違い、不足する文脈を残して仮説を組み立てています。',
  currentnessBoundaryJa:
    'NBL専門知識シード v1として固定した既存資料群に基づく開発候補です。現行法・制度の最新性や実在する個人・職場への適合を保証しません。実際の判断では、本人の選択、職場の権限、最新の公式情報、必要な専門家確認へ戻ります。',
  integratedReviewQuestionJa:
    '現行NBLでは開けなかった相談主語・競合仮説・停止境界・結果更新が、読者の次の判断を実際に変える形で現れているか。読みやすさの改善とは分けて判断する。',
  portfolioStatusJa:
    '現在公開中の30の相談入口をすべて引き継ぎ、似た入口をまとめながら30の開発事例へ再構成しました。入口名は失わず、別の判断が必要なら分け直せます。現行公開版はまだ置き換えません。',
  guideReviewCriteria: [
    {
      reviewId: 'GUIDE-REVIEW-01',
      labelJa: '相談前の準備性',
      questionJa:
        '具体的な障害者を想定しなくても、担当・運用周期・成果物まで整備できる内容になっているか。',
      sampleSystemIds: ['WDG2-01', 'WDG2-03', 'WDG2-08'],
    },
    {
      reviewId: 'GUIDE-REVIEW-02',
      labelJa: '個別事例への起動',
      questionJa:
        '準備済みの基盤から、本人の目標・情報統制・具体的仕事条件に応じた異なる次手へ進めるか。',
      sampleSystemIds: ['WDG2-02', 'WDG2-04', 'WDG2-07'],
    },
    {
      reviewId: 'GUIDE-REVIEW-03',
      labelJa: '現行ガイドからの実質的改訂',
      questionJa:
        '現行27フレームの具体性を失わず、過剰な効果主張・本人負担・欠けていた権限・負担・結果更新を直せているか。',
      sampleSystemIds: ['WDG2-06', 'WDG2-09', 'WDG2-10'],
    },
  ],
} as const;

export function validateNblConsultationCaseV2ReaderProduction(): string[] {
  const errors = [
    ...validateNblConsultationCaseV2ProductCoDevelopment(),
    ...validateNblWorkDesignGuideV2(),
    ...validateNblConsultationCaseV2MigrationBatch(),
    ...validateNblCc2Prod03ProductJobSliceV1(),
    ...validateNblSystematicLearningPilotV1(),
  ];
  const model = NBL_CONSULTATION_CASE_V2_READER_PRODUCTION;
  const sourceBriefIds = allCanonicalBriefs.map((brief) => brief.briefId).sort();
  const projectedBriefIds = model.cases.map((item) => item.sourceBriefId).sort();
  const caseIds = model.cases.map((item) => item.caseId);
  const guideIds = new Set(model.guides.map((item) => item.systemId));
  const readerLayerEntries = Object.entries(model.guideReaderLayers);
  const sourceBriefIdSet = new Set(sourceBriefIds);

  if (model.cases.length !== 30)
    errors.push(`expected 30 reader cases, found ${model.cases.length}`);
  if (new Set(caseIds).size !== caseIds.length || caseIds.some((item) => !item))
    errors.push('reader case ids must be present and unique');
  if (JSON.stringify(sourceBriefIds) !== JSON.stringify(projectedBriefIds))
    errors.push('reader cases must project every production brief exact-once');
  if (model.guides.length !== 10)
    errors.push(`expected 10 readiness guide systems, found ${model.guides.length}`);
  if (
    readerLayerEntries.length !== Object.keys(model.guideLayers).length ||
    new Set(readerLayerEntries.map(([, layer]) => layer.labelJa)).size !== readerLayerEntries.length
  )
    errors.push('reader guide layers must translate every canonical layer exact-once');
  if (
    model.guides.some((guide) => !guide.readerTitleJa) ||
    new Set(model.guides.map((guide) => guide.readerTitleJa)).size !== model.guides.length
  )
    errors.push('reader guide titles must translate every canonical system uniquely');
  if (model.caseProtocols.length !== 5)
    errors.push(`expected 5 cross-cutting case protocols, found ${model.caseProtocols.length}`);

  for (const item of model.cases) {
    if (item.knowledgeLayerCount !== 4)
      errors.push(`${item.sourceBriefId} must retain all four knowledge layers`);
    if (
      item.sourceLensCount < 1 ||
      item.knowledgeBasis.length !== 4 ||
      new Set(item.knowledgeBasis.map((entry) => entry.layerId)).size !== 4 ||
      item.knowledgeBasis.some((entry) => !entry.labelJa || !entry.statusJa || !entry.useJa)
    )
      errors.push(`${item.sourceBriefId} must expose a complete reader-facing evidence boundary`);
    if (
      item.possibilities.length < 3 ||
      !item.possibilities.some((entry) => entry.kind === 'counter')
    )
      errors.push(
        `${item.sourceBriefId} must retain plural possibilities and a counter-hypothesis`,
      );
    if (
      item.branches.length < 2 ||
      new Set(item.branches.map((entry) => entry.nextMoveJa)).size < 2
    )
      errors.push(`${item.sourceBriefId} must retain non-equivalent next moves`);
    if (item.branches.some((entry) => !guideIds.has(entry.guideSystemId) || !entry.guideTitleJa))
      errors.push(`${item.sourceBriefId} has a broken guide projection`);
    if (item.infrastructureSystemIds.length < 2)
      errors.push(`${item.sourceBriefId} must link to multiple readiness systems`);
    if (
      !item.personControlJa ||
      !item.authorityBoundaryJa ||
      !item.stopConditionsJa ||
      !item.outcomeRevisionJa
    )
      errors.push(`${item.sourceBriefId} lost a governance field in reader projection`);
  }

  const migratedCases = model.cases.filter(
    (item) => item.portfolioRole === 'current_portfolio_migration',
  );
  const currentEntryCases = model.cases.filter((item) => item.legacyEntries.length > 0);
  const migratedLegacyIds = currentEntryCases.flatMap((item) =>
    item.legacyEntries.map((entry) => entry.caseId),
  );
  if (
    migratedCases.length !== 22 ||
    currentEntryCases.length !== 25 ||
    migratedLegacyIds.length !== 30 ||
    new Set(migratedLegacyIds).size !== 30
  )
    errors.push(
      'reader must expose twenty-two new migration cases plus six canonical alias resolutions resolving thirty legacy entries exact-once',
    );
  if (
    currentEntryCases.some(
      (item) =>
        !item.currentQuestionJa || !item.migrationDeltaJa || item.legacyEntries.length === 0,
    )
  )
    errors.push('every migrated or aliased case must expose its current-to-2.0 decision delta');
  if (model.cases.filter((item) => item.migrationRoute === 'existing_canonical_alias').length !== 3)
    errors.push('reader must keep three visible aliases on existing canonical cases');

  const guideCaseIds = new Set(model.guides.flatMap((guide) => guide.linkedCaseBriefIds));
  if (sourceBriefIds.some((briefId) => !guideCaseIds.has(briefId)))
    errors.push('reader guides must link back to every source brief');
  if (model.reviewPackets.length !== 3)
    errors.push('integrated human review must remain compressed to three decisions');
  if (
    model.guideReviewCriteria.length !== 3 ||
    model.guideReviewCriteria.some((item) => item.sampleSystemIds.length !== 3)
  )
    errors.push('guide review must remain compressed to three representative decisions');
  const integratedReviewIds = model.integratedReviewDecisions.map((item) => item.reviewId);
  const caseReviewDecisions = model.integratedReviewDecisions.filter(
    (item) => item.product === 'consultation_case_v2',
  );
  const guideReviewDecisions = model.integratedReviewDecisions.filter(
    (item) => item.product === 'work_design_guide_v2',
  );
  if (
    model.integratedReviewDecisions.length !== 6 ||
    new Set(integratedReviewIds).size !== 6 ||
    caseReviewDecisions.length !== 3 ||
    guideReviewDecisions.length !== 3
  )
    errors.push('integrated review must expose three case and three guide substance decisions');
  for (const decision of model.integratedReviewDecisions) {
    if (
      !decision.baselineGapJa ||
      !decision.v2DecisionJa ||
      !decision.founderCheckJa ||
      !decision.notMetJa
    )
      errors.push(`${decision.reviewId} lost a substantive review field`);
    if (
      decision.product === 'consultation_case_v2' &&
      (decision.caseBriefIds.length === 0 ||
        decision.guideSystemIds.length !== 0 ||
        decision.caseBriefIds.some((briefId) => !sourceBriefIdSet.has(briefId)))
    )
      errors.push(`${decision.reviewId} has an invalid consultation-case review binding`);
    if (
      decision.product === 'work_design_guide_v2' &&
      (decision.guideSystemIds.length !== 3 ||
        decision.caseBriefIds.length !== 0 ||
        decision.guideSystemIds.some((systemId) => !guideIds.has(systemId)))
    )
      errors.push(`${decision.reviewId} has an invalid work-design-guide review binding`);
  }

  return errors;
}
