export const AXIOM_CONSULTATION_CASE_V2_INTEGRATION = {
  id: 'axiom-consultation-case-v2-first-integration',
  status: 'usable_with_revision',
  currentPublicRoute: '/case-readings',
  previewRoute: '/preview/axiom-consultation-case-v2-integration',
  productDecision: {
    titleJa: '多様な相談事例を主役にし、専門的な深さは各回答の内部に折りたたむ',
    disposition: 'parallel_preview_before_any_public_replacement',
    rationaleJa:
      '相談事例2.0は、一事例を教材として順に学ぶ専門アセスメント講習ではない。現場の多様な相談から近い事例を見つけ、まず見立ての転換と次の一手を得る無料ライブラリである。仮説、反仮説、結果、副作用、再見立ては、必要な人が展開できる回答品質の内部構造として保持する。',
  },
  experienceContract: {
    primaryJa: '自分の困りごと・迷いに近い相談を見つける',
    quickAnswerJa: 'まず、見落としやすい接点・次に確かめること・関係者が動かせる一手を短く受け取る',
    optionalDepthJa: '必要な時だけ、反仮説、追加情報、結果分岐、停止条件まで開く',
    notAJa: '一事例を最初から最後まで読むことを要求する専門アセスメント講習',
  },
  publicAnswerContract: {
    foregroundJa: 'この相談を、この架空事例では実際にどう見立て、何を変え、どんな結果を見込むか',
    requiredDefaultView: [
      'actual_case_formulation',
      'visual_work_scene_map',
      'concrete_reversible_change',
      'actor_specific_actions',
      'plural_outlook',
    ],
    optionalDepth: [
      'assessment_method_explanation',
      'alternative_hypotheses',
      'evidence_and_limits',
      'audit_contract',
    ],
    firstCaseProjection: {
      formulationJa:
        'この架空事例では、説明の難しさや集中状態の影響も可能性として残す。そのうえで、それだけに固定せず、電話が続いた直後に伝票照合へ切り替わる場面で、数字の確認が抜けやすくなっている可能性を並行して考える。',
      currentScene: ['電話が3件ほど続く', '切替時間がない', '伝票照合へ移る', '数字を飛ばしやすい'],
      changedScene: ['電話が3件ほど続く', '短い切替時間', '数字欄を絞って照合', '修正・疲労・負担を見る'],
      outlookLeadJa:
        '修正が減れば仕事の切替仮説が強まる。変わらなければ別の条件を見直す。数字が改善しても本人の参加や共有境界を損なえば中止する。',
    },
  },
  preserve: [
    {
      id: 'wide_entry',
      titleJa: '多様な相談から入れること',
      detailJa: '立場、短い相談、複数の仕事条件から近い入口を探せる構造を残す。',
    },
    {
      id: 'plural_formulation',
      titleJa: '決めつけを外し、別の可能性を残すこと',
      detailJa: '観察、暫定見立て、反対仮説、確認問いを分けるAxiomの読み方を残す。',
    },
    {
      id: 'public_ecosystem',
      titleJa: '設計ガイド・記事・ツールへ戻れること',
      detailJa: '一事例を孤立させず、現行Axiomサイトの他の知識面へ接続する。',
    },
  ],
  change: [
    {
      id: 'generic_plan_examples',
      titleJa: '回答前の「支援計画例」を結論らしく見せない',
      detailJa: '確認結果ごとの仮説状態と、まだ決められない範囲を先に示す。',
    },
    {
      id: 'static_assessment',
      titleJa: '領域選択だけで見立てが深まったように見せない',
      detailJa: '最短の追加質問が、どの仮説を強め・弱めるかを見えるようにする。',
    },
    {
      id: 'no_outcome_loop',
      titleJa: '提案で終わらず、結果から地図を更新する',
      detailJa: '改善、変化なし、副作用を別の結果として扱い、次の手を変える。',
    },
  ],
  layers: [
    {
      id: 'finder',
      labelJa: '主役',
      titleJa: '相談事例ライブラリ',
      roleJa: '本人、職場、支援者などの多様な言葉から、近い相談と次の一手を見つける。',
      publicRole: 'free_public',
    },
    {
      id: 'deep_case',
      labelJa: '回答の奥行き',
      titleJa: '必要なところだけ深く',
      roleJa: '要点を先に示し、根拠、反仮説、最小試行、結果、再見立ては必要に応じて開く。',
      publicRole: 'free_public',
    },
    {
      id: 'internal_jac',
      labelJa: '個別対応が必要な時',
      titleJa: '内部JAC',
      roleJa: '公開事例では足りない個別相談を、人間が責任を持つ内部ツールで深める。',
      publicRole: 'internal_human_owned',
    },
  ],
  entryExamples: [
    {
      id: 'person-fatigue',
      actorJa: '本人・家族',
      categoryJa: '健康時間・仕事密度',
      fragmentJa: '疲れやすさを、どう説明すればよいか分かりません。',
      firstV2Answer: true,
    },
    {
      id: 'employer-boundary',
      actorJa: '企業担当者・上司',
      categoryJa: '開示・共有範囲',
      fragmentJa: '本人に、どこまで聞いてよいのか分かりません。',
      firstV2Answer: false,
    },
    {
      id: 'support-translation',
      actorJa: '支援者',
      categoryJa: '支援接続・再翻訳',
      fragmentJa: '本人の困りごとを、職場で使える言葉に変えたい。',
      firstV2Answer: false,
    },
    {
      id: 'meeting-participation',
      actorJa: '本人・職場',
      categoryJa: '情報形式・参加',
      fragmentJa: '同じ会議にいるのに、話についていけません。',
      firstV2Answer: false,
    },
    {
      id: 'procedure-change',
      actorJa: '本人・職場',
      categoryJa: '手順変更・切替負荷',
      fragmentJa: '急な予定変更が続くと、作業が止まります。',
      firstV2Answer: false,
    },
    {
      id: 'role-growth',
      actorJa: '本人・上司',
      categoryJa: '評価・役割・成長',
      fragmentJa: '配慮はありますが、成長機会が減っている気がします。',
      firstV2Answer: false,
    },
    {
      id: 'return-to-work',
      actorJa: '本人・支援者・職場',
      categoryJa: '就職前・復職・移行',
      fragmentJa: '復職後、どの仕事量から戻ればよいか分かりません。',
      firstV2Answer: false,
    },
    {
      id: 'regional-coordination',
      actorJa: '行政・研修・政策',
      categoryJa: '研修・制度・地域連携',
      fragmentJa: '相談件数ではなく、仕事条件の改善につながっているか見たい。',
      firstV2Answer: false,
    },
  ],
  holisticPositioning: {
    scopeJa: '一つの架空事例で、現行Axiomの入口と相談事例2.0の深読みを接続する製品設計試行。',
    coveredLenses: [
      'difficulty_occurrence',
      'difficulty_resolution',
      'symptom_work_interaction',
      'support_need_formation',
    ],
    missingContextsJa: [
      '自然ケースの多様な仕事・契約・権限・時間経過',
      '複数の独立した人間レビュー',
      '実装と結果が同一ケースで継続した記録',
      '現行ライブラリ全体を2.0化した時の認知負荷と被覆',
    ],
    biasRisk: 'medium',
  },
  boundary: {
    publicRouteChanged: false,
    currentAxiomContentDeleted: false,
    realCaseUsed: false,
    individualIntakeEnabled: false,
    aiRuntimeEnabled: false,
    interventionEffectClaimed: false,
    publicApproved: false,
  },
} as const;

