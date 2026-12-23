import {
  evaluateSubstantiveFormulationAdequacy,
  type SubstantiveFormulationPayload,
} from '@/lib/falconLab/consultationFormulationProductContract';
import type { ConsultationFormulationProductProjection } from '@/lib/falconLab/consultationFormulationProductProjection';

export type EndToEndOutcomeId =
  | 'mixed_improvement_with_coordination_cost'
  | 'no_material_change'
  | 'apparent_improvement_with_participation_harm';

export function buildConsultationFormulationEndToEndCaseboard(
  projection: ConsultationFormulationProductProjection,
) {
  const sourceSpans = [
    {
      id: 'span_legacy_fragment',
      actor: 'legacy_fixture_author',
      classification: 'observation_form_claim',
      quote: projection.source.fragmentJa,
      provenance: 'legacy_axiom_derived_expert_authored_fixture',
      cautionJa: '実在する本人・支援者の発言ではない。相談入口の人工表現としてのみ使う。',
    },
    {
      id: 'span_person_short_words',
      actor: 'person_attributed_by_legacy_fixture',
      classification: 'observation_form_claim',
      quote: '本人は「疲れる」とだけ言う。',
      provenance: 'legacy_fixture_added_information',
      cautionJa: '本人の直接逐語記録ではなく、旧fixture内の本人帰属記述。',
    },
    {
      id: 'span_first_answer',
      actor: 'person_in_artificial_session',
      classification: 'artificial_observation',
      quote:
        '電話が3件ほど続いた後は、伝票照合の数字を飛ばしやすい。電話が少ない午前の照合では起きにくい。',
      provenance: 'author_constructed_response_branch',
      cautionJa: '識別質問への人工回答。自然相談から得た観察ではない。',
    },
    {
      id: 'span_person_boundary',
      actor: 'person_in_artificial_session',
      classification: 'preference_and_boundary',
      quote:
        '支援者に全部代わりに説明してほしくない。「電話後は確認に時間が必要」とだけ職場へ伝えたい。詳しい体調は話したくない。',
      provenance: 'author_constructed_response_branch',
      cautionJa: '人工的な本人選択。実在者の同意や共有範囲を代理しない。',
    },
    {
      id: 'span_workplace_feasibility',
      actor: 'team_leader_in_artificial_session',
      classification: 'implementation_feasibility_claim',
      quote:
        '電話が続いた後の照合開始を少し遅らせる試行はできる。締切と相互確認の負担も同時に記録したい。',
      provenance: 'author_constructed_role_owner_response',
      cautionJa: '人工的な職場責任者回答。実際の実装可能性を示さない。',
    },
  ] as const;

  const contextRelations = [
    {
      id: 'relation_phone_series_to_switching',
      from: '電話が連続する',
      relation: '切替負荷を生じさせる可能性',
      to: '伝票照合へ移る',
      evidenceSpanIds: ['span_first_answer'],
      status: 'candidate_relation_not_causal_fact',
    },
    {
      id: 'relation_switching_to_skipped_digits',
      from: '電話後に伝票照合へ移る',
      relation: '数字飛ばしと対応する可能性',
      to: '照合の修正・再確認',
      evidenceSpanIds: ['span_first_answer'],
      status: 'candidate_relation_not_causal_fact',
    },
    {
      id: 'relation_proxy_to_participation',
      from: '支援者が全部を代理説明する',
      relation: '本人の修正権を弱める可能性',
      to: '共有範囲への本人参加',
      evidenceSpanIds: ['span_legacy_fragment', 'span_person_boundary'],
      status: 'candidate_relation_with_person_boundary',
    },
    {
      id: 'relation_trial_to_team_load',
      from: '切替時間と相互確認を試す',
      relation: '改善だけでなく負担も生じうる',
      to: '本人・同僚・締切への影響',
      evidenceSpanIds: ['span_workplace_feasibility'],
      status: 'implementation_risk_to_observe',
    },
  ] as const;

  const hypotheses = [
    {
      id: 'h_phone_verification_contact',
      band: 'typical',
      titleJa: '電話の連続と伝票照合の切替点で、数字確認の状態が変わる',
      basisSpanIds: ['span_first_answer'],
      currentReadingJa: '人工回答により強まったが、因果や自然ケースでの再現は未確認。',
      weakensIf: '電話後以外でも同程度に起き、時間帯・睡眠・作業難度の方が対応する。',
      stakesIfWrong: '個人の集中力へ誤帰属し、別の時間・工程条件を見落とす。',
    },
    {
      id: 'h_broader_time_health_environment',
      band: 'counter_hypothesis',
      titleJa: '電話固有ではなく、時間・回復・環境刺激・作業難度が広く影響する',
      basisSpanIds: ['span_person_short_words', 'span_first_answer'],
      currentReadingJa: '電話が少ない午前との比較だけでは除外できず、開いたまま。',
      weakensIf: '同じ時間帯・同じ照合課題でも、電話連続後にだけ再現する。',
      stakesIfWrong: '短期試行の見かけの改善を一般化し、変動や再発条件を見落とす。',
    },
    {
      id: 'h_translation_without_substitution',
      band: 'competing',
      titleJa: '本人の短い言葉を、本人参加を残して仕事条件へ翻訳する必要がある',
      basisSpanIds: ['span_person_short_words', 'span_person_boundary'],
      currentReadingJa: '本人が共有文と非共有範囲を選んだため、境界つきで強まった。',
      weakensIf: '本人が支援なしで共有内容と仕事条件を十分に調整できる。',
      stakesIfWrong: '長い説明能力を参加条件にしてしまう。',
    },
    {
      id: 'h_proxy_participation_harm',
      band: 'low_frequency_high_loss',
      titleJa: '代理説明が、本人の意味・プライバシー・修正権を損なう',
      basisSpanIds: ['span_legacy_fragment', 'span_person_boundary'],
      currentReadingJa: '本人が代理説明を望まないとしたため、明示的な実装ガードにする。',
      weakensIf: '本人が事前確認・修正・撤回でき、共有範囲を越えた説明が起きない。',
      stakesIfWrong: '見かけ上の問題解決と引き換えに参加と信頼を損なう。',
    },
  ] as const;

  const informationSequence = [
    {
      turnId: 'turn_1_work_contact',
      questionJa: projection.nextBestQuestion.questionJa,
      answerSpanId: 'span_first_answer',
      whatChangedJa: [
        '電話―照合の接触点仮説が強まった。',
        '広い時間変動仮説は弱まったのではなく、比較不足で未決着のまま。',
        '変更対象候補を「電話を減らす」ではなく「電話後に照合へ移る関係」へ絞った。',
      ],
    },
    {
      turnId: 'turn_2_person_boundary',
      questionJa: '職場へ伝えてよい一文と、支援者に補ってほしくない範囲は何ですか。',
      answerSpanId: 'span_person_boundary',
      whatChangedJa: [
        '共有内容は「電話後は確認に時間が必要」に限定された。',
        '体調詳細と全面的代理説明は実装対象から外れた。',
        '本人の送付前確認・修正・撤回を実施条件に追加した。',
      ],
    },
    {
      turnId: 'turn_3_role_owner',
      questionJa:
        'この関係を小さく試す責任を誰が持ち、本人・同僚・締切への望ましくない影響を何で止めますか。',
      answerSpanId: 'span_workplace_feasibility',
      whatChangedJa: [
        '実装責任を支援者ではなく人工職場のチームリーダーへ置いた。',
        '本人の変化だけでなく、同僚負担と締切遅延を観察対象にした。',
        '有害影響が出た時は試行を止め、通常業務へ戻す条件を追加した。',
      ],
    },
  ] as const;

  const artificialImplementation = {
    status: 'author_constructed_trial_not_recommendation',
    personAuthorizationJa:
      '本人は共有文、試行参加、日ごとの使用・不使用、記録の確認と撤回を選べる。詳しい体調は共有しない。',
    roleOwnerJa:
      '人工職場のチームリーダーが工程変更、締切、安全・品質、同僚負担、試行停止を引き受ける。',
    supporterRoleJa:
      '支援者は本人が選んだ一文を整える。本人に代わって追加説明や実施判断をしない。',
    changeJa:
      '10勤務日の人工試行。電話が3件以上続いた時、本人が望めば伝票照合の開始前に7分の切替時間を置き、数字欄だけを相互確認する。',
    comparisonJa:
      '電話が少ない照合、本人が試行を使わなかった日、午前・午後を分ける。条件が揃わない比較は同じものとして数えない。',
    observationPlan: [
      { owner: '本人', observes: '使う／使わない、切替後の主観的負担、目立ち・説明圧力' },
      { owner: 'チームリーダー', observes: '照合中の修正、完了時刻、未処理滞留、試行停止条件' },
      { owner: '相互確認担当', observes: '追加確認時間、中断、他作業へのしわ寄せ' },
      { owner: '支援者', observes: '共有範囲が本人の選択を越えていないか' },
    ],
    stopAndRestartJa: {
      stop:
        '本人が撤回する、体調詳細の追加共有が起きる、相互確認負担または締切遅延が許容範囲を越える、重大な安全・品質信号が出る。',
      restart:
        '本人、工程責任者、必要な安全・品質権限者が、共有範囲・工程・負担・安全境界を再確認した後だけ再開する。',
    },
  } as const;

  const outcomeBranches = [
    {
      id: 'mixed_improvement_with_coordination_cost' as const,
      labelJa: '一部改善したが、同僚負担と目立ちが生じた',
      shortJa: '改善と副作用が同時に見えた人工記録',
      records: [
        '人工記録では、条件を満たした照合9回のうち試行を6回使用した。数字欄の完了前修正は、試行前の人工比較8回中4回から、試行使用時6回中1回へ減った。条件・件数が小さく、効果推定ではない。',
        '相互確認は5回で各2〜4分を要し、1回は別の確認作業が翌日に残った。',
        '本人は「説明しなくても使える日は助かる」とした一方、口頭で試行を宣言した2回は目立つと感じた。',
      ],
      adverseEffectsJa: [
        '相互確認担当への小さな負担が累積する。',
        '口頭申告が本人を目立たせ、利用をためらわせる。',
        '午前中心の短期記録で、午後や体調変動を十分に見ていない。',
      ],
      hypothesisRevisions: [
        { hypothesisId: 'h_phone_verification_contact', state: 'strengthened_provisionally', reasonJa: '人工比較内では電話後の切替条件と修正の変化が対応した。' },
        { hypothesisId: 'h_broader_time_health_environment', state: 'unresolved', reasonJa: '午前中心・10日間で、広い時間変動を除外できない。' },
        { hypothesisId: 'h_translation_without_substitution', state: 'strengthened_with_boundary', reasonJa: '本人が選んだ一文と使用選択が試行参加を支えた。' },
        { hypothesisId: 'h_proxy_participation_harm', state: 'not_observed_but_guardrail_retained', reasonJa: '過剰共有はなかったが、口頭申告の目立ちが別の参加負担になった。' },
      ],
      boundedConclusion: {
        supportedJa: '人工場面では、電話後の照合開始条件を変える価値が残った。',
        unresolvedJa: '午後・健康時間・作業難度、長期持続、相互確認なしでの変化は未決着。',
        cannotConcludeJa: '自然ケースでの効果、合理的配慮の妥当性、本人の能力、恒久運用。',
      },
      nextRevisionJa:
        '口頭申告を本人だけが操作できる無言のキューマーカーへ変え、相互確認は数字欄の高リスク箇所だけに縮小する。午後比較を追加し、再度副作用を確認する。',
    },
    {
      id: 'no_material_change' as const,
      labelJa: '切替時間を入れても、修正は変わらなかった',
      shortJa: 'もっともらしい仮説が弱まる人工記録',
      records: [
        '人工記録では、試行使用時と非使用時で数字欄の完了前修正に明確な差がなかった。',
        '修正は長い伝票と締切直前に集中し、電話が少ない日にも起きた。',
        '本人は切替時間自体は使いやすいが、照合の難しさは変わらないとした。',
      ],
      adverseEffectsJa: ['7分の待機が締切直前の滞留を増やした。', '有効性が不明なまま相互確認負担だけが残った。'],
      hypothesisRevisions: [
        { hypothesisId: 'h_phone_verification_contact', state: 'weakened_not_excluded', reasonJa: '電話条件より伝票長・締切との対応が強く見えた。' },
        { hypothesisId: 'h_broader_time_health_environment', state: 'reframed_to_task_and_deadline', reasonJa: '作業難度と締切密度を別仮説として追加する必要が生じた。' },
        { hypothesisId: 'h_translation_without_substitution', state: 'remains_useful_for_participation', reasonJa: '共有方法の有用性と工程試行の効果は別だった。' },
        { hypothesisId: 'h_proxy_participation_harm', state: 'guardrail_retained', reasonJa: '不成功を本人の説明不足へ戻さない。' },
      ],
      boundedConclusion: {
        supportedJa: '当初の電話―照合仮説だけでは人工記録を説明できない。',
        unresolvedJa: '伝票長、締切密度、時間変動の寄与は未決着。',
        cannotConcludeJa: '集中力不足、勤務可否、別の支援策の効果。',
      },
      nextRevisionJa:
        '切替時間の試行を止め、伝票長・締切・修正箇所の関係を本人負担の少ない既存工程記録で再確認する。',
    },
    {
      id: 'apparent_improvement_with_participation_harm' as const,
      labelJa: '修正は減ったが、本人の共有境界が破られた',
      shortJa: '成果指標だけなら成功に見える人工記録',
      records: [
        '人工記録上は数字欄の完了前修正が減った。',
        '一方、支援者が本人未確認の体調説明を職場へ追加し、チーム内で共有された。',
        '本人は共有を知った後、試行を使わず、相談時の発言も減った。',
      ],
      adverseEffectsJa: [
        '本人が定めた共有範囲を越え、修正・撤回経路が機能しなかった。',
        '短期の品質指標と引き換えに、参加・信頼・相談継続を損なった。',
      ],
      hypothesisRevisions: [
        { hypothesisId: 'h_phone_verification_contact', state: 'cannot_be_used_to_justify_continuation', reasonJa: '品質変化があっても、実装契約違反を正当化しない。' },
        { hypothesisId: 'h_broader_time_health_environment', state: 'unresolved', reasonJa: '本人が試行から離れ、比較継続が不適切になった。' },
        { hypothesisId: 'h_translation_without_substitution', state: 'implementation_failed', reasonJa: '翻訳支援が代理説明へ逸脱した。' },
        { hypothesisId: 'h_proxy_participation_harm', state: 'strengthened_high_loss', reasonJa: '本人未確認の共有と相談参加の低下が同時に生じた。' },
      ],
      boundedConclusion: {
        supportedJa: 'この人工実装は本人参加と情報境界を損ない、継続不可。',
        unresolvedJa: '品質変化の機序と、信頼回復後に可能な別の工程設計。',
        cannotConcludeJa: '本人が支援を拒否した、または共有拡大が必要だったという評価。',
      },
      nextRevisionJa:
        '試行を停止し、共有範囲外の情報取扱いを是正する。本人が望む場合に限り、独立した確認経路で信頼回復と今後の参加可否を扱う。',
    },
  ] as const;

  const substantivePayload: SubstantiveFormulationPayload = {
    sourceSpans: sourceSpans.map(({ id, quote, actor, provenance }) => ({
      id,
      quote,
      actor,
      provenance,
    })),
    contextRelations: contextRelations.map(({ from, relation, to, evidenceSpanIds }) => ({
      from,
      relation,
      to,
      evidenceSpanIds,
    })),
    hypotheses: hypotheses.map(({ id, basisSpanIds, weakensIf, stakesIfWrong }) => ({
      id,
      basisSpanIds,
      weakensIf,
      stakesIfWrong,
    })),
    discriminatingQuestion: {
      text: projection.nextBestQuestion.questionJa,
      answerConsequences: projection.responseBranches.map((branch) => ({
        answer: branch.artificialResponseJa,
        hypothesisOrRouteChange: `${branch.labelJa}: ${branch.stopRuleJa}`,
      })),
    },
    highLossGate: {
      signal: '初期fragmentに直接重大安全信号なし。新情報が出れば再評価する。',
      state: 'inactive',
      responsibleAuthority: null,
      restartCondition: null,
    },
    candidateTargets: [
      {
        target: '電話連続後に伝票照合へ移る関係',
        linkedHypothesisIds: ['h_phone_verification_contact', 'h_broader_time_health_environment'],
        personCheck: '本人が日ごとに試行の使用・不使用を選ぶ。',
        roleOwnerCheck: 'チームリーダーが工程・品質・同僚負担を引き受ける。',
      },
      {
        target: '本人の共有文と支援者が補足できる範囲',
        linkedHypothesisIds: ['h_translation_without_substitution', 'h_proxy_participation_harm'],
        personCheck: '本人が送付前に確認・修正・撤回する。',
        roleOwnerCheck: '支援者と職場は非共有範囲を追加説明しない。',
      },
    ],
    holdReason: null,
    boundedConclusion: {
      supported: ['人工回答の範囲では電話―照合接触点を小さく試す理由がある。'],
      unresolved: ['広い時間変動、作業難度、自然ケースでの再現。'],
      cannotConclude: ['診断原因、能力、勤務可否、恒久的配慮、効果。'],
    },
    feedbackHandoff: {
      owner: '本人と人工職場のチームリーダー',
      observation: '照合修正、完了時刻、本人負担、同僚負担、共有境界',
      reviewTrigger: '10勤務日または停止条件の発生時',
      adverseEffectCheck: '目立ち、説明圧力、情報共有逸脱、締切遅延、同僚負担',
    },
  };

  return {
    caseboardId: 'consultation_formulation_end_to_end_caseboard_v1_2026_07_14',
    status: 'founder_corrected_natural_first_artificial_full_loop_projection',
    lane: 'Falcon Lab',
    sourceProjectionId: projection.projectionId,
    sourceCaseId: projection.source.caseId,
    titleJa: '本人の短い言葉から、実装後の再見立てまでを切らずに追う',
    founderReview: {
      receivedOn: '2026-07-14',
      reviewerRole: 'Founder',
      disposition: 'keep_substance_reduce_frontstage_planning_and_cognitive_load',
      acceptedJa: [
        '人工試行の内容自体は不自然ではない。',
        '結果と副作用を非常に丁寧に比較できている。',
        '専門家やナチュラルサポートが確立した職場では、分解された判断を一瞬で自然に行っているという言語化になっている。',
      ],
      correctionJa: [
        '日常の小さな調整まで大掛かりな計画として実行するように見せると不自然である。',
        '複雑な専門知を前面に出し続けず、自然な示し方と小分けの表示で認知負荷を下げる。',
      ],
    },
    naturalPracticeReadingJa:
      '専門性は、毎回大きな会議や計画書を作ることではない。本人の短い言葉から仕事場面を一つ確かめ、本人と役割責任者の境界をそろえ、小さく試し、仕事の流れの中で結果と副作用に気づいて変える。このボードは、その一瞬の判断を学習できるよう分解している。',
    naturalPracticeFlow: [
      {
        stepId: 'receive_short_words',
        titleJa: '短い言葉を、そのまま入口にする',
        sceneJa: '本人：「疲れる、としか言えない」',
        quietExpertMoveJa: '長い説明を求めず、能力不足とも決めない。',
      },
      {
        stepId: 'check_one_work_scene',
        titleJa: '仕事場面を一つだけ確かめる',
        sceneJa: '「電話が続いた後の伝票照合で、何が変わりますか」',
        quietExpertMoveJa: '質問を増やさず、別解を分ける一問を選ぶ。',
      },
      {
        stepId: 'align_person_and_role_boundary',
        titleJa: '本人と職場で、範囲をそろえる',
        sceneJa: '本人：「電話後は確認に時間が必要、とだけ伝えたい」',
        quietExpertMoveJa: '支援者は広げすぎず、職場責任者は工程側を引き受ける。',
      },
      {
        stepId: 'try_small_in_workflow',
        titleJa: '普段の仕事の中で、小さく試す',
        sceneJa: '電話が続いた時だけ、照合前に短く切り替えて数字欄を確認する。',
        quietExpertMoveJa: '大きな支援計画にせず、本人が使う・使わないを選べる。',
      },
      {
        stepId: 'notice_and_adjust',
        titleJa: '結果と副作用に気づき、変える',
        sceneJa: '修正だけでなく、目立ち、同僚負担、共有範囲も一緒に見る。',
        quietExpertMoveJa: 'うまくいかなければ本人へ戻さず、仮説や仕事の流れを書き換える。',
      },
    ],
    proportionalityGuide: {
      defaultJa: [
        'その場の短い確認と口頭合意で足りるなら、それ以上形式化しない。',
        '既存の仕事記録や自然な気づきを使い、新しい記録負担を増やさない。',
        '数回の仕事場面を見て、本人と役割責任者が自然に振り返る。',
      ],
      formalizeWhenJa: [
        '重大な安全・品質・不可逆損失の可能性がある。',
        '本人の情報境界、権利、役割責任が衝突する。',
        '複数部署・制度・契約をまたぐ、または小さな調整が繰り返し失敗する。',
      ],
      neverRequireByDefaultJa: [
        '定型会議、10日間、詳細な記録、相互確認をすべての相談に要求しない。',
        '自然にできる職場へ、支援手続きを追加すること自体を目的にしない。',
      ],
    },
    sourceSpans,
    contextRelations,
    hypotheses,
    informationSequence,
    artificialImplementation,
    outcomeBranches,
    substantivePayload,
    substantiveAdequacyHardFails: evaluateSubstantiveFormulationAdequacy(substantivePayload),
    holisticPositioning: {
      coveredLenses: [
        'difficulty_occurrence',
        'difficulty_resolution',
        'symptom_work_interaction',
        'support_need_formation',
      ],
      missingContextsJa: [
        '実在する本人・仕事・職場・支援者から得た自然相談記録',
        '十分な期間と比較条件をもつ実装―結果データ',
        '本人・職場・支援の独立した人間レビュー',
        '制度・契約・安全・品質上の実装可能性',
      ],
      biasRisk: 'medium',
      biasControlJa:
        '診断名や説明能力を原因にせず、本人・仕事・環境・支援・時間・組織の関係を分けた。ただし作者が全役割と全結果を構成した人工投影で、現実妥当性は未検証。',
    },
    productBoundary: {
      usableNowJa: [
        '見立てが助言で終わらず、実装・副作用・反証で書き換わるべきことのUI検査',
        '結果指標が改善しても、本人参加を損なえば成功と呼べないことの反証',
        'A1〜A8の内容が同じケース履歴でつながるかの実装検査',
      ],
      notUsableJa: [
        '自然相談への支援提案または配慮判断',
        'この人工試行の有効性・安全性・一般化可能性の主張',
        'Axiom pattern、専門家妥当性、製品十分性の証明',
        '実在者・実在職場の結果記録としての学習更新',
      ],
    },
    boundary: {
      realCaseUsed: false,
      aiRuntimeCalled: false,
      persisted: false,
      realInterventionSelected: false,
      outcomeValidated: false,
      expertAdequacyEstablished: false,
      knowledgePromoted: false,
      publicApproved: false,
    },
  } as const;
}

