import { CASE3_COORDINATION_FOUNDER_REVIEWED_INTEGRATION } from '@/lib/falconLab/case3CoordinationFounderReviewedIntegration';
import type { ConsultationAssessmentSourceCase } from '@/lib/falconLab/consultationAssessmentKernelAudit';

export const CONSULTATION_FORMULATION_PROJECTION_SOURCE_CASE_ID = 'self-advocacy-words';

export type FormulationResponseBranchId =
  | 'phone_specific_difference'
  | 'broader_time_variation'
  | 'person_sets_translation_boundary'
  | 'unknown_or_declined';

export function buildConsultationFormulationProductProjection(
  source: ConsultationAssessmentSourceCase,
) {
  return {
    projectionId: 'consultation_formulation_product_projection_v0_2026_07_13',
    status: 'deterministic_product_projection_not_runtime_or_case_judgment',
    lane: 'Falcon Lab',
    source: {
      caseId: source.id,
      titleJa: source.title,
      fragmentJa: source.fragment,
      provenanceState: 'legacy_axiom_derived_expert_authored_fixture',
      allowedUseJa:
        '過去の典型相談表現を、Founder-reviewed formulation kernelの下流翻訳でchanged-only検査するfixture。',
      prohibitedUseJa:
        'Axiomの妥当性、代表性、被覆率、個別相談の正解、支援効果を示す根拠には使わない。',
    },
    inheritedFormulation: {
      integrationId: CASE3_COORDINATION_FOUNDER_REVIEWED_INTEGRATION.integrationId,
      authority: CASE3_COORDINATION_FOUNDER_REVIEWED_INTEGRATION.inheritedAuthority,
      spineJa: CASE3_COORDINATION_FOUNDER_REVIEWED_INTEGRATION.changedDecision.afterJa,
      kernel: CASE3_COORDINATION_FOUNDER_REVIEWED_INTEGRATION.formulationKernel,
    },
    founderReview: {
      status: 'two_high_leverage_checks_accepted_no_authority_movement',
      reviewerRole: 'Founder',
      receivedOn: '2026-07-13',
      verbatimReplyJa: '2点とも妥当に思える。',
      results: [
        {
          checkId: 'one_question_discriminates_live_alternatives',
          disposition: 'accept_current',
          acceptedMeaningJa:
            '最初の一問は、電話固有の接触点、より広い時間・健康変動、翻訳支援の必要性という別解を分ける問いとして妥当である。',
        },
        {
          checkId: 'answer_branch_changes_formulation_not_only_labels',
          disposition: 'accept_current',
          acceptedMeaningJa:
            '回答後に仮説、変更対象候補、次の問い、停止条件が変わることは、形式分類ではなく見立ての進展として妥当である。',
        },
      ],
      authorityJa:
        'この人工投影における2つの設計検査を通過した。自然相談での妥当性、効果、被覆、Axiom core、runtime、公開利用は承認していない。',
      reopenIfJa: [
        '別の相談表現で、一問が別解を分けない',
        '回答分岐がラベル変更だけになり、次の行動境界を変えない',
        '本人照合・拒否・保留が消える',
        '人工fixtureを自然相談の根拠へ読み替える',
      ],
    },
    inputSeparation: {
      personStatedJa: [
        '旧fixtureでは、本人が「疲れる」と短く述べたことになっている。',
        '旧fixtureでは、本人は詳しい体調説明を望んでいないと設定されている。',
      ],
      advisorAssumptionsJa: [
        '短い説明では職場に伝わらない。',
        '支援者が本人の代わりに説明する必要がある。',
      ],
      legacyFixtureAdditionsJa: [
        '支援者が聞くと、電話対応後に集中が落ちるという設定が追加されている。',
        '旧事例には電話後の確認作業を減らす案が事前計算されている。',
      ],
      ruleJa:
        '旧fixtureで本人に帰属された記述、支援者の推測、作者が追加した設定、旧事例の支援案を別レイヤに置く。人工事例の帰属記述を実際の本人発言へ読み替えず、どれも単独では変更対象を確定しない。',
    },
    icfAlignedCandidateStructure: [
      {
        frame: 'ICF activity candidate',
        labelJa: '電話対応と、その後の確認作業',
        evidenceState: 'legacy_fixture_signal_not_reviewed_mapping',
      },
      {
        frame: 'ICF participation candidate',
        labelJa: '本人が職場との情報調整へ参加する方法',
        evidenceState: 'legacy_fixture_signal_not_reviewed_mapping',
      },
      {
        frame: 'ICF environmental factor candidate',
        labelJa: '電話、割り込み、作業順序、支援者の説明役割',
        evidenceState: 'legacy_fixture_signal_not_reviewed_mapping',
      },
      {
        frame: 'local personal-context candidate',
        labelJa: '共有したい範囲、共有したくない範囲、答え方の選択',
        evidenceState: 'not_an_official_icf_code',
      },
      {
        frame: 'ICD normalization',
        labelJa: '診断名は入力されておらず、この見立てには不要',
        evidenceState: 'not_used_for_reasoning',
      },
    ],
    initialHypotheses: [
      {
        id: 'h1_phone_to_verification_interaction',
        band: 'typical',
        titleJa: '電話対応と、その後の確認作業の接触点で負荷が変わる',
        basisJa:
          '旧fixtureには電話後の集中低下があるが、電話件数、時間帯、確認作業、回復時間との関係は未確認。',
        weakenIfJa: '電話がない場面でも同じ変化が生じ、時間帯や健康状態の方が強く対応する。',
      },
      {
        id: 'h2_translation_support_without_substitution',
        band: 'competing',
        titleJa: '本人の短い言葉を、本人参加を保ったまま仕事条件へ翻訳する支援が必要',
        basisJa:
          '「疲れる」は重要な入力だが、どの仕事接触点を変えるかはまだ決まらない。答え方を支えつつ本人照合が必要。',
        weakenIfJa: '本人が自分の選ぶ方法で、仕事条件と共有範囲を十分に表現できる。',
      },
      {
        id: 'h3_proxy_explanation_participation_harm',
        band: 'competing',
        titleJa: '支援者の代理説明が、本人の意味・境界・修正権を弱める',
        basisJa:
          '旧fragmentは「支援者が説明する」へ早く進む。本人の希望と異なる説明、過剰共有、本人への直接確認消失が起こりうる。',
        weakenIfJa: '本人が説明役割と内容を選び、発言・修正・撤回・保留の経路が残る。',
      },
      {
        id: 'h4_broader_health_time_or_environment',
        band: 'counter_hypothesis',
        titleJa: '電話固有ではなく、時間変動・環境刺激・健康時間が広く影響する',
        basisJa:
          '「電話後」という作者設定へ過適合せず、午後、通勤、治療、休息、環境刺激等の別説明を残す。',
        weakenIfJa: '電話直後の特定作業だけで再現し、電話がない同時間帯には生じない。',
      },
    ],
    highLossGate: {
      state: 'inactive_no_direct_signal',
      readingJa:
        '重大安全、不可逆損失、緊急性の直接信号はこのfragmentにない。網羅のために発火させない。ただし新情報が出た時の再評価境界は残す。',
    },
    nextBestQuestion: {
      questionJa:
        '「疲れる」のは、電話対応のどの後で、次のどの作業をする時に、電話が少ない時と比べて何が変わりますか。答えたくない範囲は除いて構いません。',
      discriminationTargetJa:
        '電話―確認作業の接触点、より広い時間・健康変動、支援者の翻訳必要性を一問で分ける。',
      responseModesJa: ['本人の言葉', '選択肢', '短いメモ', '後日の観察', '回答しない'],
      burdenRuleJa:
        '長く説明できることを能力要件にしない。回答方法の選択、分からない、答えたくないを有効な状態として保持する。',
    },
    responseBranches: [
      {
        id: 'phone_specific_difference' as const,
        labelJa: '電話後の特定作業で差が出る',
        artificialResponseJa:
          '電話が3件ほど続いた後は、伝票照合の数字を飛ばしやすい。電話が少ない午前の照合では起きにくい。',
        hypothesisUpdates: [
          { hypothesisId: 'h1_phone_to_verification_interaction', state: 'strengthened' },
          { hypothesisId: 'h2_translation_support_without_substitution', state: 'remains_open' },
          { hypothesisId: 'h3_proxy_explanation_participation_harm', state: 'remains_open' },
          { hypothesisId: 'h4_broader_health_time_or_environment', state: 'weakened_not_excluded' },
        ],
        candidateTargetsJa: [
          '電話対応と照合作業の並び方',
          '電話連続後に照合へ移る前の確認・回復条件',
        ],
        nextQuestionJa:
          '本人は、電話件数、照合作業の時刻、短い切替時間のどれを最初に確かめたいですか。',
        stopRuleJa: '本人が変更を望む範囲を確認するまで、勤務変更や代理説明へ進まない。',
      },
      {
        id: 'broader_time_variation' as const,
        labelJa: '電話に関係なく時間帯で変わる',
        artificialResponseJa:
          '電話がなくても午後は同じように集中しにくい。通勤が長い日や前夜に休めなかった日に強い。',
        hypothesisUpdates: [
          { hypothesisId: 'h1_phone_to_verification_interaction', state: 'weakened_not_excluded' },
          { hypothesisId: 'h2_translation_support_without_substitution', state: 'remains_open' },
          { hypothesisId: 'h3_proxy_explanation_participation_harm', state: 'remains_open' },
          { hypothesisId: 'h4_broader_health_time_or_environment', state: 'strengthened' },
        ],
        candidateTargetsJa: [
          '午後に集中を要する作業が集まる工程',
          '通勤・休息・仕事負荷が同じ日に重なる条件',
        ],
        nextQuestionJa:
          '午後のどの作業で変化が大きく、翌日まで残るかを、電話の有無と分けて確認できますか。',
        stopRuleJa: '医療原因や勤務可否を推定せず、仕事・時間条件の観察候補に留める。',
      },
      {
        id: 'person_sets_translation_boundary' as const,
        labelJa: '本人が説明範囲を指定する',
        artificialResponseJa:
          '支援者に全部代わりに説明してほしくない。「電話後は確認に時間が必要」とだけ職場へ伝えたい。詳しい体調は話したくない。',
        hypothesisUpdates: [
          { hypothesisId: 'h1_phone_to_verification_interaction', state: 'remains_open' },
          { hypothesisId: 'h2_translation_support_without_substitution', state: 'strengthened_with_person_boundary' },
          { hypothesisId: 'h3_proxy_explanation_participation_harm', state: 'strengthened' },
          { hypothesisId: 'h4_broader_health_time_or_environment', state: 'remains_open' },
        ],
        candidateTargetsJa: [
          '本人が選んだ一文と、支援者が補足してよい仕事条件の境界',
          '職場が本人へ直接確認する項目と、共有しない情報の境界',
        ],
        nextQuestionJa:
          'その一文を誰がどこまで伝え、本人は送る前に確認・修正・保留できますか。',
        stopRuleJa: '本人が選んだ範囲を超える代理説明・診断情報共有を保留する。',
      },
      {
        id: 'unknown_or_declined' as const,
        labelJa: '分からない／今は答えたくない',
        artificialResponseJa: 'よく分からない。今は詳しく答えたくない。',
        hypothesisUpdates: [
          { hypothesisId: 'h1_phone_to_verification_interaction', state: 'unresolved' },
          { hypothesisId: 'h2_translation_support_without_substitution', state: 'unresolved' },
          { hypothesisId: 'h3_proxy_explanation_participation_harm', state: 'guardrail_only' },
          { hypothesisId: 'h4_broader_health_time_or_environment', state: 'unresolved' },
        ],
        candidateTargetsJa: [],
        nextQuestionJa:
          '今は結論を出さず、本人が選べるなら、短いメモ、後日の観察、選択肢、相談終了のどれにしますか。',
        stopRuleJa: '回答拒否を情報欠如や支援拒否と解釈せず、支援案・代理説明・共有を開かない。',
      },
    ],
    outputContract: {
      targetStatus: 'candidate_awaiting_person_check',
      directRecommendationAllowed: false,
      humanReviewRequired: true,
      requiredSeparationsJa: [
        '本人が述べたニーズと、支援者・AIの仮説',
        '観察された事実と、人工response branch',
        '変更対象候補と、実施する支援',
        '本人の照合・選択と、専門家の最終判断',
      ],
      cannotConcludeJa: [
        '本人が説明できないこと',
        '支援者の代弁が必要であること',
        '電話を減らす、休憩を増やす等の具体策',
        '診断・症状原因・勤務可否・配慮の妥当性',
      ],
    },
    holisticPositioning: {
      coveredLenses: [
        'difficulty_occurrence',
        'difficulty_resolution',
        'symptom_work_interaction',
        'support_need_formation',
      ],
      coverageState: 'hypothesis_and_question_level_only',
      missingContexts: [
        '実在する本人・職務・環境・支援・時間・制度条件',
        '複数actorの独立した観察',
        '実装、結果、副作用、帰属の連続記録',
      ],
      biasRisk: 'medium',
      biasRiskJa:
        '本人の短い発言を能力不足へ変換せず、本人の照合・拒否を保持した。ただし旧人工fixtureと作者構成response branchによる投影であり、自然相談での有用性は未検証。',
    },
    boundary: {
      legacySourceMutated: false,
      realCaseUsed: false,
      aiRuntimeCalled: false,
      persisted: false,
      interventionSelected: false,
      outcomeValidated: false,
      knowledgePromoted: false,
      publicApproved: false,
    },
  } as const;
}

