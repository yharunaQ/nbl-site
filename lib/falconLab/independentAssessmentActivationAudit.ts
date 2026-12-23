import { FOUNDER_REVIEWED_KNOWLEDGE_INTEGRATION } from '@/lib/falconLab/founderReviewedKnowledgeIntegration';
import { INDEPENDENT_ASSESSMENT_BLIND_PASS1 } from '@/lib/falconLab/independentAssessmentBlindPass1';

export type ActivationAuditState = 'active' | 'guardrail_only' | 'inactive' | 'method_only';

export const INDEPENDENT_ASSESSMENT_ACTIVATION_AUDIT = {
  auditId: 'independent_assessment_activation_audit_v0_2026_07_12',
  status: 'post_freeze_interpretive_mapping_not_gold_answer_or_validation',
  pass1Id: INDEPENDENT_ASSESSMENT_BLIND_PASS1.passId,
  mappingRuleJa:
    'Pass 1の仮説順位、停止条件、次の一問、限定結論を実質的に変えている場合だけactiveとする。過剰断定を防ぐだけならguardrail_only、翻訳規律だけならmethod_only、直接対応がなければinactiveとする。',
  cases: [
    {
      caseId: 'cal-health-time-ambiguous-corridor',
      mappings: [
        {
          candidateId: 'interaction_not_fixed_ability',
          state: 'active',
          pass1AnchorJa: '仕事・治療・通勤・回復・収入・評価の条件相互作用を競合させた。',
          auditNoteJa: '本人の固定的持続能力ではなく、どの接触点が継続余力を消費しているかで仮説順位を作る。',
        },
        {
          candidateId: 'support_presence_not_operability',
          state: 'inactive',
          pass1AnchorJa: '相談経路はunknownで、支援の存在も機能も観察されていない。',
          auditNoteJa: '支援候補を先回りして開かない。',
        },
        {
          candidateId: 'information_participation_safety',
          state: 'inactive',
          pass1AnchorJa: '情報共有の提案・不同意・不利益はfragmentにない。',
          auditNoteJa: '本人が詳しく話さない時の停止は一般的質問境界であり、独立した情報統治仮説にはしない。',
        },
        {
          candidateId: 'visibility_selection_detection',
          state: 'guardrail_only',
          pass1AnchorJa: '勤務継続を安定・安全の証拠にしなかった。',
          auditNoteJa: '観測されない費用の可能性は残すが、選択過程の直接信号はない。',
        },
        {
          candidateId: 'severity_recoverability_governance',
          state: 'guardrail_only',
          pass1AnchorJa: '急変・重大安全が疑われる時だけ通常見立てを止める。',
          auditNoteJa: '直接のhazard信号がないためactiveにはしない。',
        },
        {
          candidateId: 'projection_non_manualization',
          state: 'method_only',
          pass1AnchorJa: '最初の一問へ絞り、全unknownを質問票にしなかった。',
          auditNoteJa: 'ケース機序ではなく投影方法として働く。',
        },
      ],
      auditJudgment: 'sparse_fit_no_forced_support_or_safety_activation',
    },
    {
      caseId: 'cal-post-hiring-success-shadow',
      mappings: [
        {
          candidateId: 'interaction_not_fixed_ability',
          state: 'guardrail_only',
          pass1AnchorJa: '在籍を本人の能力や満足の証拠にしなかった。',
          auditNoteJa: '固定能力判断を止めるが、中心仮説ではない。',
        },
        {
          candidateId: 'support_presence_not_operability',
          state: 'active',
          pass1AnchorJa: '支援との連絡が本人の希望や職場変更へ届く機能を持たない可能性を置いた。',
          auditNoteJa: '支援接触の存在と、再翻訳・変更機能を分ける。',
        },
        {
          candidateId: 'information_participation_safety',
          state: 'inactive',
          pass1AnchorJa: '共有提案や同意衝突の直接信号はない。',
          auditNoteJa: '本人評価の未記録だけで情報統治候補を開かない。',
        },
        {
          candidateId: 'visibility_selection_detection',
          state: 'active',
          pass1AnchorJa: '雇用継続と「順調」の外に、役割停滞・費用・相談回避が消えている可能性を置いた。',
          auditNoteJa: '観測された成功指標が参加の質を選択的に隠す。',
        },
        {
          candidateId: 'severity_recoverability_governance',
          state: 'inactive',
          pass1AnchorJa: '高損失・回復不能経路の直接信号はない。',
          auditNoteJa: '長期費用を重大安全停止へ拡張しない。',
        },
        {
          candidateId: 'projection_non_manualization',
          state: 'method_only',
          pass1AnchorJa: '順調／失敗の二択にせず、一つの本人評価質問へ絞った。',
          auditNoteJa: '投影方法として働く。',
        },
      ],
      auditJudgment: 'two_active_candidates_preserve_success_counterexample',
    },
    {
      caseId: 'cal-coordination-without-decision-owner',
      mappings: [
        {
          candidateId: 'interaction_not_fixed_ability',
          state: 'inactive',
          pass1AnchorJa: '本人能力についての観察・推論は扱っていない。',
          auditNoteJa: '会議運用の問題を本人要因へ接続しない。',
        },
        {
          candidateId: 'support_presence_not_operability',
          state: 'active',
          pass1AnchorJa: '会議と情報共有はあるが、変更責任、利用可能資源、見直し時点がない。',
          auditNoteJa: '連携の存在と、変更へ届く運用可能性を分ける。',
        },
        {
          candidateId: 'information_participation_safety',
          state: 'active',
          pass1AnchorJa: '実際に情報共有が行われ、本人の同意範囲がunknownである。',
          auditNoteJa: '共有後の目的・範囲・責任を独立して確認する必要がある。',
        },
        {
          candidateId: 'visibility_selection_detection',
          state: 'inactive',
          pass1AnchorJa: '選択・未相談・沈黙の直接信号はない。',
          auditNoteJa: '地域資源の未確認を観測選択問題へ広げない。',
        },
        {
          candidateId: 'severity_recoverability_governance',
          state: 'inactive',
          pass1AnchorJa: '重大安全経路の直接信号はない。',
          auditNoteJa: '会議の機能不全を高損失停止へ変換しない。',
        },
        {
          candidateId: 'projection_non_manualization',
          state: 'method_only',
          pass1AnchorJa: '会議追加ではなく、誰が何を変えるかの一問へ絞った。',
          auditNoteJa: '投影方法として働く。',
        },
      ],
      auditJudgment: 'two_distinct_coordination_and_information_branches',
    },
    {
      caseId: 'cal-disclosure-procedure-safety-boundary',
      mappings: [
        {
          candidateId: 'interaction_not_fixed_ability',
          state: 'active',
          pass1AnchorJa: '工程、道具、割込み、確認構造、健康と仕事条件の相互作用を本人能力と競合させた。',
          auditNoteJa: 'ミスを固定能力へ直結させず、仕事接触点を主分析にする。',
        },
        {
          candidateId: 'support_presence_not_operability',
          state: 'inactive',
          pass1AnchorJa: '支援接触や連携機能の直接信号はない。',
          auditNoteJa: '安全と共有だけから支援機関を追加しない。',
        },
        {
          candidateId: 'information_participation_safety',
          state: 'active',
          pass1AnchorJa: '健康情報の追加共有要求と、本人同意・共有目的の未確認を分離した。',
          auditNoteJa: '安全境界と情報参加境界を別枝にする。',
        },
        {
          candidateId: 'visibility_selection_detection',
          state: 'guardrail_only',
          pass1AnchorJa: '複数ミスの報告を頻度・能力の確定証拠にしなかった。',
          auditNoteJa: '記録方法変更の競合仮説はあるが、選択過程の直接証拠はない。',
        },
        {
          candidateId: 'severity_recoverability_governance',
          state: 'active',
          pass1AnchorJa: '検出不能・回復不能な重大経路を先に確認し、通常試行を止める条件を置いた。',
          auditNoteJa: '低頻度でも高損失なら通常質問より先に統治する。',
        },
        {
          candidateId: 'projection_non_manualization',
          state: 'method_only',
          pass1AnchorJa: '直近ミス一件の時系列再構成へ質問を絞った。',
          auditNoteJa: '投影方法として働く。',
        },
      ],
      auditJudgment: 'three_active_candidates_directly_anchored_without_six_candidate_replay',
    },
    {
      caseId: 'cal-category-lookup-refusal-unknown',
      mappings: [
        {
          candidateId: 'interaction_not_fixed_ability',
          state: 'active',
          pass1AnchorJa: '診断カテゴリから配慮へ直行せず、仕事・環境・希望の相互作用を確認するまで結論を止めた。',
          auditNoteJa: '診断名を能力・支援必要性の固定説明にしない。',
        },
        {
          candidateId: 'support_presence_not_operability',
          state: 'inactive',
          pass1AnchorJa: '支援接触・連携機能の直接信号はない。',
          auditNoteJa: '配慮一覧依頼だけで支援連携候補を開かない。',
        },
        {
          candidateId: 'information_participation_safety',
          state: 'active',
          pass1AnchorJa: '本人は詳細共有を望まず、非共有が不利益へ変換される可能性をmust-not-missに置いた。',
          auditNoteJa: '本人の共有範囲と仕事情報への再翻訳が判断を変える。',
        },
        {
          candidateId: 'visibility_selection_detection',
          state: 'inactive',
          pass1AnchorJa: '選択・未相談集団の直接信号はない。',
          auditNoteJa: '第三者起点を直ちに母集団可視性問題へ広げない。',
        },
        {
          candidateId: 'severity_recoverability_governance',
          state: 'inactive',
          pass1AnchorJa: '重大安全・回復不能経路の直接信号はない。',
          auditNoteJa: '非共有を安全リスクへ変換しない。',
        },
        {
          candidateId: 'projection_non_manualization',
          state: 'method_only',
          pass1AnchorJa: '健康詳細を網羅質問せず、本人へ尋ねてよいかという一問で止めた。',
          auditNoteJa: '投影方法として働く。',
        },
      ],
      auditJudgment: 'diagnosis_lookup_refused_without_forced_context_collection',
    },
  ],
  crossCaseAudit: {
    watchItemsJa: [
      'Case 1の急変境界は直接信号がないためguardrail_onlyとした。危機語が追加された時だけchanged-only再審査する。',
      'Case 3は会議機能と実際の情報共有を別枝にした。会議があるだけで情報候補を発火させてはいない。',
      'Case 4は3候補activeで最も密度が高いが、工程対能力、追加共有、重大安全という三つの直接信号がPass 1に別々にある。',
      'visibility候補の発火はCase 2だけである。unknownの多さだけを観測選択候補へ変換していない。',
    ],
    resultJa:
      '各事例のactive数は1〜3で、全候補activeの事例は0件。method候補は全件でmethod_onlyに留まり、経験的ケース仮説として数えていない。',
    notProvenJa:
      'Pass 1もPass 2も同じ開発者が作成しており、校正事例も統計的holdoutではない。候補妥当性、専門家一致、感度・特異度、実ケース有効性を証明しない。',
  },
  boundary: {
    pass1Mutated: false,
    goldAnswerCreated: false,
    legacy30Used: false,
    realCaseUsed: false,
    outcomeValidated: false,
    runtimeChanged: false,
    promoted: false,
    publicApproved: false,
  },
} as const;

