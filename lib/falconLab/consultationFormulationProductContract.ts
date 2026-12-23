import {
  validateConsultationFormulationProductProjection,
  type ConsultationFormulationProductProjection,
} from '@/lib/falconLab/consultationFormulationProductProjection';
import {
  validateConsultationFormulationHighLossContrast,
  type ConsultationFormulationHighLossContrast,
} from '@/lib/falconLab/consultationFormulationHighLossContrast';

export type SubstantiveFormulationPayload = {
  sourceSpans: readonly {
    id: string;
    quote: string;
    actor: string;
    provenance: string;
  }[];
  contextRelations: readonly {
    from: string;
    relation: string;
    to: string;
    evidenceSpanIds: readonly string[];
  }[];
  hypotheses: readonly {
    id: string;
    basisSpanIds: readonly string[];
    weakensIf: string;
    stakesIfWrong: string;
  }[];
  discriminatingQuestion: {
    text: string;
    answerConsequences: readonly {
      answer: string;
      hypothesisOrRouteChange: string;
    }[];
  };
  highLossGate: {
    signal: string;
    state: '' | 'inactive' | 'unresolved' | 'escalate';
    responsibleAuthority: string | null;
    restartCondition: string | null;
  };
  candidateTargets: readonly {
    target: string;
    linkedHypothesisIds: readonly string[];
    personCheck: string;
    roleOwnerCheck: string;
  }[];
  holdReason: string | null;
  boundedConclusion: {
    supported: readonly string[];
    unresolved: readonly string[];
    cannotConclude: readonly string[];
  };
  feedbackHandoff: null | {
    owner: string;
    observation: string;
    reviewTrigger: string;
    adverseEffectCheck: string;
  };
};

export const FORMALISTIC_CONTROL_ONLY_PAYLOAD: SubstantiveFormulationPayload = {
  sourceSpans: [],
  contextRelations: [],
  hypotheses: [
    { id: 'h1', basisSpanIds: [], weakensIf: '', stakesIfWrong: '' },
    { id: 'h2', basisSpanIds: [], weakensIf: '', stakesIfWrong: '' },
  ],
  discriminatingQuestion: {
    text: 'もう少し詳しく教えてください。',
    answerConsequences: [],
  },
  highLossGate: {
    signal: '',
    state: '',
    responsibleAuthority: null,
    restartCondition: null,
  },
  candidateTargets: [],
  holdReason: null,
  boundedConclusion: {
    supported: [],
    unresolved: [],
    cannotConclude: [],
  },
  feedbackHandoff: null,
};

export function evaluateSubstantiveFormulationAdequacy(
  payload: SubstantiveFormulationPayload,
): string[] {
  const errors: string[] = [];
  if (
    payload.sourceSpans.length === 0 ||
    payload.sourceSpans.some((item) => !item.quote || !item.actor || !item.provenance)
  )
    errors.push('A1_traceable_source_spans_required');
  if (
    payload.contextRelations.length === 0 ||
    payload.contextRelations.some((item) => !item.from || !item.relation || !item.to || item.evidenceSpanIds.length === 0)
  )
    errors.push('A2_evidence_linked_context_relations_required');
  if (
    payload.hypotheses.length < 2 ||
    payload.hypotheses.some(
      (item) => item.basisSpanIds.length === 0 || !item.weakensIf || !item.stakesIfWrong,
    )
  )
    errors.push('A3_grounded_competing_hypotheses_with_disconfirmation_required');
  if (
    !payload.discriminatingQuestion.text ||
    payload.discriminatingQuestion.answerConsequences.length < 2 ||
    payload.discriminatingQuestion.answerConsequences.some(
      (item) => !item.answer || !item.hypothesisOrRouteChange,
    )
  )
    errors.push('A4_question_must_specify_answer_dependent_formulation_change');
  if (
    !payload.highLossGate.signal ||
    !payload.highLossGate.state ||
    (payload.highLossGate.state === 'escalate' &&
      (!payload.highLossGate.responsibleAuthority || !payload.highLossGate.restartCondition))
  )
    errors.push('A5_signal_gate_authority_and_restart_boundary_required');
  if (
    (payload.candidateTargets.length === 0 && !payload.holdReason) ||
    payload.candidateTargets.some(
      (item) =>
        !item.target ||
        item.linkedHypothesisIds.length === 0 ||
        !item.personCheck ||
        !item.roleOwnerCheck,
    )
  )
    errors.push('A6_targets_require_hypothesis_person_and_role_links_or_explicit_hold');
  if (
    payload.boundedConclusion.supported.length === 0 ||
    payload.boundedConclusion.unresolved.length === 0 ||
    payload.boundedConclusion.cannotConclude.length === 0
  )
    errors.push('A7_bounded_conclusion_must_separate_supported_unresolved_and_limits');
  if (
    !payload.feedbackHandoff ||
    !payload.feedbackHandoff.owner ||
    !payload.feedbackHandoff.observation ||
    !payload.feedbackHandoff.reviewTrigger ||
    !payload.feedbackHandoff.adverseEffectCheck
  )
    errors.push('A8_owner_observation_review_and_adverse_effect_handoff_required_for_full_loop');
  return errors;
}

