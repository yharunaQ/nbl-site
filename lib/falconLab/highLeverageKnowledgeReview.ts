export const HIGH_LEVERAGE_KNOWLEDGE_REVIEW = {
  packetId: 'axiom_high_leverage_knowledge_review_v0_2026_07_11',
  status: 'session_only_projection_stress_test_no_submission_or_authority_movement',
  principleJa:
    '人間レビューは全フィールドの確認ではなく、失うとプロダクトの判断を誤らせる構造上の区別に集中する。',
  distinctions: [
    {
      id: 'interaction_not_fixed_ability',
      titleJa: '固定的な能力評価と、条件相互作用を分ける',
      mustSurviveJa:
        '困難は個人内の一定能力だけで決まらず、仕事接触点、時間、情報、環境、支援、生活との相互作用で表現形が変わる。',
      protectedAlternativeJa:
        '仕事設計で変えられる可能性だけでなく、必須業務、安全、回復不能な損失、本人の希望により通常試行を止める境界も残す。',
      sourceLenses: ['respondent', 'workplace', 'historical', 'professional_research'],
      projections: [
        {
          kind: 'consultation_assessment',
          labelJa: '相談見立て',
          candidateJa:
            '「何ができないか」ではなく、「どの仕事・時間・情報条件で崩れ、どの条件では保たれるか」を次に確認する。',
          inducedDecisionJa: '個人訓練へ直行せず、条件差を識別する追加質問を選ぶ。',
          distortionRiskJa:
            '何でも調整可能と読めば、重大安全、必須業務、本人が望まない試行を軽視する。',
        },
        {
          kind: 'employer_work_design',
          labelJa: '企業・仕事設計',
          candidateJa:
            '業務を接触点、情報更新、同時処理、回復時間、エラー回収可能性へ分解して再設計余地を探す。',
          inducedDecisionJa: '採否や適性の一括判断より先に、仕事条件と回収設計を可視化する。',
          distortionRiskJa:
            '管理負担を隠した理想論にすると、現場で実行不能となり本人へ失敗責任が戻る。',
        },
        {
          kind: 'support_coordination',
          labelJa: '支援・連携',
          candidateJa:
            '本人への対処訓練だけでなく、職場条件、生活・治療時間、支援資源を同じ見立てに接続する。',
          inducedDecisionJa: '支援計画に職場側・生活側の変更主体と再確認時点を入れる。',
          distortionRiskJa:
            '関係者を増やすだけで責任主体と情報同意が曖昧なら、調整負担だけが増える。',
        },
      ],
    },
    {
      id: 'support_presence_not_operability',
      titleJa: '支援が「ある」ことと、機能していることを分ける',
      mustSurviveJa:
        '制度、窓口、支援者、社内制度の存在は、再翻訳、職場実装、失敗時の戻り先、継続接続を保証しない。',
      protectedAlternativeJa:
        '未利用は本人の拒否や意欲不足だけでなく、入口負担、不適合、情報非対称、責任空白、相談の検出偽陰性でも起きる。',
      sourceLenses: ['supporter', 'workplace', 'official_institutional'],
      projections: [
        {
          kind: 'consultation_assessment',
          labelJa: '相談見立て',
          candidateJa:
            '「支援機関を利用しているか」ではなく、誰が何を翻訳し、職場へ届き、途切れた時にどこへ戻れるかを聞く。',
          inducedDecisionJa: '紹介先追加より先に、接続の切れ目と戻り責任を特定する。',
          distortionRiskJa: '本人が相談しないことを、ニーズ不在や支援拒否と誤認する。',
        },
        {
          kind: 'employer_work_design',
          labelJa: '企業・仕事設計',
          candidateJa:
            '相談制度の有無ではなく、相談後に仕事条件を変更できる権限、手順、確認時点を点検する。',
          inducedDecisionJa: '窓口設置を成果とせず、変更実装までの運用を設計する。',
          distortionRiskJa: '制度はあるという組織防衛が、相談者の不利益や沈黙を不可視化する。',
        },
        {
          kind: 'support_coordination',
          labelJa: '支援・連携',
          candidateJa:
            '紹介、受理、職場翻訳、実装、再評価、失敗時の返却責任を一続きの接続として扱う。',
          inducedDecisionJa: '紹介件数ではなく、継続接続と未完了責任を確認する。',
          distortionRiskJa:
            '多機関連携の会議自体が成果化し、本人と職場の問題解決が置き去りになる。',
        },
      ],
    },
    {
      id: 'information_not_volume',
      titleJa: '情報量と、目的・同意・形式・更新を分ける',
      mustSurviveJa:
        '開示の多寡ではなく、誰に、何の目的で、どの範囲・形式・時点で情報を使うかが仕事設計と権利を左右する。',
      protectedAlternativeJa:
        '非開示・部分開示・代理説明・後からの更新を、一律に協力不足や安全軽視へ変換しない。',
      sourceLenses: ['respondent', 'workplace', 'supporter', 'official_institutional'],
      projections: [
        {
          kind: 'consultation_assessment',
          labelJa: '相談見立て',
          candidateJa:
            '診断名を言うかではなく、解決したい仕事上の問題、共有相手、必要情報、同意、更新条件を整理する。',
          inducedDecisionJa: '開示／非開示の二択を避け、目的別の情報設計を行う。',
          distortionRiskJa:
            '情報不足を本人責任とし、評価・差別・プライバシー上のリスクを軽視する。',
        },
        {
          kind: 'employer_work_design',
          labelJa: '企業・仕事設計',
          candidateJa:
            '診断情報の収集より、業務上必要な機能情報、確認方法、変更時の更新経路を設計する。',
          inducedDecisionJa: '人事保有情報を増やすより、現場で使える最小情報と権限を決める。',
          distortionRiskJa: '安全名目で過剰情報を求め、採用・評価・配置の不利益へ流用する。',
        },
        {
          kind: 'support_coordination',
          labelJa: '支援・連携',
          candidateJa:
            '専門用語をそのまま渡さず、本人の目的と同意の範囲で仕事条件へ再翻訳し、更新責任を決める。',
          inducedDecisionJa: '情報提供書の作成より、受け手が実装できる形式と再確認を優先する。',
          distortionRiskJa: '善意の情報共有が本人抜きで拡大し、自己決定と信頼を損なう。',
        },
      ],
    },
    {
      id: 'visibility_not_frequency',
      titleJa: '見えている頻度と、重要性・不在を分ける',
      mustSurviveJa:
        '頻度、相談件数、掲載事例、在籍者の記録は、未相談・未採用・離脱・沈黙・低頻度高損失の現実を含まない。',
      protectedAlternativeJa:
        '少数例外を誤差として消さず、典型仮説とは別に停止・照会・再開条件を持つ。',
      sourceLenses: ['historical', 'respondent', 'workplace', 'official_institutional'],
      projections: [
        {
          kind: 'consultation_assessment',
          labelJa: '相談見立て',
          candidateJa:
            '典型的な説明を確認しつつ、稀でも損失が大きい安全・生活・権利仮説を別枠で除外する。',
          inducedDecisionJa: '質問数を増やさず、通常質問を止める条件と一つの識別質問を置く。',
          distortionRiskJa: '稀な可能性を網羅しようとして、相談者への質問負担と不安を過剰にする。',
        },
        {
          kind: 'employer_work_design',
          labelJa: '企業・仕事設計',
          candidateJa:
            '現在在籍する人の平均だけでなく、応募断念、早期離職、相談しない人、重大失敗の回収不能性を確認する。',
          inducedDecisionJa: '頻度だけで優先順位を決めず、損失と検出可能性を組み合わせる。',
          distortionRiskJa: '低頻度高損失を理由に過剰排除や採用回避へ傾く。',
        },
        {
          kind: 'support_coordination',
          labelJa: '支援・連携',
          candidateJa:
            '相談件数を需要の代理にせず、届かなかった人、途中で離れた人、再相談できない構造を探す。',
          inducedDecisionJa: '利用実績だけでなく、検出偽陰性と離脱後の戻り口を設計する。',
          distortionRiskJa: '潜在需要を推測だけで膨らませ、本人の意思や非該当を無視する。',
        },
      ],
    },
  ],
  reviewPromptsJa: [
    'どの現実またはactor視点が平板化されたか',
    'この表現は現場でどの判断・質問・行動を誘発するか',
    '間違っていた場合、誰に負担・危険・沈黙が生じるか',
    '修正対象は上流のコアか、この翻訳だけか',
  ],
  dispositions: ['keep', 'revise', 'split', 'reject'] as const,
  useBands: [
    'structural_reconstruction_candidate',
    'assessment_and_discrimination_candidate',
    'intervention_hypothesis_candidate',
    'effect_validated_reusable_practice',
  ] as const,
  drillDownTriggersJa: [
    'source間の重要な衝突',
    '低頻度高損失の可能性',
    'actor間の不同意',
    '具体的プロダクト表現の歪曲',
    '利用権限の上方拡大',
  ],
  boundary: {
    persisted: false,
    submitted: false,
    runtimeChanged: false,
    automaticLearning: false,
    knowledgePromoted: false,
    publicApproved: false,
  },
} as const;

export function validateHighLeverageKnowledgeReview(): string[] {
  const errors: string[] = [];
  const packet = HIGH_LEVERAGE_KNOWLEDGE_REVIEW;
  if (packet.distinctions.length !== 4) errors.push('four_high_leverage_distinctions_required');
  if (packet.distinctions.some((item) => item.projections.length !== 3)) {
    errors.push('three_product_projection_stress_tests_per_distinction_required');
  }
  if (packet.reviewPromptsJa.length !== 4 || packet.dispositions.length !== 4) {
    errors.push('four_projection_questions_and_four_dispositions_required');
  }
  if (Object.values(packet.boundary).some(Boolean)) {
    errors.push('review_surface_must_not_persist_submit_change_learn_promote_or_publish');
  }
  return errors;
}