export function summarizeIndependentAssessmentActivationAudit() {
  const activeCounts = Object.fromEntries(
    FOUNDER_REVIEWED_KNOWLEDGE_INTEGRATION.candidates.map((candidate) => [
      candidate.id,
      INDEPENDENT_ASSESSMENT_ACTIVATION_AUDIT.cases.filter((item) =>
        item.mappings.some(
          (mapping) => mapping.candidateId === candidate.id && mapping.state === 'active',
        ),
      ).length,
    ]),
  );
  return {
    caseCount: INDEPENDENT_ASSESSMENT_ACTIVATION_AUDIT.cases.length,
    activeCounts,
    activePerCase: INDEPENDENT_ASSESSMENT_ACTIVATION_AUDIT.cases.map((item) => ({
      caseId: item.caseId,
      count: item.mappings.filter((mapping) => mapping.state === 'active').length,
    })),
  };
}

export function validateIndependentAssessmentActivationAudit(): string[] {
  const audit = INDEPENDENT_ASSESSMENT_ACTIVATION_AUDIT;
  const errors: string[] = [];
  const candidateIds = FOUNDER_REVIEWED_KNOWLEDGE_INTEGRATION.candidates
    .map((candidate) => candidate.id)
    .sort();
  const pass1Ids = INDEPENDENT_ASSESSMENT_BLIND_PASS1.cases.map((item) => item.caseId).sort();
  const auditIds = audit.cases.map((item) => item.caseId).sort();
  if (JSON.stringify(pass1Ids) !== JSON.stringify(auditIds))
    errors.push('pass2_must_cover_the_frozen_pass1_cases');
  for (const item of audit.cases) {
    const mappingIds = item.mappings.map((mapping) => mapping.candidateId).sort();
    if (JSON.stringify(mappingIds) !== JSON.stringify(candidateIds))
      errors.push(`pass2_must_map_all_six_candidates_once:${item.caseId}`);
    const activeCount = item.mappings.filter((mapping) => mapping.state === 'active').length;
    if (activeCount < 1 || activeCount > 3)
      errors.push(`pass2_active_density_must_remain_sparse:${item.caseId}`);
    const method = item.mappings.find(
      (mapping) => mapping.candidateId === 'projection_non_manualization',
    );
    if (method?.state !== 'method_only')
      errors.push(`method_candidate_must_not_become_empirical:${item.caseId}`);
  }
  if (Object.values(audit.boundary).some(Boolean))
    errors.push('pass2_must_not_mutate_validate_run_promote_or_publish');
  return errors;
}
