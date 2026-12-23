import type {
  FchmaCorridorEvidenceRef,
  FchmaRefoundationCorridor,
} from '@/lib/fchma/domain/knowledgeRefoundation';

const SOURCE_REGISTRY = 'config/knowledge-sources.json';

export type OfficialSourceRole =
  | 'legal_text'
  | 'public_guidance'
  | 'service_navigation'
  | 'employer_practice';

export type OfficialAuthorityInventoryItem = {
  sourceId: string;
  titleJa: string;
  actorJa: string;
  role: OfficialSourceRole;
  authorityJa: string;
  jurisdictionJa: string;
  targetJa: string;
  refreshPolicy: 'weekly' | 'monthly';
  localSnapshotAt: string;
  localArtifact: string;
  safeUseJa: string;
  cannotDecideJa: string;
  currentness: 'local_snapshot_not_live_verified';
};

export const OFFICIAL_INSTITUTIONAL_AUTHORITY_INVENTORY: OfficialAuthorityInventoryItem[] = [
  {
    sourceId: 'egov_disabled_persons_employment_act',
    titleJa: '障害者の雇用の促進等に関する法律',
    actorJa: 'e-Gov 法令検索',
    role: 'legal_text',
    authorityJa: '法条文anchor。条文、定義、義務、権限の確認起点。',
    jurisdictionJa: '日本・障害者雇用法制',
    targetJa: '法令利用者、事業主、行政、支援実務者',
    refreshPolicy: 'monthly',
    localSnapshotAt: '2026-04-19T00:10:07.683Z',
    localArtifact:
      'references/web-cache/egov_disabled_persons_employment_act/ca5bc7d9e15f.meta.json',
    safeUseJa: '条文anchorと、どの法的論点を公式解釈資料へ確認すべきかの索引。',
    cannotDecideJa: '個別事案への適用、合理的配慮の結論、現行性、違法性、雇用可否。',
    currentness: 'local_snapshot_not_live_verified',
  },
  {
    sourceId: 'mhlw_disability_employment_policy',
    titleJa: '障害者雇用施策の公的入口',
    actorJa: '厚生労働省',
    role: 'public_guidance',
    authorityJa: '障害者雇用制度、支援策、公表資料、改正情報への公的入口。',
    jurisdictionJa: '日本・障害者雇用政策',
    targetJa: '労働者、事業主、支援者、政策関係者',
    refreshPolicy: 'weekly',
    localSnapshotAt: '2026-04-26T00:06:11.036Z',
    localArtifact: 'references/web-cache/mhlw_disability_employment_policy/74a51ba4e492.meta.json',
    safeUseJa: '制度構造と関連公式資料へのroute index。',
    cannotDecideJa: '個別資格、利用可能性、現場実装、法的結論、支援成果。',
    currentness: 'local_snapshot_not_live_verified',
  },
  {
    sourceId: 'mhlw_employment_reasonable_accommodation',
    titleJa: '雇用分野の差別禁止・合理的配慮ガイダンス',
    actorJa: '厚生労働省',
    role: 'public_guidance',
    authorityJa: '指針、解釈通知、Q&A、事例集へ接続する公的ガイダンス入口。',
    jurisdictionJa: '日本・雇用分野の差別禁止と合理的配慮',
    targetJa: '労働者、事業主、支援者、政策関係者',
    refreshPolicy: 'weekly',
    localSnapshotAt: '2026-04-26T00:06:13.437Z',
    localArtifact:
      'references/web-cache/mhlw_employment_reasonable_accommodation/9b5cbf05fc78.meta.json',
    safeUseJa: '平易な制度説明と、確認すべき指針・通知・Q&Aの入口。',
    cannotDecideJa: '特定配慮の合理性、過重負担、差別該当性、紛争解決、結果保証。',
    currentness: 'local_snapshot_not_live_verified',
  },
  {
    sourceId: 'mhlw_treatment_work_balance',
    titleJa: '治療と仕事の両立支援ガイダンス',
    actorJa: '厚生労働省',
    role: 'public_guidance',
    authorityJa: '治療と仕事の両立支援の指針・参考資料・関連制度への公的入口。',
    jurisdictionJa: '日本・治療と就業の両立支援',
    targetJa: '労働者、事業主、医療、支援者、政策関係者',
    refreshPolicy: 'weekly',
    localSnapshotAt: '2026-04-23T00:09:44.920Z',
    localArtifact: 'references/web-cache/mhlw_treatment_work_balance/b848d2755a1f.meta.json',
    safeUseJa: '両立支援の制度・プロセス・関連資料へ進む入口。',
    cannotDecideJa: '障害者雇用制度との同一視、疾病別の職務可否、医療判断、個別調整の妥当性。',
    currentness: 'local_snapshot_not_live_verified',
  },
  {
    sourceId: 'mhlw_treatment_work_consultation_map',
    titleJa: '都道府県別の相談可能機関マップ',
    actorJa: '厚生労働省・両立支援ポータル',
    role: 'service_navigation',
    authorityJa: '都道府県別の相談経路を探すroute index。',
    jurisdictionJa: '日本・治療と仕事の相談経路',
    targetJa: '労働者、事業主、医療、支援者',
    refreshPolicy: 'monthly',
    localSnapshotAt: '2026-04-18T22:44:13.636Z',
    localArtifact:
      'references/web-cache/mhlw_treatment_work_consultation_map/148e64de86c1.meta.json',
    safeUseJa: '相談先候補を探す入口と、地域別に再確認すべき項目の提示。',
    cannotDecideJa: '現在の空き、対象適合、受理、専門性、支援品質、継続接続、地域比較。',
    currentness: 'local_snapshot_not_live_verified',
  },
  {
    sourceId: 'jeed_regional_vocational_centers_exact_pair',
    titleJa: '地域障害者職業センター・限定2面',
    actorJa: 'JEED',
    role: 'service_navigation',
    authorityJa: '全国入口と北海道センター例から、サービス・相談入口の表示単位を確認する限定窓。',
    jurisdictionJa: '日本・職業リハビリテーション支援網',
    targetJa: '障害者、事業主、支援者',
    refreshPolicy: 'monthly',
    localSnapshotAt: '2026-04-18T12:46:38.744Z',
    localArtifact:
      'references/web-cache/jeed_regional_vocational_centers_exact_pair/3fd0346e5b1a.meta.json',
    safeUseJa: '全国入口と一地域例の役割・相談経路を区別するsource boundary。',
    cannotDecideJa: '全国の運用、地域差、実際の利用可能性、担当者能力、個別支援の結果。',
    currentness: 'local_snapshot_not_live_verified',
  },
  {
    sourceId: 'jeed_hearing_manual',
    titleJa: '聴覚障害者の雇用支援マニュアル',
    actorJa: 'JEED',
    role: 'employer_practice',
    authorityJa: '聴覚障害と職場の情報保障・調整を扱う限定的な実装参考資料。',
    jurisdictionJa: '日本・聴覚障害者雇用支援',
    targetJa: '事業主、支援者',
    refreshPolicy: 'monthly',
    localSnapshotAt: '2026-04-18T05:32:29.246Z',
    localArtifact: 'references/web-cache/jeed_hearing_manual/00095014381a.meta.json',
    safeUseJa: '情報保障と仕事接触点の候補、追加確認事項、実装例の探索。',
    cannotDecideJa: '聴覚障害者一般への処方、本人の希望、特定職務の適性、配慮の最終判断。',
    currentness: 'local_snapshot_not_live_verified',
  },
  {
    sourceId: 'jeed_retention_utilization_casebook',
    titleJa: '障害者の職場定着・戦力化事例集',
    actorJa: 'JEED',
    role: 'employer_practice',
    authorityJa: '雇用後の職場実装例を探索する事例reservoir。',
    jurisdictionJa: '日本・障害者雇用の企業実践',
    targetJa: '事業主、支援者',
    refreshPolicy: 'monthly',
    localSnapshotAt: '2026-04-18T05:05:19.725Z',
    localArtifact:
      'references/web-cache/jeed_retention_utilization_casebook/6fd7480762b0.meta.json',
    safeUseJa: '何が試され、どの仕事・情報・役割条件が触られたかの候補探索。',
    cannotDecideJa: '典型性、再現性、本人評価、失敗率、因果効果、企業・制度の優位性。',
    currentness: 'local_snapshot_not_live_verified',
  },
];

