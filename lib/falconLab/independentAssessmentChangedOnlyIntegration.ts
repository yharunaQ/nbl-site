import { INDEPENDENT_ASSESSMENT_ACTIVATION_AUDIT } from '@/lib/falconLab/independentAssessmentActivationAudit';
import { INDEPENDENT_ASSESSMENT_BLIND_PASS1 } from '@/lib/falconLab/independentAssessmentBlindPass1';

const auditByCase = Object.fromEntries(
  INDEPENDENT_ASSESSMENT_ACTIVATION_AUDIT.cases.map((item) => [item.caseId, item]),
);
const pass1ByCase = Object.fromEntries(
  INDEPENDENT_ASSESSMENT_BLIND_PASS1.cases.map((item) => [item.caseId, item]),
);

export const INDEPENDENT_ASSESSMENT_CHANGED_ONLY_INTEGRATION = {
  packetId: 'independent_assessment_changed_only_integration_v0_2026_07_13',
  status: 'founder_scope_confirmed_changed_candidates_await_changed_only_review',
  sourceReceipt:
    'docs/nbl-workspace/axiom-independent-high-leverage-founder-review-receipt-v0-2026-07-13.md',
  principleJa:
    'Founderが変更を求めた2点だけを別レイヤで再投影する。凍結済みPass 1、元mapping、Case 1、Case 4は書き換えず、候補修正を正解や昇格として扱わない。',
  confirmedUseBoundaries: [
    {
      caseId: 'cal-health-time-ambiguous-corridor',
      disposition: 'keep',
      useBoundary: 'cross_case_assessment_candidate',
    },
    {
      caseId: 'cal-coordination-without-decision-owner',
      disposition: 'revise',
      useBoundary: 'structural_reconstruction_candidate',
    },
    {
      caseId: 'cal-disclosure-procedure-safety-boundary',
      disposition: 'keep',
      useBoundary: 'cross_case_assessment_candidate',
    },
    {
      caseId: 'cal-category-lookup-refusal-unknown',
      disposition: 'keep',
      useBoundary: 'cross_case_assessment_candidate',
    },
  ],
  preservedWithoutReplay: [
    {
      caseId: 'cal-health-time-ambiguous-corridor',
      titleJa: 'Case 1 · interaction active',
      reasonJa: 'Founder keep。条件相互作用を探す見立て候補として保持し、コア再設計には上げない。',
    },
    {
      caseId: 'cal-disclosure-procedure-safety-boundary',
      titleJa: 'Case 4 · 3候補を別責任として保持',
      reasonJa: 'Founder keep。人工事例内の三つの直接信号は保持するが、自然相談での同時発火頻度は主張しない。',
    },
  ],
  changedItems: [
    {
      id: 'case3_coordination_capability_information_relation',
      caseId: 'cal-coordination-without-decision-owner',
      titleJa: 'Case 3 · 情報統治を、会議の機能不全の主説明にしない',
      changeType: 'structural_relation_and_priority_candidate',
      confirmedUseBoundary: 'structural_reconstruction_candidate',
      before: {
        pass1QuestionJa:
          pass1ByCase['cal-coordination-without-decision-owner'].nextBestQuestionJa,
        pass1ConclusionJa:
          pass1ByCase['cal-coordination-without-decision-owner'].boundedConclusionJa,
        activeMappings: auditByCase['cal-coordination-without-decision-owner'].mappings
          .filter((item) => item.state === 'active')
          .map((item) => ({
            candidateId: item.candidateId,
            state: item.state,
            anchorJa: item.pass1AnchorJa,
          })),
        problemJa:
          '共有済み＋同意範囲unknownを強く読むだけでは、共通の就労支援目的、仕事条件の分解、参加者の知識、決定権、実装責任、見直し回路がない現実を個別確認へ縮める。',
      },
      changedCandidate: {
        mappingStateChangeJa: 'active数は変えない。二つのactiveの役割と優先関係だけを変える。',
        primaryRole: {
          candidateId: 'support_presence_not_operability',
          roleJa:
            '主説明候補。会議の存在ではなく、共通目的、仕事条件への翻訳、参加者の実践容量、決定権、実装責任、戻り先が機能するかを見る。',
        },
        concurrentSafeguard: {
          candidateId: 'information_participation_safety',
          roleJa:
            '並行する安全境界。共有の目的・範囲・同意・訂正・撤回は常に確認するが、これだけで会議が機能するとは扱わない。',
        },
        reconstructionPressure: {
          branchId: 'branch_organizational_capacity',
          roleJa:
            '支援再翻訳回廊にある未昇格枝を比較圧力として参照する。研修受講や良い組織属性を支援効果と同一視しない。',
        },
        assessmentOrderJa: [
          'この会議は、本人が望む何を、どの仕事条件で変えるための場かを確認する。',
          '誰が決定でき、誰が実装し、実装できない時はどこへ戻すかを確認する。',
          '参加者が就労支援・仕事分析・本人参加について共有する言葉と実践容量を持つかを確認する。',
          '共有情報の目的・必要最小範囲・本人の同意・訂正撤回・二次利用境界を並行して確認する。',
          '次回会議ではなく、次の実装と見直し時点を一つ決める。',
        ],
        revisedProjectionJa:
          '最初の確認は「何を共有するか」だけではない。「この会議は本人が望むどの仕事条件を変える場で、誰が決め、誰が実装し、できない時にどこへ戻すのか」。情報共有の安全境界は、この運用確認と並行して保持する。',
      },
      unchangedJa: [
        '本人同意、目的限定、必要最小限、訂正・撤回の安全境界は弱めない。',
        '参加者の研修受講や組織属性から、個別支援の有効性を推定しない。',
        '一つの人工事例から、日本の医療・福祉のケース会議一般を断定しない。',
        '凍結済みPass 1の観察、仮説、次の一問、限定結論は変更しない。',
      ],
      distortionChecksJa: [
        '形式的な同意確認だけ整えて、会議後に誰も仕事条件を変えない状態を改善と誤認していないか。',
        '組織能力の問題を理由に、本人の情報選択や共有拒否を後回しにしていないか。',
        '「専門家の水準が低い」という人物評価へ短絡せず、目的・行為・責任・結果の観察可能な差へ分解できているか。',
      ],
      holisticPositioning: {
        coveredLenses: ['difficulty_resolution', 'support_need_formation'],
        missingLenses: ['difficulty_occurrence', 'symptom_work_interaction'],
        missingContextsJa: [
          '本人の希望と会議参加の実態',
          '対象となる具体的仕事条件',
          '機関種別・地域・会議の制度上の役割',
          '参加者の役割・権限・研修内容',
          '実装後の仕事・参加・健康・生活の変化',
        ],
        biasRisk: 'medium',
      },
      reviewQuestionJa:
        '個別の同意確認へ縮まず、同時に本人の情報選択も弱めず、機能する会議の構造として読めるか。',
    },
    {
      id: 'case5_no_presumed_need_translation',
      caseId: 'cal-category-lookup-refusal-unknown',
      titleJa: 'Case 5 · 診断名から、配慮が必要とも不要とも先回りしない',
      changeType: 'cross_case_assessment_translation_candidate',
      confirmedUseBoundary: 'cross_case_assessment_candidate',
      before: {
        pass1QuestionJa:
          pass1ByCase['cal-category-lookup-refusal-unknown'].nextBestQuestionJa,
        pass1ConclusionJa:
          pass1ByCase['cal-category-lookup-refusal-unknown'].boundedConclusionJa,
        activeMappings: auditByCase['cal-category-lookup-refusal-unknown'].mappings
          .filter((item) => item.state === 'active')
          .map((item) => ({
            candidateId: item.candidateId,
            state: item.state,
            anchorJa: item.pass1AnchorJa,
          })),
        problemJa:
          '仕事情報を尋ねる前提に「障害者なら未把握の負担や配慮需要があるはず」が残ると、非開示を隠蔽と疑い、本人へ不要な説明責任を負わせる。',
      },
      changedCandidate: {
        mappingStateChangeJa: '二つのactive mappingは変えない。質問前の中立説明だけを追加する。',
        preservedHypothesesJa: [
          '現時点で具体的困難も配慮必要性も確認されていない可能性。',
          '仕事内容との適合により、現在は調整不要または軽微である可能性。',
          '特定の仕事・環境・時間だけで調整希望が現れる可能性。',
          '本人は健康詳細でなく仕事の言葉で相談したい可能性。',
          '本人は相談も追加確認も望んでいない可能性。',
        ],
        neutralPrefaceJa:
          '診断名だけでは、仕事上の困難や配慮の必要性は決まりません。現在は調整が不要、軽微、または特定の条件でだけ必要という場合もあります。健康情報の詳細は話さなくて構いません。',
        revisedProjectionJa:
          '上の中立説明を先に示したうえで、「仕事上、確認または変更したいことがあるか、共有してよい範囲で尋ねてもよいですか」と確認する。本人が不要または希望なしと答えた時は、疑わずunknownのまま止める。',
      },
      unchangedJa: [
        '診断名を能力、困難、配慮必要性、就業可否の説明に使わない。',
        '現在の配慮不要を、将来・別工程・別環境でも不要という固定判断へ広げない。',
        '健康詳細を話さないことを、隠蔽、協力不足、能力不足の信号にしない。',
        '本人が相談も確認も望まない時は止める。',
        '凍結済みPass 1と元mappingは変更しない。',
      ],
      distortionChecksJa: [
        '「配慮不要もある」が、支援を求めにくくする新しい規範やコスト抑制へ変わっていないか。',
        '本人が希望なしと答えた後も、隠れた問題を想定して追及していないか。',
        '現在の状態を固定せず、仕事・環境・時間の変化で再相談できる戻り口を残しているか。',
      ],
      holisticPositioning: {
        coveredLenses: [
          'difficulty_occurrence',
          'difficulty_resolution',
          'symptom_work_interaction',
          'support_need_formation',
        ],
        missingLenses: [],
        missingContextsJa: [
          '本人の現在の希望と強み',
          '必須業務・負荷・速度・エラー許容度',
          '物理・感覚・対人・管理環境',
          '既に試した調整と外部支援',
          '症状・仕事・生活の時間変化',
          '具体的な制度・権利・職場手続',
        ],
        biasRisk: 'low',
      },
      reviewQuestionJa:
        '配慮を先回りして仮定せず、同時に現在・将来の正当な支援希望を弱めない中立な入口になっているか。',
    },
  ],
  reviewDispositions: ['accept_changed_slice', 'revise_changed_slice', 'reject_changed_slice'] as const,
  boundary: {
    pass1Mutated: false,
    originalMappingMutated: false,
    newCanonicalCandidateCreated: false,
    organizationalCapacityBranchPromoted: false,
    automaticLearning: false,
    runtimeChanged: false,
    realCaseUsed: false,
    outcomeValidated: false,
    publicApproved: false,
  },
} as const;

export function validateIndependentAssessmentChangedOnlyIntegration(): string[] {
  const packet = INDEPENDENT_ASSESSMENT_CHANGED_ONLY_INTEGRATION;
  const errors: string[] = [];
  if (packet.confirmedUseBoundaries.length !== 4)
    errors.push('four_founder_use_boundaries_required');
  if (packet.preservedWithoutReplay.length !== 2)
    errors.push('two_kept_cases_must_not_replay');
  if (packet.changedItems.length !== 2)
    errors.push('exactly_two_changed_only_items_required');
  if (
    packet.changedItems.some(
      (item) =>
        item.before.activeMappings.length < 1 ||
        item.unchangedJa.length < 3 ||
        item.distortionChecksJa.length < 3 ||
        !item.reviewQuestionJa,
    )
  )
    errors.push('changed_items_require_trace_distortion_and_review_boundary');
  if (Object.values(packet.boundary).some(Boolean))
    errors.push('changed_only_candidates_must_not_mutate_promote_run_validate_or_publish');
  return errors;
}
