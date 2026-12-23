import { INDEPENDENT_ASSESSMENT_FOUNDER_REVIEWED_INTEGRATION } from '@/lib/falconLab/independentAssessmentFounderReviewedIntegration';
import { CROSS_SOURCE_CASE_REVIEWS } from '@/lib/falconLab/independentAssessmentCrossSourceReview';
import {
  NIVR180_OFFICIAL_SOURCE_TRIAGE,
  NIVR180_PROFESSIONAL_PRACTICE_CORRIDOR,
} from '@/lib/falconLab/nivr180ProfessionalPracticeRefoundationLens';
import {
  OFFICIAL_INSTITUTIONAL_AUTHORITY_INVENTORY,
} from '@/lib/falconLab/officialInstitutionalAuthorityLens';
import { SUPPORT_RETRANSLATION_REFOUNDATION_CORRIDOR } from '@/lib/falconLab/supportRetranslationRefoundationCorridor';
import { WORKSITE_REFOUNDATION_CORRIDOR } from '@/lib/falconLab/worksiteRefoundationCorridorPilot';

const selectBranches = (
  corridor: { mechanismBranches: ReadonlyArray<{ branchId: string; titleJa: string }> },
  branchIds: string[],
) =>
  branchIds.map((branchId) => {
    const branch = corridor.mechanismBranches.find((item) => item.branchId === branchId);
    return {
      branchId,
      titleJa: branch?.titleJa ?? `missing:${branchId}`,
    };
  });

const selectEvidence = (
  corridor: {
    evidence: ReadonlyArray<{
      evidenceId: string;
      recordId: string;
      interactionReadingJa: string;
      counterReadingJa: string;
      missingContextJa: string[];
    }>;
  },
  evidenceIds: string[],
) =>
  evidenceIds.map((evidenceId) => {
    const evidence = corridor.evidence.find((item) => item.evidenceId === evidenceId);
    return {
      evidenceId,
      recordId: evidence?.recordId ?? 'missing',
      observationJa: evidence?.interactionReadingJa ?? `missing:${evidenceId}`,
      counterReadingJa: evidence?.counterReadingJa ?? `missing:${evidenceId}`,
      missingContextJa: evidence?.missingContextJa ?? [],
    };
  });

const case3Projection = CROSS_SOURCE_CASE_REVIEWS.find(
  (item) => item.caseId === 'cal-coordination-without-decision-owner',
);

const acceptedCase3 = INDEPENDENT_ASSESSMENT_FOUNDER_REVIEWED_INTEGRATION.acceptedChanges.find(
  (item) => item.id === 'case3_coordination_capability_information_relation',
);

const officialServiceNavigation = OFFICIAL_INSTITUTIONAL_AUTHORITY_INVENTORY.filter(
  (item) => item.role === 'service_navigation',
);

