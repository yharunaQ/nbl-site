export const CHANGED_ONLY_KNOWLEDGE_REVIEW = {
  packetId: 'axiom_changed_only_knowledge_review_v0_2026_07_11',
  status: 'changed_only_session_review_no_authority_movement',
  preservedWithoutReplay: ['interaction_not_fixed_ability', 'support_presence_not_operability'],
  candidates: [
    {
      id: 'information_participation_safety',
      changeType: 'revised_core',
      titleJa: '情報共有の適切さは、受け手側の参加安全性で変わる',
      coreJa:
        '情報の目的・同意・範囲・形式・更新が適切でも、受け手側の差別禁止実装、社会モデル理解、権力差への歯止め、二次利用制限、異議申立てが弱ければ、共有は参加促進でなく排除を増幅しうる。',
      boundaryJa:
        '情報共有を常に促進しない。共有しない・遅らせる・範囲を狭めることも、安全な参加設計の候補とする。',
      projections: [
        '相談：共有内容だけでなく、受け手、流用可能性、不利益時の訂正・撤回経路を確認する。',
        '企業：情報取得前に、目的分離、閲覧権限、評価利用禁止、差別対応、異議申立てを点検する。',
        '支援：本人へ開示を勧める前に、受け手環境の安全性を評価し、最小限共有や非共有も残す。',
      ],
      reviewQuestionJa: '差別を増幅する条件が上流コアに入り、単純な情報共有促進を止められるか。',
    },
    {
      id: 'visibility_selection_detection',
      changeType: 'split_core_candidate',
      titleJa: '観測された頻度は、入口・選択・離脱・記録過程の産物である',
      coreJa:
        '相談件数、採用者、在籍者、掲載事例の頻度は、相談に来ない人、採用されない人、離脱者、沈黙、非記録を含む現実頻度ではない。',
      boundaryJa:
        '見えないものの存在を断定もしない。未観測、非該当、拒否、選択除外、検出不能を区別する。',
      projections: [
        '相談：相談がないことをニーズ不在とせず、入口負担と検出可能性を確認する。',
        '企業：在籍者平均だけでなく応募断念・不採用・早期離職が観測面から消える過程を見る。',
        '支援：利用実績だけで需要を判断せず、未接続・離脱・戻れない経路を点検する。',
      ],
      reviewQuestionJa: '三投影は同じ「観測生成過程」というコアから自然に導かれているか。',
    },
    {
      id: 'severity_recoverability_governance',
      changeType: 'split_core_candidate',
      titleJa: '低頻度でも、損失・回復可能性・検出性が試行条件を変える',
      coreJa:
        '対応優先度は頻度だけでなく、起きた時の損失、回復可能性、事前検出、必須業務、本人の希望、停止・再開の統治可能性で変わる。',
      boundaryJa:
        '低頻度高損失を理由に一律排除しない。通常質問を止める条件と、安全に再開できる条件を対で持つ。',
      projections: [
        '相談：典型仮説とは別に、重大で回復困難な可能性を一つの識別質問で確認する。',
        '企業：頻度だけでなくエラー回収、検出、停止権限、必須業務、代替設計を確認する。',
        '支援：危険を煽らず、停止・専門照会・試行再開の責任と条件を明示する。',
      ],
      reviewQuestionJa: '過小評価と過剰排除の両方を止める統治構造として理解できるか。',
    },
    {
      id: 'projection_non_manualization',
      changeType: 'method_candidate_not_core_invariant',
      titleJa: '非マニュアル化はコア知識ではなく、翻訳方法の規律か',
      coreJa:
        '構造知をプロダクトへ移す時は、固定手順でなく、条件、別解、停止条件、次の識別質問、権限限界を同時に表現する。',
      boundaryJa:
        '分かりやすさや標準化を、現場妥当性と同一視しない。これは経験的な不変量でなく、projection品質を守る方法論候補である。',
      projections: [
        '相談：質問一覧でなく、仮説を分ける次の一問と止める条件を示す。',
        '企業：一般的配慮一覧でなく、仕事条件・実装主体・試行境界を示す。',
        '支援：連携手順でなく、翻訳責任・戻り先・未解決の所有者を示す。',
      ],
      reviewQuestionJa: 'これは中核パターンから外し、全投影に適用する方法論規律として置くべきか。',
    },
  ],
  dispositions: ['keep', 'revise', 'split', 'reject', 'reclassify_as_method'] as const,
  useBands: [
    'structural_reconstruction_candidate',
    'assessment_and_discrimination_candidate',
    'intervention_hypothesis_candidate',
  ] as const,
  boundary: { persisted: false, submitted: false, promoted: false, runtimeChanged: false },
} as const;

export function validateChangedOnlyKnowledgeReview(): string[] {
  const packet = CHANGED_ONLY_KNOWLEDGE_REVIEW;
  const errors: string[] = [];
  if (packet.preservedWithoutReplay.length !== 2)
    errors.push('two_kept_distinctions_must_not_replay');
  if (packet.candidates.length !== 4) errors.push('one_revision_three_split_candidates_required');
  if (packet.candidates.some((item) => item.projections.length !== 3))
    errors.push('three_projection_tests_required');
  if (Object.values(packet.boundary).some(Boolean))
    errors.push('changed_review_must_not_move_state');
  return errors;
}
