import type {
  FchmaCorridorEvidenceRef,
  FchmaRefoundationCorridor,
} from '@/lib/fchma/domain/knowledgeRefoundation';

const NIVR180_LOCAL_PDF = 'houkoku180_honpen.pdf';

type NivrEvidenceInput = Omit<
  FchmaCorridorEvidenceRef,
  | 'sourceActor'
  | 'evidenceSurface'
  | 'sourceArtifact'
  | 'sourceTextExported'
  | 'reviewState'
  | 'promotionState'
>;

function nivrEvidence(input: NivrEvidenceInput): FchmaCorridorEvidenceRef {
  return {
    ...input,
    sourceActor: 'research_or_policy',
    evidenceSurface: 'summary_only',
    sourceArtifact: NIVR180_LOCAL_PDF,
    sourceTextExported: false,
    reviewState: 'unreviewed_context_reading',
    promotionState: 'not_promoted',
  };
}

export const NIVR180_OFFICIAL_SOURCE_TRIAGE = {
  sourceIdentity: {
    title: '就労支援実務者の専門性と支援力に資する知識・スキル等に関する研究',
    reportNumber: '調査研究報告書 No.180',
    actor: '独立行政法人高齢・障害・求職者雇用支援機構 障害者職業総合センター',
    jurisdiction: '日本',
    publicationDate: '2025年3月',
    documentType: 'research_publication',
    intendedAudience: '就労支援実務者、人材育成担当者、研修・助言援助の設計者',
    localPath: NIVR180_LOCAL_PDF,
    verificationMode: 'local_pdf_text_and_visual_anchor_check',
    liveVerified: false,
  },
  sourceRole: {
    primary: 'research_publication',
    secondary: ['professional_practice', 'human_resource_development'],
    notRoles: ['legal_text', 'current_policy_verification', 'support_effectiveness_evidence'],
  },
  fchmaLayerPlacement: {
    currentSafeLayer: 'evidence_layer',
    candidateUse: 'professional_reasoning_discipline_input',
    whyNotHigherJa:
      '能力項目、優先度、人材育成事例を整理した研究であり、個別実践の忠実度、本人・職場の結果、支援効果、例外を接続していない。',
    missingReviewJa:
      '出典単位の解釈レビュー、異なる専門職・当事者・職場による境界レビュー、現在制度確認、結果検証。',
  },
  claimTypeSeparation: [
    {
      type: 'observation',
      statementJa:
        '報告書は、有識者意見、経験実務者調査、人材育成担当者調査、組織事例を通じて知識・スキルと育成方法を整理した。',
    },
    {
      type: 'inference',
      statementJa:
        '複数の研究入力を横断すると、継続アセスメント、本人中心、双方支援、連携、OJT・省察が判断規律候補として読める。',
    },
    {
      type: 'normative',
      statementJa:
        '報告書は、本人の希望・自己決定、関係者との協働、企業支援、継続更新を重要な方向として提示する。',
    },
    {
      type: 'recommendation',
      statementJa:
        '知識・スキルリストやチェックリストを研修、OJT、情報共有、助言援助の検討に活用することを提案する。',
    },
  ],
  risk: {
    recencyRisk: 'low_for_report_identity_medium_for_current_operation',
    jurisdictionRisk: 'medium_japan_specific_institutional_context',
    biasOvergeneralizationRisk: 'medium',
    finalityRisk: 'high_if_competency_statements_are_used_as_case_or_effectiveness_judgment',
    liveVerificationNeeded: 'before_public_or_current_policy_use',
  },
  safeCandidateUses: [
    '内部の専門職判断規律候補',
    '問い・留保・役割境界を作るevidence input',
    '人材育成研究のsource boundary note',
    '別source lensとの凍結後比較',
  ],
  notSafeUses: [
    '日本の支援専門家の総意または平均能力',
    '個別ケースの最終判断',
    '支援機関・研修・連携の有効性証明',
    '現行法・制度・合理的配慮の最終判断',
    'reviewed knowledge objectまたはpublic copyへの直接昇格',
  ],
  nextSafeAction: 'freeze_professional_practice_research_lens_before_official_source_comparison',
} as const;

