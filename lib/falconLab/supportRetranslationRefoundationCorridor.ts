import type {
  FchmaCorridorEvidenceRef,
  FchmaRefoundationCorridor,
} from '@/lib/fchma/domain/knowledgeRefoundation';

const SUPPORTER_CONTEXT_READING_SOURCE =
  'references/derived/scima-fchma/stage1-production-v0-2026-05-18/stage1-production-ft-codex-03-supporter-workplace-nivr-workshop-context-reading-v0-2026-05-23-results.jsonl';

type SupportEvidenceInput = Omit<
  FchmaCorridorEvidenceRef,
  | 'sourceActor'
  | 'evidenceSurface'
  | 'sourceArtifact'
  | 'sourceTextExported'
  | 'reviewState'
  | 'promotionState'
>;

function supportEvidence(input: SupportEvidenceInput): FchmaCorridorEvidenceRef {
  return {
    ...input,
    sourceActor: 'supporter',
    evidenceSurface: 'derived_context_reading',
    sourceArtifact: SUPPORTER_CONTEXT_READING_SOURCE,
    sourceTextExported: false,
    reviewState: 'unreviewed_context_reading',
    promotionState: 'not_promoted',
  };
}

export const SUPPORT_RETRANSLATION_RESOLUTION_BOUNDARY = {
  level: 'low_to_middle_resolution_function_signals',
  unitJa: '個別問題状況の表現形ではなく、支援が担ったと記述される翻訳機能・切断点の信号',
  usableForJa: '翻訳責任、戻り回路、情報統治、接触様式、検出空白を探索すること',
  notUsableForJa:
    '障害と仕事の多様な問題状況の被覆率、個別支援の妥当性、支援機関の能力、有効性を推定すること',
  compressionRiskJa:
    '「連携」「本人中心」「継続支援」などの抽象語を、具体的な行為・責任・結果へ分解せず高次原理として扱うこと',
} as const;