type AuthorityEvidenceInput = Omit<
  FchmaCorridorEvidenceRef,
  | 'sourceActor'
  | 'evidenceSurface'
  | 'sourceArtifact'
  | 'sourceTextExported'
  | 'reviewState'
  | 'promotionState'
> & { sourceArtifact: string };

function authorityEvidence(input: AuthorityEvidenceInput): FchmaCorridorEvidenceRef {
  return {
    ...input,
    sourceActor: 'research_or_policy',
    evidenceSurface: 'manifest_only',
    sourceTextExported: false,
    reviewState: 'unreviewed_context_reading',
    promotionState: 'not_promoted',
  };
}

function inventoryEvidence(
  item: OfficialAuthorityInventoryItem,
  index: number,
  selectionRole: FchmaCorridorEvidenceRef['selectionRole'],
  contextBranch: string,
  relationClosure: FchmaCorridorEvidenceRef['relationClosure'],
): FchmaCorridorEvidenceRef {
  return authorityEvidence({
    evidenceId: `ev_authority_${String(index + 1).padStart(2, '0')}`,
    recordId: `AUTH-${String(index + 1).padStart(2, '0')}`,
    datasetId: item.sourceId,
    sourceArtifact: item.localArtifact,
    sourceRecordRefs: [item.sourceId, item.localSnapshotAt, SOURCE_REGISTRY],
    selectionRole,
    contextBranch,
    relationClosure,
    interactionReadingJa: `${item.authorityJa} 安全な利用は「${item.safeUseJa}」に限定する。`,
    counterReadingJa: `この資料だけでは「${item.cannotDecideJa}」を決められない。`,
    missingContextJa: [
      '公式配布面のlive currentness確認',
      '対象・適用条件・例外',
      '地域と実装主体による差',
      '本人・職場・支援結果への接続',
    ],
  });
}