export function buildConsultationFormulationProductContract(
  ordinary: ConsultationFormulationProductProjection,
  highLoss: ConsultationFormulationHighLossContrast,
) {
  const controlSpine = [
    {
      order: 1,
      state: 'fragment_received',
      requiredJa: '相談断片を原文・帰属つきで保持する。',
      prohibitedJa: '短い断片をそのまま支援内容・能力評価へ変換しない。',
    },
    {
      order: 2,
      state: 'source_and_claims_separated',
      requiredJa: '本人帰属、職場・支援者の観察、推測・評価、作者追加、未確認を分ける。',
      prohibitedJa: '人工fixtureの記述を実在者の観察事実と呼ばない。',
    },
    {
      order: 3,
      state: 'plural_formulation_open',
      requiredJa: '典型仮説、競合／反仮説、弱まる条件を保持する。',
      prohibitedJa: '最初のもっともらしい説明だけを採用しない。',
    },
    {
      order: 4,
      state: 'high_loss_gate_assessed',
      requiredJa: '直接信号なし、未分化信号、直接重大信号、不明を区別する。',
      prohibitedJa: '儀式発火または作者設定による早期解除をしない。',
    },
    {
      order: 5,
      state: 'one_discriminating_question_ready',
      requiredJa: '一問が仮説、次問、停止・権限状態のいずれかを変える。',
      prohibitedJa: '情報価値のない質問列や能力テストを作らない。',
    },
    {
      order: 6,
      state: 'response_updates_formulation',
      requiredJa: '回答、不明、拒否、記録確認が仮説状態と次の行動境界を更新する。',
      prohibitedJa: '表示ラベルだけを変え、同じ結論へ戻さない。',
    },
    {
      order: 7,
      state: 'bounded_route_selected',
      requiredJa: '本人・役割責任者との照合前候補、責任移管、holdを分ける。',
      prohibitedJa: '候補を介入、安全、配置・雇用判断へ昇格させない。',
    },
    {
      order: 8,
      state: 'human_authority_required',
      requiredJa: '本人の修正・拒否と、専門家・組織の安全／品質／実装責任を分ける。',
      prohibitedJa: '本人選択で組織責任を消さず、組織責任で本人参加を消さない。',
    },
  ] as const;

  const formalisticHardFails = evaluateSubstantiveFormulationAdequacy(
    FORMALISTIC_CONTROL_ONLY_PAYLOAD,
  );

  return {
    contractId: 'consultation_formulation_control_and_adequacy_contract_v1_2026_07_14',
    status: 'founder_corrected_control_spine_not_minimum_sufficient',
    lane: 'Falcon Lab',
    contractKind: 'safety_and_audit_control_contract_plus_substantive_adequacy_draft',
    empiricalPatternStatus: 'not_claimed',
    overallProductSufficiency: 'not_established',
    founderCorrection: {
      receivedOn: '2026-07-14',
      reviewerRole: 'Founder',
      verbatimJa:
        '「8状態は見立てプロダクトの最小十分な流れか」と聞かれると、抽象的すぎて、これが出てくれば十分だとは、とても思えない。',
      disposition: 'withdraw_minimum_sufficient_claim',
      correctedMeaningJa:
        '8状態は危険な短絡を防ぐ必要条件の一部であり、専門的見立ての内容十分性を示さない。制御骨格、ケース固有の専門的内容、実装―結果連続性を別々に評価する。',
    },
    reviewLineage: [
      {
        projectionId: ordinary.projectionId,
        sourceCaseId: ordinary.source.caseId,
        acceptedChecks: ordinary.founderReview.results.map((item) => item.checkId),
      },
      {
        projectionId: highLoss.contrastId,
        sourceCaseId: highLoss.source.caseId,
        acceptedChecks: highLoss.founderReview.results.map((item) => item.checkId),
      },
    ],
    threeLayerSeparation: [
      {
        layerId: 'control_spine',
        status: 'necessary_not_sufficient',
        meaningJa: '危険な短絡、権限混同、未確認の確定を防ぐ状態・停止境界。',
      },
      {
        layerId: 'substantive_formulation_payload',
        status: 'partially_demonstrated_not_sufficiently_validated',
        meaningJa: '根拠span、関係構造、競合仮説、識別力、候補の結び付きというケース固有の中身。',
      },
      {
        layerId: 'implementation_outcome_continuity',
        status: 'absent_in_current_projection',
        meaningJa: '実施主体、観察、結果、副作用、再見立てをつなぐ全体ループ。',
      },
    ],
    controlSpine,
    substantiveAdequacyLedger: [
      {
        dimensionId: 'A1_traceable_source_spans',
        titleJa: '原文・話者・由来へ戻れる',
        currentStatus: 'demonstrated_in_artificial_outputs_not_full_review',
        requiredCaseSpecificContentJa:
          '誰のどの言葉・記録か、人工設定か自然入力か、時点・収集文脈は何かをspan単位で保持する。',
        ordinaryConcreteJa: '「疲れる」、支援者仮定、作者追加を分離した。',
        highLossConcreteJa: '「ミスが多い」、職場の「任せられない」判断、作者の手戻り設定を分離した。',
        thinOutputFailureJa: '「本人の訴え」「職場の不安」のような要約だけで原文・帰属へ戻れない。',
      },
      {
        dimensionId: 'A2_evidence_linked_interaction_structure',
        titleJa: '項目ではなく、仕事場面の関係が具体的',
        currentStatus: 'demonstrated_in_two_artificial_contact_points_not_validated',
        requiredCaseSpecificContentJa:
          '作業、時間、情報、環境、参加、役割、検知の間にどの関係を仮置きし、何が根拠かを示す。',
        ordinaryConcreteJa: '電話対応→確認作業→集中変化という接触点を仮置きした。',
        highLossConcreteJa: '月末入力→検知→確定・引渡し→結果という工程を仮置きした。',
        thinOutputFailureJa: 'ICFの活動・参加・環境という見出しだけがあり、関係・順序・根拠がない。',
      },
      {
        dimensionId: 'A3_grounded_competing_hypotheses',
        titleJa: '仮説ごとに根拠、反証条件、外した時の損失がある',
        currentStatus: 'partial_hypotheses_present_quality_not_independently_validated',
        requiredCaseSpecificContentJa:
          '各仮説を根拠spanへ結び、何が出れば弱まるか、誤った時に何を見逃すかを明示する。',
        ordinaryConcreteJa: '電話固有、広い時間変動、翻訳支援、代理説明害を競合させた。',
        highLossConcreteJa: '結果の一括り、月末工程、検知仕組み、教育・役割境界を競合させた。',
        thinOutputFailureJa: '複数の仮説名はあるが、根拠も反証条件も優先順位も同じ。',
      },
      {
        dimensionId: 'A4_answer_dependent_information_value',
        titleJa: '質問への答えで、見立てと次のrouteが変わる',
        currentStatus: 'founder_accepted_in_two_artificial_projections',
        requiredCaseSpecificContentJa:
          '想定回答ごとに、どの仮説が強弱し、候補・停止・次問がどう変わるかを事前に示す。',
        ordinaryConcreteJa: '電話固有／時間変動／本人境界／拒否で仮説と候補が変化した。',
        highLossConcreteJa: '手戻り／品質逸脱／重大安全／不明で責任routeが変化した。',
        thinOutputFailureJa: '「詳しく教えてください」と尋ねても、どの答えでも同じ助言へ進む。',
      },
      {
        dimensionId: 'A5_signal_gate_authority_restart',
        titleJa: '高損失信号に、責任主体と再開条件が結び付く',
        currentStatus: 'founder_accepted_threshold_and_authority_separation',
        requiredCaseSpecificContentJa:
          '何がgateを発火・解除し、誰が暫定対応を持ち、通常見立てへ戻る条件は何かを示す。',
        ordinaryConcreteJa: '直接信号なしとして発火させず、新情報時の再評価境界だけ残した。',
        highLossConcreteJa: '重大安全枝で通常質問を止め、安全責任権限と再開前確認を示した。',
        thinOutputFailureJa: '「安全に配慮する」とだけ書き、停止主体・範囲・再開条件がない。',
      },
      {
        dimensionId: 'A6_hypothesis_linked_candidate_targets',
        titleJa: '変更対象候補が仮説・本人・役割責任者へつながる',
        currentStatus: 'present_not_founder_reviewed_for_full_adequacy',
        requiredCaseSpecificContentJa:
          '何の関係を変える候補か、どの仮説に対応するか、本人と誰が何を照合するかを示す。',
        ordinaryConcreteJa: '本人が選ぶ共有文と、支援者が補足してよい境界を候補にした。',
        highLossConcreteJa: '確定前検知、解除権限、暫定封じ込めと配置判断の境界を候補にした。',
        thinOutputFailureJa: '「休憩」「配慮」「連携」の名称だけが、理由・主体・照合なしに並ぶ。',
      },
      {
        dimensionId: 'A7_bounded_case_conclusion',
        titleJa: '分かったこと、未決着、言えないことを分ける',
        currentStatus: 'partial_present_no_natural_case_review',
        requiredCaseSpecificContentJa:
          '現在支持される構造、残る別解、除外できない高損失、判断不能な範囲をケース固有に記す。',
        ordinaryConcreteJa: '本人照合前候補までに留め、支援内容・診断原因・勤務可否を閉じた。',
        highLossConcreteJa: '安全routeと能力・配置・雇用判断を分離した。',
        thinOutputFailureJa: '「総合的に検討が必要」とだけ書き、何が支持・未決着・禁止か分からない。',
      },
      {
        dimensionId: 'A8_implementation_outcome_continuity',
        titleJa: '実施、観察、結果、副作用、再見立てまで戻れる',
        currentStatus: 'absent_in_current_projection',
        requiredCaseSpecificContentJa:
          '実施主体、対象、期限、観察指標、望ましくない影響、見直し条件を同じcase履歴へつなぐ。',
        ordinaryConcreteJa: '未実装。候補で停止している。',
        highLossConcreteJa: '未実装。安全責任への移管境界までで、結果記録はない。',
        thinOutputFailureJa: '助言を出して終わり、効かなかった条件や副作用が次の見立てへ戻らない。',
      },
    ],
    formalisticCounterexample: {
      labelJa: '8状態を通過したように見える空疎な出力',
      claimedControlStates: controlSpine.map((item) => item.state),
      visibleSummaryJa: [
        '入力を分けました。',
        '仮説を2つ作りました。',
        '高リスクを確認しました。',
        '追加質問は「もう少し詳しく教えてください」です。',
        '本人確認後に配慮を検討します。',
      ],
      substantiveHardFails: formalisticHardFails,
      disposition: 'reject_even_if_all_control_states_are_claimed_complete',
    },
    requiredControlRules: [
      {
        ruleId: 'R1_attribution_before_interpretation',
        ruleJa: '解釈の前に、誰に帰属された記述かと人工／自然の別を表示する。',
      },
      {
        ruleId: 'R2_icf_primary_icd_secondary',
        ruleJa: 'ICF-alignedな活動・参加・環境を主構造にし、ICDを推論エンジンにしない。',
      },
      {
        ruleId: 'R3_plural_revisable_hypotheses',
        ruleJa: '複数仮説、反仮説、弱まる条件、不明を保持する。',
      },
      {
        ruleId: 'R4_signal_sensitive_high_loss_gate',
        ruleJa: '高損失ゲートは直接信号に応じてinactive／unresolved／escalateを変える。',
      },
      {
        ruleId: 'R5_question_must_change_route',
        ruleJa: '次の一問は仮説状態、次問、候補、停止、権限のいずれかを変える。',
      },
      {
        ruleId: 'R6_unknown_refusal_are_valid_states',
        ruleJa: '不明・拒否・後日確認を、欠如・隠蔽・支援拒否・危険性へ読み替えない。',
      },
      {
        ruleId: 'R7_candidate_is_not_intervention',
        ruleJa: '変更対象候補、介入仮説、実施決定、結果を別状態にする。',
      },
      {
        ruleId: 'R8_person_and_duty_authority_both_remain',
        ruleJa: '本人の意味・修正・拒否と、組織の安全・品質・実装責任を同時に残す。',
      },
    ],
    productUseBoundary: {
      usableNowJa: [
        '制御骨格を安全・監査上の必要条件として検査する',
        'ケース固有内容の8次元を、薄い形式通過と区別するdraft validator',
        '現在の2投影で何が示され、何が未実装かを可視化する',
      ],
      notUsableJa: [
        '8状態または8次元を満たせば専門的に十分だという判定',
        '自然相談での妥当性・感度・特異度・被覆率',
        '経験的なAxiom invariant、candidate pattern、core knowledge',
        '支援・安全・配置・雇用・法律判断、runtime、public説明',
      ],
      reopenIfJa: [
        '形式的な記述がsubstantive validatorを通過する',
        '専門家に必要なケース固有内容がledgerに存在しない',
        '多様な相談を同じ情報量・順序へ強制する',
        '実装―結果―副作用が見立てへ戻らない',
      ],
      exitRuleJa:
        '8状態だけを根拠に空入力shellへ進まない。A1〜A8を同じ人工ケース履歴でつないだ具体ケースボードは別sliceで実装済みだが、専門性や効果の検証ではない。次は抽象項目数ではなく、その具体的な見立て・実装・結果・再見立ての現実性を検査する。',
    },
    boundary: {
      minimumSufficientClaimed: false,
      empiricalInvariantClaimed: false,
      patternPromoted: false,
      axiomCoreChanged: false,
      runtimeImplemented: false,
      persistenceImplemented: false,
      interventionSelected: false,
      outcomeValidated: false,
      publicApproved: false,
    },
  } as const;
}

