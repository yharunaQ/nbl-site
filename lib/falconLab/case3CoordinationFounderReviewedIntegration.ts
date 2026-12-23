import { CASE3_COORDINATION_EVIDENCE_PRESSURE } from '@/lib/falconLab/case3CoordinationEvidencePressure';
import { CASE3_COORDINATION_HIGH_LEVERAGE_REVIEW } from '@/lib/falconLab/case3CoordinationHighLeverageReview';

export const CASE3_COORDINATION_FOUNDER_REVIEWED_INTEGRATION = {
  integrationId: 'axiom_case3_coordination_founder_reviewed_integration_v0_2026_07_13',
  status: 'founder_reviewed_changed_only_overlay_not_core_or_pattern_promotion',
  sourcePacketId: CASE3_COORDINATION_EVIDENCE_PRESSURE.packetId,
  reviewPacketId: CASE3_COORDINATION_HIGH_LEVERAGE_REVIEW.packetId,
  inheritedAuthority: 'structural_reconstruction_candidate',
  reviewReceipt: [
    {
      decisionId: 'review_prioritized_bundle_form',
      disposition: 'accept_current',
      founderNote: null,
    },
    {
      decisionId: 'review_primary_assessment_spine',
      disposition: 'revise_current',
      founderNote:
        '本人の目的 → 変更対象 というプロセスに、就労支援の専門知識のかなりの部分がかかってくる。本人が述べたことがそのまま支援内容になるということになってはいけない。',
    },
    {
      decisionId: 'review_missing_high_loss_alternative',
      disposition: 'accept_current',
      founderNote: null,
    },
  ],
  preservedDecisions: [
    {
      decisionId: 'review_prioritized_bundle_form',
      meaningJa:
        '単一の「連携不全」へ統合せず、主軸・並行安全境界・独立した競合枝からなる優先順位つきbundleを維持する。',
    },
    {
      decisionId: 'review_missing_high_loss_alternative',
      meaningJa:
        '現在の六仮説をこのEvidence Pressureの探索空間として維持する。利害対立、差別的運用、重大安全、生活保障の切迫等を発生済みと推定せず、通常調整を止めて再評価する具体的triggerとして残す。',
    },
  ],
  changedDecision: {
    decisionId: 'review_primary_assessment_spine',
    founderInputClass: 'normative_methodological_correction_not_outcome_evidence',
    beforeJa: CASE3_COORDINATION_EVIDENCE_PRESSURE.reconstructionResult.primarySpineJa,
    afterJa:
      '本人の目的・語り → 専門的な共同見立て → 変更対象候補 → 本人との照合・選択／保留 → 決定主体・権限 → 実装資源 → 期限・観察 → 見直し・戻り先、という運用連鎖を主軸にする。',
    correctionPrincipleJa:
      '本人が述べた希望や困りごとは、支援内容の自動決定ではなく、共同見立ての重要な入力である。専門家は本人の語りを置き換えず、観察事実、仕事・環境・支援・時間・制度の文脈、仮説・反仮説、追加情報を統合し、変更対象候補を本人と照合する。',
    twoShortcutsProhibitedJa: [
      '本人が述べた希望・困りごとを、そのまま支援内容または変更対象として確定すること',
      '専門家の見立てを、本人の目的・選択・保留より上位の決定として置くこと',
    ],
  },
  formulationKernel: [
    {
      stageId: 'stated_goal_and_narrative',
      labelJa: '本人の目的・語り',
      requirementJa:
        '変えたい、探索したい、保留したい、何も変えたくないを分け、本人が述べたニーズとして保持する。',
    },
    {
      stageId: 'observation_and_context',
      labelJa: '観察事実と文脈',
      requirementJa:
        '本人の説明と、仕事、環境、既存支援、時間変動、制度条件について確認できた事実を分ける。',
    },
    {
      stageId: 'hypothesis_counterhypothesis',
      labelJa: '仮説・反仮説',
      requirementJa:
        '典型仮説だけでなく、別機序と低頻度高損失の可能性を開き、現時点で決められないことを残す。',
    },
    {
      stageId: 'resolution_questions',
      labelJa: '追加情報と識別',
      requirementJa:
        'どの情報なら結論が変わるかを先に定め、冗長な総合査定ではなく識別力のある質問を行う。',
    },
    {
      stageId: 'candidate_and_person_check',
      labelJa: '変更対象候補と本人照合',
      requirementJa:
        '候補を複数提示できる形に翻訳し、本人の同意、不同意、修正、保留、再相談可能性を保持する。',
    },
  ],
  revisedQuestionSequenceJa: [
    '本人は、この場で何を変えたい／探索したい／保留したい／今は変えたくないですか。',
    '本人が述べた意味と、確認できている観察事実を分けると、それぞれ何ですか。',
    '仕事・環境・既存支援・時間変動・制度条件のうち、見立てを変えうる未確認情報は何ですか。',
    '典型仮説、反仮説、低頻度高損失の別解は何で、どの情報なら強まり／弱まり／分かれますか。',
    '共同見立てから導く変更対象候補は何で、本人はどれを選ぶ／修正する／保留しますか。',
    'その候補を実際に変更できる人は誰で、どの権限と資源を持っていますか。',
    'いつ何を観察し、外れたとき誰がどこへ戻って見立てと変更対象を改めますか。',
  ],
  holisticPositioning: {
    scopeJa:
      '人工Case 3のsource-separated Evidence Pressureに対する、一名のFounderによる方法論的補正。自然ケースの結果証拠ではない。',
    coveredLenses: ['difficulty_resolution', 'support_need_formation'],
    missingLenses: ['difficulty_occurrence', 'symptom_work_interaction'],
    missingContexts: [
      '具体的な本人・仕事・環境・支援・時間条件',
      '共同見立てが機能した場合／しなかった場合の対照',
      '実装・結果・副作用までの同一ケース連続記録',
    ],
    biasRisk: 'medium',
    biasRiskJa:
      '専門的見立てを明示したことで本人の語りの直結は防げるが、専門家の解釈が本人の選択を置き換える危険が残る。本人照合、反仮説、保留権、再評価を不可欠にする。',
  },
  closure: {
    usableNowJa: [
      'Case 3構造再構築候補における、本人の語りと変更対象の間の専門的共同見立て段階',
      '語られたニーズ、観察事実、専門家仮説、本人が選択した変更対象を分離する検査規律',
      '7問の識別的な質問列を次の異なる証拠回廊または具体的product projectionへ掛けること',
    ],
    heldJa: [
      'この質問列の効果・効率・標準性',
      '自然相談での頻度・被覆率・見逃し率',
      '日本の就労支援専門家一般の能力評価',
      'Axiom中核パターン、runtime、public useへの昇格',
    ],
    exitRuleJa:
      'このCase 3 evidence-pressure familyはchanged-only統合で凍結する。同じ回廊を細分化せず、次は異なる証拠回廊または具体的product projectionで、この共同見立て段階が冗長・不足・本人代替になる歪みを検査する。',
  },
  boundary: {
    sourcePacketMutated: false,
    seventhHypothesisAdded: false,
    outcomeValidated: false,
    typicalityClaimed: false,
    candidatePatternPromoted: false,
    coreMutated: false,
    automaticLearning: false,
    runtimeChanged: false,
    publicApproved: false,
  },
} as const;