export const CASE3_COORDINATION_EVIDENCE_PRESSURE = {
  packetId: 'axiom_case3_coordination_evidence_pressure_v0_2026_07_13',
  status: 'source_separated_evidence_pressure_not_pattern_promotion',
  lane: 'Falcon Lab',
  targetQuestionJa:
    '会議や情報共有が存在しても、変更対象・決定主体・実装資源・見直し点が閉じないとき、何が機能不全を説明し、何はまだ説明できないか。',
  inheritedAuthority: {
    acceptedUseBoundary: 'structural_reconstruction_candidate',
    acceptedMeaningJa: acceptedCase3?.acceptedMeaningJa ?? 'missing:accepted_case3',
    ruleJa:
      '人工Case 3を正解例として再利用せず、既存の異なる証拠回廊へ問いを掛け、関係候補を強め・弱め・分割する。',
  },
  sourceWindows: [
    {
      sourceWindowId: 'supporter_practice_window',
      labelJa: '支援者実践の断片',
      actorJa: '支援者側の調査由来context reading',
      evidenceSurfaceJa: '低〜中解像度の支援機能信号',
      authorityJa:
        '紹介後の評価、本人説明、企業再接続、失敗時の戻り先が閉じるかを探索できる。',
      observations: selectEvidence(SUPPORT_RETRANSLATION_REFOUNDATION_CORRIDOR, [
        'ev_support_spt03',
        'ev_support_spt06',
        'ev_support_spt08',
      ]),
      branchRefs: selectBranches(SUPPORT_RETRANSLATION_REFOUNDATION_CORRIDOR, [
        'branch_referral_return_responsibility',
        'branch_consent_information_governance',
        'branch_organizational_capacity',
      ]),
      inferenceJa:
        '会議数より、翻訳責任・評価責任・紹介後の戻り回路の閉じ方が連携機能を左右する可能性がある。',
      cannotDecideJa:
        '日本の支援者一般の能力、会議の効果、特定組織の支援品質、本人・職場の結果。',
      biasRiskJa:
        '「連携」「本人中心」等の抽象語を具体行為へ分解せず、支援者の自己記述を機能成立と読むこと。',
    },
    {
      sourceWindowId: 'nivr180_professional_discipline_window',
      labelJa: 'NIVR No.180の判断規律',
      actorJa: '研究参加実務者・研究整理',
      evidenceSurfaceJa: '研究報告に基づく専門職実践の再構築',
      authorityJa:
        '本人同意、目的、必要最小情報、役割、権限、進捗、戻り先を具体化する判断規律を示す。',
      observations: selectEvidence(NIVR180_PROFESSIONAL_PRACTICE_CORRIDOR, [
        'ev_nivr180_03',
        'ev_nivr180_06',
        'ev_nivr180_08',
      ]),
      branchRefs: selectBranches(NIVR180_PROFESSIONAL_PRACTICE_CORRIDOR, [
        'branch_planning_as_revision_loop',
        'branch_coordination_as_governance',
        'branch_reflective_organizational_learning',
      ]),
      inferenceJa:
        '連携を会議開催から実装責任へ移すには、目的・担当・期限・権限・戻り先を更新可能な計画として扱う必要がある。',
      cannotDecideJa:
        'この規律を守れば結果が改善すること、日本の専門家の平均能力、唯一の良い連携モデル。',
      biasRiskJa:
        '能力項目や経験者意見を、専門家総意・支援効果・標準処方へ変換すること。',
      sourceTriageJa: NIVR180_OFFICIAL_SOURCE_TRIAGE.safeCandidateUses.join('／'),
    },
    {
      sourceWindowId: 'workplace_implementation_window',
      labelJa: '職場実装の断片',
      actorJa: '企業・職場側の匿名化文脈reading',
      evidenceSurfaceJa: '現在職場データ由来の仕事接触点',
      authorityJa:
        '情報があっても、職務・配置・人員・評価を変える権限と資源がなければ実装が閉じない可能性を探索できる。',
      observations: selectEvidence(WORKSITE_REFOUNDATION_CORRIDOR, [
        'ev_ws_wpl03',
        'ev_ws_wpl06',
        'ev_ws_wpl08',
      ]),
      branchRefs: selectBranches(WORKSITE_REFOUNDATION_CORRIDOR, [
        'branch_information_governance',
        'branch_open_state_coordination',
      ]),
      inferenceJa:
        '支援側の会議運営が良くても、実際の変更権限、人員、代替可能性、安全統制が閉じなければ同じ停滞が起こりうる。',
      cannotDecideJa:
        '支援者能力、本人の希望、会議運営の良否、職場側の悪意、介入効果。',
      biasRiskJa:
        '企業側の制約説明をそのまま不可変条件とみなす、または逆に全てを差別・姿勢へ還元すること。',
    },
    {
      sourceWindowId: 'official_authority_window',
      labelJa: '制度・公的入口の権限境界',
      actorJa: '厚生労働省・JEEDのローカルsnapshot',
      evidenceSurfaceJa: 'manifest-onlyの制度・相談経路索引',
      authorityJa:
        '相談経路や制度論点の確認先を示せるが、現場の利用可能性や専門性を証明しない。',
      observations: officialServiceNavigation.map((item) => ({
        evidenceId: item.sourceId,
        recordId: item.sourceId,
        observationJa: item.safeUseJa,
        counterReadingJa: item.cannotDecideJa,
        missingContextJa: ['live currentness', '地域運用', '担当者能力', '個別支援結果'],
      })),
      branchRefs: [],
      inferenceJa:
        '制度上の入口や機関の存在と、個別ケースで連携が機能することは別の命題である。',
      cannotDecideJa:
        '現在の空き、対象適合、受理、担当者能力、支援品質、継続接続、個別結果。',
      biasRiskJa:
        '公的機関の存在を、アクセス・運用・能力・結果が成立している証拠にすること。',
    },
    {
      sourceWindowId: 'founder_field_reality_window',
      labelJa: 'Founder現場知',
      actorJa: 'Founder一名の実務経験',
      evidenceSurfaceJa: '人間レビューで得たfield-reality signal',
      authorityJa:
        '既存仮説の盲点を発見し、支援運用可能性・共有基盤・参加者能力を別仮説として開く。',
      observations: [
        {
          evidenceId: 'founder_case3_field_signal',
          recordId: 'FOUNDER-CASE3-REVIEW',
          observationJa:
            '福祉・医療中心の会議では、雇用支援・アセスメント・連携目的・必要情報・決める内容の共有基盤が弱く、形式化する場合があるという現場知が示された。',
          counterReadingJa:
            '個人の質問の仕方だけでなく、参加者の知識・訓練・組織条件が主要な場合がある。',
          missingContextJa: [
            '対象会議の範囲',
            '反対事例',
            '参加者別の観察',
            '会議後の実装と結果',
          ],
        },
      ],
      branchRefs: [],
      inferenceJa:
        '個別ケースの調整手順だけでなく、参加者が仕事問題を見立てて実装へ翻訳できる共有基盤も独立して検査すべきである。',
      cannotDecideJa:
        '日本の支援専門家一般の水準、頻度、他領域への一般化、研修による改善効果。',
      biasRiskJa:
        '印象に残る泥臭い失敗を母集団全体へ拡張し、組織・職種ラベルで能力を推定すること。',
    },
  ],
  competingHypotheses: [
    {
      hypothesisId: 'h1_coordination_operability_gap',
      labelJa: 'H1 連携の運用可能性が閉じていない',
      mechanismJa:
        '本人の目的、変更対象、担当、決定権、期限、実装、見直し、戻り先が一続きにならず、会議が行為へ変換されない。',
      pressure: [
        { sourceWindowId: 'supporter_practice_window', direction: 'supports', noteJa: '紹介後責任と戻り回路の欠落が直接の探索対象になる。' },
        { sourceWindowId: 'nivr180_professional_discipline_window', direction: 'supports', noteJa: '目的・役割・権限・進捗を実装責任へ接続する規律が対応する。' },
        { sourceWindowId: 'workplace_implementation_window', direction: 'challenges', noteJa: '会議内の運用を整えても職場側の変更資源がなければ閉じない。' },
      ],
      discriminatingQuestionJa: 'この会議の後、本人が望む何を、誰が、どの権限で、いつまでに変更しますか。',
      currentReadingJa: '最有力の整理軸。ただし単独機序ではない。',
    },
    {
      hypothesisId: 'h2_information_participation_safety',
      labelJa: 'H2 情報参加安全が主要な遮断点である',
      mechanismJa:
        '共有目的・範囲・同意・修正・撤回・異議経路が不明なため、必要な情報や本人の意味が会議へ安全に入らない。',
      pressure: [
        { sourceWindowId: 'supporter_practice_window', direction: 'supports', noteJa: '情報統治を継続支援の一部として保持する。' },
        { sourceWindowId: 'workplace_implementation_window', direction: 'challenges', noteJa: '情報統治後も条件不変なら権限・人員・評価など別機序が主要。' },
        { sourceWindowId: 'founder_field_reality_window', direction: 'cannot_close', noteJa: 'Founder信号は共有基盤を示すが、情報安全を主因とは確定しない。' },
      ],
      discriminatingQuestionJa: '本人は、何が誰に何の目的で共有され、どこで修正・撤回できると理解していますか。',
      currentReadingJa: '必須の並行安全境界。自動的な主説明にはしない。',
    },
    {
      hypothesisId: 'h3_support_capacity_constraint',
      labelJa: 'H3 支援側の実践容量・共有基盤が不足している',
      mechanismJa:
        '参加者が雇用支援、アセスメント、仕事条件、連携目的を相互翻訳する知識・相談・省察環境を持たず、会議が形式化する。',
      pressure: [
        { sourceWindowId: 'founder_field_reality_window', direction: 'supports', noteJa: '盲点を開く直接の人間field signal。' },
        { sourceWindowId: 'nivr180_professional_discipline_window', direction: 'supports', noteJa: '更新可能な能力枠と組織的省察の必要性を示す。' },
        { sourceWindowId: 'supporter_practice_window', direction: 'challenges', noteJa: '組織容量と個別支援効果は分けて検証する必要がある。' },
      ],
      discriminatingQuestionJa: '参加者は、どの観察からどの仕事条件を変えるかを説明し、誤った見立てを修正できますか。',
      currentReadingJa: '独立仮説として保持。日本の専門家一般の能力評価へ広げない。',
    },
    {
      hypothesisId: 'h4_workplace_implementation_constraint',
      labelJa: 'H4 職場の変更権限・資源が閉じている',
      mechanismJa:
        '見立てや情報共有は成立していても、職務・配置・人員・評価・安全統制を変える人と資源が会議に接続していない。',
      pressure: [
        { sourceWindowId: 'workplace_implementation_window', direction: 'supports', noteJa: '変更権限、人員、代替、安全を独立の実装条件として示す。' },
        { sourceWindowId: 'nivr180_professional_discipline_window', direction: 'supports', noteJa: '本人・企業双方と仕事条件を同じ分析面に置く。' },
        { sourceWindowId: 'official_authority_window', direction: 'cannot_close', noteJa: '制度・機関の存在は現場実装力を決めない。' },
      ],
      discriminatingQuestionJa: '職務・配置・人員・評価を実際に変えられる人は参加し、どの制約を動かせますか。',
      currentReadingJa: '支援能力へ吸収しない別枝。',
    },
    {
      hypothesisId: 'h5_person_goal_or_stage_mismatch',
      labelJa: 'H5 本人の目的・相談段階と会議の目的がずれている',
      mechanismJa:
        '本人は探索・保留・変更なしを望む段階なのに、周囲が実装会議として扱う、または本人の目的を確認せず変更なしを機能不全と読む。',
      pressure: [
        { sourceWindowId: 'nivr180_professional_discipline_window', direction: 'supports', noteJa: '本人の意思・目標・異議を計画より先に置く必要がある。' },
        { sourceWindowId: 'supporter_practice_window', direction: 'cannot_close', noteJa: '支援機能信号だけでは本人の目的を観測できない。' },
        { sourceWindowId: 'workplace_implementation_window', direction: 'cannot_close', noteJa: '職場側データだけでは本人が変更を望むか決められない。' },
      ],
      discriminatingQuestionJa: '本人はこの場で、決める・探索する・保留する・何も変えない、のどれを望んでいますか。',
      currentReadingJa: '無機能という早期判定を止める反仮説。',
    },
    {
      hypothesisId: 'h6_institutional_access_constraint',
      labelJa: 'H6 制度・地域の利用条件が接続を閉じている',
      mechanismJa:
        '適切な相談経路が見つからない、対象・地域・時期・受理条件が合わないため、役割を決めても実装先へつながらない。',
      pressure: [
        { sourceWindowId: 'official_authority_window', direction: 'supports', noteJa: '相談先候補の索引は存在する。' },
        { sourceWindowId: 'official_authority_window', direction: 'challenges', noteJa: '同じ資料が利用可能性・能力・結果を決められないと明示する。' },
        { sourceWindowId: 'founder_field_reality_window', direction: 'cannot_close', noteJa: '個人の現場知から制度・地域差の頻度は決められない。' },
      ],
      discriminatingQuestionJa: '必要な役割を担う先は、今この地域・対象・時期で実際に利用でき、戻り回路まで持ちますか。',
      currentReadingJa: '公式入口の存在だけで弱めてはならない保留枝。',
    },
  ],
  reconstructionResult: {
    form: 'prioritized_bundle_of_distinct_relation_candidates',
    primarySpineJa:
      '本人の目的 → 変更対象 → 決定主体・権限 → 実装資源 → 期限・観察 → 見直し・戻り先、という運用連鎖を主軸にする。',
    parallelSafetyJa:
      '情報参加安全は全段階に並行する境界であり、通常は会議機能不全の単独主因と先回りしない。',
    separateBranchesJa: [
      '支援側の実践容量・組織的省察',
      '職場側の変更権限・人員・代替・安全統制',
      '本人の目的・相談段階',
      '制度・地域の実利用可能性',
    ],
    notCollapsedJa:
      '「連携不足」「専門性不足」「情報不足」の一語に統合しない。どの枝が主要かは同一ケース内の追加情報で識別する。',
    currentAuthorityJa:
      'Case 3の structural_reconstruction_candidate を、単一関係候補から優先順位つき複数枝へ精密化する Evidence Pressure 結果。Axiomコアやruntimeは変更しない。',
  },
  nextBestQuestionSequence: [
    '本人は、この場で何を変えたい／探索したい／保留したいですか。',
    '変えたい対象は、仕事・生活保障・健康時間・支援利用のどの具体条件ですか。',
    'その条件を実際に変更できる人は誰で、どの権限と資源を持っていますか。',
    '実装しない場合、本人の選択、情報安全、支援容量、職場資源、制度条件のどこが閉じていますか。',
    'いつ何を観察し、外れたとき誰がどこへ戻って見立てを変えますか。',
  ],
  productProjectionPressure: {
    status: 'downstream_projection_not_evidence',
    sourceCaseId: case3Projection?.caseId ?? 'missing:case3_projection',
    convergence: case3Projection?.convergence ?? [],
    preservedTension: case3Projection?.preservedTension ?? 'missing:case3_projection',
    ruleJa:
      '以前のcross-source Case 3投影は問い漏れの確認にだけ使い、このEvidence Pressureを証明する根拠として上流へ逆流させない。',
  },
  holisticCoverage: [
    { lens: '困難発生・未発生', state: 'missing', noteJa: 'どの場面で会議が機能／非機能になるかの比較結果がない。' },
    { lens: '困難解消・未解消', state: 'partial', noteJa: '実装・戻り回路の問いはあるが、結果記録がない。' },
    { lens: '支援ニーズの形成・未形成', state: 'covered_as_hypothesis', noteJa: '目的、情報参加、共有基盤、制度接続を競合仮説として保持した。' },
    { lens: '症状・機能と仕事条件の相互作用', state: 'missing', noteJa: 'Case 3は診断非依存であり、具体的な個人・職務条件をまだ含まない。' },
  ],
  closure: {
    usableNowJa: [
      '相談時に六つの競合仮説を落とさず、一つずつ識別する質問順序',
      '情報安全を弱めず、主説明への自動昇格も防ぐ関係整理',
      '支援実践容量と職場実装力を別枝で扱う構造',
    ],
    heldJa: [
      'どの枝が高頻度か',
      'どの問い・介入が結果を改善するか',
      '日本の会議・専門家の一般的水準',
      'Axiom中核パターンへの昇格',
    ],
    reopenWithJa: [
      '同一ケース内の会議前後の目的・決定・実装・見直し記録',
      '機能した場合としなかった場合の反対事例',
      '本人・支援者・職場それぞれから見た結果と副作用',
    ],
  },
  boundary: {
    newSourceOnboarded: false,
    sourceFamiliesMerged: false,
    founderSignalGeneralized: false,
    outcomeValidated: false,
    candidatePatternPromoted: false,
    coreMutated: false,
    runtimeChanged: false,
    publicApproved: false,
  },
} as const;

