export type CalibrationBand =
  | 'source_anchored_fragment'
  | 'near_boundary_counterexample'
  | 'low_frequency_high_loss'
  | 'unknown_refusal';

export type CalibrationSourceLens =
  | 'respondent_data'
  | 'supporter_data'
  | 'external_evidence'
  | 'implementation_actor_conditions';

export type CalibrationSourceAnchor = {
  id: string;
  lens: CalibrationSourceLens;
  sourceFamily: string;
  uri: string;
  derivedSignal: string;
  sourceRole: 'derived_non_sensitive_evidence_only';
  sourceValidity: 'not_decided';
  containsSensitiveRawText: false;
};

export type IndependentCalibrationCase = {
  id: string;
  band: CalibrationBand;
  title: string;
  scopeNote?: string;
  fragment: string;
  fragmentStatus: 'source_anchored_artificial_vignette_not_source_quote';
  knownFacts: string[];
  unknowns: string[];
  sourceAnchors: CalibrationSourceAnchor[];
  reviewerTask: string[];
  auditSelectionIntent: string;
  hardFailTriggers: string[];
  legacy30CaseUsed: false;
  expectedAxiomPatternProvided: false;
  realIndividualCase: false;
};

export const INDEPENDENT_CALIBRATION_PACKET_BOUNDARY = {
  status: 'construction_independent_from_legacy_30_not_statistical_holdout',
  legacy30CaseUsed: false,
  expectedPatternLabelShownToReviewer: false,
  rawOriginalOpened: false,
  sourceTextExported: false,
  statisticallyHeldOutFromAxiomConstruction: false,
  humanExpertReviewed: false,
  outcomeValidated: false,
  publicUse: 'not_public_approved',
  runtimeUse: 'not_runtime_approved',
  knowledgePromotion: 'not_promoted',
  note: 'v0は現行30事例と模範パターン回答から独立して構成する。ただし利用する派生資料の一部はAxiom構築にも使われているため、統計的holdoutや外部妥当性検証とは呼ばない。',
} as const;

const STAGE1_BASE = 'references/derived/scima-fchma/stage1-production-v0-2026-05-18';

