import { INDEPENDENT_ASSESSMENT_CHANGED_ONLY_INTEGRATION } from '@/lib/falconLab/independentAssessmentChangedOnlyIntegration';

const changedById = Object.fromEntries(
  INDEPENDENT_ASSESSMENT_CHANGED_ONLY_INTEGRATION.changedItems.map((item) => [item.id, item]),
);

export const INDEPENDENT_ASSESSMENT_FOUNDER_REVIEWED_INTEGRATION = {
  integrationId: 'independent_assessment_founder_reviewed_integration_v0_2026_07_13',
  status: 'founder_reviewed_artificial_calibration_cycle_complete_not_promoted_or_validated',
  sourceCandidatePacket: INDEPENDENT_ASSESSMENT_CHANGED_ONLY_INTEGRATION.packetId,
  reviewReceipt:
    'docs/nbl-workspace/axiom-independent-changed-only-founder-review-v0-2026-07-13.md',
  reviewResults: [
    {
      changeId: 'case3_coordination_capability_information_relation',
      disposition: 'accept_changed_slice',
      founderNote: null,
      acceptedUseBoundary: 'structural_reconstruction_candidate',
    },
    {
      changeId: 'case5_no_presumed_need_translation',
      disposition: 'accept_changed_slice',
      founderNote: null,
      acceptedUseBoundary: 'cross_case_assessment_candidate',
    },
  ],
  acceptedChanges: [
    {
      id: 'case3_coordination_capability_information_relation',
      titleJa: changedById.case3_coordination_capability_information_relation.titleJa,
      acceptedMeaningJa:
        'Case 3では、支援運用可能性を主説明、情報参加安全を並行する安全境界として扱う。組織容量は再構築圧力に留め、支援効果や正典候補へ昇格させない。',
      authorityJa:
        'Axiomの区別・関係・優先順位を再検討する材料として使える。現行コアの自動置換、候補追加、典型性主張はできない。',
      reopenIfJa: [
        '情報安全境界が弱くなる',
        '研修・組織属性が支援効果の代理になる',
        '日本の専門家一般への能力評価に広がる',
        'canonicalまたはintervention権限へ上げる',
      ],
    },
    {
      id: 'case5_no_presumed_need_translation',
      titleJa: changedById.case5_no_presumed_need_translation.titleJa,
      acceptedMeaningJa:
        '診断名から配慮必要性を先回りせず、不要・軽微・条件依存・現在は相談希望なしを含む中立説明を質問前に置く。非開示を隠蔽や能力不足に変換しない。',
      authorityJa:
        '他の相談で、質問前の中立説明と仮説分岐の候補として試せる。配慮不要の推定、支援抑制、診断別ルーティングには使えない。',
      reopenIfJa: [
        '配慮不要を期待する規範になる',
        '現在の状態を将来へ固定する',
        '本人の再相談経路が消える',
        '仕事・環境・時間を確認せず一般化する',
      ],
    },
  ],
  preservedFindings: [
    'Case 1のinteraction activeはcross-case assessment候補のまま保持する。',
    'Case 4の三つのactive責任は人工事例内で別枝のまま保持する。',
    '凍結済みPass 1と元mappingは履歴として不変にする。',
    'Founder受理は候補の利用範囲を承認するが、効果・典型性・被覆・正典性を承認しない。',
  ],
  cycleCompletion: {
    completedJa: [
      '5件の構築独立な人工校正事例',
      '候補名を見ないblind Pass 1',
      '凍結後の6候補mapping',
      '判断を変える4点だけのFounderレビュー',
      '利用範囲の明示確認',
      '変更2点だけの再投影とFounder受理',
    ],
    usableNowJa: [
      '5件に対する監査可能な見立て・mapping履歴',
      'Case 3の構造関係再検討候補',
      'Case 5の非推定的な質問前翻訳候補',
      '高レバレッジ→changed-onlyという人間レビュー方法',
    ],
    stillHeldJa: [
      '感度・特異度・被覆率',
      '複数の独立した人間専門家による妥当性',
      '自然相談での発火頻度と優先順位',
      '実装・結果・副作用との連続性',
      'effect-validated practice、canonical pattern、runtime、public use',
    ],
    exitRuleJa:
      '同じ5件をさらに細分化して再審査しない。この人工校正サイクルを凍結し、次は別の証拠回廊または実プロダクト投影が新しい歪みを示した時だけchanged-onlyで再開する。',
  },
  boundary: {
    candidateOutputMutated: false,
    pass1Mutated: false,
    originalMappingMutated: false,
    canonicalPromoted: false,
    effectValidated: false,
    automaticLearning: false,
    runtimeChanged: false,
    publicApproved: false,
  },
} as const;

export function validateIndependentAssessmentFounderReviewedIntegration(): string[] {
  const integration = INDEPENDENT_ASSESSMENT_FOUNDER_REVIEWED_INTEGRATION;
  const errors: string[] = [];
  if (
    integration.reviewResults.length !== 2 ||
    integration.reviewResults.some((item) => item.disposition !== 'accept_changed_slice')
  )
    errors.push('two_changed_slices_must_preserve_founder_acceptance');
  if (integration.acceptedChanges.length !== 2)
    errors.push('two_accepted_changes_required');
  if (integration.acceptedChanges.some((item) => item.reopenIfJa.length < 3))
    errors.push('accepted_changes_require_reopen_triggers');
  if (integration.cycleCompletion.stillHeldJa.length < 5)
    errors.push('completion_must_preserve_validation_and_authority_holds');
  if (Object.values(integration.boundary).some(Boolean))
    errors.push('founder_review_must_not_mutate_promote_validate_run_or_publish');
  return errors;
}