export const SUPPORT_RETRANSLATION_REFOUNDATION_CORRIDOR: FchmaRefoundationCorridor = {
  corridorId: 'refoundation_support_retranslation_continuity_v0',
  titleJa: '支援再翻訳 × 継続接続 回廊',
  questionJa:
    '支援機関の存在や連携実施ではなく、誰が何を誰向けに翻訳し、変化や失敗の後にどこへ戻れると、支援が切れずに更新されるのか。',
  currentAuthority: 'evidence_corridor_reconstruction',
  icfPrimaryFrame: true,
  icdRole: 'indexing_or_condition_window_only',
  evidence: [
    supportEvidence({
      evidenceId: 'ev_support_spt01',
      recordId: 'SPT-01',
      datasetId: 'supporter_practice_nanbyo_and_toku18',
      sourceRecordRefs: [
        'nanbyo:selected:52,64,69,211,254,319,413,432,438,444,496,506,531',
        'toku18:selected:10012,10209,10329,10376,10511,10616,10846,10930,11282,11661,12084,12245,12555',
      ],
      selectionRole: 'representative',
      contextBranch: 'supporter-learning-to-retranslation-capacity',
      relationClosure: 'closed',
      interactionReadingJa:
        '支援者知識は情報保有ではなく、医療、制度、求人、職場、本人説明を相互翻訳する実践容量として現れる。',
      counterReadingJa:
        '研修、資格、マニュアルの保有だけでは、実際の翻訳容量や継続支援の質を説明できない。',
      missingContextJa: [
        '学習機会の実使用',
        '相談網の密度',
        '翻訳後の職場応答',
        '本人側の理解変化',
      ],
    }),
    supportEvidence({
      evidenceId: 'ev_support_spt02',
      recordId: 'SPT-02',
      datasetId: 'supporter_practice_nanbyo_and_toku18',
      sourceRecordRefs: ['nanbyo:selected:64,254,438,506', 'toku18:selected:12084,12555'],
      selectionRole: 'boundary',
      contextBranch: 'category-limbo-and-one-by-one-employer-translation',
      relationClosure: 'closed',
      interactionReadingJa:
        '制度カテゴリに収まりにくい状態では、入口支援、企業説明、生活保障、助成接続が一件ずつ再翻訳される。',
      counterReadingJa:
        'カテゴリ外であることを、本人の中途半端さ、支援対象外性、就労困難性の自然な結果として扱えない。',
      missingContextJa: [
        '企業側の制度理解',
        '当時利用可能な制度',
        '本人が望む開示範囲',
        '求人側の条件',
      ],
    }),
    supportEvidence({
      evidenceId: 'ev_support_spt03',
      recordId: 'SPT-03',
      datasetId: 'supporter_practice_nanbyo_and_toku18',
      sourceRecordRefs: ['nanbyo:selected:69,319,432,496', 'toku18:selected:10329,10511,11661'],
      selectionRole: 'representative',
      contextBranch: 'role-ambiguity-and-referral-without-assessment',
      relationClosure: 'closed',
      interactionReadingJa:
        '支援機関が存在しても、役割分担、評価責任、紹介後の戻り回路が曖昧なら支援は連続面にならない。',
      counterReadingJa: '紹介、会議、連携実施を、支援継続の成立や問題解決と読まない。',
      missingContextJa: [
        '紹介後のフィードバック',
        '評価主体',
        '本人への説明責任',
        '企業との再接続点',
      ],
    }),
    supportEvidence({
      evidenceId: 'ev_support_spt04',
      recordId: 'SPT-04',
      datasetId: 'supporter_practice_nanbyo_and_toku18',
      sourceRecordRefs: ['nanbyo:selected:211,413,444,531', 'toku18:selected:10012,11282'],
      selectionRole: 'boundary',
      contextBranch: 'safe-disclosure-escalation-boundary',
      relationClosure: 'closed',
      interactionReadingJa:
        '開示は有無ではなく、本人同意、職場理解、問題時の安全な相談先、生活上の不利益回避を同時に扱う境界である。',
      counterReadingJa:
        '開示推奨・非開示推奨の一方向判断では、情報参加と生活保障の相互作用を落とす。',
      missingContextJa: [
        '本人同意の粒度',
        '職場側の情報管理',
        '問題時の相談先',
        '不利益時の戻り回路',
      ],
    }),
    supportEvidence({
      evidenceId: 'ev_support_spt05',
      recordId: 'SPT-05',
      datasetId: 'supporter_practice_nanbyo',
      sourceRecordRefs: ['nanbyo:selected:64,432,506'],
      selectionRole: 'boundary',
      contextBranch: 'remote-contact-health-time-vs-assessment-depth',
      relationClosure: 'partial',
      interactionReadingJa:
        '遠隔や電話は健康時間負担を下げる一方、職務観察、関係形成、状況把握の厚みを薄くしうる。',
      counterReadingJa: '遠隔を万能なアクセシビリティ改善、対面を標準正解のどちらにも固定しない。',
      missingContextJa: ['遠隔後の評価精度', '代替観察手段', '本人負担の変化', '企業接触の有無'],
    }),
    supportEvidence({
      evidenceId: 'ev_support_spt06',
      recordId: 'SPT-06',
      datasetId: 'supporter_practice_toku18',
      sourceRecordRefs: [
        'toku18:selected:10209,10376,10511,10846,11661',
        'regional_variation_analysis',
      ],
      selectionRole: 'representative',
      contextBranch: 'regional-network-surface-and-coordination-semantics',
      relationClosure: 'closed',
      interactionReadingJa:
        '地域ネットワークは会議体ではなく、入口前準備、医療生活情報、企業接触、紹介後戻りをつなぐ翻訳面として読む。',
      counterReadingJa:
        '「チーム支援」という同じ語でも、共有内容、権限、責任、戻り方は地域・機関ごとに異なりうる。',
      missingContextJa: [
        '会議後の個別接続',
        '共有情報の範囲',
        '役割別の戻り回路',
        '地域外資源との接続',
      ],
    }),
    supportEvidence({
      evidenceId: 'ev_support_spt07',
      recordId: 'SPT-07',
      datasetId: 'supporter_practice_toku18',
      sourceRecordRefs: ['toku18:selected:10209,10376,10616,10930,12245'],
      selectionRole: 'counterexample',
      contextBranch: 'prework-practice-identity-stress-and-work-image',
      relationClosure: 'closed',
      interactionReadingJa:
        '就職前支援は準備不足補填だけでなく、生活リズム、ストレス、職場体験、自己理解、仕事像を組み直す参加過程として現れる。',
      counterReadingJa:
        '本人側の準備だけを厚くすると、仕事条件の変更、職場側翻訳、開始後の支援接続を見失う。',
      missingContextJa: [
        '体験後の職務条件変更',
        '本人の仕事像の変化',
        '職場側の受け止め',
        '開始後の接続',
      ],
    }),
    supportEvidence({
      evidenceId: 'ev_support_spt08',
      recordId: 'SPT-08',
      datasetId: 'supporter_practice_toku18_analysis_ready',
      sourceRecordRefs: ['toku18_deepdive_synthesis', 'support_effectiveness_catalog'],
      selectionRole: 'do_not_strengthen',
      contextBranch: 'organization-capacity-not-support-effectiveness',
      relationClosure: 'partial',
      interactionReadingJa:
        '組織目的、評価、財源、文化は、支援者が翻訳を続けられる制度的容量の仮説として読める。',
      counterReadingJa:
        '支援メニューと解決感の相関、組織属性、研修受講から、支援妥当性や効果を決めてはならない。',
      missingContextJa: ['支援前状態', '比較可能な支援後結果', '因果推論条件', '組織内評価と裁量'],
    }),
    supportEvidence({
      evidenceId: 'ev_support_spt09',
      recordId: 'SPT-09',
      datasetId: 'supporter_practice_toku18',
      sourceRecordRefs: ['toku18:selected:12084,12555'],
      selectionRole: 'boundary',
      contextBranch: 'no-complaint-no-need-detection-boundary',
      relationClosure: 'boundary',
      interactionReadingJa:
        '相談や苦情が見えない地域・機関では、需要不在ではなく、入口前の検出面が存在しない可能性を残す。',
      counterReadingJa: '相談件数の少なさを、ニーズの少なさ、支援不要、問題解決の証拠にできない。',
      missingContextJa: [
        '未相談者の入口',
        '紹介前の情報接点',
        '企業側の把握',
        '医療生活側の相談導線',
      ],
    }),
  ],
  mechanismBranches: [
    {
      branchId: 'branch_mutual_retranslation_capacity',
      titleJa: '相互翻訳容量',
      workingMechanismJa:
        '支援の機能は知識量より、本人の経験、医療情報、制度条件、求人・職務、職場判断を、相手ごとに意味を失わず翻訳し直す容量として現れる可能性がある。',
      evidenceIds: ['ev_support_spt01'],
      disconfirmingPressureJa:
        '翻訳と呼ばれていても、本人の意味を支援者の制度語へ置換するだけ、または企業説明を本人の適応責任へ戻すだけかもしれない。',
      discriminatingQuestionJa: '誰のどの意味が、誰向けのどの言葉へ変わり、何が失われましたか。',
      currentState: 'seed_branch_not_canonical',
    },
    {
      branchId: 'branch_category_limbo',
      titleJa: 'カテゴリ境界での一件別再翻訳',
      workingMechanismJa:
        '既存カテゴリに収まりにくいと、制度、生活保障、企業説明、入口条件の接続が自動化されず、一件ごとの翻訳負担が増える可能性がある。',
      evidenceIds: ['ev_support_spt02'],
      disconfirmingPressureJa:
        '資料年代や制度理解の差でそう見えるだけかもしれず、現在制度の欠陥や対象外性をこの記録から断定できない。',
      discriminatingQuestionJa:
        'カテゴリに入らないことで、具体的にどの接続が誰の手作業へ戻っていますか。',
      currentState: 'seed_branch_not_canonical',
    },
    {
      branchId: 'branch_referral_return_responsibility',
      titleJa: '紹介後の戻り回路と翻訳責任',
      workingMechanismJa:
        '連携の実体は機関数や会議数ではなく、紹介後の評価、本人説明、企業再接続、失敗時の戻り先が誰の責任として閉じるかにある可能性がある。',
      evidenceIds: ['ev_support_spt03', 'ev_support_spt06'],
      disconfirmingPressureJa:
        '役割表や会議記録があっても、本人の選択肢、仕事条件、支援内容が変わらないなら、連携は儀礼的かもしれない。',
      discriminatingQuestionJa: '紹介先で見立てが変わった後、誰が本人と職場へ説明し直しますか。',
      currentState: 'seed_branch_not_canonical',
    },
    {
      branchId: 'branch_consent_information_governance',
      titleJa: '同意と情報統治の再翻訳',
      workingMechanismJa:
        '情報共有は、本人同意、目的、相手、必要最小範囲、更新、異議、不利益時の回復線を再確認できて初めて継続支援の一部になる。',
      evidenceIds: ['ev_support_spt04'],
      disconfirmingPressureJa:
        '同意取得が形式化し、拒否すると支援が止まるなら、同意は情報参加の保障になっていない。',
      discriminatingQuestionJa: '共有後に本人が修正・撤回・異議を言える場所はどこですか。',
      currentState: 'seed_branch_not_canonical',
    },
    {
      branchId: 'branch_contact_modality_tradeoff',
      titleJa: '接触負担と見立て解像度の交換',
      workingMechanismJa:
        '遠隔・電話・対面・職場訪問は、アクセス負担と観察可能性を異なる形で変えるため、一つの標準様式へ固定できない。',
      evidenceIds: ['ev_support_spt05'],
      disconfirmingPressureJa:
        '遠隔で情報が薄いという判断自体が支援者側の技術不足かもしれず、対面追加が本人負担を悪化させる可能性もある。',
      discriminatingQuestionJa:
        'この接触様式で軽くなった負担と、見えなくなった仕事・生活条件は何ですか。',
      currentState: 'seed_branch_not_canonical',
    },
    {
      branchId: 'branch_prework_participation_bridge',
      titleJa: '就職前から開始後への参加接続',
      workingMechanismJa:
        '就職前の体験や自己理解は本人の準備度評価ではなく、仕事像と職務条件を相互に修正し、開始後の支援へ渡す橋として働く可能性がある。',
      evidenceIds: ['ev_support_spt07'],
      disconfirmingPressureJa:
        '体験や訓練が長期化し、職場側の設計を変えず、本人に適応証明だけを求めるなら参加接続ではない。',
      discriminatingQuestionJa:
        '体験の結果、本人だけでなく仕事条件と開始後の支援設計は何が変わりましたか。',
      currentState: 'seed_branch_not_canonical',
    },
    {
      branchId: 'branch_organizational_capacity',
      titleJa: '組織容量と支援効果の分離',
      workingMechanismJa:
        '財源、評価、相談可能性、学習文化、裁量は翻訳を継続できる組織容量に影響しうるが、個別支援の有効性とは別に検証する必要がある。',
      evidenceIds: ['ev_support_spt08'],
      disconfirmingPressureJa:
        '良い組織属性があっても、本人の選択肢、仕事条件、健康、生活、参加の結果が改善するとは限らない。',
      discriminatingQuestionJa: '組織の条件が、誰のどの判断・行為・結果を実際に変えましたか。',
      currentState: 'seed_branch_not_canonical',
    },
    {
      branchId: 'branch_detection_false_negative',
      titleJa: '相談の沈黙と検出偽陰性',
      workingMechanismJa:
        '相談件数が少ない状態は、問題が少ない場合と、入口前情報・紹介線・安全な相談条件がなく検出できない場合を区別する必要がある。',
      evidenceIds: ['ev_support_spt09'],
      disconfirmingPressureJa:
        '全ての沈黙を潜在需要と読むのも過剰であり、未相談者へ負担なく届く別データが必要になる。',
      discriminatingQuestionJa:
        '相談しなかった人に、相談先・対象・安全性がどのように見えていましたか。',
      currentState: 'seed_branch_not_canonical',
    },
  ],
  promotionGates: [
    {
      gateId: 'gate_support_source_trace',
      labelJa: '支援者側の選定文脈へ戻れる',
      state: 'met_for_seed',
      evidenceJa: '9単位は、支援実践資料の選定匿名化記録または分析要約への参照を保持する。',
      requiredNextJa: '再読時には記録単位の文脈と圧縮差を保持し、抽象語だけを再利用しない。',
    },
    {
      gateId: 'gate_support_resolution_honesty',
      labelJa: '資料解像度を機能信号に限定する',
      state: 'partial',
      evidenceJa:
        '翻訳・紹介・連携・遠隔・組織容量の差は残したが、個別問題状況の表現形を高い被覆率で記述する資料ではない。',
      requiredNextJa:
        '支援者資料を当事者・職場データの代替にせず、同一ケース内で何を説明できないかを監査する。',
    },
    {
      gateId: 'gate_support_function_noncompression',
      labelJa: '8枝を抽象的な連携論へまとめない',
      state: 'met_for_seed',
      evidenceJa:
        'カテゴリ境界、戻り回路、同意、接触様式、就職前接続、組織容量、検出偽陰性を別枝に保持した。',
      requiredNextJa: '追加資料が枝を分割・否定する場合は、枝数を減らすより差異を保存する。',
    },
    {
      gateId: 'gate_support_person_workplace_same_case',
      labelJa: '同一ケースの本人・職場側変化',
      state: 'missing',
      evidenceJa:
        '支援者の記述だけでは、本人の理解・選択・負担と職場の仕事条件が実際にどう変化したか確定できない。',
      requiredNextJa: '同意された同一ケースの複数視点と時系列を、別レイヤで接続する。',
    },
    {
      gateId: 'gate_support_practice_official_independence',
      labelJa: '実践者研究・制度資料を別々に凍結する',
      state: 'missing',
      evidenceJa:
        'NIVR No.180や公式資料はこの支援者seedの答えとして使っておらず、別source lensのままである。',
      requiredNextJa:
        '実践者研究と公式資料を個別に再構築し、支援者seed凍結後に一致ではなく差異と盲点を比較する。',
    },
    {
      gateId: 'gate_support_outcomes',
      labelJa: '翻訳後の実装・結果・副作用',
      state: 'missing',
      evidenceJa:
        '翻訳、紹介、会議、体験、遠隔の後に、仕事条件、参加、健康、生活、不利益、支援負担がどう変わったか接続されていない。',
      requiredNextJa: '有効・無効・悪化・中断・意図しない副作用を含む結果系列を接続する。',
    },
    {
      gateId: 'gate_support_human_promotion',
      labelJa: '当事者・職場・支援実務の人間レビュー',
      state: 'blocked',
      evidenceJa: '三者が翻訳による意味損失と責任配置を監査する人間レビューは未実施。',
      requiredNextJa: '上流ゲート後にのみ、keep / revise / split / merge / retireを判断する。',
    },
  ],
  boundedConclusionJa:
    '支援者資料から見えるのは、多様な問題状況を説明する高解像度の中核パターンではなく、相互翻訳、カテゴリ境界、紹介後の戻り、同意、接触様式、参加接続、組織容量、検出空白という支援機能上の異なる切断候補である。',
  cannotYetSayJa: [
    'この8枝が障害と仕事の多様な問題状況を十分に被覆するとは言えない。',
    '支援機関、支援メニュー、連携、研修、遠隔支援が有効とは言えない。',
    '支援者の見立てが本人・職場の経験より正確または総合的とは言えない。',
    '相談件数、紹介件数、会議開催、満足、解決感を支援成果として扱えない。',
  ],
};