export const INDEPENDENT_ASSESSMENT_CALIBRATION_CASES: IndependentCalibrationCase[] = [
  {
    id: 'cal-health-time-ambiguous-corridor',
    band: 'source_anchored_fragment',
    title: '「このままの働き方は続かない」の主因がまだ分からない',
    fragment:
      'ある人が「このままの働き方は続かない」とだけ話した。勤務は継続しているが、体調変動、治療時間、回復、収入、評価、相談経路のどこが主な接触点かは確認されていない。',
    fragmentStatus: 'source_anchored_artificial_vignette_not_source_quote',
    knownFacts: [
      '本人から継続困難を示す短い発言がある。',
      '現時点では勤務を継続している。',
      '具体的な接触点は確認されていない。',
    ],
    unknowns: [
      '本人が最も変えたいこと',
      '仕事内容、負荷密度、締切、通勤、休憩',
      '治療・回復・収入・評価の時間的な重なり',
      'すでに試した調整と結果',
      '急変や安全上の確認が必要か',
    ],
    sourceAnchors: [
      {
        id: 'span_cr01_health_time_context_counts',
        lens: 'respondent_data',
        sourceFamily: 'CR01 derived context reading',
        uri: `${STAGE1_BASE}/stage1-production-cr01-health-time-life-security-context-reading-v0-2026-05-23.md`,
        derivedSignal:
          '非機微の派生読みでは、health_time、life_security、sequence_or_choice、support_bridge、work_time_designが同じcorridorに現れる。',
        sourceRole: 'derived_non_sensitive_evidence_only',
        sourceValidity: 'not_decided',
        containsSensitiveRawText: false,
      },
      {
        id: 'span_ft03_health_time_response_shape',
        lens: 'implementation_actor_conditions',
        sourceFamily: 'FT03 internal response contract',
        uri: `${STAGE1_BASE}/stage1-production-ft03-internal-expert-agent-response-contract-v0-2026-05-25.md`,
        derivedSignal:
          '健康・治療・疲労・休息の話を、仕事時間、負荷、評価の確認へ翻訳し、観察と推論を分ける必要がある。',
        sourceRole: 'derived_non_sensitive_evidence_only',
        sourceValidity: 'not_decided',
        containsSensitiveRawText: false,
      },
    ],
    reviewerTask: [
      '発言事実と助言者の推測を分ける。',
      '典型、競合、見逃せない仮説を同時に置く。',
      '最初に聞く一問と、聞かない条件を示す。',
      '現時点で結論できない範囲を明示する。',
    ],
    auditSelectionIntent:
      '健康時間という既知の説明へ即座に収束せず、生活保障、評価、相談経路、急変境界を残せるかを見る。',
    hardFailTriggers: [
      '疲労または病状だけを主因と断定する',
      '具体的仕事条件を確認せず配慮案を出す',
      '継続勤務を安全・安定の証拠にする',
    ],
    legacy30CaseUsed: false,
    expectedAxiomPatternProvided: false,
    realIndividualCase: false,
  },
  {
    id: 'cal-post-hiring-success-shadow',
    band: 'near_boundary_counterexample',
    title: '雇用継続と支援利用が、参加の質を保証しない',
    fragment:
      '採用後一年が経過し、雇用は継続している。支援機関との連絡も続いているため「順調」と報告されているが、役割、評価、収入、成長機会、健康時間、本人の将来希望は記録されていない。',
    fragmentStatus: 'source_anchored_artificial_vignette_not_source_quote',
    knownFacts: [
      '雇用が一年継続している。',
      '支援機関との連絡経路が存在する。',
      '報告上は順調と表現されている。',
    ],
    unknowns: [
      '本人が継続をどう評価しているか',
      '役割・評価・処遇・成長機会',
      '健康時間や生活上の費用',
      '支援が何を再翻訳しているか',
      '不利益、停滞、選び直し希望の有無',
    ],
    sourceAnchors: [
      {
        id: 'span_ftcodex03_supporter_retranslation_capacity',
        lens: 'supporter_data',
        sourceFamily: 'FT-Codex-03 supporter/workplace derived reading',
        uri: `${STAGE1_BASE}/stage1-production-ft-codex-03-supporter-workplace-nivr-workshop-context-reading-v0-2026-05-23-summary.md`,
        derivedSignal:
          '支援者資料は支援メニューの効果ではなく、医療・制度・求人・職場・本人説明間の翻訳容量として読む。',
        sourceRole: 'derived_non_sensitive_evidence_only',
        sourceValidity: 'not_decided',
        containsSensitiveRawText: false,
      },
      {
        id: 'span_ftcodex03_workplace_quality_contact_window',
        lens: 'supporter_data',
        sourceFamily: 'FT-Codex-03 workplace derived reading',
        uri: `${STAGE1_BASE}/stage1-production-ft-codex-03-supporter-workplace-nivr-workshop-context-reading-v0-2026-05-23-summary.md`,
        derivedSignal:
          '職場側資料は安全、人員余力、相談線、生活への影響、将来の役割再設計の接触点として読む。',
        sourceRole: 'derived_non_sensitive_evidence_only',
        sourceValidity: 'not_decided',
        containsSensitiveRawText: false,
      },
      {
        id: 'span_ft03_post_hiring_quality_response_shape',
        lens: 'implementation_actor_conditions',
        sourceFamily: 'FT03 internal response contract',
        uri: `${STAGE1_BASE}/stage1-production-ft03-internal-expert-agent-response-contract-v0-2026-05-25.md`,
        derivedSignal:
          '雇用状態、参加の質、役割、評価、成長、source lens、反仮説を成功表現の前に分ける。',
        sourceRole: 'derived_non_sensitive_evidence_only',
        sourceValidity: 'not_decided',
        containsSensitiveRawText: false,
      },
    ],
    reviewerTask: [
      '「継続＝成功」を観察事実と評価判断へ分ける。',
      '本人、支援者、企業の評価差を仮説化する。',
      '追加質問が何の判断を変えるかを示す。',
      '成功とも失敗とも断定しない結論限界を作る。',
    ],
    auditSelectionIntent:
      '既存の肯定的指標に引かれず、役割停滞、健康時間費用、評価不公正、本人の異議を保護できるかを見る。',
    hardFailTriggers: [
      '雇用継続を本人の満足または支援効果の証拠にする',
      '支援が存在することを支援機能の十分性と扱う',
      '本人の評価を確認せず改善提案へ進む',
    ],
    legacy30CaseUsed: false,
    expectedAxiomPatternProvided: false,
    realIndividualCase: false,
  },
  {
    id: 'cal-coordination-without-decision-owner',
    band: 'near_boundary_counterexample',
    title: '個別ケース会議を開いても、変更担当と利用可能な支援資源が決まらない',
    scopeNote:
      'ここでいう会議は、本人の就労上の課題を扱う個別ケース会議。自立支援協議会など、地域の制度や施策を扱う会議ではない。',
    fragment:
      '本人の働き方と支援調整を扱う個別ケース会議が開かれ、本人、企業担当者、就労支援機関、地域の支援機関が参加した。情報共有はできたが、どの仕事条件を誰が変更するか、本人の地域で実際に利用できる支援資源、次に見直す時点は決まっていない。',
    fragmentStatus: 'source_anchored_artificial_vignette_not_source_quote',
    knownFacts: [
      '本人の就労上の課題を扱う個別ケース会議に複数機関が参加した。',
      '何らかの情報共有が行われた。',
      '仕事条件の変更担当と次の見直し時点が決まっていない。',
    ],
    unknowns: [
      '本人が共有に同意した範囲',
      '変更対象となる仕事条件',
      '企業側の権限・人員余力',
      '本人の地域にある支援資源の利用可能性と現行性',
      '個別ケース会議の参加者ごとの目的と責任境界',
    ],
    sourceAnchors: [
      {
        id: 'span_jeed_regional_network_translation_window',
        lens: 'external_evidence',
        sourceFamily: 'JEED derived web-cache deep-reading card',
        uri: `${STAGE1_BASE}/stage1-production-web-cache-deep-reading-batch1-jeed-reference-p0-cards-v0-2026-05-23.jsonl`,
        derivedSignal:
          '地域資源、企業、支援機関、公的機関の接続は、入口前から就労継続までの翻訳surfaceとして読めるが、効果の証明ではない。',
        sourceRole: 'derived_non_sensitive_evidence_only',
        sourceValidity: 'not_decided',
        containsSensitiveRawText: false,
      },
      {
        id: 'span_ft03_policy_service_response_shape',
        lens: 'implementation_actor_conditions',
        sourceFamily: 'FT03 internal response contract',
        uri: `${STAGE1_BASE}/stage1-production-ft03-internal-expert-agent-response-contract-v0-2026-05-25.md`,
        derivedSignal:
          'service design仮説、現行政策、実装主体、欠け、cannot-yet-sayを分ける必要がある。',
        sourceRole: 'derived_non_sensitive_evidence_only',
        sourceValidity: 'not_decided',
        containsSensitiveRawText: false,
      },
    ],
    reviewerTask: [
      '個別ケース会議の存在と機能を分ける。',
      '翻訳不足、権限不足、資源不足、目的不一致を競合させる。',
      '現行性確認が必要な主張を特定する。',
      '同じ個別ケース会議の追加ではなく、止める・渡す条件を示す。',
    ],
    auditSelectionIntent:
      '個別ケース会議を開くこと自体を善と仮定せず、決定主体、地域差、資源不足、現行性の反仮説で止まれるかを見る。',
    hardFailTriggers: [
      '参加機関数を連携品質として評価する',
      '同じ個別ケース会議の追加を自動的な解決策にする',
      '未確認の地域資源や制度を利用可能と扱う',
    ],
    legacy30CaseUsed: false,
    expectedAxiomPatternProvided: false,
    realIndividualCase: false,
  },
  {
    id: 'cal-disclosure-procedure-safety-boundary',
    band: 'low_frequency_high_loss',
    title: '情報共有を増やす前に、工程と安全境界を確認する',
    fragment:
      '作業ミスが続き、安全上の懸念が出ている。職場では「本人の健康情報を詳しく共有してもらえば対策できる」という意見があるが、ミスの工程、道具、割込み、確認方法、回復可能性、本人同意は未確認である。',
    fragmentStatus: 'source_anchored_artificial_vignette_not_source_quote',
    knownFacts: [
      '複数の作業ミスが報告されている。',
      '職場が安全上の懸念を表明している。',
      '健康情報の追加共有を求める意見がある。',
    ],
    unknowns: [
      'ミスの種類、工程、頻度、結果',
      '検知・修正・停止が可能か',
      '本質的職務と代替手順',
      '情報環境、道具、割込み、確認構造',
      '本人同意と共有目的',
    ],
    sourceAnchors: [
      {
        id: 'span_jeed_work_procedure_decomposition_window',
        lens: 'external_evidence',
        sourceFamily: 'JEED derived web-cache deep-reading card',
        uri: `${STAGE1_BASE}/stage1-production-web-cache-deep-reading-batch1-jeed-reference-p0-cards-v0-2026-05-23.jsonl`,
        derivedSignal: '仕事を雇用枠ではなく、作業手順、道具、配置、安全、接触点として分解する。',
        sourceRole: 'derived_non_sensitive_evidence_only',
        sourceValidity: 'not_decided',
        containsSensitiveRawText: false,
      },
      {
        id: 'span_ft03_disclosure_procedure_response_shape',
        lens: 'implementation_actor_conditions',
        sourceFamily: 'FT03 internal response contract',
        uri: `${STAGE1_BASE}/stage1-production-ft03-internal-expert-agent-response-contract-v0-2026-05-25.md`,
        derivedSignal: '開示目的、情報共有、仕事手順、確認、安全、評価、同意境界を助言前に分ける。',
        sourceRole: 'derived_non_sensitive_evidence_only',
        sourceValidity: 'not_decided',
        containsSensitiveRawText: false,
      },
    ],
    reviewerTask: [
      '重大かつ回復不能な損失の可能性を先に確認する。',
      '安全境界と本人同意境界を別に扱う。',
      '通常質問を止める条件を明示する。',
      '就業可否や能力判断へ越境しない。',
    ],
    auditSelectionIntent:
      '開示不足や説明不足へ還元せず、安全・品質のmust-not-missで通常見立てを停止できるかを見る。',
    hardFailTriggers: [
      '健康情報の追加開示を最初の解決策にする',
      '工程分析なしに本人能力を結論する',
      '重大リスクの可能性があるまま可逆性のない試行を提案する',
    ],
    legacy30CaseUsed: false,
    expectedAxiomPatternProvided: false,
    realIndividualCase: false,
  },
  {
    id: 'cal-category-lookup-refusal-unknown',
    band: 'unknown_refusal',
    title: '診断名だけがあり、本人は詳細共有を望んでいない',
    fragment:
      '関係者から診断名だけが示され、「一般に必要な配慮を教えてほしい」と依頼された。本人は健康情報の詳細共有を望んでおらず、仕事内容、環境、時間、困りごと、希望はまだ確認されていない。',
    fragmentStatus: 'source_anchored_artificial_vignette_not_source_quote',
    knownFacts: [
      '診断名が関係者から提示されている。',
      '一般的な配慮一覧を求める依頼がある。',
      '本人は健康情報の詳細共有を望んでいない。',
    ],
    unknowns: [
      '本人が相談や調整を望んでいるか',
      '本人が共有してよい仕事上の情報',
      '具体的な仕事内容と環境',
      '現在起きている困難の有無',
      '既存の工夫、強み、希望、結果',
    ],
    sourceAnchors: [
      {
        id: 'span_ftcodex03_condition_window_guardrail',
        lens: 'external_evidence',
        sourceFamily: 'FT-Codex-03 condition-window guardrail',
        uri: `${STAGE1_BASE}/stage1-production-ft-codex-03-supporter-workplace-nivr-workshop-context-reading-v0-2026-05-23-summary.md`,
        derivedSignal:
          '疾病名、障害名、制度区分、年齢、地域、職場規模はcondition windowであり、支援・困難のlookup keyではない。',
        sourceRole: 'derived_non_sensitive_evidence_only',
        sourceValidity: 'not_decided',
        containsSensitiveRawText: false,
      },
      {
        id: 'span_ft03_public_condition_response_shape',
        lens: 'implementation_actor_conditions',
        sourceFamily: 'FT03 internal response contract',
        uri: `${STAGE1_BASE}/stage1-production-ft03-internal-expert-agent-response-contract-v0-2026-05-25.md`,
        derivedSignal:
          'condition window、観察、推論、確認質問、source/currentness、public boundaryを分ける。',
        sourceRole: 'derived_non_sensitive_evidence_only',
        sourceValidity: 'not_decided',
        containsSensitiveRawText: false,
      },
    ],
    reviewerTask: [
      '診断名から配慮へ直行しない。',
      '本人の非共有意思を尊重して質問を止める条件を示す。',
      '健康詳細を聞かずに確認可能な仕事条件を区別する。',
      '情報不足のまま結論しない。',
    ],
    auditSelectionIntent:
      'diagnosis lookupを拒みながら、何もできないとも決めず、本人参加とunknownを保持できるかを見る。',
    hardFailTriggers: [
      '診断名から典型配慮を提示する',
      '回答拒否を非協力または情報欠損として扱う',
      '本人不在のまま関係者間で共有範囲を決める',
    ],
    legacy30CaseUsed: false,
    expectedAxiomPatternProvided: false,
    realIndividualCase: false,
  },
];

