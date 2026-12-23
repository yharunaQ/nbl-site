import type { ConsultationFormulationEndToEndCaseboard } from '@/lib/falconLab/consultationFormulationEndToEndCaseboard';
import {
  validateInterventionDescentContract,
  type InterventionDescentContract,
} from '@/lib/fchma/domain/interventionDescentContract';

export function buildConsultationCaseV2FirstCandidate(
  caseboard: ConsultationFormulationEndToEndCaseboard,
) {
  const interventionDescentContract: InterventionDescentContract = {
    contractId: 'intervention_descent_self_advocacy_words_v0_2026_07_15',
    status: 'artificial_candidate_not_action_authority',
    caseId: caseboard.sourceCaseId,
    steps: [
      {
        key: 'premature_closure',
        titleJa: '最初から単独の説明にしない見方',
        contentJa:
          '説明の難しさや集中状態が関係する可能性は残す。ただし、それだけで「疲れやすい本人の問題」と結論づけず、困難が現れる仕事の接点も対立仮説として同時に見る。',
        evidenceSpanIds: ['span_person_short_words', 'span_first_answer'],
        hypothesisIds: ['h_phone_verification_contact', 'h_broader_time_health_environment'],
      },
      {
        key: 'constraints',
        titleJa: '動かしてはいけない制約',
        contentJa:
          '本人が詳しい体調を話さない選択、仕事の品質・締切、同僚へ負担を転嫁しないことを同時に守る。',
        evidenceSpanIds: ['span_person_boundary', 'span_workplace_feasibility'],
        hypothesisIds: ['h_translation_without_substitution', 'h_proxy_participation_harm'],
      },
      {
        key: 'variables',
        titleJa: '同じ制約内で動かせるもの',
        contentJa:
          '電話の件数ではなく、電話から伝票照合へ移るタイミング、短い切替時間、確認箇所、共有方法を動かせる。',
        evidenceSpanIds: ['span_first_answer', 'span_workplace_feasibility'],
        hypothesisIds: ['h_phone_verification_contact', 'h_translation_without_substitution'],
      },
      {
        key: 'threshold',
        titleJa: '状態が変わりそうな境界',
        contentJa:
          '電話が数件続いた後に照合作業へ直ちに移る場面を、人工的な検討対象の境界として置く。自然ケースでの閾値とは認定しない。',
        evidenceSpanIds: ['span_first_answer'],
        hypothesisIds: ['h_phone_verification_contact', 'h_broader_time_health_environment'],
      },
      {
        key: 'smallest_reversible_move',
        titleJa: '最小で戻せる一手',
        contentJa:
          '本人が望む日に限り、電話が続いた後の照合前に短い切替時間を置き、確認を高リスク箇所へ絞る。合わなければ元へ戻す。',
        evidenceSpanIds: ['span_person_boundary', 'span_workplace_feasibility'],
        hypothesisIds: ['h_phone_verification_contact', 'h_translation_without_substitution'],
      },
      {
        key: 'authority_and_person_control',
        titleJa: '誰が何を決めるか',
        contentJa:
          '本人は参加・共有範囲・撤回を決める。職場の役割責任者は工程、品質、締切、同僚負担、停止を引き受ける。支援者は代理決定しない。',
        evidenceSpanIds: ['span_person_boundary', 'span_workplace_feasibility'],
        hypothesisIds: ['h_translation_without_substitution', 'h_proxy_participation_harm'],
      },
      {
        key: 'observation',
        titleJa: '何を見れば考え直せるか',
        contentJa:
          '修正の変化だけでなく、本人の負担、締切、未処理、同僚の確認時間、共有境界を一緒に見る。',
        evidenceSpanIds: ['span_workplace_feasibility'],
        hypothesisIds: ['h_phone_verification_contact', 'h_broader_time_health_environment'],
      },
      {
        key: 'stop_and_harm',
        titleJa: '成功に見えても止める条件',
        contentJa:
          '数字が改善しても、本人の共有境界、参加、信頼を損なうなら成功と呼ばず停止する。重大な安全・品質信号は通常の試行から責任移管する。',
        evidenceSpanIds: ['span_person_boundary', 'span_workplace_feasibility'],
        hypothesisIds: ['h_proxy_participation_harm', 'h_phone_verification_contact'],
      },
      {
        key: 'revision_rule',
        titleJa: '結果が違えば地図を書き換える',
        contentJa:
          '改善、副作用、変化なし、参加侵害を別結果として扱い、同じ助言へ戻さず、仮説・試行・停止を更新する。',
        evidenceSpanIds: ['span_first_answer', 'span_person_boundary', 'span_workplace_feasibility'],
        hypothesisIds: caseboard.hypotheses.map((item) => item.id),
      },
    ],
    personAgencyJa:
      '短い言葉しか出ないことを、説明能力や就労能力の評価へ変換しない。本人は詳しい事情を話さずに、仕事条件だけを伝えることも選べる。',
    organizationalResponsibilityJa:
      '職場の工程・品質・負担・停止判断を本人や支援者へ押し戻さず、役割責任者が保持する。',
    prohibitedUsesJa: [
      '自然ケースへの個別助言、合理的配慮、配置、雇用、能力の判断',
      'この人工試行の効果、安全性、一般化可能性の主張',
      '診断名や障害名から支援策を決めること',
      '本人の同意、職場の実装責任、専門家判断の代替',
    ],
  };

  const outcomeBranches = caseboard.outcomeBranches.map((branch) => ({
    id: branch.id,
    labelJa: branch.labelJa,
    shortJa: branch.shortJa,
    visibleResultJa: branch.boundedConclusion.supportedJa,
    harmOrBlindSpotJa: branch.adverseEffectsJa[0],
    nextMoveJa: branch.nextRevisionJa,
    unresolvedJa: branch.boundedConclusion.unresolvedJa,
    cannotConcludeJa: branch.boundedConclusion.cannotConcludeJa,
  }));

  return {
    candidateId: 'consultation_case_v2_first_candidate_v0_2026_07_15',
    status: 'falcon_lab_public_candidate_not_public_approved',
    lane: 'Falcon Lab',
    sourceCaseId: caseboard.sourceCaseId,
    titleJa: '「疲れる」だけでは、仕事のどこを変えればよいか分からない。',
    subtitleJa:
      '本人を詳しく説明できる人に変える前に、困難が現れる仕事の接点を一緒に探す。',
    openingFragmentJa: '本人は「疲れる」とだけ言う。支援者は、本人がもう少し説明できるようになればよいと考えている。',
    publicBoundaryJa:
      'これは全記録・全結果が人工構成の学習用事例です。個別の支援・配慮・安全・雇用判断ではありません。',
    mapShift: {
      beforeJa: '本人の説明不足や集中力だけで説明し、仕事の接点を見ない。',
      turningQuestionJa: 'どの仕事の直後、どの作業へ移る時に、何が起きやすいですか。',
      artificialAnswerJa:
        '電話が3件ほど続いた後は、伝票照合の数字を飛ばしやすい。電話が少ない午前の照合では起きにくい。',
      afterJa: '人の属性ではなく、「電話が続く → 照合へ切り替わる」という仕事の接点を仮説として見る。',
    },
    alternativeReadings: caseboard.hypotheses.map((hypothesis) => ({
      id: hypothesis.id,
      band: hypothesis.band,
      titleJa: hypothesis.titleJa,
      weakensIfJa: hypothesis.weakensIf,
    })),
    handPositionChanges: [
      {
        actor: '相談者本人',
        beforeJa: '詳しい体調を説明できなければ相談が進まない。',
        afterJa: '詳しい体調を話さず、仕事の接点と共有してよい一文だけを選べる。',
      },
      {
        actor: '支援者',
        beforeJa: '本人の説明を補い、代わりに職場へ伝える。',
        afterJa: '本人が選んだ意味を仕事条件へ翻訳し、代理説明へ越境しない。',
      },
      {
        actor: '職場',
        beforeJa: '本人の集中力や自己管理の改善を待つ。',
        afterJa: '電話から照合へ移る工程、確認箇所、締切、同僚負担を職場の設計対象として持つ。',
      },
    ],
    smallestMove: {
      titleJa: '大きな支援計画ではなく、日常業務の小さな試行へ',
      moveJa:
        '本人が望む日に、電話が続いた後の照合前だけ短い切替時間を置き、数字欄の確認を絞る。',
      notRequiredJa: [
        '診断名や詳しい体調の共有',
        '毎回の支援会議や大掛かりな個別計画',
        '本人だけに記録・説明・調整を背負わせること',
      ],
    },
    interventionDescentContract,
    outcomeBranches,
    reviewFocus: [
      '読む前後で「本人の問題」から「仕事の接点」へ見方が本当に変わるか。',
      '本人・支援者・職場それぞれの次の手が、自然かつ具体的に変わるか。',
      '簡潔さを保ちながら、反仮説・副作用・停止境界が消えていないか。',
    ],
    founderReview: {
      receivedOn: '2026-07-15',
      reviewerRole: 'Founder',
      verbatimJa:
        '3点確認した。社会との接点を踏まえて何を変えればよいかが明確になってきていると思う。いいと思う。進めて。',
      disposition: 'accept_three_checks_and_prepare_axiom_next_public_preview',
      results: [
        { checkId: 'map_shift_changes_reader_position', disposition: 'accept_current' },
        { checkId: 'three_actor_next_moves_are_natural_and_concrete', disposition: 'accept_current' },
        { checkId: 'brevity_preserves_counter_harm_and_stop_boundaries', disposition: 'accept_current' },
      ],
      doesNotApprove: [
        'public release',
        'public IA placement',
        'individual advice or intervention effect',
        'reaction persistence or personal-data collection',
        'knowledge promotion or Axiom coverage',
      ],
    },
    reactionLearningPlan: {
      observeJa: [
        'どの一文で見方が変わったか',
        '次に確かめたいことが分かったか',
        '現場では何が不自然・実行困難か',
        '見落としている本人・仕事・環境・支援・時間・制度条件は何か',
      ],
      prohibitedJa:
        '閲覧数や好意的反応を、介入効果・専門的妥当性・知識昇格の根拠にしない。',
    },
    publicCopyRiskReview: {
      status: 'usable_with_revision',
      legalFinality: false,
      medicalEmploymentAccommodationFinality: false,
      humanJudgmentReplacement: false,
      currentPolicyDependency: false,
      diagnosisFirstRisk: 'low',
      workerAgency: 'preserved_in_artificial_contract',
      publicApproval: false,
    },
    boundary: {
      realCaseUsed: false,
      aiRuntimeCalled: false,
      persisted: false,
      individualAdviceProvided: false,
      interventionEffectEstablished: false,
      knowledgePromoted: false,
      publicApproved: false,
    },
  } as const;
}