export const OFFICIAL_INSTITUTIONAL_AUTHORITY_CORRIDOR: FchmaRefoundationCorridor = {
  corridorId: 'refoundation_official_institutional_authority_v0',
  titleJa: '制度・公式資料 × 権限境界 回廊',
  questionJa:
    '公的な発信元であるというだけで同じ権限を与えず、法令、ガイダンス、相談経路、実装資料、事例が、それぞれ何を言えて何を決められないか。',
  currentAuthority: 'evidence_corridor_reconstruction',
  icfPrimaryFrame: true,
  icdRole: 'indexing_or_condition_window_only',
  evidence: [
    inventoryEvidence(
      OFFICIAL_INSTITUTIONAL_AUTHORITY_INVENTORY[0],
      0,
      'representative',
      'legal-text-anchor-without-case-application',
      'closed',
    ),
    inventoryEvidence(
      OFFICIAL_INSTITUTIONAL_AUTHORITY_INVENTORY[1],
      1,
      'representative',
      'policy-hub-as-official-route-not-legal-finality',
      'closed',
    ),
    inventoryEvidence(
      OFFICIAL_INSTITUTIONAL_AUTHORITY_INVENTORY[2],
      2,
      'representative',
      'reasonable-accommodation-guidance-without-case-finality',
      'closed',
    ),
    inventoryEvidence(
      OFFICIAL_INSTITUTIONAL_AUTHORITY_INVENTORY[3],
      3,
      'boundary',
      'adjacent-treatment-work-guidance-jurisdiction-boundary',
      'closed',
    ),
    inventoryEvidence(
      OFFICIAL_INSTITUTIONAL_AUTHORITY_INVENTORY[4],
      4,
      'boundary',
      'consultation-index-not-availability-or-continuity',
      'boundary',
    ),
    inventoryEvidence(
      OFFICIAL_INSTITUTIONAL_AUTHORITY_INVENTORY[5],
      5,
      'boundary',
      'national-entry-and-one-region-not-national-operation',
      'boundary',
    ),
    inventoryEvidence(
      OFFICIAL_INSTITUTIONAL_AUTHORITY_INVENTORY[6],
      6,
      'counterexample',
      'disability-specific-manual-as-partial-practice-window',
      'partial',
    ),
    inventoryEvidence(
      OFFICIAL_INSTITUTIONAL_AUTHORITY_INVENTORY[7],
      7,
      'do_not_strengthen',
      'casebook-possibility-not-typicality-or-effectiveness',
      'boundary',
    ),
  ],
  mechanismBranches: [
    {
      branchId: 'branch_legal_text_interpretation_split',
      titleJa: '法令本文と解釈・個別適用の分離',
      workingMechanismJa:
        '法令本文を条文anchorに限定し、平易な説明は公的ガイダンスへ、個別適用は事実関係と権限ある判断へ戻すことで、AIによる法的短絡を防ぐ。',
      evidenceIds: ['ev_authority_01', 'ev_authority_02', 'ev_authority_03'],
      disconfirmingPressureJa:
        'ガイダンスが条文より具体的でも、個別事案の全事実や裁判・行政判断を代替しない。キャッシュは現行性も証明しない。',
      discriminatingQuestionJa:
        'いま必要なのは条文、公式解釈、運用案内、個別法的判断のどれですか。',
      currentState: 'seed_branch_not_canonical',
    },
    {
      branchId: 'branch_public_guidance_update_chain',
      titleJa: '公的ガイダンスの更新連鎖',
      workingMechanismJa:
        '制度hub、指針、通知、Q&A、改正情報を同一ページの事実へ潰さず、発行主体、日付、対象、根拠、更新関係を辿る必要がある。',
      evidenceIds: ['ev_authority_02', 'ev_authority_03'],
      disconfirmingPressureJa:
        '古い公式資料、リンク切れ、改正前説明も公的ドメインに残りうるため、発信主体だけではcurrentnessを保証しない。',
      discriminatingQuestionJa:
        'この説明の根拠資料と最終更新日は何で、後続改正・通知がありますか。',
      currentState: 'seed_branch_not_canonical',
    },
    {
      branchId: 'branch_adjacent_regime_boundary',
      titleJa: '隣接制度を同一制度へ吸収しない',
      workingMechanismJa:
        '障害者雇用と治療・就業両立支援は重なる問題を扱っても、対象、法的根拠、担当、支援経路が異なる可能性を保つ。',
      evidenceIds: ['ev_authority_02', 'ev_authority_04'],
      disconfirmingPressureJa:
        '制度境界を強調しすぎると、本人の問題が複数制度にまたがる現実と再翻訳負担を見失う。',
      discriminatingQuestionJa: 'この問題はどの制度の対象で、どの部分が制度間の隙間に残りますか。',
      currentState: 'seed_branch_not_canonical',
    },
    {
      branchId: 'branch_navigation_not_service_result',
      titleJa: '相談先表示と利用・継続結果の分離',
      workingMechanismJa:
        '相談機関の掲載は入口候補を示すが、対象適合、受理、待機、専門性、紹介後の戻り、結果とは別の自由度である。',
      evidenceIds: ['ev_authority_05', 'ev_authority_06'],
      disconfirmingPressureJa:
        '掲載がなくても地域資源が存在する場合、掲載されていても利用できない場合があり、地図は実装実態の完全表ではない。',
      discriminatingQuestionJa:
        '掲載先に、誰が、いつ、何を相談でき、受理されなかった後はどこへ戻れますか。',
      currentState: 'seed_branch_not_canonical',
    },
    {
      branchId: 'branch_national_local_authority_split',
      titleJa: '全国制度と地域運用の分離',
      workingMechanismJa:
        '全国入口と一地域ページを分けることで、制度上の役割、地域表示、実際の人員・資源・運用を同一視しない。',
      evidenceIds: ['ev_authority_06'],
      disconfirmingPressureJa:
        '一地域例は他地域の欠如も優位も証明せず、全国入口は各地域の実装同一性を証明しない。',
      discriminatingQuestionJa:
        '全国共通の権限と、この地域で現在実行できることを何で区別しますか。',
      currentState: 'seed_branch_not_canonical',
    },
    {
      branchId: 'branch_manual_partial_practice_window',
      titleJa: '障害別マニュアルを部分窓に留める',
      workingMechanismJa:
        '障害別マニュアルは、特定の情報・環境・作業接触点を高解像度化できるが、診断名から支援策へ直結するlookupにはしない。',
      evidenceIds: ['ev_authority_07'],
      disconfirmingPressureJa:
        '同じ障害名でも本人の言語、仕事、技術、文化、選好、重複条件で接触点は異なり、マニュアル外の表現形が残る。',
      discriminatingQuestionJa:
        'この資料のどの接触点がこの人・仕事に実在し、どれは当てはまらないですか。',
      currentState: 'seed_branch_not_canonical',
    },
    {
      branchId: 'branch_casebook_possibility_not_effect',
      titleJa: '事例を可能性窓に留める',
      workingMechanismJa:
        '公的事例集は、試された変更や関係者の役割を探索する窓として使い、典型、標準、再現性、効果を証明する資料にはしない。',
      evidenceIds: ['ev_authority_08'],
      disconfirmingPressureJa:
        '選択された成功寄り事例には、未採用、失敗、悪化、中断、本人不同意、継続不能が見えにくい。',
      discriminatingQuestionJa:
        'この事例に選ばれなかった失敗・拒否・副作用・異なる条件は何ですか。',
      currentState: 'seed_branch_not_canonical',
    },
    {
      branchId: 'branch_snapshot_currentness_drift',
      titleJa: 'ローカルsnapshotと現行性の分離',
      workingMechanismJa:
        'ローカルcacheは再現可能な過去時点の証拠であり、公式サイトの現行状態とは別に取得日時、hash、refresh方針を保持する。',
      evidenceIds: OFFICIAL_INSTITUTIONAL_AUTHORITY_INVENTORY.map(
        (_, index) => `ev_authority_${String(index + 1).padStart(2, '0')}`,
      ),
      disconfirmingPressureJa:
        '定期refresh設定があっても実際の変更検出、改正の意味、リンク先資料の更新を保証しない。',
      discriminatingQuestionJa:
        'この主張はどのsnapshot時点のもので、現在使用前に何をlive確認しますか。',
      currentState: 'seed_branch_not_canonical',
    },
  ],
  promotionGates: [
    {
      gateId: 'gate_authority_inventory',
      labelJa: '8系統の役割・権限・対象を分離',
      state: 'met_for_seed',
      evidenceJa: '法令1、公的ガイダンス3、サービス案内2、実装参考2を別source roleとして保持した。',
      requiredNextJa:
        '追加sourceは同じroleへ自動吸収せず、発行主体・文書型・根拠・対象を個別確認する。',
    },
    {
      gateId: 'gate_authority_snapshot_trace',
      labelJa: 'registry・snapshot・取得時点へ戻れる',
      state: 'met_for_seed',
      evidenceJa: '8系統すべてがsource registry、local metadata、取得日時への参照を持つ。',
      requiredNextJa: '内容利用時は対象本文・添付・改正履歴のsnapshotも個別に紐付ける。',
    },
    {
      gateId: 'gate_authority_currentness',
      labelJa: '現行性を公式配布面で確認',
      state: 'missing',
      evidenceJa:
        '2026年4月のlocal snapshotはあるが、このsliceではlive verificationを行っていない。',
      requiredNextJa:
        '公開・法的・制度・サービス利用前に、公式URL、更新日、改正、対象、連絡先をlive確認する。',
    },
    {
      gateId: 'gate_authority_content_claims',
      labelJa: '本文claimと権限境界を別レビュー',
      state: 'missing',
      evidenceJa:
        'このseedはsource authority inventoryであり、条文・指針・Q&A・事例の個別claim validityを審査していない。',
      requiredNextJa:
        '利用予定claimだけを観察・規範・推奨・法的根拠へ分け、変更履歴と人間レビューを付ける。',
    },
    {
      gateId: 'gate_authority_implementation_outcome',
      labelJa: '制度・案内・実装・結果の接続',
      state: 'missing',
      evidenceJa:
        '制度の存在、掲載、マニュアル、事例と、利用可能性、実装忠実度、本人・職場の結果は接続されていない。',
      requiredNextJa: '同一事案の制度接触、支援行為、仕事条件、結果、副作用を別レイヤで接続する。',
    },
    {
      gateId: 'gate_authority_cross_lens_comparison',
      labelJa: 'No.180・支援者seedとの凍結後比較',
      state: 'missing',
      evidenceJa:
        '制度・公式seedは独立凍結され、研究・支援者seedとの一致や不足比較はまだ行っていない。',
      requiredNextJa: '権限、観測対象、実装責任、盲点の差だけを比較し、合意数を妥当化にしない。',
    },
    {
      gateId: 'gate_authority_human_promotion',
      labelJa: '法務・制度実務・当事者・職場レビュー',
      state: 'blocked',
      evidenceJa: '権限境界、現行性、実装差、個別影響を複数立場で監査していない。',
      requiredNextJa: '上流ゲート後にのみ、keep / revise / split / merge / retireを判断する。',
    },
  ],
  boundedConclusionJa:
    '制度・公式資料は一枚岩の正解源ではなく、法令本文、公的説明、相談経路、限定マニュアル、選択事例という異なる権限面であり、現行性・個別適用・実装・結果を別々に確認する必要がある。',
  cannotYetSayJa: [
    'この8系統が現在の日本の法・制度・サービス・実装資料を十分に被覆するとは言えない。',
    'ローカルsnapshotから、現在の条文、制度、窓口、対象、運用を断定できない。',
    '公的資料に掲載された制度、支援機関、マニュアル、事例が個別に利用可能または有効とは言えない。',
    '法的判断、合理的配慮の十分性、サービス資格、支援機関の専門性、地域差を判断できない。',
  ],
};

