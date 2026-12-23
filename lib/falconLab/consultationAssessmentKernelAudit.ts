export type ConsultationAssessmentSourceCase = {
  id: string;
  audience: string;
  category: string;
  label: string;
  title: string;
  fragment: string;
  partialQuestion: string;
  expandedQuestion: string;
  stretch: string;
  contactPoints: string[];
  hypotheses: Array<{ title: string; body: string }>;
  questions: string[];
  addedInfo: string;
  narrowedReading: string;
  nextMoves: string[];
  individualConsultation: string;
};

export type KernelCoverageStatus = 'present' | 'partial' | 'missing' | 'held';

export const CONSULTATION_LEGACY_CORPUS_POSITIONING = {
  status: 'legacy_axiom_derived_hypothesis_corpus_not_independent_evaluation_ground_truth',
  origin:
    'Axiomの中核パターンを背景に、専門家判断で典型的な相談表現をリストアップした人工事例群。外部の固定基準から抽出した代表標本ではない。',
  allowedUses: [
    '過去にどの表現形を想定していたかを確認する履歴資料',
    'UI・操作機構を壊さず検査する人工fixture',
    '独立した根拠から再構成する際の検索漏れ防止用seed',
    '新しい見立て過程とのchanged-only比較',
  ],
  prohibitedUses: [
    'Axiomの被覆率・妥当性を証明するgold set',
    '30件を満たせば専門性が確認されたとする評価基準',
    '将来の公開相談事例で必ず維持すべき固定コーパス',
    '個別ケース判断や知識昇格の根拠',
  ],
  replacementEvaluationBasis: [
    '当事者・支援者・外部根拠・実装主体条件から独立に再構成したsource-anchored vignette',
    '典型仮説を外すための反証・境界・低頻度高損失scenario',
    '複数専門家の独立見立て、異議、不一致、限界',
    '将来の可逆的試行と結果・副作用・再見立て',
  ],
} as const;

export const CONSULTATION_ASSESSMENT_KERNEL_STAGES = [
  {
    id: 'intake',
    label: '相談の入口',
    status: 'partial' as const,
    current: '相談の一言と、止まりやすい問いがある。',
    missing: '誰の発言・観察・記録かを分けた原文根拠がない。',
  },
  {
    id: 'structure',
    label: '仕事条件の構造化',
    status: 'present' as const,
    current: '7接点と、問いを広げる方向がある。',
    missing: '各記述と原文根拠の対応は未接続。',
  },
  {
    id: 'hypotheses',
    label: '仮説・対立仮説',
    status: 'partial' as const,
    current: '各事例に複数の読み筋がある。',
    missing: '何を確認すると各仮説が強まる・弱まるかが未接続。',
  },
  {
    id: 'questions',
    label: '見分ける質問',
    status: 'partial' as const,
    current: '追加で確認する質問がある。',
    missing: '回答、拒否、未確認と仮説更新の分岐がない。',
  },
  {
    id: 'revision',
    label: '見立ての更新',
    status: 'partial' as const,
    current: '追加情報後の読みが一つ用意されている。',
    missing: '単一の模範経路であり、複数回答による更新履歴がない。',
  },
  {
    id: 'intervention',
    label: '小さな試行',
    status: 'partial' as const,
    current: '次の一手と短い試行候補がある。',
    missing: '責任者、期間、指標、中止・復帰条件、見直し時点がない。',
  },
  {
    id: 'disagreement',
    label: '本人の異議・保留',
    status: 'missing' as const,
    current: '境界説明はある。',
    missing: '不同意、修正、保留、別仮説を成果物に残せない。',
  },
  {
    id: 'feedback',
    label: '結果・再見立て',
    status: 'missing' as const,
    current: '実施前の候補まで。',
    missing: '結果、副作用、未改善点、帰属の不確実性を記録できない。',
  },
] as const;