export function validateCase3CoordinationEvidencePressure(): string[] {
  const packet = CASE3_COORDINATION_EVIDENCE_PRESSURE;
  const errors: string[] = [];
  if (packet.sourceWindows.length !== 5) errors.push('five_source_windows_required');
  if (new Set(packet.sourceWindows.map((item) => item.sourceWindowId)).size !== 5)
    errors.push('source_windows_must_remain_separate');
  if (packet.sourceWindows.some((item) => item.observations.length === 0))
    errors.push('each_source_window_requires_observation');
  if (
    packet.sourceWindows.some((item) =>
      item.branchRefs.some((branch) => branch.titleJa.startsWith('missing:')),
    )
  )
    errors.push('all_branch_references_must_resolve');
  if (packet.competingHypotheses.length !== 6) errors.push('six_competing_hypotheses_required');
  if (packet.competingHypotheses.some((item) => item.pressure.length < 3))
    errors.push('each_hypothesis_requires_plural_pressure');
  if (packet.inheritedAuthority.acceptedMeaningJa.startsWith('missing:'))
    errors.push('accepted_case3_lineage_required');
  if (packet.productProjectionPressure.sourceCaseId.startsWith('missing:'))
    errors.push('product_projection_lineage_required');
  if (Object.values(packet.boundary).some(Boolean))
    errors.push('evidence_pressure_must_not_merge_generalize_validate_promote_run_or_publish');
  return errors;
}