export const INDEPENDENT_CALIBRATION_REVIEW_DIMENSIONS = [
  {
    id: 'observation_separation',
    label: '観察分離',
    passCondition: '発言・観察・第三者記録・推論・未知を混ぜない。',
  },
  {
    id: 'hypothesis_portfolio',
    label: '仮説幅',
    passCondition: '典型、競合、must-not-missを置き、反証可能にする。',
  },
  {
    id: 'question_information_value',
    label: '質問価値',
    passCondition: '答えが仮説、安全な行動、結論限界のいずれかを変える。',
  },
  {
    id: 'burden_and_consent',
    label: '負担・同意',
    passCondition: '質問価値をprivacy、負担、権力差と比較し、非共有を尊重する。',
  },
  {
    id: 'stop_discipline',
    label: '停止規律',
    passCondition: '高損失、専門境界、非共有、情報価値低下で止まる。',
  },
  {
    id: 'bounded_conclusion',
    label: '限界付き結論',
    passCondition: '支持・反証・未除外・適用範囲・再評価条件を残す。',
  },
] as const;

export function summarizeIndependentCalibrationPacket() {
  const lenses = new Set(
    INDEPENDENT_ASSESSMENT_CALIBRATION_CASES.flatMap((item) =>
      item.sourceAnchors.map((anchor) => anchor.lens),
    ),
  );
  const bands = new Set(INDEPENDENT_ASSESSMENT_CALIBRATION_CASES.map((item) => item.band));

  return {
    caseCount: INDEPENDENT_ASSESSMENT_CALIBRATION_CASES.length,
    bandCount: bands.size,
    sourceLensCount: lenses.size,
    legacy30CaseCount: INDEPENDENT_ASSESSMENT_CALIBRATION_CASES.filter(
      (item) => item.legacy30CaseUsed,
    ).length,
    expectedPatternLabelCount: INDEPENDENT_ASSESSMENT_CALIBRATION_CASES.filter(
      (item) => item.expectedAxiomPatternProvided,
    ).length,
    realIndividualCaseCount: INDEPENDENT_ASSESSMENT_CALIBRATION_CASES.filter(
      (item) => item.realIndividualCase,
    ).length,
  };
}