export type ConsultationAssessmentCandidate = {
  caseId: string;
  audience: string;
  category: string;
  label: string;
  title: string;
  entry: {
    fragment: string;
    stoppedReading: string;
    expandedQuestion: string;
  };
  structure: {
    contactPoints: string[];
    stretch: string;
    provenanceState: 'axiom_derived_expert_authored_legacy_projection';
  };
  hypotheses: Array<{
    id: string;
    title: string;
    body: string;
    role: 'parallel_candidate';
    reviewState: 'unreviewed_projection';
  }>;
  distinguishingQuestions: Array<{
    id: string;
    text: string;
    linkedHypothesisIds: string[];
    linkState: 'not_linked';
  }>;
  precomputedRevision: {
    addedInformation: string;
    revisedReading: string;
    branchingMode: 'single_precomputed_path';
  };
  interventionCandidates: Array<{
    id: string;
    action: string;
    owner: null;
    period: null;
    indicator: null;
    stopCondition: null;
    rollbackCondition: null;
    reviewPoint: null;
  }>;
  boundaries: {
    individualConsultation: string;
    disagreementCapture: false;
    feedbackCapture: false;
  };
};

function slugPart(value: string): string {
  return value
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function mapConsultationCaseToAssessmentCandidate(
  source: ConsultationAssessmentSourceCase,
): ConsultationAssessmentCandidate {
  const hypothesisIds = source.hypotheses.map((_, index) => `${source.id}-hypothesis-${index + 1}`);

  return {
    caseId: source.id,
    audience: source.audience,
    category: source.category,
    label: source.label,
    title: source.title,
    entry: {
      fragment: source.fragment,
      stoppedReading: source.partialQuestion,
      expandedQuestion: source.expandedQuestion,
    },
    structure: {
      contactPoints: source.contactPoints,
      stretch: source.stretch,
      provenanceState: 'axiom_derived_expert_authored_legacy_projection',
    },
    hypotheses: source.hypotheses.map((hypothesis, index) => ({
      id: hypothesisIds[index],
      ...hypothesis,
      role: 'parallel_candidate',
      reviewState: 'unreviewed_projection',
    })),
    distinguishingQuestions: source.questions.map((text, index) => ({
      id: `${source.id}-question-${index + 1}`,
      text,
      linkedHypothesisIds: [],
      linkState: 'not_linked',
    })),
    precomputedRevision: {
      addedInformation: source.addedInfo,
      revisedReading: source.narrowedReading,
      branchingMode: 'single_precomputed_path',
    },
    interventionCandidates: source.nextMoves.map((action, index) => ({
      id: `${source.id}-intervention-${index + 1}-${slugPart(action).slice(0, 24) || 'candidate'}`,
      action,
      owner: null,
      period: null,
      indicator: null,
      stopCondition: null,
      rollbackCondition: null,
      reviewPoint: null,
    })),
    boundaries: {
      individualConsultation: source.individualConsultation,
      disagreementCapture: false,
      feedbackCapture: false,
    },
  };
}

export function buildConsultationAssessmentInventory(sources: ConsultationAssessmentSourceCase[]) {
  const candidates = sources.map(mapConsultationCaseToAssessmentCandidate);
  const audiences = Array.from(new Set(candidates.map((candidate) => candidate.audience)));
  const categories = Array.from(new Set(candidates.map((candidate) => candidate.category)));
  const counts = Object.fromEntries(
    audiences.map((audience) => [
      audience,
      Object.fromEntries(
        categories.map((category) => [
          category,
          candidates.filter(
            (candidate) => candidate.audience === audience && candidate.category === category,
          ).length,
        ]),
      ),
    ]),
  ) as Record<string, Record<string, number>>;

  return {
    candidates,
    audiences,
    categories,
    counts,
    metrics: {
      caseCount: candidates.length,
      independentEvaluationCaseCount: 0,
      audienceCount: audiences.length,
      categoryCount: categories.length,
      presentStageCount: CONSULTATION_ASSESSMENT_KERNEL_STAGES.filter(
        (stage) => stage.status === 'present',
      ).length,
      partialStageCount: CONSULTATION_ASSESSMENT_KERNEL_STAGES.filter(
        (stage) => stage.status === 'partial',
      ).length,
      missingStageCount: CONSULTATION_ASSESSMENT_KERNEL_STAGES.filter(
        (stage) => stage.status === 'missing',
      ).length,
    },
  };
}