export function validateAxiomConsultationCaseV2Integration(): string[] {
  const errors: string[] = [];
  const integration = AXIOM_CONSULTATION_CASE_V2_INTEGRATION;

  if (integration.preserve.length < 3) errors.push('current_axiom_strengths_must_be_preserved');
  if (integration.change.length < 3) errors.push('v2_depth_changes_must_be_explicit');
  if (integration.layers.map((layer) => layer.id).join('|') !== 'finder|deep_case|internal_jac') {
    errors.push('finder_deep_case_internal_jac_order_required');
  }
  if (integration.entryExamples.length < 8) {
    errors.push('diverse_consultation_entry_examples_required');
  }
  if (integration.entryExamples.filter((entry) => entry.firstV2Answer).length !== 1) {
    errors.push('exactly_one_first_v2_answer_required_in_preview');
  }
  if (integration.publicAnswerContract.requiredDefaultView.length !== 5) {
    errors.push('actual_formulation_visual_change_actor_outlook_default_view_required');
  }
  if (
    !integration.publicAnswerContract.optionalDepth.includes(
      'assessment_method_explanation',
    )
  ) {
    errors.push('assessment_method_explanation_must_be_optional_depth');
  }
  if (Object.values(integration.boundary).some(Boolean)) {
    errors.push('preview_must_not_change_public_runtime_intake_effect_or_approval');
  }
  if (integration.holisticPositioning.coveredLenses.length !== 4) {
    errors.push('four_interaction_lenses_required');
  }

  return errors;
}