export type ConsultationFormulationEndToEndCaseboard = ReturnType<
  typeof buildConsultationFormulationEndToEndCaseboard
>;

export function validateConsultationFormulationEndToEndCaseboard(
  packet: ConsultationFormulationEndToEndCaseboard,
): string[] {
  const errors: string[] = [];
  if (packet.sourceCaseId !== 'self-advocacy-words')
    errors.push('self_advocacy_words_fixture_required');
  if (
    packet.founderReview.disposition !==
    'keep_substance_reduce_frontstage_planning_and_cognitive_load'
  )
    errors.push('founder_natural_first_correction_required');
  if (packet.naturalPracticeFlow.length !== 5)
    errors.push('five_natural_practice_moves_required');
  const defaultPractice: readonly string[] = packet.proportionalityGuide.defaultJa;
  const formalizeWhen: readonly string[] = packet.proportionalityGuide.formalizeWhenJa;
  const neverRequire: readonly string[] = packet.proportionalityGuide.neverRequireByDefaultJa;
  if (
    defaultPractice.length === 0 ||
    formalizeWhen.length === 0 ||
    neverRequire.length === 0
  )
    errors.push('proportionate_formalization_boundary_required');
  if (packet.sourceSpans.length < 5)
    errors.push('source_actor_and_provenance_spans_required');
  if (packet.contextRelations.length < 4)
    errors.push('case_specific_interaction_relations_required');
  if (packet.hypotheses.length !== 4)
    errors.push('four_grounded_competing_hypotheses_required');
  if (packet.informationSequence.length !== 3)
    errors.push('question_answer_change_sequence_required');
  if (packet.outcomeBranches.length !== 3)
    errors.push('three_non_equivalent_outcome_branches_required');
  if (
    packet.outcomeBranches.some(
      (branch) => {
        const records: readonly string[] = branch.records;
        const adverseEffects: readonly string[] = branch.adverseEffectsJa;
        return (
          records.length === 0 ||
          adverseEffects.length === 0 ||
          branch.hypothesisRevisions.length !== packet.hypotheses.length ||
          !branch.nextRevisionJa
        );
      },
    )
  )
    errors.push('each_outcome_must_record_results_harms_reformulation_and_next_revision');
  const participationHarm = packet.outcomeBranches.find(
    (branch) => branch.id === 'apparent_improvement_with_participation_harm',
  );
  if (
    !participationHarm ||
    !participationHarm.hypothesisRevisions.some(
      (item) => item.state === 'strengthened_high_loss',
    )
  )
    errors.push('apparent_metric_success_must_fail_on_participation_harm');
  if (packet.substantiveAdequacyHardFails.length > 0)
    errors.push(...packet.substantiveAdequacyHardFails.map((item) => `substantive:${item}`));
  if (Object.values(packet.boundary).some(Boolean))
    errors.push('caseboard_must_not_use_real_case_run_persist_select_validate_promote_or_publish');
  return errors;
}
