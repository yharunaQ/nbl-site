import { NBL_CC2_PROD_03_PRODUCT_JOB_SLICE_V1 } from './nblSocialInterfaceProductJobSliceV1';

export type NblLearningCompetencyId =
  | 'plural_hypotheses'
  | 'discriminating_question'
  | 'person_control'
  | 'actor_authority'
  | 'stop_conditions'
  | 'burden_transfer'
  | 'outcome_revision';

export type NblLearningCase = {
  caseId: string;
  titleJa: string;
  situationJa: string;
  fixedFactsJa: string[];
  temptingClosureJa: string;
  pluralReadingsJa: string[];
  discriminatingQuestionJa: string;
  decisionRoutesJa: string[];
  authorityBoundaryJa: string;
  stopConditionJa: string;
  revisionPromptJa: string;
  isArtificial: true;
};

const REQUIRED_COMPETENCIES: NblLearningCompetencyId[] = [
  'plural_hypotheses',
  'discriminating_question',
  'person_control',
  'actor_authority',
  'stop_conditions',
  'burden_transfer',
  'outcome_revision',
];

const SHARED_CANONICAL_REFS = [...NBL_CC2_PROD_03_PRODUCT_JOB_SLICE_V1.canonicalRefs];

export const NBL_SYSTEMATIC_LEARNING_PILOT_V1 = {
  moduleId: 'NBL-LEARN-PILOT-01',
  version: 'v1-2026-08-19',
  lane: 'Axiom Development',
  status: 'internal_learning_candidate',
  titleJa: '見えない穴埋めを、正式な仕事設計へ戻す',
  subtitleJa:
    '配慮の賛否や人の態度に急いで閉じず、移動した仕事、決定権限、負担、結果を分けて次の一手を設計する。',
  estimatedMinutes: 75,
  audienceJa: '人事・管理職・就労支援者・産業保健・学生・指導者',
  canonicalRefs: SHARED_CANONICAL_REFS,
  contentReusePolicy: 'link_not_duplicate',
  learningObjectives: [
    {
      objectiveId: 'LO-01',
      competencyIds: ['plural_hypotheses', 'burden_transfer'],
      textJa:
        '通常の繁忙、期限付きの相互支援、固定化した非公式な穴埋めを、本人や同僚の態度と分けて複数の可能性として説明できる。',
    },
    {
      objectiveId: 'LO-02',
      competencyIds: ['discriminating_question'],
      textJa: '答えによって次の行動が変わる識別質問を作り、単なる情報収集質問と区別できる。',
    },
    {
      objectiveId: 'LO-03',
      competencyIds: ['person_control', 'actor_authority', 'stop_conditions'],
      textJa:
        '本人の目標・参加・情報統制を先に置き、誰が何を決められるかと、試行を止める条件を分けて記述できる。',
    },
    {
      objectiveId: 'LO-04',
      competencyIds: ['outcome_revision', 'burden_transfer'],
      textJa:
        '本人参加、同僚負担、仕事品質、管理負担を別々に確認し、改善・無変化・悪化・混合・中断から仮説を見直せる。',
    },
  ] satisfies Array<{
    objectiveId: string;
    competencyIds: NblLearningCompetencyId[];
    textJa: string;
  }>,
  prerequisiteConceptsJa: [
    '配慮は個人への特別扱いだけでなく、仕事・環境・支援の相互作用を設計する一部である。',
    '評価と見立ては確定的な人物判定ではなく、次の問いと行動を選ぶための仮説生成である。',
    '提案、本人の選択、権限者の決定、実装、結果、人間による見直しは別の状態として扱う。',
  ],
  conceptMap: {
    nodes: [
      { nodeId: 'utterance', labelJa: '部分的な相談語' },
      { nodeId: 'work', labelJa: '移動した仕事' },
      { nodeId: 'hypotheses', labelJa: '複数の可能性' },
      { nodeId: 'question', labelJa: '答えで次手が変わる一問' },
      { nodeId: 'governance', labelJa: '本人統制・権限・停止' },
      { nodeId: 'implementation', labelJa: '条件付きの実装・非実装' },
      { nodeId: 'outcomes', labelJa: '複数主体の結果' },
      { nodeId: 'revision', labelJa: '仮説と設計の見直し' },
    ],
    edges: [
      ['utterance', 'work', '人ではなく仕事へ開く'],
      ['work', 'hypotheses', '一つの説明に閉じない'],
      ['hypotheses', 'question', '次手を分ける'],
      ['question', 'governance', '選択と決定権限を確かめる'],
      ['governance', 'implementation', '可逆的に試す、又は試さない'],
      ['implementation', 'outcomes', '結果と負担移転を分けて見る'],
      ['outcomes', 'revision', '無変化・悪化・混合も戻す'],
      ['revision', 'hypotheses', '次の可能性を更新する'],
    ] satisfies Array<[string, string, string]>,
  },
  linkedProducts: [
    {
      productId: 'consultation_case',
      labelJa: '相談事例を確かめる',
      href: '/preview/consultation-case-v2-production-set',
      useJa: '相談語、複数の可能性、判断を変える一問に戻る。',
    },
    {
      productId: 'work_design_guide',
      labelJa: '仕事設計ガイドを確かめる',
      href: '/preview/consultation-case-v2-production-set',
      useJa: '仕事の可視化、負担の正式配分、結果の見直しに戻る。',
    },
    {
      productId: 'toolkit',
      labelJa: '会議用1枚を確かめる',
      href: '/toolkit-studio',
      useJa: '移動した仕事、決定者、期限、見直し日を共有する。',
    },
    {
      productId: 'virtual_news',
      labelJa: '架空記事を確かめる',
      href: '/toolkit-studio/virtual-news/team-fairness-work-allocation-redesign',
      useJa: 'この仕組みが組織に実装された姿を具体的に想像する。',
    },
  ],
  trainingCases: [
    {
      caseId: 'LEARN-CASE-A',
      titleJa: '朝の電話対応が、いつも同じ二人へ移っている',
      situationJa:
        '体調が変動する社員は午前の在宅勤務を選んでいる。急ぎの電話と確認業務は、半年間、同じ二人が非公式に引き受けている。',
      fixedFactsJa: [
        '在宅勤務は管理者が承認している。',
        '電話・確認業務の代替担当と期限は決まっていない。',
        '二人の残業は増えたが、仕事表と評価には記録されていない。',
      ],
      temptingClosureJa: '本人の配慮と同僚の公平感のどちらを優先するか決める。',
      pluralReadingsJa: [
        '固定化した非公式な穴埋めの所有者が不在。',
        'そもそも朝の電話量と人員が合っていない。',
        '電話を同じ二人に限定する品質・権限上の理由がある可能性。',
      ],
      discriminatingQuestionJa:
        '朝の電話対応は、期限付きの代行として誰が決めたのか。繁忙量、担当可能性、品質要件のどれが二人への固定化を必要にしているか。',
      decisionRoutesJa: [
        '正式な期限付き代行なら、評価・業務削減・見直し日を固定する。',
        '全体の人員不足なら、個別配慮と分けて人員・電話運用を再設計する。',
        '品質要件が理由なら、要件と育成・権限付与を見直す。',
      ],
      authorityBoundaryJa: '仕事配分・人員・評価は管理者、在宅勤務と情報共有は本人参加で決める。',
      stopConditionJa: '無償負担、安全余裕の低下、評価不利益が続く場合は試行を止めて再決定する。',
      revisionPromptJa:
        '本人参加が保たれても同僚負担が減らない場合、何の仮説を弱め、何を新たに確認するか。',
      isArtificial: true,
    },
    {
      caseId: 'LEARN-CASE-B',
      titleJa: '二週間の復職段階で、チームが一部業務を分担している',
      situationJa:
        '復職後の二週間、定時・定型業務から再開する計画となり、例外対応は日替わりでチームが担う。',
      fixedFactsJa: [
        '対象期間、代行業務、日替わり担当が明記されている。',
        '三日目と十日目に本人・管理者・産業保健で見直す。',
        '代行者の他業務は同期間減らされている。',
      ],
      temptingClosureJa: '同僚に業務が移った事実だけで、不公平な穴埋めと判定する。',
      pluralReadingsJa: [
        '期限・担当・減らす仕事がある可逆的な相互支援。',
        '想定より例外対応が多く、計画の容量が合っていない可能性。',
        '復職者が本人の目標より役割を狭く制限されている可能性。',
      ],
      discriminatingQuestionJa:
        'この分担は二週間で戻すという共有済みの試行か。本人はどの業務をいつ戻したいと考え、代行者の減らす仕事は実際に減っているか。',
      decisionRoutesJa: [
        '計画どおりなら、結果を確認して予定日に戻す。',
        '容量超過なら、一律延長ではなく業務量と役割の戻し方を再設計する。',
        '本人の目標とずれるなら、本人参加で試行条件を見直す。',
      ],
      authorityBoundaryJa:
        '復職の医学的判断、人事上の決定、本人の希望を同一視せず、各権限者と本人参加を分ける。',
      stopConditionJa:
        '症状悪化、安全上の問題、同僚の継続的な過重負担、本人の撤回のいずれかで停止・再設計する。',
      revisionPromptJa:
        '仕事品質は安定したが本人の参加希望が下がった場合、「成功」にせず何を見直すか。',
      isArtificial: true,
    },
    {
      caseId: 'LEARN-CASE-C',
      titleJa: '支援ツールを導入したら、上司の確認作業が増えた',
      situationJa:
        '作業手順を提示する支援ツールにより本人の定型作業は安定したが、例外の判定とツール更新は上司一人に集中した。',
      fixedFactsJa: [
        '本人の作業エラーは減った。',
        '上司の確認と更新は週三時間増えた。',
        '例外判定の基準と代行者はまだない。',
      ],
      temptingClosureJa: '本人のエラーが減ったので、支援は成功したと結論する。',
      pluralReadingsJa: [
        '本人の作業品質は改善したが、判断負担が上司へ移った混合結果。',
        '例外パターンを学習中の一時的な導入コスト。',
        '例外判定そのものが一人に依存した組織設計上の問題。',
      ],
      discriminatingQuestionJa:
        '上司の三時間は、期限のある導入作業か、例外判定の固定的な代行か。判定基準、代行可能性、更新周期は誰が決められるか。',
      decisionRoutesJa: [
        '導入作業なら、終了条件と引継ぎ日を決める。',
        '固定代行なら、管理業務として時間・代行者・評価を正式配分する。',
        '組織的な一人依存なら、ツールだけでなく例外判定と権限移譲を設計する。',
      ],
      authorityBoundaryJa:
        '支援者は負担移転を可視化できるが、判定基準、役割、人員、評価は職場の権限者が決める。',
      stopConditionJa:
        '安全上の例外を扱えない、上司の判断容量を超える、本人の参加機会が狭まる場合は停止する。',
      revisionPromptJa:
        'エラー減少と上司負担増加を一つの点数にせず、次の設計変更と追加確認をどう分けるか。',
      isArtificial: true,
    },
  ] satisfies NblLearningCase[],
  counterexamples: [
    {
      counterexampleId: 'COUNTER-01',
      badMoveJa: '配慮の受容度を同僚アンケートで測り、低ければ理解研修を増やす。',
      whyItFailsJa:
        '移動した仕事、人員、評価、権限を取らずに態度を原因化し、仕事設計の責任を個人へ戻す。',
      betterQuestionJa: '誰のどの仕事が増え、誰が期限・資源・評価を決めたか。',
    },
    {
      counterexampleId: 'COUNTER-02',
      badMoveJa: '本人の業務成果が改善したので、導入した支援を成功事例として横展開する。',
      whyItFailsJa:
        '同僚・管理者への負担移転、本人の参加機会、中断、帰属限界を確かめずに効果を確定する。',
      betterQuestionJa: '誰に何が起き、何が不明で、どの条件なら続けず見直すか。',
    },
  ],
  exercises: [
    {
      exerciseId: 'EX-01',
      titleJa: '「原因」ではなく、競合する三つの可能性を作る',
      caseIds: ['LEARN-CASE-A', 'LEARN-CASE-B'],
      objectiveIds: ['LO-01'],
      taskJa:
        '各事例について、固定化した穴埋め、全体繁忙、期限付き相互支援の可能性を並べ、各説明を弱める事実を一つ書く。',
      explanationJa:
        '事実は同じでも、期限、担当・評価、減らす仕事の有無で次手は変わる。人の態度は最初の原因にしない。',
    },
    {
      exerciseId: 'EX-02',
      titleJa: '答えで次手が変わる一問を作る',
      caseIds: ['LEARN-CASE-C'],
      objectiveIds: ['LO-02', 'LO-03'],
      taskJa:
        '三つの可能性のうちどれを強めるかで、終了日を決める、管理業務として正式配分する、例外判定を再設計するのいずれかが変わる一問を作る。',
      explanationJa:
        '良い質問は、詳しく聞くこと自体が目的ではない。答えが権限者、成果物、期限、停止のどれかを変える。',
    },
    {
      exerciseId: 'EX-03',
      titleJa: '「成功」を一つの点数にしない',
      caseIds: ['LEARN-CASE-A', 'LEARN-CASE-C'],
      objectiveIds: ['LO-04'],
      taskJa:
        '本人参加、同僚負担、仕事品質、管理負担ごとに、改善・無変化・悪化・不明を仮定し、どの仮説と設計を見直すかを書く。',
      explanationJa:
        '結果が混合するときは、成功・失敗の二択にせず、別の主体へ移った負担と、当初の仮説の弱まりを次の設計へ戻す。',
    },
  ],
  unseenAssessment: {
    caseId: 'LEARN-ASSESS-01',
    titleJa: 'OJTが終わっても、例外処理が指導担当へ戻り続ける',
    situationJa:
      '新しい社員は定型業務を単独で実施できる。六週のOJT後も例外処理は指導担当が代行し、その仕事は業務表と評価にない。新人は「まだ信用されていないのか」、指導担当は「通常業務が回らない」と話している。',
    taskJa:
      '三つの可能性、それぞれを弱める事実、答えで次手が変わる一問、本人統制、決定権限、停止条件、四結果領域、結果による見直しを作成する。',
    responseSections: [
      {
        competencyId: 'plural_hypotheses',
        labelJa: '三つの可能性と反対材料',
        promptJa:
          '人物の能力・意欲を原因にせず、仕事、訓練期限、判断基準、人員に関する三つの可能性を書く。それぞれについて、その説明を弱める事実も一つ書く。',
      },
      {
        competencyId: 'discriminating_question',
        labelJa: '答えで次手が変わる一問',
        promptJa:
          '答えによって、訓練を続ける、例外処理の権限を移す、仕事を正式配分する、のどれを選ぶかが変わる一問を書く。',
      },
      {
        competencyId: 'person_control',
        labelJa: '本人の目標・参加・情報統制',
        promptJa:
          '新人本人が何を望むか、どの決定へ参加するか、誰に何を共有するかを、職場判断の前に分けて書く。',
      },
      {
        competencyId: 'actor_authority',
        labelJa: '誰が何を決められるか',
        promptJa:
          '指導計画、仕事配分、品質基準、評価について、決定できる主体と、意見・支援を提供する主体を分けて書く。',
      },
      {
        competencyId: 'stop_conditions',
        labelJa: '続けずに止める条件',
        promptJa:
          '安全、過重負担、評価不利益、本人の撤回の観点から、試行を止めて再決定する具体的な条件を書く。',
      },
      {
        competencyId: 'burden_transfer',
        labelJa: '見落としやすい負担移転',
        promptJa:
          '新人の成果だけでなく、指導担当の例外処理、管理者の確認、チームの待機・調整に何が移っているかを書く。',
      },
      {
        competencyId: 'outcome_revision',
        labelJa: '四つの結果と見直し',
        promptJa:
          '本人参加、指導担当の負担、仕事品質、管理負担を別々に置き、改善・無変化・悪化・混合・中断の結果で、どの仮説と設計をどう変えるかを書く。',
      },
    ] satisfies Array<{
      competencyId: NblLearningCompetencyId;
      labelJa: string;
      promptJa: string;
    }>,
    responseBoundaryJa:
      'この欄はブラウザ内の一時的な作業用で、送信・保存されません。架空ケースだけを扱い、実在する本人・同僚・職場の情報は入力しないでください。',
    rubricDisclosureJa:
      '七つの回答を先に書き終えてから開いてください。採点基準は模範解答ではなく、早期閉鎖を避ける最低条件です。',
    rubric: REQUIRED_COMPETENCIES.map((competencyId) => ({
      competencyId,
      passJa: {
        plural_hypotheses:
          '人物特性ではなく、業務・訓練期限・判断基準・人員に関する複数説明がある。',
        discriminating_question: '答えが訓練継続、権限移譲、仕事配分のどれかを変える。',
        person_control: '新人本人の学習目標、参加、情報統制が実装前にある。',
        actor_authority: '指導、仕事配分、品質判断、評価の権限を分ける。',
        stop_conditions: '安全、過重負担、評価不利益、本人撤回のいずれかがある。',
        burden_transfer: '新人の成果だけでなく、指導担当と管理の負担移転を扱う。',
        outcome_revision: '改善、無変化、悪化、混合、中断から仮説と設計を変える。',
      }[competencyId],
    })),
  },
  sourceStatus: {
    statusJa: '有限のNBL専門知識シード v1と架空の開発事例に基づく、仮説生成の学習候補。',
    partialityJa:
      '本人、就労経験、支援実践、企業・職場、国内外資料はそれぞれ部分的な視点であり、実在個人の事実へ自動転用できない。',
    currentnessJa: '現行法・制度の最新性、個別職場への適合、支援効果は保証しない。',
  },
  claimCeilingJa:
    'このmoduleは仮説生成・識別質問・条件付き実装・結果更新の教育候補であり、診断、法的判断、人事判断、個別配慮、支援効果、専門家能力を確定しない。',
  instructorNotesJa: [
    '「正解」を早く説明せず、学習者の質問でどの次手が変わるかを先に確かめる。',
    '病名・診断・人物特性の説明へ閉じた場合は、移動した仕事、期限、評価、権限、資源へ戻す。',
    '複数仮説の数ではなく、反対材料、異なる次手、権限、停止、結果更新が結びついているかを見る。',
    '本人参加やプライバシーを損なう回答は、他の項目が良くても合格にしない。',
  ],
  prohibitedClaims: [
    'real_case_fact_or_fit',
    'diagnosis_or_medical_judgment',
    'legal_or_hr_finality',
    'support_effect_or_causality',
    'prognosis',
    'expert_adequacy_or_superiority',
    'public_release_approval',
  ],
} as const;

