import { CASE3_COORDINATION_EVIDENCE_PRESSURE } from '@/lib/falconLab/case3CoordinationEvidencePressure';

const hypothesisById = Object.fromEntries(
  CASE3_COORDINATION_EVIDENCE_PRESSURE.competingHypotheses.map((item) => [
    item.hypothesisId,
    item,
  ]),
);

export const CASE3_COORDINATION_HIGH_LEVERAGE_REVIEW = {
  packetId: 'axiom_case3_coordination_high_leverage_review_v0_2026_07_13',
  status: 'session_only_founder_review_no_submission_or_authority_movement',
  sourcePacketId: CASE3_COORDINATION_EVIDENCE_PRESSURE.packetId,
  inheritedAuthority: 'structural_reconstruction_candidate',
  principleJa:
    'Evidence Pressure全体を採点せず、構造を変える三つの判断だけを見る。各判断では、現在案、最強の支持理由、最強の反対理由、誤った場合の歪みを同時に比較する。',
  reviewDecisions: [
    {
      decisionId: 'review_prioritized_bundle_form',
      titleJa: '01 · 単一不変量ではなく、優先順位つき複数枝でよいか',
      questionJa:
        'Case 3の構造は一つの「連携不全」パターンとしてまとめるより、主軸・安全境界・独立した競合枝を持つbundleとして保持する方が、現場の別機序を識別できるか。',
      currentProposalJa:
        CASE3_COORDINATION_EVIDENCE_PRESSURE.reconstructionResult.notCollapsedJa,
      supportingReasonJa:
        '同じ停滞は、支援容量、職場権限、本人の相談段階、制度アクセスのどこが閉じても起こりうる。別枝なら、追加情報によって主因候補を強め・弱め・分割できる。',
      challengingReasonJa:
        '枝を増やしすぎると、現場の次の一手が見えず、一般的な確認項目の羅列になる。実際には一つの上位関係と条件付き表現形としてまとめられる可能性も残る。',
      distortionIfWrongJa:
        '統合しすぎれば異なる責任主体を「連携不足」へ溶かす。分けすぎれば専門的見立てが長いチェックリストへ退化する。',
      concreteCheckJa:
        'この四枝のうち、同じ情報で常に同時に強まるため独立させる意味がない枝はありますか。',
      prohibitedInferenceJa: [
        '六仮説の頻度や代表性',
        '会議不全の一般理論としての確定',
        'bundleをcanonical patternとして扱うこと',
      ],
    },
    {
      decisionId: 'review_primary_assessment_spine',
      titleJa: '02 · 主軸の順序に、現場判断を変える欠落がないか',
      questionJa:
        '「本人の目的 → 変更対象 → 決定主体・権限 → 実装資源 → 期限・観察 → 見直し・戻り先」は、冗長な質問を避けつつ、会議を実装責任へ変換する主軸として十分か。',
      currentProposalJa:
        CASE3_COORDINATION_EVIDENCE_PRESSURE.reconstructionResult.primarySpineJa,
      supportingReasonJa:
        '本人の希望確認だけでも、役割表だけでも、資源確認だけでも閉じない。目的から結果観察・戻り先までを一続きにすることで、どこで実装が切れたかを特定できる。',
      challengingReasonJa:
        '「何が問題か」という共同の見立て形成、参加者間の対立処理、本人が決めない・保留する権利が、目的から変更対象へ移る途中で暗黙化している可能性がある。',
      distortionIfWrongJa:
        '項目が足りなければ会議の合意を実装可能性と誤認する。項目を足しすぎれば、本人負担の大きい総合査定や形式的会議手順になる。',
      concreteCheckJa:
        'この順序で質問した時、現場で最も起こりやすい「見立ての誤り」または「対立」はどこに落ちますか。',
      prohibitedInferenceJa: [
        'この順序を全会議の標準手順にすること',
        '質問に答えられない本人・参加者を能力不足とみなすこと',
        '手続を満たせば良い結果になるという推定',
      ],
    },
    {
      decisionId: 'review_missing_high_loss_alternative',
      titleJa: '03 · 六仮説の外に、低頻度でも重大な別解がないか',
      questionJa:
        '現在の六仮説は、Case 3のEvidence Pressureを次へ進めるための探索空間として十分か。それとも、低頻度高損失または現場で重要な別枝を欠いているか。',
      currentProposalJa: CASE3_COORDINATION_EVIDENCE_PRESSURE.competingHypotheses
        .map((item) => item.labelJa)
        .join('／'),
      supportingReasonJa:
        '本人目的、情報参加、支援容量、職場実装、相談段階、制度アクセスを分け、支援者・職場・制度の一方だけへ責任を固定しない。',
      challengingReasonJa:
        '利害対立や組織防衛、差別的運用、重大安全、生活保障の切迫、関係破綻、意図的な責任回避は、現在枝の「制約」に吸収すると見えなくなる可能性がある。',
      distortionIfWrongJa:
        '重大な別解を落とせば、追加質問が安全でない調整継続へ導く。何でも別枝にすれば、低頻度高損失という理由だけで恐怖駆動の見立てになる。',
      concreteCheckJa:
        '現実のケースで、現在の六枝では誤って通常調整を続けてしまう状況は何ですか。',
      prohibitedInferenceJa: [
        '欠落候補の存在を、そのケースでの発生証拠にすること',
        '悪意・差別・組織防衛を観測なしに推定すること',
        '低頻度高損失を理由に通常質問を常に停止すること',
      ],
      hypothesisAnchors: [
        hypothesisById.h1_coordination_operability_gap.hypothesisId,
        hypothesisById.h2_information_participation_safety.hypothesisId,
        hypothesisById.h3_support_capacity_constraint.hypothesisId,
        hypothesisById.h4_workplace_implementation_constraint.hypothesisId,
        hypothesisById.h5_person_goal_or_stage_mismatch.hypothesisId,
        hypothesisById.h6_institutional_access_constraint.hypothesisId,
      ],
    },
  ],
  dispositions: [
    {
      id: 'accept_current',
      labelJa: '現在案でよい',
      descriptionJa: 'この構造判断は、現在の権限範囲で次の検査へ進める。',
    },
    {
      id: 'revise_current',
      labelJa: '修正が必要',
      descriptionJa: '中心的な意味は残すが、順序・表現・境界をchanged-onlyで直す。',
    },
    {
      id: 'split_further',
      labelJa: 'さらに分ける',
      descriptionJa: '現在案が異なる機序・責任・停止条件を一つに含んでいる。',
    },
    {
      id: 'hold_no_reuse',
      labelJa: '保留する',
      descriptionJa: '構造再構築候補としても、今は次の利用へ進めない。',
    },
  ],
  reviewPromptJa:
    '現実から外れる点がある時だけ、何が欠ける／混ざる／順序が違うかを書いてください。問題がなければ空欄で構いません。',
  completionRuleJa:
    '三つすべてで判断を選べば今回の高レバレッジレビューは完了。入力は画面を開いている間だけで、保存・送信・学習・コア反映はしない。',
  holisticPositioning: {
    coveredLenses: ['difficulty_resolution', 'support_need_formation'],
    missingLenses: ['difficulty_occurrence', 'symptom_work_interaction'],
    biasRisk: 'medium',
    biasRiskJa:
      '複数sourceと競合仮説を保持しているが、人工Case 3と一名のFounder現場知を含み、同一ケースの実装・結果記録がない。',
  },
  boundary: {
    persisted: false,
    submitted: false,
    sourcePacketMutated: false,
    authorityMoved: false,
    candidatePatternPromoted: false,
    automaticLearning: false,
    runtimeChanged: false,
    publicApproved: false,
  },
} as const;

export function validateCase3CoordinationHighLeverageReview(): string[] {
  const packet = CASE3_COORDINATION_HIGH_LEVERAGE_REVIEW;
  const errors: string[] = [];
  if (packet.reviewDecisions.length !== 3)
    errors.push('three_high_leverage_decisions_required');
  if (new Set(packet.reviewDecisions.map((item) => item.decisionId)).size !== 3)
    errors.push('review_decisions_must_be_unique');
  if (
    packet.reviewDecisions.some(
      (item) =>
        !item.currentProposalJa ||
        !item.supportingReasonJa ||
        !item.challengingReasonJa ||
        !item.distortionIfWrongJa ||
        item.prohibitedInferenceJa.length < 3,
    )
  )
    errors.push('each_decision_requires_symmetric_pressure_and_boundaries');
  if (packet.inheritedAuthority !== 'structural_reconstruction_candidate')
    errors.push('review_authority_must_remain_structural_reconstruction_only');
  if (Object.values(packet.boundary).some(Boolean))
    errors.push('review_must_not_persist_submit_mutate_promote_learn_run_or_publish');
  return errors;
}