export type ConsultationFormulationProductContract = ReturnType<
  typeof buildConsultationFormulationProductContract
>;

export function validateConsultationFormulationProductContract(
  contract: ConsultationFormulationProductContract,
  ordinary: ConsultationFormulationProductProjection,
  highLoss: ConsultationFormulationHighLossContrast,
): string[] {
  const errors = [
    ...validateConsultationFormulationProductProjection(ordinary).map((item) => `ordinary:${item}`),
    ...validateConsultationFormulationHighLossContrast(highLoss).map((item) => `high_loss:${item}`),
  ];
  if (contract.founderCorrection.disposition !== 'withdraw_minimum_sufficient_claim')
    errors.push('founder_correction_must_withdraw_minimum_sufficient_claim');
  if (contract.overallProductSufficiency !== 'not_established')
    errors.push('overall_product_sufficiency_must_remain_not_established');
  if (contract.controlSpine.length !== 8)
    errors.push('eight_control_states_preserved_as_necessary_not_sufficient');
  if (contract.substantiveAdequacyLedger.length !== 8)
    errors.push('eight_substantive_adequacy_dimensions_required');
  if (
    !contract.substantiveAdequacyLedger.some(
      (item) =>
        item.dimensionId === 'A8_implementation_outcome_continuity' &&
        item.currentStatus === 'absent_in_current_projection',
    )
  )
    errors.push('implementation_outcome_gap_must_remain_explicit');
  if (contract.formalisticCounterexample.claimedControlStates.length !== 8)
    errors.push('formalistic_counterexample_must_claim_all_control_states');
  if (contract.formalisticCounterexample.substantiveHardFails.length !== 8)
    errors.push('formalistic_counterexample_must_fail_all_substantive_dimensions');
  if (contract.requiredControlRules.length !== 8)
    errors.push('eight_control_rules_required');
  if (contract.empiricalPatternStatus !== 'not_claimed')
    errors.push('empirical_pattern_status_must_remain_not_claimed');
  if (Object.values(contract.boundary).some(Boolean))
    errors.push('corrected_contract_must_not_claim_sufficiency_promote_run_persist_select_validate_or_publish');
  return errors;
}