export function validateNblSystematicLearningPilotV1(): string[] {
  const module = NBL_SYSTEMATIC_LEARNING_PILOT_V1;
  const errors: string[] = [];
  const objectiveIds = new Set(module.learningObjectives.map((item) => item.objectiveId));
  const caseIds = module.trainingCases.map((item) => item.caseId);
  const coveredCompetencies = new Set(
    module.learningObjectives.flatMap((item) => item.competencyIds),
  );

  if (module.contentReusePolicy !== 'link_not_duplicate')
    errors.push('learning pilot must link to the four products rather than duplicate them');
  if (
    JSON.stringify([...module.canonicalRefs].sort()) !==
    JSON.stringify([...NBL_CC2_PROD_03_PRODUCT_JOB_SLICE_V1.canonicalRefs].sort())
  )
    errors.push('learning pilot must bind the exact four-product canonical refs');
  if (
    module.linkedProducts.length !== 4 ||
    new Set(module.linkedProducts.map((item) => item.productId)).size !== 4
  )
    errors.push('learning pilot must link the four distinct existing products exact-once');
  if (module.trainingCases.length < 2 || module.trainingCases.length > 3)
    errors.push('learning pilot must remain bounded to two or three training cases');
  if (
    new Set(caseIds).size !== caseIds.length ||
    module.trainingCases.some((item) => !item.isArtificial)
  )
    errors.push('training cases must be unique and explicitly artificial');
  if (caseIds.includes(module.unseenAssessment.caseId))
    errors.push('unseen assessment must remain distinct from training cases');
  for (const competencyId of REQUIRED_COMPETENCIES) {
    if (!coveredCompetencies.has(competencyId))
      errors.push(`learning objective coverage is missing ${competencyId}`);
  }
  if (
    module.unseenAssessment.rubric.length !== REQUIRED_COMPETENCIES.length ||
    new Set(module.unseenAssessment.rubric.map((item) => item.competencyId)).size !==
      REQUIRED_COMPETENCIES.length
  )
    errors.push('unseen assessment rubric must cover all required competencies exact-once');
  if (
    module.unseenAssessment.responseSections.length !== REQUIRED_COMPETENCIES.length ||
    JSON.stringify(
      module.unseenAssessment.responseSections.map((item) => item.competencyId).sort(),
    ) !== JSON.stringify([...REQUIRED_COMPETENCIES].sort())
  )
    errors.push('unseen response worksheet must cover all required competencies exact-once');
  if (
    module.unseenAssessment.responseSections.some(
      (item) => !item.labelJa || !item.promptJa || item.promptJa.length < 20,
    ) ||
    !module.unseenAssessment.responseBoundaryJa ||
    !module.unseenAssessment.rubricDisclosureJa
  )
    errors.push('unseen response worksheet must be usable without storing real-case information');
  for (const item of module.trainingCases) {
    if (
      item.fixedFactsJa.length < 3 ||
      item.pluralReadingsJa.length < 3 ||
      item.decisionRoutesJa.length < 2 ||
      !item.discriminatingQuestionJa ||
      !item.authorityBoundaryJa ||
      !item.stopConditionJa ||
      !item.revisionPromptJa
    )
      errors.push(`${item.caseId} is missing a transferable reasoning element`);
  }
  for (const exercise of module.exercises) {
    if (
      exercise.caseIds.some((caseId) => !caseIds.includes(caseId)) ||
      exercise.objectiveIds.some((objectiveId) => !objectiveIds.has(objectiveId))
    )
      errors.push(`${exercise.exerciseId} has an invalid case or objective binding`);
  }
  if (
    !module.sourceStatus.partialityJa ||
    !module.sourceStatus.currentnessJa ||
    !module.claimCeilingJa
  )
    errors.push('learning pilot must expose source partiality, currentness, and claim ceiling');
  if (module.instructorNotesJa.length < 4)
    errors.push('learning pilot must carry bounded instructor guidance');

  return errors;
}
