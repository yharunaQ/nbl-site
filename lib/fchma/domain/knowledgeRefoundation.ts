export type FchmaKnowledgeLayer =
  | 'reference_frame'
  | 'shadow_observation'
  | 'context_reconstruction'
  | 'competing_hypothesis'
  | 'evidence_pressure'
  | 'outcome_exception_review'
  | 'product_projection';

export type FchmaEvidenceSurface =
  | 'direct_redacted_context_reading'
  | 'derived_context_reading'
  | 'summary_only'
  | 'manifest_only'
  | 'outcome_observation';

export type FchmaPromotionGateState = 'met_for_seed' | 'partial' | 'missing' | 'blocked';

export type FchmaCorridorEvidenceRole =
  | 'representative'
  | 'boundary'
  | 'counterexample'
  | 'do_not_strengthen';

export type FchmaCorridorEvidenceRef = {
  evidenceId: string;
  recordId: string;
  datasetId: string;
  sourceActor: 'respondent' | 'supporter' | 'workplace' | 'research_or_policy';
  evidenceSurface: FchmaEvidenceSurface;
  sourceArtifact: string;
  sourceRecordRefs: string[];
  selectionRole: FchmaCorridorEvidenceRole;
  contextBranch: string;
  relationClosure: 'closed' | 'partial' | 'not_closed' | 'boundary';
  interactionReadingJa: string;
  counterReadingJa: string;
  missingContextJa: string[];
  sourceTextExported: false;
  reviewState: 'unreviewed_context_reading' | 'unreviewed_aggregate_profile';
  promotionState: 'not_promoted';
};

export type FchmaMechanismBranchCandidate = {
  branchId: string;
  titleJa: string;
  workingMechanismJa: string;
  evidenceIds: string[];
  disconfirmingPressureJa: string;
  discriminatingQuestionJa: string;
  currentState: 'seed_branch_not_canonical';
};

export type FchmaPromotionGate = {
  gateId: string;
  labelJa: string;
  state: FchmaPromotionGateState;
  evidenceJa: string;
  requiredNextJa: string;
};

export type FchmaRefoundationCorridor = {
  corridorId: string;
  titleJa: string;
  questionJa: string;
  currentAuthority: 'evidence_corridor_reconstruction';
  icfPrimaryFrame: true;
  icdRole: 'indexing_or_condition_window_only';
  evidence: FchmaCorridorEvidenceRef[];
  mechanismBranches: FchmaMechanismBranchCandidate[];
  promotionGates: FchmaPromotionGate[];
  boundedConclusionJa: string;
  cannotYetSayJa: string[];
};

export const FCHMA_CANONICAL_LAYER_ORDER: ReadonlyArray<{
  layer: FchmaKnowledgeLayer;
  labelJa: string;
  ruleJa: string;
}> = [
  {
    layer: 'reference_frame',
    labelJa: 'L0 方法・参照枠',
    ruleJa: 'ICFを主構造枠、ICDを正規化・索引に限定する。参照枠それ自体を証拠にしない。',
  },
  {
    layer: 'shadow_observation',
    labelJa: 'L1 影・観測台帳',
    ruleJa:
      '薄さ、少数性、偏り、矛盾で弾かず、誰の・いつの・どの断片かと欠落を保持する。出典へ戻れない断片も削除せず隔離する。',
  },
  {
    layer: 'context_reconstruction',
    labelJa: 'L2 文脈再構築',
    ruleJa:
      'AIが断片間の複数のつなぎ方を提案し、時間、関係、欠落、矛盾を残す。意味的に自然な接続だけで因果にしない。',
  },
  {
    layer: 'competing_hypothesis',
    labelJa: 'L3 競合する構造仮説',
    ruleJa:
      '代表、少数、境界、反証、別解を含め、同じ影から導ける複数の構造仮説と識別条件を保持する。',
  },
  {
    layer: 'evidence_pressure',
    labelJa: 'L4 Evidence Pressure',
    ruleJa:
      '追加情報、異なるsource、反証、未観測領域を、影の入場審査ではなく構造仮説を強め・弱め・分割する圧力として使う。',
  },
  {
    layer: 'outcome_exception_review',
    labelJa: 'L5 結果・例外レビュー',
    ruleJa: '実装、結果、無効・悪化、例外、帰属限界を確認して初めて再利用可能な候補にする。',
  },
  {
    layer: 'product_projection',
    labelJa: 'L6 プロダクト表現',
    ruleJa: '相談学習、地図、記事、説明は上流知識の翻訳であり、証拠として逆流させない。',
  },
] as const;

export const FCHMA_REFOUNDATION_AUTHORITY_RULE = {
  previousAxiomObject: 'legacy_axiom_integrated_hypothesis_projection',
  previousAxiomAllowedUse: 'historical_lineage_ui_fixture_and_post_reconstruction_comparator_only',
  previousAxiomProhibitedUse:
    'default_substance_truth_coverage_proof_or_canonical_pattern_inventory',
  newCanonicalRoute:
    'traceable_shadow_observation_to_plural_context_reconstruction_to_competing_structure_hypotheses_to_evidence_pressure_to_outcome_exception_review_to_product_projection',
  shadowAdmissionRule:
    'thin_rare_biased_or_contradictory_fragments_are_admitted_when_traceable_and_quarantined_not_deleted_when_provenance_or_scope_is_missing',
  knowledgePromotionAllowed: false,
  publicProjectionAllowed: false,
  runtimeAllowed: false,
} as const;