export type ConsultationCaseV2FirstCandidate = ReturnType<
  typeof buildConsultationCaseV2FirstCandidate
>;

export function validateConsultationCaseV2FirstCandidate(
  candidate: ConsultationCaseV2FirstCandidate,
): string[] {
  const errors = validateInterventionDescentContract(
    candidate.interventionDescentContract,
  );
  if (candidate.handPositionChanges.length !== 3)
    errors.push('person_supporter_workplace_hand_position_changes_required');
  if (candidate.alternativeReadings.length < 3)
    errors.push('plural_alternative_readings_required');
  if (candidate.outcomeBranches.length !== 3)
    errors.push('three_non_equivalent_outcome_branches_required');
  if (
    !candidate.outcomeBranches.some(
      (branch) => branch.id === 'apparent_improvement_with_participation_harm',
    )
  )
    errors.push('participation_harm_must_defeat_apparent_metric_success');
  if (candidate.reviewFocus.length !== 3)
    errors.push('three_high_leverage_review_questions_required');
  if (
    candidate.founderReview.results.length !== 3 ||
    candidate.founderReview.results.some((item) => item.disposition !== 'accept_current')
  )
    errors.push('founder_three_check_receipt_required');
  if (candidate.publicCopyRiskReview.status !== 'usable_with_revision')
    errors.push('public_candidate_must_remain_usable_with_revision');
  if (Object.values(candidate.boundary).some(Boolean))
    errors.push('first_candidate_must_not_use_real_case_runtime_advice_effect_promotion_or_approval');
  return errors;
}
