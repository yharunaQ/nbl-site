import type {
  FchmaCorridorEvidenceRef,
  FchmaRefoundationCorridor,
} from '@/lib/fchma/domain/knowledgeRefoundation';

const WORKPLACE_CONTEXT_READING_SOURCE =
  'references/derived/scima-fchma/stage1-production-v0-2026-05-18/stage1-production-ft-codex-03-supporter-workplace-nivr-workshop-context-reading-v0-2026-05-23-results.jsonl';

type WorksiteEvidenceInput = Omit<
  FchmaCorridorEvidenceRef,
  | 'sourceActor'
  | 'evidenceSurface'
  | 'sourceArtifact'
  | 'sourceTextExported'
  | 'reviewState'
  | 'promotionState'
>;

function workplaceEvidence(input: WorksiteEvidenceInput): FchmaCorridorEvidenceRef {
  return {
    ...input,
    sourceActor: 'workplace',
    evidenceSurface: 'direct_redacted_context_reading',
    sourceArtifact: WORKPLACE_CONTEXT_READING_SOURCE,
    sourceTextExported: false,
    reviewState: 'unreviewed_context_reading',
    promotionState: 'not_promoted',
  };
}

export const WORKSITE_REFOUNDATION_CORRIDOR: FchmaRefoundationCorridor = {
  corridorId: 'refoundation_worksite_information_safety_v0',
  titleJa: '職場接触点 × 情報 × 安全 回廊',
  questionJa:
    '職場が語る「難しさ」は、変更不能な制約なのか、仕事・情報・人員・相談経路が未分解なために生じる不確実性なのか。',
  currentAuthority: 'evidence_corridor_reconstruction',
  icfPrimaryFrame: true,
  icdRole: 'indexing_or_condition_window_only',
  evidence: [
    workplaceEvidence({
      evidenceId: 'ev_ws_wpl01',
      recordId: 'WPL-01',
      datasetId: 'nanbyo_workplace_2022_2023',
      sourceRecordRefs: ['0276', '0266', '0453', '0086', '0017', '0070', '0064'],
      selectionRole: 'boundary',
      contextBranch: 'condition-window-diversity-and-individual-response',
      relationClosure: 'closed',
      interactionReadingJa:
        '職場側の「多様で分からない」は、病名別対応ではなく、健康時間、接触点、共有情報、生活条件を個別に分解する必要を示す。',
      counterReadingJa:
        '分からないという語りを、直ちに職場の回避・無理解、または実際の受入不能と決められない。',
      missingContextJa: [
        '実際の職務接触点',
        '本人が希望する共有範囲',
        '過去の受入経験',
        '支援窓口の有無',
      ],
    }),
    workplaceEvidence({
      evidenceId: 'ev_ws_wpl02',
      recordId: 'WPL-02',
      datasetId: 'nanbyo_workplace_2022_2023',
      sourceRecordRefs: ['0091', '0661', '0580', '0547'],
      selectionRole: 'representative',
      contextBranch: 'fluctuation-consultation-and-redesign-line',
      relationClosure: 'closed',
      interactionReadingJa:
        '変動や進行の意味は、それ自体よりも、本人、医療、家族、職場、支援者を結ぶ相談線と再設計時点によって変わる。',
      counterReadingJa: '将来変化を、現在の職務不能や配慮困難へ直結してはならない。',
      missingContextJa: ['再設計の責任者', '医療情報の共有可能範囲', '本人同意', '職場内相談先'],
    }),
    workplaceEvidence({
      evidenceId: 'ev_ws_wpl03',
      recordId: 'WPL-03',
      datasetId: 'nanbyo_workplace_2022_2023',
      sourceRecordRefs: ['0244', '0280', '0358', '0631'],
      selectionRole: 'representative',
      contextBranch: 'task-safety-staffing-contact-decomposition',
      relationClosure: 'closed',
      interactionReadingJa:
        '小規模職場、現場作業、安全、顧客対応、人員余力は、抽象的な柔軟性ではなく具体的な仕事接触点として分解する必要がある。',
      counterReadingJa:
        '配慮困難を企業姿勢だけで説明せず、職務接触点と代替可能性の問題として検討する。',
      missingContextJa: [
        '代替可能な職務単位',
        '安全上必須の接触点',
        '欠勤時の人員設計',
        '賃金への影響',
      ],
    }),
    workplaceEvidence({
      evidenceId: 'ev_ws_wpl04',
      recordId: 'WPL-04',
      datasetId: 'nanbyo_workplace_2022_2023',
      sourceRecordRefs: ['0070', '0064', '0191'],
      selectionRole: 'boundary',
      contextBranch: 'formal-system-signaling-and-operability-gap',
      relationClosure: 'partial',
      interactionReadingJa:
        '柔軟な制度が存在しても、求人で伝わらず、申請しにくく、現場で使えなければ入口と参加の自由度は開かない。',
      counterReadingJa: '制度保有を、実装可能性や配慮成立の証拠にしてはならない。',
      missingContextJa: [
        '求人情報での表示',
        '応募者が知る経路',
        '利用申請の心理的安全',
        '現場の運用余力',
      ],
    }),
    workplaceEvidence({
      evidenceId: 'ev_ws_wpl05',
      recordId: 'WPL-05',
      datasetId: 'nanbyo_workplace_2022_2023',
      sourceRecordRefs: ['0453', '0661', '0741'],
      selectionRole: 'do_not_strengthen',
      contextBranch: 'livelihood-leave-wage-reduction-sequence',
      relationClosure: 'closed',
      interactionReadingJa:
        '休職、短時間化、賃金低下、医療費、生活不安は、仕事接触点よりも働く自由と休む自由の順序を前景化する。',
      counterReadingJa:
        '職場調整の回廊へ吸収すると、生活保障が調整選択を制約する独立機序を落とす。',
      missingContextJa: ['当時の制度条件', '収入低下の幅', '治療継続条件', '復帰時の職務再設計'],
    }),
    workplaceEvidence({
      evidenceId: 'ev_ws_wpl06',
      recordId: 'WPL-06',
      datasetId: 'nanbyo_workplace_2022_2023',
      sourceRecordRefs: ['0086', '0091', '0580'],
      selectionRole: 'representative',
      contextBranch: 'information-privacy-observation-governance',
      relationClosure: 'closed',
      interactionReadingJa:
        '本人説明、職場観察、プライバシー、必要な変更のずれは、情報量ではなく、安全な確認方法と再設計責任の問題である。',
      counterReadingJa:
        '本人の説明不足か企業不信かという二者択一では、情報の目的・範囲・更新経路を落とす。',
      missingContextJa: ['同意された共有範囲', '医療情報の翻訳者', '職場観察の扱い', '本人の希望'],
    }),
    workplaceEvidence({
      evidenceId: 'ev_ws_wpl07',
      recordId: 'WPL-07',
      datasetId: 'nanbyo_workplace_2022_2023',
      sourceRecordRefs: ['0276', '0266', '0547'],
      selectionRole: 'boundary',
      contextBranch: 'future-change-career-redesign-mediation',
      relationClosure: 'closed',
      interactionReadingJa:
        '将来変化を扱うには、本人を傷つけずに役割、評価、負荷、異動を話し直せる仲介線が必要になる。',
      counterReadingJa:
        '将来不安を採用抑制や能力低下予測へ変換せず、会話条件と再設計責任を先に問う。',
      missingContextJa: [
        '本人が望む将来会話',
        '評価制度との接続',
        '職務変更時の納得形成',
        '外部仲介者の有無',
      ],
    }),
    workplaceEvidence({
      evidenceId: 'ev_ws_wpl08',
      recordId: 'WPL-08',
      datasetId: 'nanbyo_workplace_2022_2023',
      sourceRecordRefs: ['0741', '0358', '0631'],
      selectionRole: 'counterexample',
      contextBranch: 'open-state-coordinated-redesign-contrast',
      relationClosure: 'partial',
      interactionReadingJa:
        '上司面談、負荷調整、異動、医療・家族との相談、教育が接続すると、職場は固定制約でなく再設計面になり得る。',
      counterReadingJa:
        '好事例や企業善意を効果証明にせず、何が接続すると自由度が開くかの対照に限定する。',
      missingContextJa: ['支援前後の変化', '本人の評価', '職場負担の分配', '継続期間'],
    }),
    workplaceEvidence({
      evidenceId: 'ev_ws_wpl09',
      recordId: 'WPL-09',
      datasetId: 'nanbyo_workplace_2022_2023',
      sourceRecordRefs: ['0017', '0070', '0191'],
      selectionRole: 'boundary',
      contextBranch: 'no-experience-imagined-difficulty-boundary',
      relationClosure: 'boundary',
      interactionReadingJa:
        '雇用経験のない職場の想定困難は、実際の困難ではなく、入口前情報、相談機会、職務分解の不足を示す可能性がある。',
      counterReadingJa:
        '想定上の不安を受入不能と確定せず、同時に偏見とだけ決めず、実接触で検査する必要がある。',
      missingContextJa: ['実際に接触した職務条件', '相談機会', '求人前情報', '受入経験後の変化'],
    }),
  ],
  mechanismBranches: [
    {
      branchId: 'branch_contact_decomposition',
      titleJa: '仕事接触点の分解可能性',
      workingMechanismJa:
        '「安全」「人員不足」「現場作業」という総称を、必須作業、例外処理、顧客接点、代替要員、回復可能性へ分解できるほど、変更可能性と停止条件が見える。',
      evidenceIds: ['ev_ws_wpl03'],
      disconfirmingPressureJa:
        '分解後も不可逆な重大危険、代替不能な本質的作業、回復不能な失敗が残るなら、通常の試行調整は止める必要がある。',
      discriminatingQuestionJa:
        '「安全上難しい」のうち、どの作業の、どの失敗が、誰にも回復できず、代替不能なのですか。',
      currentState: 'seed_branch_not_canonical',
    },
    {
      branchId: 'branch_information_governance',
      titleJa: '情報量ではなく確認・更新の統治',
      workingMechanismJa:
        '共有量を増やすより、同意、目的、観察の扱い、翻訳者、更新時点、再設計責任を決めることが職場の判断可能性を変える。',
      evidenceIds: ['ev_ws_wpl02', 'ev_ws_wpl06', 'ev_ws_wpl07'],
      disconfirmingPressureJa:
        '情報統治を整えても職務条件が変わらない場合、権限、人員、評価、差別的運用など別機序が主要かもしれない。',
      discriminatingQuestionJa:
        '新しい情報が入ったとき、誰が何を変更でき、変更しない判断を誰が説明しますか。',
      currentState: 'seed_branch_not_canonical',
    },
    {
      branchId: 'branch_formal_system_operability',
      titleJa: '制度の存在と運用可能性の断層',
      workingMechanismJa:
        '制度は、応募者に見え、申請しても不利益がなく、現場が実行でき、評価へ同期されて初めて参加条件になる。',
      evidenceIds: ['ev_ws_wpl04'],
      disconfirmingPressureJa:
        '利用率が低くても必要性が低いとは限らず、周知不足、申請負担、評価不安、現場権限不足を区別する必要がある。',
      discriminatingQuestionJa:
        '制度を知ってから実際に使えるまでに、どの段階で誰が断念していますか。',
      currentState: 'seed_branch_not_canonical',
    },
    {
      branchId: 'branch_uncertainty_without_contact',
      titleJa: '実接触のない不確実性',
      workingMechanismJa:
        '経験や具体的職務情報がないと、個別差は「分からなさ」として現れ、想定上の困難が受入判断を先取りする。',
      evidenceIds: ['ev_ws_wpl01', 'ev_ws_wpl09'],
      disconfirmingPressureJa:
        '情報提供や短い接触だけで安全性を推定してはならず、低頻度高損失リスクには別の停止基準が要る。',
      discriminatingQuestionJa:
        '現在の懸念は、実際に観察した事実、未経験ゆえの想定、低頻度重大リスクのどれですか。',
      currentState: 'seed_branch_not_canonical',
    },
    {
      branchId: 'branch_open_state_coordination',
      titleJa: '開いた再設計状態の成立条件',
      workingMechanismJa:
        '面談、負荷調整、異動、外部相談、教育が単に存在するのでなく、変化後に再接続できると職場は固定的制約から更新可能な設計面へ変わる。',
      evidenceIds: ['ev_ws_wpl08'],
      disconfirmingPressureJa:
        '良い実践の記述は、本人評価、継続期間、負担分配、失敗例がなければ効果機序を証明しない。',
      discriminatingQuestionJa: '最初の調整が外れた後、誰がどこへ戻り、何を変更できましたか。',
      currentState: 'seed_branch_not_canonical',
    },
  ],
  promotionGates: [
    {
      gateId: 'gate_workplace_context_trace',
      labelJa: '職場側の匿名化文脈へ戻れる',
      state: 'met_for_seed',
      evidenceJa: '9枚すべてが、難病職場調査の選定された匿名化自由記述のrecord参照を保持する。',
      requiredNextJa:
        '再読解時にrecord単位の匿名化文脈と構造化回答を確認し、カード化による圧縮差を保存する。',
    },
    {
      gateId: 'gate_workplace_boundary_counter',
      labelJa: '境界・開状態・回廊外を含む',
      state: 'met_for_seed',
      evidenceJa: '代表3、境界4、開状態の反証対照1、生活保障へ戻す強化禁止1を分離した。',
      requiredNextJa: '重大安全リスクと単なる未分解懸念を分ける反例を追加確認する。',
    },
    {
      gateId: 'gate_workplace_dataset_independence',
      labelJa: '別の職場データで再現を試す',
      state: 'missing',
      evidenceJa:
        '9枚は同一の難病職場調査から導出され、web_raw0324複製面は独立カウントしていない。',
      requiredNextJa:
        '2001年B票を歴史差付き反証窓として使い、現行調査の分類を答えとして与えず再構築する。',
    },
    {
      gateId: 'gate_worker_contrast',
      labelJa: '同じ仕事に対する本人側対照',
      state: 'missing',
      evidenceJa:
        '職場側の不安・観察・制度認識だけでは、本人が経験する負荷、意味、不利益を確定できない。',
      requiredNextJa:
        'linked B/Cのような同一仕事の視点差を、時代差とlinkage QAを保持して検査する。',
    },
    {
      gateId: 'gate_worksite_outcomes',
      labelJa: '調整後の安全・参加・負担結果',
      state: 'missing',
      evidenceJa:
        '変更の実施忠実度、事故・near miss、参加、本人評価、同僚負担、長期継続が接続されていない。',
      requiredNextJa:
        '有効・無効・悪化・回復不能・副作用を含むoutcome evidenceを別レイヤで接続する。',
    },
    {
      gateId: 'gate_worksite_human_promotion',
      labelJa: '職場実務と権利の両面レビュー',
      state: 'blocked',
      evidenceJa: '職場の実装可能性と本人の権利・参加を同時に監査する人間レビューは未実施。',
      requiredNextJa: '上流ゲート後に、keep / revise / split / merge / retireを判断する。',
    },
  ],
  boundedConclusionJa:
    '職場側の「難しさ」は一枚岩ではなく、仕事接触点の未分解、情報更新の統治不足、制度の運用断層、実接触のない不確実性、再接続可能性という異なる機序に分けて検査する必要がある。',
  cannotYetSayJa: [
    '職場の懸念が妥当、安全上必須、偏見、差別のいずれかを確定できない。',
    '特定の制度、情報共有、配置変更が有効とは言えない。',
    'この5枝が職場接触点領域を十分に被覆するとは言えない。',
    '本人の能力、適性、就労可否、合理的配慮の十分性を判断できない。',
  ],
};

