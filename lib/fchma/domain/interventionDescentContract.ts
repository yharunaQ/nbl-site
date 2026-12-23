export const INTERVENTION_DESCENT_REQUIRED_KEYS = [
  'premature_closure',
  'constraints',
  'variables',
  'threshold',
  'smallest_reversible_move',
  'authority_and_person_control',
  'observation',
  'stop_and_harm',
  'revision_rule',
] as const;

export type InterventionDescentStepKey =
  (typeof INTERVENTION_DESCENT_REQUIRED_KEYS)[number];

export type InterventionDescentStep = {
  key: InterventionDescentStepKey;
  titleJa: string;
  contentJa: string;
  evidenceSpanIds: readonly string[];
  hypothesisIds: readonly string[];
};

export type InterventionDescentContract = {
  contractId: string;
  status: 'artificial_candidate_not_action_authority';
  caseId: string;
  steps: readonly InterventionDescentStep[];
  personAgencyJa: string;
  organizationalResponsibilityJa: string;
  prohibitedUsesJa: readonly string[];
};

export function validateInterventionDescentContract(
  contract: InterventionDescentContract,
): string[] {
  const errors: string[] = [];
  const keys = contract.steps.map((step) => step.key);

  if (
    keys.length !== INTERVENTION_DESCENT_REQUIRED_KEYS.length ||
    INTERVENTION_DESCENT_REQUIRED_KEYS.some((key) => !keys.includes(key))
  ) {
    errors.push('all_intervention_descent_steps_required');
  }

  if (
    contract.steps.some(
      (step) =>
        !step.titleJa ||
        !step.contentJa ||
        step.evidenceSpanIds.length === 0 ||
        step.hypothesisIds.length === 0,
    )
  ) {
    errors.push('each_step_requires_content_evidence_and_hypothesis_links');
  }

  if (!contract.personAgencyJa)
    errors.push('person_agency_boundary_required');
  if (!contract.organizationalResponsibilityJa)
    errors.push('organizational_responsibility_required');
  if (contract.prohibitedUsesJa.length === 0)
    errors.push('prohibited_uses_required');

  return errors;
}
