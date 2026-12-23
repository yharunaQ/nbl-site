import { CHANGED_ONLY_KNOWLEDGE_REVIEW } from '@/lib/falconLab/changedOnlyKnowledgeReview';
import { HIGH_LEVERAGE_KNOWLEDGE_REVIEW } from '@/lib/falconLab/highLeverageKnowledgeReview';

const original = Object.fromEntries(
  HIGH_LEVERAGE_KNOWLEDGE_REVIEW.distinctions.map((item) => [item.id, item]),
);
const changed = Object.fromEntries(
  CHANGED_ONLY_KNOWLEDGE_REVIEW.candidates.map((item) => [item.id, item]),
);

export const FOUNDER_REVIEWED_KNOWLEDGE_INTEGRATION = {
  integrationId: 'axiom_founder_reviewed_candidate_integration_v0_2026_07_11',
  status: 'founder_reviewed_candidates_not_canonical_or_effect_validated',
  reviewReceipts: [
    'docs/nbl-workspace/axiom-high-leverage-founder-review-v0-2026-07-11.md',
    'docs/nbl-workspace/axiom-changed-only-founder-review-v0-2026-07-11.md',
  ],
  candidates: [
    {
      id: 'interaction_not_fixed_ability',
      classification: 'structural_intervention_candidate',
      titleJa: original.interaction_not_fixed_ability.titleJa,
      authority: 'intervention_hypothesis_candidate',
      lineage: 'original_founder_keep',
      projections: original.interaction_not_fixed_ability.projections.map(
        (item) => item.candidateJa,
      ),
    },
    {
      id: 'support_presence_not_operability',
      classification: 'structural_intervention_candidate',
      titleJa: original.support_presence_not_operability.titleJa,
      authority: 'intervention_hypothesis_candidate',
      lineage: 'original_founder_keep',
      projections: original.support_presence_not_operability.projections.map(
        (item) => item.candidateJa,
      ),
    },
    {
      id: 'information_participation_safety',
      classification: 'revised_structural_intervention_candidate',
      titleJa: changed.information_participation_safety.titleJa,
      authority: 'intervention_hypothesis_candidate',
      lineage: 'changed_only_founder_keep',
      projections: changed.information_participation_safety.projections,
    },
    {
      id: 'visibility_selection_detection',
      classification: 'observation_generation_assessment_candidate',
      titleJa: changed.visibility_selection_detection.titleJa,
      authority: 'assessment_and_discrimination_candidate',
      lineage: 'changed_only_founder_keep',
      projections: changed.visibility_selection_detection.projections,
    },
    {
      id: 'severity_recoverability_governance',
      classification: 'risk_governance_intervention_candidate',
      titleJa: changed.severity_recoverability_governance.titleJa,
      authority: 'intervention_hypothesis_candidate',
      lineage: 'changed_only_founder_keep',
      projections: changed.severity_recoverability_governance.projections,
    },
    {
      id: 'projection_non_manualization',
      classification: 'projection_method_candidate_not_empirical_invariant',
      titleJa: changed.projection_non_manualization.titleJa,
      authority: 'structural_reconstruction_candidate',
      lineage: 'changed_only_founder_keep',
      projections: changed.projection_non_manualization.projections,
    },
  ],
  authorityCounts: {
    intervention_hypothesis_candidate: 4,
    assessment_and_discrimination_candidate: 1,
    structural_reconstruction_candidate: 1,
    effect_validated_reusable_practice: 0,
    canonical_pattern: 0,
  },
  integrationRuleJa:
    'Founderのkeepは候補と利用上限の受理であり、効果・典型性・被覆・正典性の承認ではない。投影は候補への参照を保ち、逆流して証拠にならない。',
  reopenReviewIfJa: [
    '候補の意味が変わる',
    '分割が再統合される',
    '利用権限を上げる',
    '新しい投影歪曲が生じる',
  ],
  boundary: {
    canonicalPromoted: false,
    effectValidated: false,
    runtimeChanged: false,
    publicApproved: false,
  },
} as const;

export function validateFounderReviewedKnowledgeIntegration(): string[] {
  const c = FOUNDER_REVIEWED_KNOWLEDGE_INTEGRATION;
  const errors: string[] = [];
  if (c.candidates.length !== 6 || new Set(c.candidates.map((x) => x.id)).size !== 6)
    errors.push('six_unique_reviewed_candidates_required');
  if (c.candidates.some((x) => x.projections.length !== 3))
    errors.push('three_traceable_internal_projections_required');
  if (Object.values(c.authorityCounts).reduce<number>((a, b) => a + b, 0) !== 6)
    errors.push('authority_counts_must_cover_six_without_promotion');
  if (Object.values(c.boundary).some(Boolean))
    errors.push('integration_must_not_promote_validate_run_or_publish');
  return errors;
}