export const WORKSITE_REFOUNDATION_SEED_FREEZE = {
  freezeId: 'worksite_refoundation_seed_freeze_v0_2026_07_11',
  constructionInput: 'workplace_context_readings_only',
  respondentCorridorUsedAsExpectedAnswer: false,
  legacyAxiomUsedAsExpectedAnswer: false,
  currentAxiomComparisonPerformed: false,
  historical2001ComparisonPerformed: false,
  evidenceCount: WORKSITE_REFOUNDATION_CORRIDOR.evidence.length,
  mechanismBranchCount: WORKSITE_REFOUNDATION_CORRIDOR.mechanismBranches.length,
  authority: 'seed_frozen_for_later_comparison_not_canonical',
  knowledgePromoted: false,
} as const;

export function validateWorksiteRefoundationCorridor(): string[] {
  const errors: string[] = [];
  const evidenceIds = new Set(
    WORKSITE_REFOUNDATION_CORRIDOR.evidence.map((item) => item.evidenceId),
  );

  if (WORKSITE_REFOUNDATION_CORRIDOR.evidence.length !== 9) {
    errors.push('worksite_seed_must_keep_9_workplace_context_reading_cards');
  }
  if (WORKSITE_REFOUNDATION_CORRIDOR.mechanismBranches.length !== 5) {
    errors.push('worksite_seed_must_keep_5_independently_reconstructed_mechanism_branches');
  }
  if (WORKSITE_REFOUNDATION_CORRIDOR.evidence.some((item) => item.sourceActor !== 'workplace')) {
    errors.push('worksite_seed_must_use_workplace_actor_window_only');
  }
  for (const branch of WORKSITE_REFOUNDATION_CORRIDOR.mechanismBranches) {
    if (branch.evidenceIds.length === 0 || branch.evidenceIds.some((id) => !evidenceIds.has(id))) {
      errors.push(`worksite_branch_trace_invalid:${branch.branchId}`);
    }
  }
  if (
    !WORKSITE_REFOUNDATION_CORRIDOR.evidence.some((item) => item.selectionRole === 'counterexample')
  ) {
    errors.push('worksite_open_state_counterexample_required');
  }
  if (
    !WORKSITE_REFOUNDATION_CORRIDOR.evidence.some(
      (item) => item.selectionRole === 'do_not_strengthen',
    )
  ) {
    errors.push('worksite_do_not_strengthen_record_required');
  }
  if (
    WORKSITE_REFOUNDATION_SEED_FREEZE.respondentCorridorUsedAsExpectedAnswer ||
    WORKSITE_REFOUNDATION_SEED_FREEZE.legacyAxiomUsedAsExpectedAnswer ||
    WORKSITE_REFOUNDATION_SEED_FREEZE.currentAxiomComparisonPerformed ||
    WORKSITE_REFOUNDATION_SEED_FREEZE.historical2001ComparisonPerformed ||
    WORKSITE_REFOUNDATION_SEED_FREEZE.knowledgePromoted
  ) {
    errors.push('worksite_seed_must_freeze_before_cross_corridor_or_legacy_comparison');
  }
  return errors;
}