export const NIVR180_RESEARCH_DESIGN_BOUNDARY = {
  studyInputs: [
    {
      count: '10',
      labelJa: '有識者ヒアリング',
      unitJa: '意見・修正圧力であり独立検証者数ではない',
    },
    {
      count: '111',
      labelJa: '経験実務者の有効回答',
      unitJa: '推薦機関の実務者回答であり成果追跡ではない',
    },
    {
      count: '652',
      labelJa: '人材育成担当者調査',
      unitJa: '習得優先度認識であり実践能力測定ではない',
    },
    {
      count: '限定',
      labelJa: '組織的人材育成ヒアリング',
      unitJa: '好事例探索であり比較効果研究ではない',
    },
  ],
  aggregationJa:
    '16領域・65項目・201文を整理し、優先度調査から4領域を得た。4領域は個別状況の表現形でも、Axiom中核パターンでもない。',
  diversityLimitJa:
    '初期案には精神・発達・知的・認知面への偏りを指摘する意見があり、身体障害・難病を含む追記が求められた。機関役割、地域資源、対象、制度により優先度は変わる。',
  outcomeLimitJa:
    '研修、OJT、情報共有、事例検討の実施や重要度から、支援実践の質、本人・職場の結果、因果効果は判断できない。',
  updateLimitJa:
    '法律・制度、支援方法、雇用・福祉サービスの変化に応じ、知識・スキル内容の継続的精査が必要と報告書自身が明記する。',
} as const;