export const SUPPORT_RETRANSLATION_SEED_FREEZE = {
  freezeId: 'support_retranslation_seed_freeze_v0_2026_07_11',
  constructionInput: 'supporter_context_readings_only',
  respondentCorridorUsedAsExpectedAnswer: false,
  workplaceCorridorUsedAsExpectedAnswer: false,
  historicalCorridorUsedAsExpectedAnswer: false,
  nivr180UsedAsExpectedAnswer: false,
  officialSourceUsedAsExpectedAnswer: false,
  legacyAxiomUsedAsExpectedAnswer: false,
  crossCorridorComparisonPerformed: false,
  evidenceCount: SUPPORT_RETRANSLATION_REFOUNDATION_CORRIDOR.evidence.length,
  mechanismBranchCount: SUPPORT_RETRANSLATION_REFOUNDATION_CORRIDOR.mechanismBranches.length,
  authority: 'low_resolution_support_function_seed_frozen_not_canonical',
  knowledgePromoted: false,
} as const;

export function validateSupportRetranslationRefoundationCorridor(): string[] {
  const errors: string[] = [];
  const evidenceIds = new Set(
    SUPPORT_RETRANSLATION_REFOUNDATION_CORRIDOR.evidence.map((item) => item.evidenceId),
  );

  if (SUPPORT_RETRANSLATION_REFOUNDATION_CORRIDOR.evidence.length !== 9) {
    errors.push('support_seed_must_keep_all_9_functionally_distinct_readings');
  }
  if (SUPPORT_RETRANSLATION_REFOUNDATION_CORRIDOR.mechanismBranches.length !== 8) {
    errors.push('support_seed_must_not_compress_8_distinct_function_branches');
  }
  if (
    SUPPORT_RETRANSLATION_REFOUNDATION_CORRIDOR.evidence.some(
      (item) => item.sourceActor !== 'supporter',
    )
  ) {
    errors.push('support_seed_must_use_supporter_actor_window_only');
  }
  for (const branch of SUPPORT_RETRANSLATION_REFOUNDATION_CORRIDOR.mechanismBranches) {
    if (branch.evidenceIds.length === 0 || branch.evidenceIds.some((id) => !evidenceIds.has(id))) {
      errors.push(`support_branch_trace_invalid:${branch.branchId}`);
    }
  }
  if (
    !SUPPORT_RETRANSLATION_REFOUNDATION_CORRIDOR.cannotYetSayJa.some((item) =>
      item.includes('十分に被覆'),
    )
  ) {
    errors.push('support_seed_requires_explicit_coverage_stop');
  }
  if (
    SUPPORT_RETRANSLATION_SEED_FREEZE.respondentCorridorUsedAsExpectedAnswer ||
    SUPPORT_RETRANSLATION_SEED_FREEZE.workplaceCorridorUsedAsExpectedAnswer ||
    SUPPORT_RETRANSLATION_SEED_FREEZE.historicalCorridorUsedAsExpectedAnswer ||
    SUPPORT_RETRANSLATION_SEED_FREEZE.nivr180UsedAsExpectedAnswer ||
    SUPPORT_RETRANSLATION_SEED_FREEZE.officialSourceUsedAsExpectedAnswer ||
    SUPPORT_RETRANSLATION_SEED_FREEZE.legacyAxiomUsedAsExpectedAnswer ||
    SUPPORT_RETRANSLATION_SEED_FREEZE.crossCorridorComparisonPerformed ||
    SUPPORT_RETRANSLATION_SEED_FREEZE.knowledgePromoted
  ) {
    errors.push('support_seed_must_freeze_before_any_other_lens_or_legacy_comparison');
  }
  return errors;
}