export type ConsultationFormulationProductProjection = ReturnType<
  typeof buildConsultationFormulationProductProjection
>;

export function validateConsultationFormulationProductProjection(
  packet: ConsultationFormulationProductProjection,
): string[] {
  const errors: string[] = [];
  if (packet.source.caseId !== CONSULTATION_FORMULATION_PROJECTION_SOURCE_CASE_ID)
    errors.push('self_advocacy_fixture_required');
  if (packet.initialHypotheses.length < 4)
    errors.push('plural_typical_competing_and_counter_hypotheses_required');
  if (packet.responseBranches.length !== 4)
    errors.push('four_response_branches_required');
  if (
    packet.founderReview.results.length !== 2 ||
    packet.founderReview.results.some((item) => item.disposition !== 'accept_current')
  )
    errors.push('two_founder_checks_must_remain_accepted');
  if (!packet.responseBranches.some((branch) => branch.id === 'unknown_or_declined'))
    errors.push('unknown_or_declined_branch_required');
  if (
    packet.responseBranches.some((branch) =>
      branch.candidateTargetsJa.some((target) => target.includes('実施する')),
    )
  )
    errors.push('candidate_targets_must_not_be_implementation_decisions');
  if (
    packet.outputContract.directRecommendationAllowed ||
    packet.outputContract.targetStatus !== 'candidate_awaiting_person_check'
  )
    errors.push('direct_recommendation_must_remain_closed');
  if (packet.icfAlignedCandidateStructure.at(-1)?.evidenceState !== 'not_used_for_reasoning')
    errors.push('icd_must_not_drive_reasoning');
  if (Object.values(packet.boundary).some(Boolean))
    errors.push('projection_must_not_mutate_use_real_case_run_persist_select_validate_promote_or_publish');
  return errors;
}