export const NIVR180_PROFESSIONAL_PRACTICE_CORRIDOR: FchmaRefoundationCorridor = {
  corridorId: 'refoundation_nivr180_professional_practice_v0',
  titleJa: '実践者研究 × 判断規律 回廊',
  questionJa:
    'この研究が示すのは「良い支援の正解」なのか、それとも、専門職が事実・解釈・同意・仕事・時間・役割・限界をどう扱うべきかという更新可能な判断規律なのか。',
  currentAuthority: 'evidence_corridor_reconstruction',
  icfPrimaryFrame: true,
  icdRole: 'indexing_or_condition_window_only',
  evidence: [
    nivrEvidence({
      evidenceId: 'ev_nivr180_01',
      recordId: 'NIVR180-01',
      datasetId: 'nivr_research_report_180',
      sourceRecordRefs: ['printed:p34', 'physical:p45'],
      selectionRole: 'representative',
      contextBranch: 'explanation-recording-fact-interpretation-boundary',
      relationClosure: 'closed',
      interactionReadingJa:
        '相談目的を説明し、相手の理解を確かめ、必要情報へ絞り、記録では事実と解釈を分けることが判断の入口として整理される。',
      counterReadingJa:
        '分かりやすい説明や客観記録という標語だけでは、誰の理解を基準にし、何を失ったかは分からない。',
      missingContextJa: [
        '本人が修正できる記録経路',
        '説明後の理解変化',
        '翻訳で失われた意味',
        '記録への異議',
      ],
    }),
    nivrEvidence({
      evidenceId: 'ev_nivr180_02',
      recordId: 'NIVR180-02',
      datasetId: 'nivr_research_report_180',
      sourceRecordRefs: ['printed:p35-38', 'physical:p46-49'],
      selectionRole: 'representative',
      contextBranch: 'comprehensive-continuous-assessment-and-tool-limits',
      relationClosure: 'closed',
      interactionReadingJa:
        '本人の希望、強み、課題、生活、職場環境を広く扱い、情報収集を一度で終えず、評価ツールの限界を理解する規律が示される。',
      counterReadingJa:
        '総合的という語が、項目数の多さ、支援者の全能性、本人を固定評価する長い査定へ変わる危険がある。',
      missingContextJa: [
        '本人が評価枠を拒否・修正する権利',
        '更新時点',
        '職場での観察条件',
        'ツール間の矛盾処理',
      ],
    }),
    nivrEvidence({
      evidenceId: 'ev_nivr180_03',
      recordId: 'NIVR180-03',
      datasetId: 'nivr_research_report_180',
      sourceRecordRefs: ['printed:p38-40', 'physical:p49-51'],
      selectionRole: 'representative',
      contextBranch: 'person-led-planning-monitoring-and-revision',
      relationClosure: 'closed',
      interactionReadingJa:
        '診断名に直結せず、総合情報、本人の意思決定、目標、期限、担当、モニタリング、見直しを一続きにする規律が示される。',
      counterReadingJa:
        '計画、期限、モニタリングが、本人の希望よりサービス管理や達成評価を優先する統制装置になる可能性を残す。',
      missingContextJa: [
        '本人が変更を要求する条件',
        '失敗時の停止基準',
        '計画外の変化',
        '支援終了後の戻り先',
      ],
    }),
    nivrEvidence({
      evidenceId: 'ev_nivr180_04',
      recordId: 'NIVR180-04',
      datasetId: 'nivr_research_report_180',
      sourceRecordRefs: ['printed:p40-44', 'physical:p51-55'],
      selectionRole: 'boundary',
      contextBranch: 'self-understanding-choice-and-supporter-authority-limit',
      relationClosure: 'closed',
      interactionReadingJa:
        '自己理解・選択・決定は、支援者が限界を教える作業でなく、本人の体験と振り返りを支える協働過程として位置付けられる。',
      counterReadingJa:
        '自己理解支援が、支援者の評価を本人に受容させる適応訓練へ変わる危険がある。',
      missingContextJa: [
        '本人が不同意を示す方法',
        '選択肢を作る側の責任',
        '生活保障による選択制約',
        '職場側変更',
      ],
    }),
    nivrEvidence({
      evidenceId: 'ev_nivr180_05',
      recordId: 'NIVR180-05',
      datasetId: 'nivr_research_report_180',
      sourceRecordRefs: ['printed:p48-56', 'physical:p59-67'],
      selectionRole: 'representative',
      contextBranch: 'person-employer-bilateral-workplace-support',
      relationClosure: 'closed',
      interactionReadingJa:
        '本人と企業の双方を対象に、職務・課題分析、マッチング、職場調整、ナチュラルサポート、フォローを接続する視点が示される。',
      counterReadingJa:
        '双方支援が利害対立を消す中立語になり、本人の権利または企業の実装・安全責任を曖昧にする可能性がある。',
      missingContextJa: [
        '利害対立時の優先規律',
        '変更権限',
        '本人・企業それぞれの結果',
        '重大安全時の停止条件',
      ],
    }),
    nivrEvidence({
      evidenceId: 'ev_nivr180_06',
      recordId: 'NIVR180-06',
      datasetId: 'nivr_research_report_180',
      sourceRecordRefs: ['printed:p56-58', 'physical:p67-69'],
      selectionRole: 'representative',
      contextBranch: 'consent-role-resource-and-progress-coordination',
      relationClosure: 'closed',
      interactionReadingJa:
        '本人同意とニーズを中心に、関係機関が役割、利用資源、進捗、共有情報を具体化する連携規律が示される。',
      counterReadingJa:
        '役割表、会議、情報共有が整っても、本人の選択肢や仕事条件が変わらない儀礼的連携かもしれない。',
      missingContextJa: [
        '本人の異議経路',
        '会議後の変更',
        '役割不履行時の戻り先',
        '共有情報の撤回・更新',
      ],
    }),
    nivrEvidence({
      evidenceId: 'ev_nivr180_07',
      recordId: 'NIVR180-07',
      datasetId: 'nivr_research_report_180',
      sourceRecordRefs: ['printed:p114-116', 'physical:p125-127'],
      selectionRole: 'counterexample',
      contextBranch: 'experienced-practitioner-correction-of-overreach',
      relationClosure: 'boundary',
      interactionReadingJa:
        '経験実務者の修正は、医療判断など権限を越える表現を弱め、地域差と本人・職場双方への調整を強調する反証圧力になる。',
      counterReadingJa:
        '経験年数や推薦された実践機関を、判断の正しさ、代表性、専門家総意へ変換できない。',
      missingContextJa: [
        '回答者選定の影響',
        '少数意見',
        '当事者・職場からの評価',
        '判断結果と失敗例',
      ],
    }),
    nivrEvidence({
      evidenceId: 'ev_nivr180_08',
      recordId: 'NIVR180-08',
      datasetId: 'nivr_research_report_180',
      sourceRecordRefs: ['printed:p202-212', 'physical:p213-223'],
      selectionRole: 'boundary',
      contextBranch: 'organizational-learning-psychological-safety-and-reflection',
      relationClosure: 'partial',
      interactionReadingJa:
        '研修知識だけでなく、同行、フィードバック、事例検討、スーパービジョン、相談しやすさを通じて判断を更新する組織条件が扱われる。',
      counterReadingJa:
        '研修、OJT、事例検討、スーパービジョンの実施を、実践能力や支援成果の証明にしてはならない。',
      missingContextJa: [
        '学習前後の判断変化',
        '本人・職場の結果',
        '有害な同調や権威勾配',
        '失敗が共有されない条件',
      ],
    }),
    nivrEvidence({
      evidenceId: 'ev_nivr180_09',
      recordId: 'NIVR180-09',
      datasetId: 'nivr_research_report_180',
      sourceRecordRefs: ['printed:p213-218', 'physical:p229-235'],
      selectionRole: 'do_not_strengthen',
      contextBranch: 'aggregation-region-role-and-update-limit',
      relationClosure: 'boundary',
      interactionReadingJa:
        '16領域・65項目・201文から4領域への整理は人材育成上の投影であり、機関、地域、制度、支援方法の変化に応じて継続精査が必要とされる。',
      counterReadingJa:
        '4領域を、個別問題状況の被覆、支援の中核パターン、日本の専門家の不変構造として強化してはならない。',
      missingContextJa: [
        '活用後の効果検証',
        '機関別差異',
        '対象障害別の不足',
        '制度変化後の再調査',
      ],
    }),
  ],
  mechanismBranches: [
    {
      branchId: 'branch_fact_interpretation_explanation',
      titleJa: '事実・解釈・説明可能性の分離',
      workingMechanismJa:
        '記録と説明で事実、解釈、目的、相手の理解を分けるほど、専門職の推測を本人・職場の事実として固定しにくくなる。',
      evidenceIds: ['ev_nivr180_01'],
      disconfirmingPressureJa:
        '客観性という語が支援者視点を無色化し、本人の異議や意味を記録外へ追い出すなら逆効果になる。',
      discriminatingQuestionJa: 'この記録のどこが観察事実で、どこからが誰の解釈ですか。',
      currentState: 'seed_branch_not_canonical',
    },
    {
      branchId: 'branch_continuous_assessment',
      titleJa: '一度で閉じない総合アセスメント',
      workingMechanismJa:
        '希望、強み、課題、生活、職場環境を時間の中で更新し、ツール結果を部分情報として扱う規律が、固定的能力判断を抑える。',
      evidenceIds: ['ev_nivr180_02'],
      disconfirmingPressureJa:
        '総合化が情報収集の無制限化や支援者の全体把握幻想になれば、本人負担と権力差が増す。',
      discriminatingQuestionJa:
        '今の見立てを変えうる未観測情報と、次に確認する最小情報は何ですか。',
      currentState: 'seed_branch_not_canonical',
    },
    {
      branchId: 'branch_planning_as_revision_loop',
      titleJa: '計画を更新ループにする規律',
      workingMechanismJa:
        '本人の意思、目標、担当、期限、観察指標、見直し条件を接続すると、計画は一回の決定でなく検証可能な仮説になる。',
      evidenceIds: ['ev_nivr180_03'],
      disconfirmingPressureJa:
        '期限や指標が支援機関の達成管理を優先し、本人の希望変更や予測外の変化を失敗扱いする可能性がある。',
      discriminatingQuestionJa: '何が起きたら、この計画ではなく見立ての方を変更しますか。',
      currentState: 'seed_branch_not_canonical',
    },
    {
      branchId: 'branch_self_determination_authority_limit',
      titleJa: '自己決定と支援者権限の境界',
      workingMechanismJa:
        '本人の体験・意味・選択を支援者評価より先に置き、支援者の権限限界を明示すると、自己理解支援が適応強制になる危険を下げる。',
      evidenceIds: ['ev_nivr180_04', 'ev_nivr180_07'],
      disconfirmingPressureJa:
        '形式的な選択肢しかなく、生活保障や雇用条件が選択を拘束する場合、自己決定という語だけでは自由を増やさない。',
      discriminatingQuestionJa:
        '本人が支援者の見立てに同意しない場合、どの選択肢と異議経路が残りますか。',
      currentState: 'seed_branch_not_canonical',
    },
    {
      branchId: 'branch_bilateral_work_design',
      titleJa: '本人・企業双方と仕事条件を扱う規律',
      workingMechanismJa:
        '本人側特性だけでなく、職務、工程、環境、評価、相談線、企業の実装条件を同じ分析面へ置くことで、問題の個人化を抑える。',
      evidenceIds: ['ev_nivr180_05'],
      disconfirmingPressureJa:
        '双方支援が対立を見えなくし、本人の権利または企業の安全・雇用管理責任を曖昧にする可能性がある。',
      discriminatingQuestionJa: '本人側と職場側のどちらの条件を、誰が変更できる状態ですか。',
      currentState: 'seed_branch_not_canonical',
    },
    {
      branchId: 'branch_coordination_as_governance',
      titleJa: '連携を情報・役割統治として扱う規律',
      workingMechanismJa:
        '本人同意、共有目的、必要最小情報、役割、権限、進捗、戻り先を具体化すると、連携を会議開催から実装責任へ移せる。',
      evidenceIds: ['ev_nivr180_06'],
      disconfirmingPressureJa:
        '統治項目を満たしても仕事条件や本人の選択肢が変わらないなら、連携は形式に留まる。',
      discriminatingQuestionJa: 'この連携の後、誰のどの判断・行為・条件が変わりますか。',
      currentState: 'seed_branch_not_canonical',
    },
    {
      branchId: 'branch_reflective_organizational_learning',
      titleJa: '個人熟練を組織的省察へ戻す規律',
      workingMechanismJa:
        '同行、相談、フィードバック、事例検討、スーパービジョンが、失敗を隠さず見立てを修正できる環境として働く可能性がある。',
      evidenceIds: ['ev_nivr180_08'],
      disconfirmingPressureJa:
        '組織学習が内部規範への同調や上位者の見立ての再生産になり、本人・職場の異議を排除する可能性がある。',
      discriminatingQuestionJa: '事例検討で、支援者側の仮説が誤っていた証拠を誰が持ち込めますか。',
      currentState: 'seed_branch_not_canonical',
    },
    {
      branchId: 'branch_updateable_competency_projection',
      titleJa: '能力枠を更新可能な投影に留める規律',
      workingMechanismJa:
        '知識・スキル枠を、機関、地域、対象、制度、実践の変化で更新される人材育成用投影に留めると、正典化と専門家万能化を避けられる。',
      evidenceIds: ['ev_nivr180_09'],
      disconfirmingPressureJa:
        '共通基盤という言葉や4領域への集約が、地域差・障害差・職務差を低解像度化する圧力になる。',
      discriminatingQuestionJa: 'この能力項目が観測できない対象・地域・仕事・失敗は何ですか。',
      currentState: 'seed_branch_not_canonical',
    },
  ],
  promotionGates: [
    {
      gateId: 'gate_nivr_source_identity',
      labelJa: '研究報告として同定・原資料確認',
      state: 'met_for_seed',
      evidenceJa:
        '報告書No.180、発行主体、2025年3月、235頁をローカルPDFで確認し、主要ページを視覚確認した。',
      requiredNextJa: '公開・現行制度利用前には公式配布面と最新制度をlive確認する。',
    },
    {
      gateId: 'gate_nivr_claim_separation',
      labelJa: '観察・推論・規範・推奨を分離',
      state: 'met_for_seed',
      evidenceJa: '研究入力と報告内容、Falconの推論、価値方向、活用提案を別欄に保持した。',
      requiredNextJa: '各枝の原ページと解釈差を人間レビューする。',
    },
    {
      gateId: 'gate_nivr_resolution_honesty',
      labelJa: '能力研究と実践・成果を分離',
      state: 'met_for_seed',
      evidenceJa: '10・111・652・組織事例を独立検証者、能力測定、成果追跡として扱っていない。',
      requiredNextJa: '活用状況、実装忠実度、本人・職場の結果は別の結果レイヤで検証する。',
    },
    {
      gateId: 'gate_nivr_diversity_boundary',
      labelJa: '対象・機関・地域差の反証',
      state: 'partial',
      evidenceJa:
        '報告書内の身体障害・難病の不足指摘、機関役割・都市地方・資源・制度変化の限界を保持したが、対象別被覆は検証していない。',
      requiredNextJa: '少数対象、異なる機関、当事者・職場から見た不足を別source lensで検査する。',
    },
    {
      gateId: 'gate_nivr_independent_official_lens',
      labelJa: '制度・公式資料を別seedで凍結',
      state: 'missing',
      evidenceJa:
        '研究報告を法制度や現在政策の根拠として使わず、公式・制度資料は未統合のまま残した。',
      requiredNextJa: '制度・公式資料を独立再構築し、研究seed凍結後に差異と権限境界を比較する。',
    },
    {
      gateId: 'gate_nivr_outcomes',
      labelJa: '規律が実践と結果を変えた証拠',
      state: 'missing',
      evidenceJa:
        '判断規律、研修、OJTの後に、見立て・仕事条件・本人選択・健康・参加・副作用がどう変化したか未接続。',
      requiredNextJa: '有効・無効・悪化・例外・帰属限界を含む結果系列を接続する。',
    },
    {
      gateId: 'gate_nivr_human_promotion',
      labelJa: '当事者・職場・多職種による境界レビュー',
      state: 'blocked',
      evidenceJa: 'この8枝を、当事者・職場・異なる専門職が権力差と意味損失を含めて監査していない。',
      requiredNextJa: '上流ゲート後にのみ、keep / revise / split / merge / retireを判断する。',
    },
  ],
  boundedConclusionJa:
    'NIVR No.180から安全に再構築できるのは、良い支援の完成形ではなく、事実と解釈、一度で閉じないアセスメント、本人意思、仕事条件、連携責任、組織的省察、更新限界を扱う専門職判断規律の候補である。',
  cannotYetSayJa: [
    '8枝が日本の就労支援専門性または障害と仕事の問題状況を十分に被覆するとは言えない。',
    '10名、111名、652名を複数の独立専門家検証または支援成果として数えられない。',
    '知識・スキル、研修、OJT、連携、双方支援が実際に有効とは言えない。',
    '報告書の4領域をAxiom中核パターン、日本の専門家の総意、現在制度の正解として扱えない。',
  ],
};