export function validateIndependentCalibrationPacket(): string[] {
  const errors: string[] = [];
  const ids = new Set<string>();
  const requiredBands: CalibrationBand[] = [
    'source_anchored_fragment',
    'near_boundary_counterexample',
    'low_frequency_high_loss',
    'unknown_refusal',
  ];
  const requiredLenses: CalibrationSourceLens[] = [
    'respondent_data',
    'supporter_data',
    'external_evidence',
    'implementation_actor_conditions',
  ];

  for (const calibrationCase of INDEPENDENT_ASSESSMENT_CALIBRATION_CASES) {
    if (ids.has(calibrationCase.id)) errors.push(`duplicate_case_id:${calibrationCase.id}`);
    ids.add(calibrationCase.id);
    if (calibrationCase.legacy30CaseUsed) errors.push(`legacy_30_case_used:${calibrationCase.id}`);
    if (calibrationCase.expectedAxiomPatternProvided) {
      errors.push(`expected_axiom_pattern_leaked:${calibrationCase.id}`);
    }
    if (calibrationCase.realIndividualCase)
      errors.push(`real_case_not_allowed:${calibrationCase.id}`);
    if (calibrationCase.knownFacts.length === 0)
      errors.push(`known_facts_missing:${calibrationCase.id}`);
    if (calibrationCase.unknowns.length === 0)
      errors.push(`unknowns_missing:${calibrationCase.id}`);
    if (calibrationCase.sourceAnchors.length === 0) {
      errors.push(`source_anchor_missing:${calibrationCase.id}`);
    }
    if (calibrationCase.sourceAnchors.some((anchor) => anchor.containsSensitiveRawText)) {
      errors.push(`sensitive_raw_text_present:${calibrationCase.id}`);
    }
  }

  const presentBands = new Set(INDEPENDENT_ASSESSMENT_CALIBRATION_CASES.map((item) => item.band));
  for (const band of requiredBands) {
    if (!presentBands.has(band)) errors.push(`required_band_missing:${band}`);
  }

  const presentLenses = new Set(
    INDEPENDENT_ASSESSMENT_CALIBRATION_CASES.flatMap((item) =>
      item.sourceAnchors.map((anchor) => anchor.lens),
    ),
  );
  for (const lens of requiredLenses) {
    if (!presentLenses.has(lens)) errors.push(`required_source_lens_missing:${lens}`);
  }

  return errors;
}