export function validateCase3CoordinationFounderReviewedIntegration(): string[] {
  const packet = CASE3_COORDINATION_FOUNDER_REVIEWED_INTEGRATION;
  const errors: string[] = [];
  if (packet.reviewReceipt.length !== 3) errors.push('three_review_results_required');
  if (
    packet.reviewReceipt.filter((item) => item.disposition === 'revise_current').length !== 1 ||
    packet.reviewReceipt.find((item) => item.decisionId === 'review_primary_assessment_spine')
      ?.founderNote == null
  )
    errors.push('only_primary_spine_must_preserve_founder_revision');
  if (packet.preservedDecisions.length !== 2)
    errors.push('two_accepted_decisions_must_remain_unchanged');
  if (packet.formulationKernel.length < 5)
    errors.push('formulation_kernel_must_separate_input_reasoning_and_person_check');
  if (packet.changedDecision.twoShortcutsProhibitedJa.length !== 2)
    errors.push('both_direct_translation_and_expert_substitution_must_be_prohibited');
  if (packet.inheritedAuthority !== 'structural_reconstruction_candidate')
    errors.push('authority_must_remain_structural_reconstruction_candidate');
  if (Object.values(packet.boundary).some(Boolean))
    errors.push('integration_must_not_mutate_add_validate_promote_learn_run_or_publish');
  return errors;
}