export const NIVR180_PROFESSIONAL_PRACTICE_SEED_FREEZE = {
  freezeId: 'nivr180_professional_practice_seed_freeze_v0_2026_07_11',
  constructionInput: 'local_pdf_page_anchored_research_reading_only',
  supporterSeedUsedAsExpectedAnswer: false,
  respondentCorridorUsedAsExpectedAnswer: false,
  workplaceCorridorUsedAsExpectedAnswer: false,
  historicalCorridorUsedAsExpectedAnswer: false,
  previousSourceDerivedReviewerLensUsedAsExpectedAnswer: false,
  officialInstitutionalSourceUsedAsExpectedAnswer: false,
  legacyAxiomUsedAsExpectedAnswer: false,
  crossSourceComparisonPerformed: false,
  evidenceCount: NIVR180_PROFESSIONAL_PRACTICE_CORRIDOR.evidence.length,
  mechanismBranchCount: NIVR180_PROFESSIONAL_PRACTICE_CORRIDOR.mechanismBranches.length,
  authority: 'professional_practice_research_discipline_seed_not_canonical',
  knowledgePromoted: false,
} as const;

export function validateNivr180ProfessionalPracticeCorridor(): string[] {
  const errors: string[] = [];
  const evidenceIds = new Set(
    NIVR180_PROFESSIONAL_PRACTICE_CORRIDOR.evidence.map((item) => item.evidenceId),
  );

  if (NIVR180_PROFESSIONAL_PRACTICE_CORRIDOR.evidence.length !== 9) {
    errors.push('nivr180_seed_must_keep_9_page_anchored_evidence_units');
  }
  if (NIVR180_PROFESSIONAL_PRACTICE_CORRIDOR.mechanismBranches.length !== 8) {
    errors.push('nivr180_seed_must_keep_8_reasoning_discipline_branches');
  }
  if (
    NIVR180_PROFESSIONAL_PRACTICE_CORRIDOR.evidence.some(
      (item) =>
        item.sourceActor !== 'research_or_policy' || item.evidenceSurface !== 'summary_only',
    )
  ) {
    errors.push('nivr180_seed_must_remain_research_summary_evidence_only');
  }
  for (const branch of NIVR180_PROFESSIONAL_PRACTICE_CORRIDOR.mechanismBranches) {
    if (branch.evidenceIds.length === 0 || branch.evidenceIds.some((id) => !evidenceIds.has(id))) {
      errors.push(`nivr180_branch_trace_invalid:${branch.branchId}`);
    }
  }
  if (
    NIVR180_OFFICIAL_SOURCE_TRIAGE.fchmaLayerPlacement.currentSafeLayer !== 'evidence_layer' ||
    NIVR180_OFFICIAL_SOURCE_TRIAGE.sourceRole.notRoles.includes('legal_text') === false
  ) {
    errors.push('nivr180_official_source_triage_boundary_invalid');
  }
  if (
    NIVR180_PROFESSIONAL_PRACTICE_SEED_FREEZE.supporterSeedUsedAsExpectedAnswer ||
    NIVR180_PROFESSIONAL_PRACTICE_SEED_FREEZE.respondentCorridorUsedAsExpectedAnswer ||
    NIVR180_PROFESSIONAL_PRACTICE_SEED_FREEZE.workplaceCorridorUsedAsExpectedAnswer ||
    NIVR180_PROFESSIONAL_PRACTICE_SEED_FREEZE.historicalCorridorUsedAsExpectedAnswer ||
    NIVR180_PROFESSIONAL_PRACTICE_SEED_FREEZE.previousSourceDerivedReviewerLensUsedAsExpectedAnswer ||
    NIVR180_PROFESSIONAL_PRACTICE_SEED_FREEZE.officialInstitutionalSourceUsedAsExpectedAnswer ||
    NIVR180_PROFESSIONAL_PRACTICE_SEED_FREEZE.legacyAxiomUsedAsExpectedAnswer ||
    NIVR180_PROFESSIONAL_PRACTICE_SEED_FREEZE.crossSourceComparisonPerformed ||
    NIVR180_PROFESSIONAL_PRACTICE_SEED_FREEZE.knowledgePromoted
  ) {
    errors.push('nivr180_seed_must_freeze_before_any_other_lens_or_legacy_comparison');
  }
  return errors;
}
