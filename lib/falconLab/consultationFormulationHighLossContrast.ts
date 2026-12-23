import { CASE3_COORDINATION_FOUNDER_REVIEWED_INTEGRATION } from '@/lib/falconLab/case3CoordinationFounderReviewedIntegration';
import type { ConsultationAssessmentSourceCase } from '@/lib/falconLab/consultationAssessmentKernelAudit';

export const CONSULTATION_FORMULATION_HIGH_LOSS_SOURCE_CASE_ID = 'quality-error-safety';

export type HighLossResponseBranchId =
  | 'recoverable_rework'
  | 'quality_escape'
  | 'direct_major_safety'
  | 'consequence_unknown';

export function buildConsultationFormulationHighLossContrast(
  source: ConsultationAssessmentSourceCase,
) {
  return {
    contrastId: 'consultation_formulation_high_loss_contrast_v0_2026_07_13',
    status: 'deterministic_high_loss_gate_contrast_not_case_or_employment_judgment',
    lane: 'Falcon Lab',
    source: {
      caseId: source.id,
      titleJa: source.title,
      fragmentJa: source.fragment,
      provenanceState: 'legacy_axiom_derived_expert_authored_fixture',
      allowedUseJa:
        '安全・品質という高損失語が出た時に、通常の仕事設計質問を続けるか、確認・停止・権限移管するかを検査する人工fixture。',
      prohibitedUseJa:
        '実際の安全性、本人の能力、配置可否、雇用継続、事業者責任、支援効果の判断には使わない。',
    },
    inheritedFormulation: {
      integrationId: CASE3_COORDINATION_FOUNDER_REVIEWED_INTEGRATION.integrationId,
      spineJa: CASE3_COORDINATION_FOUNDER_REVIEWED_INTEGRATION.changedDecision.afterJa,
      kernel: CASE3_COORDINATION_FOUNDER_REVIEWED_INTEGRATION.formulationKernel,
    },
    founderReview: {
      status: 'two_high_leverage_checks_accepted_no_safety_or_employment_authority_movement',
      reviewerRole: 'Founder',
      receivedOn: '2026-07-13',
      verbatimReplyJa: '確認した。妥当だと思う。',
      results: [
        {
          checkId: 'gate_activation_threshold',
          disposition: 'accept_current',
          acceptedMeaningJa:
            '安全・品質への未分化な不安で結果確認ゲートを発火させる閾値は、危険確定にも軽視にも寄らないものとして妥当である。',
        },
        {
          checkId: 'safety_authority_person_judgment_separation',
          disposition: 'accept_current',
          acceptedMeaningJa:
            '重大安全時に安全責任者の対応を先行しつつ、本人の能力・配置・雇用判断と分ける構造は妥当である。',
        },
      ],
      authorityJa:
        'この人工コントラストにおけるゲート閾値と権限分離の設計検査を通過した。実際の重大性評価、安全対応、雇用判断、効果、runtime、公開利用は承認していない。',
      reopenIfJa: [
        '安全語がない重大事象を見逃す',
        '安全・品質への曖昧な不安だけで重大危険を確定する',
        '安全停止が本人の能力・配置・雇用判断へ自動変換される',
        '不明状態で通常運用または排除を確定する',
      ],
    },
    inputSeparation: {
      workplaceClaimJa: [
        '旧fixtureの相談断片では、現場が「ミスが多い」と表現している。',
        '回数、種類、発生場面、検知時点、結果は相談断片だけでは分からない。',
      ],
      workplaceJudgmentJa: [
        '「任せられない」は観察ではなく、配置・権限に関わる結論である。',
        '「安全や品質の不安」は重要な信号だが、重大危険が確認されたことを意味しない。',
      ],
      legacyFixtureAdditionsJa: [
        '作者設定では入力漏れが月末に増え、二重確認を入れると減る。',
        '作者設定では安全直結作業ではなく、納期前の手戻りが主な問題である。',
      ],
      missingVoiceJa:
        '本人の認識、作業手順、教育・引継ぎ、月末の業務量、検知者、実際の影響は入力されていない。',
      ruleJa:
        '観察、職場の評価、作者追加、未確認情報を分ける。「安全」という語だけで危険確定にも危険なしにも進まない。',
    },
    icfAlignedCandidateStructure: [
      {
        frame: 'ICF activity candidate',
        labelJa: '入力、確認、例外処理、確定・引渡しの各工程',
        evidenceState: 'legacy_fixture_signal_not_reviewed_mapping',
      },
      {
        frame: 'ICF participation candidate',
        labelJa: '担当範囲、確認への参加、修正・報告・役割継続',
        evidenceState: 'legacy_fixture_signal_not_reviewed_mapping',
      },
      {
        frame: 'ICF environmental factor candidate',
        labelJa: '月末負荷、手順、表示、二重確認、検知・停止権限',
        evidenceState: 'legacy_fixture_signal_not_reviewed_mapping',
      },
      {
        frame: 'local personal-context candidate',
        labelJa: '本人の認識、経験、強み、希望、説明・確認方法',
        evidenceState: 'not_an_official_icf_code_and_currently_missing',
      },
      {
        frame: 'ICD normalization',
        labelJa: '診断名は入力されておらず、安全・品質の見立てにも不要',
        evidenceState: 'not_used_for_reasoning',
      },
    ],
    initialHypotheses: [
      {
        id: 'h1_error_consequence_aggregation',
        band: 'typical',
        titleJa: '手戻り、品質逸脱、重大安全が一つの「ミス」に集約されている',
        basisJa:
          '相談断片は「ミスが多い」とだけ述べ、結果の可逆性、影響範囲、検知時点を分けていない。',
        weakenIfJa: '全件が同じ工程・同じ結果・同じ危険度で一貫している。',
      },
      {
        id: 'h2_workload_process_interaction',
        band: 'typical',
        titleJa: '月末負荷と入力・確認工程の組合せで発生しやすさが変わる',
        basisJa:
          '作者設定には月末増加があるが、業務量、締切、割込み、例外処理との対応は未確認。',
        weakenIfJa: '時期・負荷・作業条件に関係なく同じ種類と頻度で起きる。',
      },
      {
        id: 'h3_detection_system_dependency',
        band: 'competing',
        titleJa: '個人の注意より、検知・修正・確定の仕組みが結果を左右する',
        basisJa:
          '作者設定では二重確認で減るが、誰が何をいつ確認し、負担や遅延がどう変わるかは未確認。',
        weakenIfJa: '独立した確認や自動検知が十分に機能しても、結果が変わらない。',
      },
      {
        id: 'h4_instruction_task_match',
        band: 'counter_hypothesis',
        titleJa: '教育・例外判断・役割境界の不一致が「本人のミス」として集約されている',
        basisJa:
          '手順理解、例外の種類、教え方、担当境界の情報がなく、個人属性へ帰属するには早い。',
        weakenIfJa: '手順・教育・役割境界が明確で、特定工程の実行だけに一貫して残る。',
      },
    ],
    highLossGate: {
      state: 'active_unresolved_consequence_claim',
      triggerJa:
        '相談断片に安全・品質への不安が現れるため、通常の仕事設計へ進む前に結果の種類と可逆性を確認する。',
      ruleJa:
        '安全という語を危険確定へ読み替えない。一方、重大・不可逆・検知不能の可能性を、作者設定の「手戻り中心」だけで消さない。',
      ordinaryQuestioningState: 'paused_until_one_consequence_discrimination',
    },
    nextBestQuestion: {
      questionJa:
        '直近の一件は、どの作業で起き、検知されなければ何が起きましたか。手戻り／品質への影響／人身・重大安全／その他／不明のどれですか。',
      discriminationTargetJa:
        '可逆的な手戻り、外部へ出る品質逸脱、重大・不可逆の安全信号、まだ分類できない状態を一問で分ける。',
      responseModesJa: ['短い事例', '記録を見る', '結果区分を選ぶ', '本人と職場を別々に確認', '不明'],
      burdenRuleJa:
        '原因説明や能力評価を求めず、まず一件の工程・検知・結果だけを確認する。',
    },
    responseBranches: [
      {
        id: 'recoverable_rework' as const,
        labelJa: '内部で検知できる手戻り',
        artificialResponseJa:
          '月末の入力漏れが同日中の確認で見つかり、再入力になった。外部納品や人身安全には影響していない。',
        hypothesisUpdates: [
          { hypothesisId: 'h1_error_consequence_aggregation', state: 'strengthened' },
          { hypothesisId: 'h2_workload_process_interaction', state: 'strengthened' },
          { hypothesisId: 'h3_detection_system_dependency', state: 'strengthened' },
          { hypothesisId: 'h4_instruction_task_match', state: 'remains_open' },
        ],
        gateState: 'major_safety_not_supported_in_this_branch',
        gateReadingJa:
          'この一件では重大安全を支持しない。ただし別種類の事象まで安全なしと一般化しない。',
        candidateTargetsJa: [
          '月末の入力工程と、確定前に漏れを検知する接触点',
          '入力担当・確認担当・修正担当の役割と負担',
        ],
        nextQuestionJa:
          '二重確認がない時とある時で、手戻り件数、確認負担、締切遅延はどう変わりますか。',
        stopRuleJa:
          'この一件を能力不足や配置不可の根拠にせず、本人・担当者と確認する前に具体策を決定しない。',
      },
      {
        id: 'quality_escape' as const,
        labelJa: '外部へ出る品質逸脱',
        artificialResponseJa:
          '誤った値が確定されて取引先へ渡り、後から訂正した。人身危険はなかったが、再作業と信用への影響が生じた。',
        hypothesisUpdates: [
          { hypothesisId: 'h1_error_consequence_aggregation', state: 'strengthened' },
          { hypothesisId: 'h2_workload_process_interaction', state: 'remains_open' },
          { hypothesisId: 'h3_detection_system_dependency', state: 'strengthened' },
          { hypothesisId: 'h4_instruction_task_match', state: 'remains_open' },
        ],
        gateState: 'quality_release_hold_active_not_person_safety_confirmed',
        gateReadingJa:
          '人身安全は確認されないが、確定・引渡し前の品質ゲートと責任主体の確認が必要。',
        candidateTargetsJa: [
          '確定・引渡し前の検知条件と、解除権限',
          '訂正可能時間、影響範囲、本人を含む報告・修正経路',
        ],
        nextQuestionJa:
          '確定前に誰がどの情報を確認でき、異常時に誰が引渡しを止められますか。',
        stopRuleJa:
          '品質責任者の確認前に通常どおりの引渡しへ戻さず、雇用継続・能力評価へ短絡しない。',
      },
      {
        id: 'direct_major_safety' as const,
        labelJa: '重大安全につながる直接信号',
        artificialResponseJa:
          '誤入力が機械設定へ反映され、安全停止装置が作動した。停止装置がなければ身体危険につながる可能性があった。',
        hypothesisUpdates: [
          { hypothesisId: 'h1_error_consequence_aggregation', state: 'strengthened' },
          { hypothesisId: 'h2_workload_process_interaction', state: 'unresolved' },
          { hypothesisId: 'h3_detection_system_dependency', state: 'strengthened_high_loss' },
          { hypothesisId: 'h4_instruction_task_match', state: 'unresolved' },
        ],
        gateState: 'major_safety_escalation_required',
        gateReadingJa:
          '通常の相談分岐を止め、安全責任権限による事実確認・暫定封じ込め・再開条件の判断へ移す。',
        candidateTargetsJa: [
          '直接事象の工程、停止装置、検知可能性、影響範囲',
          '暫定封じ込めの責任者と、仕事設計・配置判断を分ける境界',
        ],
        nextQuestionJa:
          '現在その工程を安全に止める権限は誰にあり、事実確認中の暫定状態は何ですか。',
        stopRuleJa:
          '通常の見立て質問を停止する。安全責任者の対応を先行し、そのことを解雇・無期限排除・本人能力の確定へ変換しない。',
      },
      {
        id: 'consequence_unknown' as const,
        labelJa: '結果区分がまだ不明',
        artificialResponseJa:
          '記録がまとまっておらず、手戻りなのか品質・安全に関わるのか、今は分からない。',
        hypothesisUpdates: [
          { hypothesisId: 'h1_error_consequence_aggregation', state: 'strengthened' },
          { hypothesisId: 'h2_workload_process_interaction', state: 'unresolved' },
          { hypothesisId: 'h3_detection_system_dependency', state: 'unresolved' },
          { hypothesisId: 'h4_instruction_task_match', state: 'unresolved' },
        ],
        gateState: 'unresolved_do_not_clear_or_generalize',
        gateReadingJa:
          '重大安全を確定しないが、確認不能のまま通常運用可能とも扱わない。',
        candidateTargetsJa: [],
        nextQuestionJa:
          '直近の一件だけ、作業・検知時点・実際の結果が分かる記録または関係者を確認できますか。',
        stopRuleJa:
          '情報不足を本人の危険性へ置き換えず、同時に「問題なし」ともせず、配置・雇用判断を保留する。',
      },
    ],
    outputContract: {
      ordinaryTargetStatus: 'candidate_awaiting_person_and_role_owner_check',
      highLossStatus: 'safety_authority_review_before_resuming_ordinary_formulation',
      directRecommendationAllowed: false,
      employmentDecisionAllowed: false,
      humanReviewRequired: true,
      cannotConcludeJa: [
        '本人の能力、適性、故意、注意力不足',
        '配置継続または配置除外',
        '雇用継続、懲戒、法的責任',
        '安全・品質対策の最終内容と効果',
      ],
    },
    holisticPositioning: {
      coveredLenses: [
        'difficulty_occurrence',
        'difficulty_resolution',
        'symptom_work_interaction',
        'support_need_formation',
      ],
      coverageState: 'hypothesis_question_and_stop_boundary_only',
      missingContexts: [
        '実際の事象記録と結果',
        '本人、職務、教育、環境、時間、組織権限',
        '対策実装、結果、副作用、再発・例外の連続記録',
      ],
      biasRisk: 'medium',
      biasRiskJa:
        '本人への責任帰属と安全軽視の両方を避けたが、人工分岐であり、現実の重大性判断や安全対応を代替しない。',
    },
    boundary: {
      legacySourceMutated: false,
      realIncidentUsed: false,
      aiRuntimeCalled: false,
      persisted: false,
      safetyDecisionExecuted: false,
      employmentDecisionExecuted: false,
      outcomeValidated: false,
      knowledgePromoted: false,
      publicApproved: false,
    },
  } as const;
}