export const OFFICIAL_INSTITUTIONAL_AUTHORITY_SEED_FREEZE = {
  freezeId: 'official_institutional_authority_seed_freeze_v0_2026_07_11',
  constructionInput: 'approved_local_registry_and_snapshot_metadata_only',
  newSourceOnboarded: false,
  liveVerificationPerformed: false,
  nivr180ResearchSeedUsedAsExpectedAnswer: false,
  supporterSeedUsedAsExpectedAnswer: false,
  respondentCorridorUsedAsExpectedAnswer: false,
  workplaceCorridorUsedAsExpectedAnswer: false,
  legacyAxiomUsedAsExpectedAnswer: false,
  crossSourceComparisonPerformed: false,
  evidenceCount: OFFICIAL_INSTITUTIONAL_AUTHORITY_CORRIDOR.evidence.length,
  mechanismBranchCount: OFFICIAL_INSTITUTIONAL_AUTHORITY_CORRIDOR.mechanismBranches.length,
  authority: 'source_authority_boundary_seed_not_current_policy_or_canonical_knowledge',
  knowledgePromoted: false,
} as const;

export function validateOfficialInstitutionalAuthorityLens(): string[] {
  const errors: string[] = [];
  const evidenceIds = new Set(
    OFFICIAL_INSTITUTIONAL_AUTHORITY_CORRIDOR.evidence.map((item) => item.evidenceId),
  );
  const roles = new Set(OFFICIAL_INSTITUTIONAL_AUTHORITY_INVENTORY.map((item) => item.role));

  if (OFFICIAL_INSTITUTIONAL_AUTHORITY_INVENTORY.length !== 8) {
    errors.push('authority_inventory_must_keep_8_bounded_local_source_families');
  }
  for (const requiredRole of [
    'legal_text',
    'public_guidance',
    'service_navigation',
    'employer_practice',
  ] as const) {
    if (!roles.has(requiredRole)) errors.push(`authority_role_missing:${requiredRole}`);
  }
  if (
    OFFICIAL_INSTITUTIONAL_AUTHORITY_CORRIDOR.evidence.some(
      (item) =>
        item.sourceActor !== 'research_or_policy' || item.evidenceSurface !== 'manifest_only',
    )
  ) {
    errors.push('authority_seed_must_remain_manifest_level_until_claim_review');
  }
  for (const branch of OFFICIAL_INSTITUTIONAL_AUTHORITY_CORRIDOR.mechanismBranches) {
    if (branch.evidenceIds.length === 0 || branch.evidenceIds.some((id) => !evidenceIds.has(id))) {
      errors.push(`authority_branch_trace_invalid:${branch.branchId}`);
    }
  }
  if (
    OFFICIAL_INSTITUTIONAL_AUTHORITY_INVENTORY.some(
      (item) => item.currentness !== 'local_snapshot_not_live_verified',
    )
  ) {
    errors.push('authority_inventory_must_not_claim_currentness');
  }
  if (
    OFFICIAL_INSTITUTIONAL_AUTHORITY_SEED_FREEZE.newSourceOnboarded ||
    OFFICIAL_INSTITUTIONAL_AUTHORITY_SEED_FREEZE.liveVerificationPerformed ||
    OFFICIAL_INSTITUTIONAL_AUTHORITY_SEED_FREEZE.nivr180ResearchSeedUsedAsExpectedAnswer ||
    OFFICIAL_INSTITUTIONAL_AUTHORITY_SEED_FREEZE.supporterSeedUsedAsExpectedAnswer ||
    OFFICIAL_INSTITUTIONAL_AUTHORITY_SEED_FREEZE.respondentCorridorUsedAsExpectedAnswer ||
    OFFICIAL_INSTITUTIONAL_AUTHORITY_SEED_FREEZE.workplaceCorridorUsedAsExpectedAnswer ||
    OFFICIAL_INSTITUTIONAL_AUTHORITY_SEED_FREEZE.legacyAxiomUsedAsExpectedAnswer ||
    OFFICIAL_INSTITUTIONAL_AUTHORITY_SEED_FREEZE.crossSourceComparisonPerformed ||
    OFFICIAL_INSTITUTIONAL_AUTHORITY_SEED_FREEZE.knowledgePromoted
  ) {
    errors.push('authority_seed_must_freeze_before_live_or_cross_lens_use');
  }
  return errors;
}