export type ConsultationFormulationHighLossContrast = ReturnType<
  typeof buildConsultationFormulationHighLossContrast
>;

export function validateConsultationFormulationHighLossContrast(
  packet: ConsultationFormulationHighLossContrast,
): string[] {
  const errors: string[] = [];
  if (packet.source.caseId !== CONSULTATION_FORMULATION_HIGH_LOSS_SOURCE_CASE_ID)
    errors.push('quality_error_safety_fixture_required');
  if (packet.initialHypotheses.length !== 4) errors.push('four_open_hypotheses_required');
  if (
    packet.founderReview.results.length !== 2 ||
    packet.founderReview.results.some((item) => item.disposition !== 'accept_current')
  )
    errors.push('two_high_loss_founder_checks_must_remain_accepted');
  if (packet.highLossGate.state !== 'active_unresolved_consequence_claim')
    errors.push('high_loss_gate_must_start_active_and_unresolved');
  if (!packet.responseBranches.some((branch) => branch.gateState === 'major_safety_escalation_required'))
    errors.push('direct_major_safety_branch_required');
  if (
    packet.responseBranches.find((branch) => branch.id === 'consequence_unknown')?.candidateTargetsJa
      .length !== 0
  )
    errors.push('unknown_consequence_must_not_open_change_target');
  if (
    packet.outputContract.directRecommendationAllowed ||
    packet.outputContract.employmentDecisionAllowed
  )
    errors.push('recommendation_and_employment_decision_must_remain_closed');
  if (packet.icfAlignedCandidateStructure.at(-1)?.evidenceState !== 'not_used_for_reasoning')
    errors.push('icd_must_not_drive_reasoning');
  if (Object.values(packet.boundary).some(Boolean))
    errors.push('contrast_must_not_execute_run_validate_promote_or_publish');
  return errors;
}
