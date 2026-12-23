import {
  NBL_CONSULTATION_CASE_V2_PRODUCTION_BRIEFS,
  NBL_CONSULTATION_CASE_V2_SOURCE_LENS_IDS,
  type NblConsultationProductBrief,
  type NblKnowledgeLayerId,
  type NblSourceLensId,
} from './nblConsultationCaseV2ProductCoDevelopment';
import { NBL_CURRENT_30_CONSULTATION_CASE_AUDIT } from './nblConsultationCaseV2PortfolioAudit';
import {
  NBL_CONSULTATION_CASE_V2_FINAL_MIGRATION_ALIASES,
  NBL_CONSULTATION_CASE_V2_FINAL_MIGRATION_BRIEFS,
} from './nblConsultationCaseV2MigrationFinalBatch';
import { NBL_WORK_DESIGN_GUIDE_V2_SYSTEMS } from './nblWorkDesignGuideV2';

export type NblConsultationMigrationDisposition =
  | 'carry_forward_canonical'
  | 'merge_as_entry_alias'
  | 'deep_rebuild';

export type NblConsultationCaseV2MigrationBrief = NblConsultationProductBrief & {
  portfolioRole: 'current_portfolio_migration';
  legacyEntries: Array<{
    caseId: string;
    labelJa: string;
    disposition: NblConsultationMigrationDisposition;
  }>;
  currentQuestionJa: string;
  migrationDeltaJa: string;
  mergeRefutationJa?: string;
};

export type NblConsultationCaseV2MigrationAlias = {
  targetBriefId: string;
  legacyEntry: NblConsultationCaseV2MigrationBrief['legacyEntries'][number];
  currentQuestionJa: string;
  migrationDeltaJa: string;
  mergeRefutationJa: string;
};

const layer = (
  layerId: NblKnowledgeLayerId,
  sourceLensRefs: NblSourceLensId[],
  useJa: string,
  status: 'present' | 'partial' = 'present',
) => ({ layerId, sourceLensRefs, useJa, status });

export const NBL_CONSULTATION_CASE_V2_MIGRATION_BRIEFS: NblConsultationCaseV2MigrationBrief[] = [
  {
    briefId: 'CC2-MIG-01',
    gapId: 'MIGRATION-health-time-morning-drowsiness',
    portfolioRole: 'current_portfolio_migration',
    legacyEntries: [
      {
        caseId: 'health-time',
        labelJa: '通院と回復時間が読めない',
        disposition: 'carry_forward_canonical',
      },
      {
        caseId: 'morning-drowsiness',
        labelJa: '午前中の眠気で注意される',
        disposition: 'merge_as_entry_alias',
      },
    ],
    currentQuestionJa: '疲れやすい人や朝が弱い人には、勤務時間や休憩をどう調整すればよいか。',
    migrationDeltaJa:
      '症状名から勤務変更へ直行せず、仕事の山を移せる場合と、時刻を決められない中断を区別する。中断時に自分で保存できるか、交代が必要か、戻って参加できるかで対応を分け、回復・品質・評価・本人の希望も残す。旧二入口は引き続き同じ事例へ接続する。',
    mergeRefutationJa:
      '午前中の眠気に、一般の時間設計では扱えない安全上の切迫、差別・懲戒過程、又は別個の情報統制問題が確認された場合は統合を取り消し、独立事例へ戻す。',
    titleJa: '体調の波と仕事の山を、同じ時間軸で設計する',
    openingFragmentJa:
      '通院後や午前中など体調に波がある時間へ、判断や締切が重なり、仕事を続けられるか不安です。',
    primaryPositionId: 'person_current_worker',
    phaseId: 'ongoing_work',
    risk: 'standard',
    partialPerspectiveJa:
      '本人が感じる波は重要だが、病状だけで勤務変更を決めない。通院・睡眠・回復、具体的作業、時間帯、通勤、品質基準、相談しやすさがどう重なるかはまだ分からない。',
    sourceLensRefs: [
      'person_nanbyo',
      'person_employment',
      'supporter_toku18',
      'supporter_nanbyo',
      'workplace_company',
      'historical_abc_b',
      'document_japanese_domestic',
      'document_overseas',
      'bounded_outcome_revision',
    ],
    knowledgeLayers: [
      layer(
        'respondent_data',
        ['person_nanbyo', 'person_employment'],
        '本人側の体調変動、通院、回復、勤務時間、具体的仕事との接触を、診断名へ圧縮せず保持する。',
      ),
      layer(
        'supporter_data',
        ['supporter_toku18', 'supporter_nanbyo'],
        '生活・健康時間と仕事工程の翻訳、相談経路、職場側の調整余地を支援実践の部分視点として使う。',
      ),
      layer(
        'external_evidence',
        ['document_japanese_domestic', 'document_overseas'],
        '勤務・回復・環境調整の選択肢を検討する背景とし、個人への適用や効果を確定しない。',
      ),
      layer(
        'implementation_actor_conditions',
        ['workplace_company', 'historical_abc_b', 'bounded_outcome_revision'],
        '工程変更、品質責任、確認担当、試行期間、本人・職場双方の負担と結果の戻し先を分ける。',
      ),
    ],
    hypotheses: [
      {
        hypothesisId: 'M01-H1',
        kind: 'primary',
        statementJa:
          '通院・回復・立ち上がりの時間と、判断・締切・対人対応の山が同じ時間帯に集中している。',
        wouldReviseJa: '時間帯や工程を変えても、同じ作業困難と翌日への影響が変わらない。',
      },
      {
        hypothesisId: 'M01-H2',
        kind: 'alternative',
        statementJa:
          '時間の長さだけでなく、必要な時に中断する方法や、戻った時の作業状態・決定事項が共有されていない。変更情報や評価基準の曖昧さも重なっている。',
        wouldReviseJa:
          '必要な時に安全に中断・再開でき、仕事条件も明確なのに、特定時間帯の困難や回復不足が残る。',
      },
      {
        hypothesisId: 'M01-H3',
        kind: 'counter',
        statementJa:
          '本人は現在の勤務や共有範囲を変えたくなく、職場試行より治療・生活上の確認又は現状維持を選ぶことが合理的である。',
        wouldReviseJa: '本人が仕事側の特定条件を変える小さな試行を望む。',
      },
    ],
    discriminatingQuestionJa:
      '困るのは、仕事が重なる時間帯、必要な時に抜けて戻ること、それとも指示や確認の仕方など別のことですか。',
    branches: [
      {
        branchId: 'M01-B1',
        conditionJa: '特定の時間帯に、締切・判断・対人負荷が集中している。',
        nextMoveJa:
          '本人が選ぶ範囲で、負荷が集中する工程を選び、仕事の山を移す案と必要な休憩・分担を組み合わせる。当日だけでなく翌日の回復と仕事の質を確認する。',
        guideUnitId: 'GUIDE-04',
        readinessSystemId: 'WDG2-04',
      },
      {
        branchId: 'M01-B2',
        conditionJa: '時間帯より、変更情報・確認先・品質基準・評価の曖昧さが困難を増やしている。',
        nextMoveJa:
          '勤務時間を先に変えず、対象作業の完了条件、確認先、変更手順を一つの工程表にして試す。',
        guideUnitId: 'GUIDE-05',
        readinessSystemId: 'WDG2-03',
      },
      {
        branchId: 'M01-B3',
        conditionJa: '中断の時刻は決められないが、作業を安全に保存して後から再開できる。',
        nextMoveJa:
          '交代要員を足すことから始めず、中断してよい範囲、途中の状態の残し方、再開時の確認先を決める。本人が望む方法で、事情の説明を毎回繰り返さずに使えるか確かめる。戻った時に仕事を詰め込んでいないかも見る。',
        guideUnitId: 'GUIDE-04',
        readinessSystemId: 'WDG2-04',
        readinessSectionId: 'time-interruption',
      },
      {
        branchId: 'M01-B4',
        conditionJa:
          '対面対応や工程を誰かへ渡す必要がある、又は中断すると大切な決定に参加できない。',
        nextMoveJa:
          '交代が必要なら、担当名だけでなく必要な時に間に合うか、相手の仕事と受入余力まで確認する。会議等では、決定事項や本人の意見を戻す方法を検討し、担当から外すだけで解決としない。安全な中断・交代を確保できなければ通常の試行に進まず、権限者が工程・配置・受入量を見直す。',
        guideUnitId: 'GUIDE-04',
        readinessSystemId: 'WDG2-04',
        readinessSectionId: 'time-interruption',
      },
    ],
    personControlJa:
      '本人は体調・診断の共有範囲、試す仕事条件、現状維持、医療・生活側の確認を先にする選択を決められる。',
    authorityBoundaryJa:
      '健康・治療判断は本人と医療側、工程・品質・配置は職場の権限者、支援者は相互作用の翻訳候補を支える。',
    stopConditionsJa:
      '急な健康悪化、重大安全リスク、安全な中断・交代が確保できない場合、本人が望まない情報要求、評価・雇用判断の即断では通常の試行を止める。切迫した必要への対応を、体制の完成まで待たせない。',
    outcomeRevisionJa:
      '予定した変更が実際に使えたかを先に確かめる。中断できても、戻った後の手戻りや本人が望む参加の減少があれば成功で括らない。再開もできるのに回復が足りなければ、総負荷・通勤・健康条件等へ戻る。当日と翌日の回復、品質、本人と同僚の負担、現状維持の希望を分け、未実施を無効と取り違えず見直す。',
    claimCeiling: 'product_development_hypothesis',
  },
  {
    briefId: 'CC2-MIG-02',
    gapId: 'MIGRATION-evaluation',
    portfolioRole: 'current_portfolio_migration',
    legacyEntries: [
      {
        caseId: 'evaluation',
        labelJa: '意欲が続かないと言われる',
        disposition: 'deep_rebuild',
      },
    ],
    currentQuestionJa: '本人の意欲をどう高めればよいか。',
    migrationDeltaJa:
      '意欲を本人内の原因として扱わず、役割、成果基準、練習機会、フィードバック、配慮後の機会縮小、本人が選ぶ安定と成長の関係を競合仮説に分ける。次の一手を動機づけから、評価可能な仕事条件と再選択へ変える。',
    titleJa: '「意欲が続かない」を、役割・評価・学習条件の仮説に開く',
    openingFragmentJa:
      '評価面談で「意欲が続かない」と言われますが、何を期待され、何を学べば評価が変わるのか分かりません。',
    primaryPositionId: 'person_current_worker',
    phaseId: 'quality_growth',
    risk: 'standard',
    partialPerspectiveJa:
      '行動量の低下や上司の評価は観察の一部であり、本人の意欲・能力を確定しない。役割期待、仕事量、裁量、フィードバック、学習機会、健康・生活上の制約、本人が望む働き方はまだ分からない。',
    sourceLensRefs: [
      'person_employment',
      'supporter_toku18',
      'supporter_nanbyo',
      'workplace_company',
      'historical_abc_a',
      'historical_abc_c',
      'workshop_analyst_lens_1',
      'document_japanese_domestic',
      'document_overseas',
      'bounded_outcome_revision',
    ],
    knowledgeLayers: [
      layer(
        'respondent_data',
        ['person_employment'],
        '本人から見た役割、評価、成長、働き続け方、相談後の機会変化を保持する。',
      ),
      layer(
        'supporter_data',
        ['supporter_toku18', 'supporter_nanbyo'],
        '支援者が観察する継続・参加課題を、本人の動機へ還元せず仕事条件へ翻訳する。',
      ),
      layer(
        'external_evidence',
        ['document_japanese_domestic', 'document_overseas'],
        '評価・役割・能力開発の論点を背景として使い、特定の人事措置や効果を確定しない。',
      ),
      layer(
        'implementation_actor_conditions',
        [
          'workplace_company',
          'historical_abc_a',
          'historical_abc_c',
          'workshop_analyst_lens_1',
          'bounded_outcome_revision',
        ],
        '目標設定者、仕事配分者、評価者、育成担当、本人の選択と、機会縮小・負担移転・結果更新を分ける。',
      ),
    ],
    hypotheses: [
      {
        hypothesisId: 'M02-H1',
        kind: 'primary',
        statementJa:
          '役割と成果基準、練習機会、フィードバックが曖昧で、本人が何を変えればよいか判断できない。',
        wouldReviseJa: '期待・基準・練習機会が明確でも、本人はその役割や学習を望んでいない。',
      },
      {
        hypothesisId: 'M02-H2',
        kind: 'alternative',
        statementJa:
          '配慮や失敗回避を理由に役割・裁量・学習機会が先回りして縮小され、行動の減少が意欲低下として評価されている。',
        wouldReviseJa:
          '役割と機会は維持され、本人も利用できているが、別の健康・生活・対人条件が行動を制約している。',
      },
      {
        hypothesisId: 'M02-H3',
        kind: 'counter',
        statementJa:
          '本人は現在の安定した役割を選び、拡大や昇進を望んでいないため、成長機会を増やすこと自体が望ましいとは限らない。',
        wouldReviseJa: '本人が役割拡大又は異なる評価機会を望むが、選択肢を提示されていない。',
      },
    ],
    discriminatingQuestionJa:
      '本人が望む役割と安定を確認した上で、行動が減る前に、期待・仕事配分・練習機会・フィードバックのどれが変わりましたか。',
    branches: [
      {
        branchId: 'M02-B1',
        conditionJa: '本人は学習や役割拡大を望むが、期待・基準・練習機会が曖昧である。',
        nextMoveJa:
          '評価を保留したまま、対象業務一つの完了条件、練習場面、フィードバック日を合意し、学習可能性を確認する。',
        guideUnitId: 'GUIDE-05',
        readinessSystemId: 'WDG2-03',
      },
      {
        branchId: 'M02-B2',
        conditionJa: '本人は現在の安定を望む、又は配慮後に機会が先回りして縮小されている。',
        nextMoveJa:
          '役割拡大を前提にせず、現状維持・再拡大・別役割の選択肢と、各選択の評価・所得・負担を本人と確認する。',
        guideUnitId: 'GUIDE-03',
        readinessSystemId: 'WDG2-09',
      },
    ],
    personControlJa:
      '本人は安定、学習、役割拡大、別役割、保留を同格に選び、評価面談へ同席者又は別経路を求められる。',
    authorityBoundaryJa:
      '本人が目標と情報共有を選び、管理者が仕事期待を明示し、人事が評価制度と機会の公正を点検する。支援者は意欲や適性を確定しない。',
    stopConditionsJa:
      '報復・退職強要の懸念、本人不在の機会縮小、診断名による役割制限、未合意の評価変更、健康危機がある場合は通常の育成試行を止める。',
    outcomeRevisionJa:
      '成果の質だけでなく、役割の選択、学習機会、評価の納得、健康・生活負担、同僚負担、機会縮小を分け、改善・不変・悪化・混合で見立てを更新する。',
    claimCeiling: 'product_development_hypothesis',
  },
  {
    briefId: 'CC2-MIG-03',
    gapId: 'MIGRATION-quality-error-safety',
    portfolioRole: 'current_portfolio_migration',
    legacyEntries: [
      {
        caseId: 'quality-error-safety',
        labelJa: 'ミスをどう扱うか迷う',
        disposition: 'carry_forward_canonical',
      },
    ],
    currentQuestionJa: 'ミスが多い人に、この仕事を続けさせてよいか。',
    migrationDeltaJa:
      '人を仕事に残すか外すかへ直行せず、直近の事実を、可逆的な手戻り、品質上の損失、安全上の高損失、検知可能性、発生条件、既存の防護へ分ける。通常の工程改善と、権限者が先に仕事を止める安全経路を別の分岐にする。',
    titleJa: '「任せる／外す」の前に、ミスをリスクと学習条件へ分ける',
    openingFragmentJa:
      'ミスが続き、現場から「もう任せられない」と言われていますが、安全の問題なのか、やり方を変えて確かめられる問題なのか整理できません。',
    primaryPositionId: 'manager_supervisor',
    phaseId: 'ongoing_work',
    risk: 'high_loss',
    partialPerspectiveJa:
      '管理者の品質・安全への懸念は重要だが、「ミス」という集計だけでは本人の能力、健康、適性、雇用判断を確定しない。具体的な作業、結果の重大性、検知と復旧、時間・中断・指示条件、既存の工程防護はまだ分からない。',
    sourceLensRefs: [
      'person_employment',
      'supporter_toku18',
      'supporter_nanbyo',
      'workplace_company',
      'historical_abc_b',
      'historical_abc_c',
      'workshop_analyst_lens_2',
      'document_japanese_domestic',
      'document_overseas',
      'bounded_outcome_revision',
    ],
    knowledgeLayers: [
      layer(
        'respondent_data',
        ['person_employment'],
        '本人から見た作業、指示、時間、中断、疲労、評価、不利益を、ミスの原因へ自動変換せず保持する。',
      ),
      layer(
        'supporter_data',
        ['supporter_toku18', 'supporter_nanbyo'],
        '支援者の観察を、本人の注意力評価ではなく、工程・確認・伝達・支援条件を開く部分視点として使う。',
      ),
      layer(
        'external_evidence',
        ['document_japanese_domestic', 'document_overseas'],
        '品質・安全・アクセス設計の論点を背景として使い、個人の適性又は特定措置の効果を確定しない。',
      ),
      layer(
        'implementation_actor_conditions',
        [
          'workplace_company',
          'historical_abc_b',
          'historical_abc_c',
          'workshop_analyst_lens_2',
          'bounded_outcome_revision',
        ],
        '工程所有者、品質・安全責任者、人事、本人の権限を分け、実装有無、検知、復旧、負担移転、評価影響を追う。',
      ),
    ],
    hypotheses: [
      {
        hypothesisId: 'M03-H1',
        kind: 'primary',
        statementJa:
          '可逆的な入力漏れや手戻りが、締切前の集中、中断、確認点の不足によって増え、安全上の危険と一括りにされている。',
        wouldReviseJa: 'ミスが不可逆又は重大な危害へ直結し、既存の防護でも発生前に止められない。',
      },
      {
        hypothesisId: 'M03-H2',
        kind: 'alternative',
        statementJa:
          '本人側の変化だけでなく、指示変更、例外処理、速度、割込み、教育・確認担当の不在が、エラーの発生又は発見遅れを作っている。',
        wouldReviseJa:
          '作業条件と防護が安定していても同じ種類のエラーが再現し、別の確認が必要になる。',
      },
      {
        hypothesisId: 'M03-H3',
        kind: 'counter',
        statementJa:
          '高損失又は検知不能な安全リスクであり、小さな仕事試行を先に行うこと自体が不適切で、権限者による停止と専門確認が必要である。',
        wouldReviseJa: '結果が可逆的で早期検知でき、安全責任者が防護付きの限定試行を承認できる。',
      },
    ],
    discriminatingQuestionJa:
      '直近の一件は、どの作業で起き、手戻り・品質・安全のどれに影響し、いつ誰が検知でき、検知できなければ何が起きましたか。',
    branches: [
      {
        branchId: 'M03-B1',
        conditionJa: '不可逆又は重大な安全影響があり、早期検知と防護条件を確認できない。',
        nextMoveJa:
          '通常の改善試行を止め、対象工程を切り離し、安全・品質責任者が危険源、必要な防護、再開権限を確認する。これを本人の雇用適性判断へ直結させない。',
        guideUnitId: 'GUIDE-04',
        readinessSystemId: 'WDG2-05',
      },
      {
        branchId: 'M03-B2',
        conditionJa: '影響は可逆的で検知でき、特定の中断・締切・確認条件に集中している。',
        nextMoveJa:
          '一工程だけに確認点又は中断ルールを置き、手戻り、品質、本人負担、確認者負担を期限付きで比較する。',
        guideUnitId: 'GUIDE-02',
        readinessSystemId: 'WDG2-03',
      },
      {
        branchId: 'M03-B3',
        conditionJa: '指示が食い違い、聞き直すと叱責や不利益を受ける心配から確認できなくなっている。',
        nextMoveJa:
          '質問練習を増やす前に、本人が話せる別の担当と共有範囲を確かめる。職場の決定者は指示の食い違いと返答方法を直し、申告された出来事の確認は利害関係から独立した経路へつなぐ。未確認のまま事実を断定せず、必要な安全確保まで待たせない。',
        guideUnitId: 'GUIDE-04',
        readinessSystemId: 'WDG2-01',
      },
    ],
    personControlJa:
      '本人は事実確認へ参加し、健康情報の共有範囲、同席者、説明の訂正、通常試行へ進まない選択を決められる。安全上の停止権限とは分ける。',
    authorityBoundaryJa:
      '安全・品質責任者が工程停止と再開条件を決め、管理者が工程・教育・確認を設計し、人事が評価・雇用判断を別手続で扱う。支援者は適性を確定しない。',
    stopConditionsJa:
      '重大危害の可能性、防護不明、事実確認前の排除、診断名からの危険推定、報復又は雇用判断への短絡がある場合は通常の小試行を止める。',
    outcomeRevisionJa:
      'エラーの種類、頻度、検知時点、復旧、品質・安全、本人・確認者の負担、役割・評価への影響を分け、改善・不変・悪化・混合・未実装で仮説を更新する。',
    claimCeiling: 'product_development_hypothesis',
  },
  {
    briefId: 'CC2-MIG-04',
    gapId: 'MIGRATION-support-plan-not-workplace',
    portfolioRole: 'current_portfolio_migration',
    legacyEntries: [
      {
        caseId: 'support-plan-not-workplace',
        labelJa: '支援計画が職場に届かない',
        disposition: 'carry_forward_canonical',
      },
    ],
    currentQuestionJa: '支援計画に書いた配慮を企業に伝えればよいですか。',
    migrationDeltaJa:
      '文書を送ることを連携・実装とみなさず、本人が実現したいことと共有選択、対象となる具体的仕事条件、実行権限者、資源、実装日、確認日、戻り先を一つの責任連鎖にする。本人が共有又は変更を望まない場合も独立した分岐として残す。',
    titleJa: '支援計画を、本人統制のある仕事条件と実装責任へ翻訳する',
    openingFragmentJa:
      '支援計画には「疲労への配慮が必要」とありますが、職場では何を誰が変えるのか決まらず、計画を渡したところで止まっています。',
    primaryPositionId: 'employment_supporter',
    phaseId: 'ongoing_work',
    risk: 'standard',
    partialPerspectiveJa:
      '支援計画は支援側の重要な観察と提案だが、本人の現在の希望、共有同意、月末の具体的仕事、職場の権限・人員・安全条件を単独では確定しない。文書受領は実装でも結果でもない。',
    sourceLensRefs: [
      'person_nanbyo',
      'person_employment',
      'supporter_toku18',
      'supporter_nanbyo',
      'workplace_company',
      'historical_abc_c',
      'workshop_analyst_lens_1',
      'document_japanese_domestic',
      'document_overseas',
      'bounded_outcome_revision',
    ],
    knowledgeLayers: [
      layer(
        'respondent_data',
        ['person_nanbyo', 'person_employment'],
        '本人から見た疲労、仕事、生活、相談、共有選択を、支援計画の記述より下位に置かず保持する。',
      ),
      layer(
        'supporter_data',
        ['supporter_toku18', 'supporter_nanbyo'],
        '支援計画と支援者の見立てを、仕事条件への翻訳候補として使い、職場命令又は本人事実へ変換しない。',
      ),
      layer(
        'external_evidence',
        ['document_japanese_domestic', 'document_overseas'],
        '連携・配慮・実装を検討する背景とし、現在法、個人適合、効果を確定しない。',
      ),
      layer(
        'implementation_actor_conditions',
        [
          'workplace_company',
          'historical_abc_c',
          'workshop_analyst_lens_1',
          'bounded_outcome_revision',
        ],
        '本人、支援者、受領者、職場決裁者、実行担当の権限と、未実装、代替案、結果返却を別状態で追う。',
      ),
    ],
    hypotheses: [
      {
        hypothesisId: 'M04-H1',
        kind: 'primary',
        statementJa:
          '「疲労への配慮」などの支援用語が、月末残業、急な確認依頼、回復時間、優先順位、評価期間のどれを変える話か翻訳されていない。',
        wouldReviseJa:
          '対象仕事と変更条件は具体的だが、権限者、要員又は実装期限がなく動いていない。',
      },
      {
        hypothesisId: 'M04-H2',
        kind: 'alternative',
        statementJa:
          '翻訳案はあるが、職場側の決裁・要員・安全責任と支援側の結果回収がつながらず、文書受領が完了扱いになっている。',
        wouldReviseJa: '実行責任と確認日はあるが、本人の目標又は共有範囲と一致していない。',
      },
      {
        hypothesisId: 'M04-H3',
        kind: 'counter',
        statementJa:
          '本人は計画の共有又は職場変更を望んでおらず、支援者が善意で連携を進めることが本人統制と信頼を損なう。',
        wouldReviseJa: '本人が目的、受領者、共有範囲、試す仕事条件を選び、限定的な実装を望む。',
      },
    ],
    discriminatingQuestionJa:
      '本人が実現したいことを一つ選ぶと、この計画の一文は、どの仕事条件を、誰が、いつ変え、何を見て続行・中止・修正する提案になりますか。',
    branches: [
      {
        branchId: 'M04-B1',
        conditionJa: '本人が限定共有と一つの仕事条件変更を望み、職場に実行権限者がいる。',
        nextMoveJa:
          '計画の一文を対象作業、変更内容、担当、実装日、確認日、戻り先へ変換し、実装できない場合も理由と代替案を本人へ返す。',
        guideUnitId: 'GUIDE-05',
        readinessSystemId: 'WDG2-07',
      },
      {
        branchId: 'M04-B2',
        conditionJa: '本人の目的・共有選択が未確認、又は受領者と利用目的が広すぎる。',
        nextMoveJa:
          '計画全文の送付を止め、本人と目的、受領者、最小情報、保留・撤回を確認する。職場では個人情報なしで確認できる仕事条件から始める。',
        guideUnitId: 'GUIDE-01',
        readinessSystemId: 'WDG2-02',
      },
    ],
    personControlJa:
      '本人は計画を共有しない、範囲を狭める、表現を訂正する、仕事変更を保留する、同席者と結果返却先を選ぶことができる。',
    authorityBoundaryJa:
      '本人が目標と情報共有を選び、支援者が翻訳候補を作り、職場の権限者が業務・要員・安全を決裁する。支援計画は職場命令又は医療判断を代行しない。',
    stopConditionsJa:
      '本人同意のない共有、目的外利用、診断・支援ラベルからの職務排除、実行責任者不在、負担又は安全悪化、未実装を本人の非協力と扱う場合は進めない。',
    outcomeRevisionJa:
      '受領、翻訳、決裁、実装、未実装を分け、仕事、疲労・回復、生活、本人・同僚・支援者の負担、不利益、本人の再選択から計画と仕事設計を見直す。',
    claimCeiling: 'product_development_hypothesis',
  },
  {
    briefId: 'CC2-MIG-05',
    gapId: 'MIGRATION-training-menu-followup',
    portfolioRole: 'current_portfolio_migration',
    legacyEntries: [
      {
        caseId: 'training-menu',
        labelJa: '研修メニューが作れない',
        disposition: 'carry_forward_canonical',
      },
      {
        caseId: 'training-followup',
        labelJa: '研修後の変化が追えない',
        disposition: 'merge_as_entry_alias',
      },
    ],
    currentQuestionJa: '従来枠に収まらない人向け研修は何を教え、研修の効果は満足度で見ればよいか。',
    migrationDeltaJa:
      '研修テーマ、理解度、満足度だけで完結せず、受講者が次に識別する具体的職場場面、持ち帰る一問、変更権限者、使用・不使用、実装負担、無変化・悪化を一つの時間軸にする。研修が適切な介入でない可能性も残す。',
    mergeRefutationJa:
      '研修後の追跡が、カリキュラム改善では扱えない組織実装、参加者監視、望ましくない影響又は制度評価の独立判断を必要とする場合は、training-followupを別事例へ戻す。',
    titleJa: '研修を、持ち帰る一問から職場での使用・不使用まで設計する',
    openingFragmentJa:
      '制度説明や事例紹介の研修は満足度が高いのですが、受講者が職場で何を確かめ、使わなかったとき何を見直すのか分かりません。',
    primaryPositionId: 'administration_training',
    phaseId: 'system_design',
    risk: 'standard',
    partialPerspectiveJa:
      '主催者の研修要望と満足度は一つの観察にすぎず、受講者の役割、職場権限、実行余力、本人が関わる情報統制、実際の使用・結果は分からない。理解又は使用が支援効果を証明するわけでもない。',
    sourceLensRefs: [
      'person_nanbyo',
      'person_employment',
      'supporter_toku18',
      'supporter_nanbyo',
      'workplace_company',
      'historical_abc_c',
      'workshop_analyst_lens_1',
      'workshop_analyst_lens_2',
      'document_japanese_domestic',
      'document_overseas',
      'bounded_outcome_revision',
    ],
    knowledgeLayers: [
      layer(
        'respondent_data',
        ['person_nanbyo', 'person_employment'],
        '研修が抽象化してはならない本人側の仕事・健康・生活・参加の相互作用と多様な選択を保持する。',
      ),
      layer(
        'supporter_data',
        ['supporter_toku18', 'supporter_nanbyo'],
        '支援実践の知識を正解集にせず、受講者が職場条件を識別するための部分視点として使う。',
      ),
      layer(
        'external_evidence',
        ['document_japanese_domestic', 'document_overseas'],
        '研修内容と制度背景の候補に使うが、現在法、標準的効果、専門家認証を確定しない。',
      ),
      layer(
        'implementation_actor_conditions',
        [
          'workplace_company',
          'historical_abc_c',
          'workshop_analyst_lens_1',
          'workshop_analyst_lens_2',
          'bounded_outcome_revision',
        ],
        '主催者、受講者、職場権限者、本人の境界と、受講、理解、使用、未使用、実装、結果、負担、改訂を分ける。',
      ),
    ],
    hypotheses: [
      {
        hypothesisId: 'M05-H1',
        kind: 'primary',
        statementJa:
          '対象者像と制度項目を広く教える一方で、受講者が翌日どの職場場面をどう識別するかという判断課題が固定されていない。',
        wouldReviseJa: '判断課題と持ち帰り道具は明確だが、職場で使う権限・時間・相談先がない。',
      },
      {
        hypothesisId: 'M05-H2',
        kind: 'alternative',
        statementJa:
          '研修内容は理解されても、仕事条件を変える権限、要員、確認日、支援者への戻り先がなく、未使用が受講者個人の問題にされている。',
        wouldReviseJa: '使用機会と権限はあるが、研修の問いが実際の複雑な相談を区別できない。',
      },
      {
        hypothesisId: 'M05-H3',
        kind: 'counter',
        statementJa:
          '不足しているのは知識ではなく決裁、業務量又は連携責任であり、追加研修より組織の運用設計を直接変える方が適切である。',
        wouldReviseJa:
          '権限・資源・責任はあるが、受講者が相談断片を具体的仕事条件へ翻訳できず判断が止まる。',
      },
    ],
    discriminatingQuestionJa:
      '受講者が研修後に一つだけ確かめる職場場面は何で、その答えを誰の判断へ渡し、使われなかった場合は研修・権限・資源のどれを見直しますか。',
    branches: [
      {
        branchId: 'M05-B1',
        conditionJa: '変えたい職場判断はあるが、持ち帰る問いと実装先が定まっていない。',
        nextMoveJa:
          '一つの人工相談を使い、断片、競合仮説、次の一問、職場で渡す相手を一枚にする。個人情報や診断別正解集は持ち込まない。',
        guideUnitId: 'GUIDE-05',
        readinessSystemId: 'WDG2-07',
      },
      {
        branchId: 'M05-B2',
        conditionJa: '持ち帰り道具はあるが、使用・不使用、負担、結果、改訂が追われていない。',
        nextMoveJa:
          '受講、理解、使用、未使用、実装を分け、確認した仕事条件と負担を期限付きで戻す。満足度や使用件数を効果へ変換しない。',
        guideUnitId: 'GUIDE-05',
        readinessSystemId: 'WDG2-10',
      },
      {
        branchId: 'M05-B3',
        conditionJa: '知識より、権限・要員・責任の不在が職場実装を止めている。',
        nextMoveJa:
          '研修追加を保留し、決裁者、実装担当、減らす仕事、相談経路を組織側の準備課題として扱う。',
        guideUnitId: 'GUIDE-04',
        readinessSystemId: 'WDG2-01',
      },
    ],
    personControlJa:
      '障害・疾病のある本人の事例や情報を研修素材に使う場合は、目的、範囲、匿名化、撤回を本人が選ぶ。受講者も個人情報を出さず人工事例で練習できる。',
    authorityBoundaryJa:
      '主催者が研修目的を、受講者が役割内の持ち帰りを、職場権限者が仕事変更を決める。研修受講は専門性、個人適合、支援効果又は実行権限を認証しない。',
    stopConditionsJa:
      '同意のない実ケース利用、診断別の固定対応、満足度からの効果断定、権限外の職場変更、追跡による個人監視、負担・不利益の増加では実施又は追跡を止める。',
    outcomeRevisionJa:
      '受講、理解、使用、未使用と理由、実装、仕事上の変化、無変化・悪化、本人・受講者・職場の負担を分け、研修仮説と組織側の実装条件を人間が見直す。',
    claimCeiling: 'product_development_hypothesis',
  },
  {
    briefId: 'CC2-MIG-06',
    gapId: 'MIGRATION-disclosure-boundary',
    portfolioRole: 'current_portfolio_migration',
    legacyEntries: [
      {
        caseId: 'disclosure-boundary',
        labelJa: 'どこまで聞いてよいか分からない',
        disposition: 'carry_forward_canonical',
      },
    ],
    currentQuestionJa: '本人の病状や事情を、職場はどこまで聞いてよいか。',
    migrationDeltaJa:
      '「聞ける量」を決める問いから、いま何の仕事判断に何が必要か、健康情報ではなく仕事条件で足りるか、誰が受領・保有・再共有するか、本人がどこまで選べるかを分ける。採用前の開示選択や本人不在の会議とは別に、雇用中の人事・管理側が情報要求を起動する権限境界を扱う。',
    titleJa: '「どこまで聞くか」を、必要な仕事判断と情報統制へ分ける',
    openingFragmentJa:
      '本人から事情を聞きましたが、仕事を調整するために何を確認し、何は聞かず、誰まで共有してよいのか判断できません。',
    primaryPositionId: 'hr_employment',
    phaseId: 'ongoing_work',
    risk: 'high_loss',
    partialPerspectiveJa:
      '職場が仕事上の判断に必要な条件を確認する責任と、本人の情報統制はどちらも重要である。しかし「配慮に必要」「安全のため」という抽象目的だけでは、必要性、受領者、保有期間、再共有、代替手段、本人の不利益を確定できない。',
    sourceLensRefs: [
      'person_employment',
      'supporter_toku18',
      'supporter_nanbyo',
      'workplace_company',
      'historical_abc_a',
      'historical_abc_c',
      'workshop_analyst_lens_2',
      'document_japanese_domestic',
      'document_overseas',
      'bounded_outcome_revision',
    ],
    knowledgeLayers: [
      layer(
        'respondent_data',
        ['person_employment'],
        '本人が経験する共有の利益、不安、説明負担、用途不明、役割・評価への影響を、同意の有無だけへ圧縮せず保持する。',
      ),
      layer(
        'supporter_data',
        ['supporter_toku18', 'supporter_nanbyo'],
        '支援者による仕事条件への翻訳を、本人の代わりに開示量を決める権限とは区別する。',
      ),
      layer(
        'external_evidence',
        ['document_japanese_domestic', 'document_overseas'],
        '守秘、情報管理、職場調整の論点を背景として使うが、現在法又は個別事案の適法性を確定しない。',
      ),
      layer(
        'implementation_actor_conditions',
        [
          'workplace_company',
          'historical_abc_a',
          'historical_abc_c',
          'workshop_analyst_lens_2',
          'bounded_outcome_revision',
        ],
        '質問者、情報管理者、仕事決定者、実装者を分け、取得、非取得、共有、実装、不利益、訂正・撤回を追う。',
      ),
    ],
    hypotheses: [
      {
        hypothesisId: 'M06-H1',
        kind: 'primary',
        statementJa:
          '調整したい仕事判断が特定されず、病状や生活事情を広く聞くことが情報収集の入口になっている。',
        wouldReviseJa:
          '対象の仕事判断、必要最小情報、受領者、期限が明確でも、本人が共有を望まない又は別の仕事設計を望む。',
      },
      {
        hypothesisId: 'M06-H2',
        kind: 'alternative',
        statementJa:
          '本人は仕事条件の限定共有を望むが、受領後の再共有、保存、評価利用、訂正・撤回の運用がないため共有できない。',
        wouldReviseJa: '目的別の最小共有と統制が実際に動き、それでも必要な仕事判断に不足が残る。',
      },
      {
        hypothesisId: 'M06-H3',
        kind: 'counter',
        statementJa:
          '本人の追加情報を得なくても、職務・工程・連絡・休憩・安全の一般条件を明確にすれば、いまの判断には足りる。',
        wouldReviseJa:
          '一般条件を明確にしても、本人だけが選べる限定情報なしには具体的な選択肢を比較できない。',
      },
    ],
    discriminatingQuestionJa:
      'いま誰が何を決めるために必要な情報で、病状や私生活ではなく、時間・作業・連絡・環境・安全の条件として本人が共有を選べる最小範囲は何ですか。',
    branches: [
      {
        branchId: 'M06-B1',
        conditionJa: '具体的な仕事判断と受領者が定まり、本人が限定した仕事条件の共有を望む。',
        nextMoveJa:
          '目的、受領者、仕事条件、保有期限、再共有、訂正・撤回を一枚にし、実装に不要な病状・生活情報を収集しない。',
        guideUnitId: 'GUIDE-01',
        readinessSystemId: 'WDG2-02',
      },
      {
        branchId: 'M06-B2',
        conditionJa:
          '仕事判断が曖昧、本人が共有を望まない、又は一般的な職務・工程情報だけで判断できる。',
        nextMoveJa:
          '追加の健康情報要求を止め、個人情報を使わず職務、連絡、休憩、アクセス、安全の一般条件を先に整える。',
        guideUnitId: 'GUIDE-04',
        readinessSystemId: 'WDG2-05',
      },
      {
        branchId: 'M06-B3',
        conditionJa:
          '具体的な重大安全又は不利益の懸念があるが、必要性、権限、情報取扱いが確認できない。',
        nextMoveJa:
          '通常の聞き取りと小試行を止め、安全・情報管理・雇用判断の権限者を分けて確認し、本人への一括開示要求へ進まない。',
        guideUnitId: 'GUIDE-04',
        readinessSystemId: 'WDG2-01',
      },
    ],
    personControlJa:
      '本人は共有する仕事条件、共有しない情報、受領者、同席者、保留、訂正、撤回を選べる。共有しないことを協力不足又は能力判断へ変換しない。',
    authorityBoundaryJa:
      '本人が情報提供を選び、情報管理責任者が利用範囲を管理し、管理者・人事が各自の仕事・雇用権限だけを行使する。支援者とNBLは開示義務、適法性又は適性を確定しない。',
    stopConditionsJa:
      '目的不明の質問、診断名の一括要求、同意のない再共有、撤回不能、報復・評価利用の懸念、情報と雇用判断の権限混同では通常の聞き取りを止める。',
    outcomeRevisionJa:
      '情報取得量ではなく、本人の選択、用途遵守、仕事条件の実装、説明負担、二次利用、不利益、未解決を分け、情報仮説と職場設計を更新する。',
    claimCeiling: 'product_development_hypothesis',
  },
  {
    briefId: 'CC2-MIG-07',
    gapId: 'MIGRATION-return-to-work-step',
    portfolioRole: 'current_portfolio_migration',
    legacyEntries: [
      {
        caseId: 'return-to-work-step',
        labelJa: '復職後の戻り方が分からない',
        disposition: 'carry_forward_canonical',
      },
    ],
    currentQuestionJa: '復職した人には、いつから通常業務を任せればよいか。',
    migrationDeltaJa:
      '復職の可否と通常業務への復帰を一つの判断にせず、本人の選択、健康・安全上の確認、出勤、仕事量、判断範囲、対人負荷、評価、翌日以降の回復を別速度で戻す。専門的助言の受領だけでなく、増減・保留・戻す基準と各権限者を事前に固定する。',
    titleJa: '復職を一日で完成させず、仕事と回復を別速度で戻す',
    openingFragmentJa:
      '復職はできましたが、出勤できたことを通常業務へ戻せることと見られ、二週目から疲労と修正作業が重なっています。',
    primaryPositionId: 'person_returner',
    phaseId: 'strain_leave_return',
    risk: 'high_loss',
    partialPerspectiveJa:
      '出勤実績、本人の不安、専門職の助言、上司の観察はそれぞれ重要だが、単独では復職可否、仕事量、継続可能性、能力、予後を確定しない。仕事と回復の時間差、評価圧力、家庭負担、戻す権限はまだ分からない。',
    sourceLensRefs: [
      'person_nanbyo',
      'person_employment',
      'supporter_toku18',
      'supporter_nanbyo',
      'workplace_company',
      'historical_abc_a',
      'historical_abc_b',
      'document_japanese_domestic',
      'document_overseas',
      'bounded_outcome_revision',
    ],
    knowledgeLayers: [
      layer(
        'respondent_data',
        ['person_nanbyo', 'person_employment'],
        '本人から見た出勤、仕事量、疲労の時間差、評価不安、生活・回復、再選択を別々に保持する。',
      ),
      layer(
        'supporter_data',
        ['supporter_toku18', 'supporter_nanbyo'],
        '支援者の復職支援を、本人を通常勤務へ近づける働きかけではなく条件継承と再確認の部分視点として使う。',
      ),
      layer(
        'external_evidence',
        ['document_japanese_domestic', 'document_overseas'],
        '復職、健康、職場移行の論点を背景として使い、個人の就業可否、予後、標準的期間を確定しない。',
      ),
      layer(
        'implementation_actor_conditions',
        ['workplace_company', 'historical_abc_a', 'historical_abc_b', 'bounded_outcome_revision'],
        '本人、専門職、人事、管理者、業務配分者の権限を分け、選択、承認、段階実装、観察、停止、再設定を追う。',
      ),
    ],
    hypotheses: [
      {
        hypothesisId: 'M07-H1',
        kind: 'primary',
        statementJa:
          '出勤、仕事量、判断範囲、会議・対人負荷、評価が同じ速度で戻され、翌日以降の回復を確認する期間がない。',
        wouldReviseJa:
          '各条件を段階化し回復も確認しているが、別の健康・安全又は生活条件が継続を制約している。',
      },
      {
        hypothesisId: 'M07-H2',
        kind: 'alternative',
        statementJa:
          '本人が再休職や低評価を恐れて負荷増加を言い出せず、計画上の段階復帰と実際の仕事密度がずれている。',
        wouldReviseJa: '本人が不利益なく増減・保留を選べ、実際の仕事量も記録どおりである。',
      },
      {
        hypothesisId: 'M07-H3',
        kind: 'counter',
        statementJa:
          'いまは仕事条件の小試行より、本人が望む保留・再休養又は健康・安全上の専門確認を先にする段階である。',
        wouldReviseJa: '本人が限定した仕事再開を望み、必要な健康・安全確認と職場権限がそろう。',
      },
    ],
    discriminatingQuestionJa:
      '今週増やす候補を出勤時間・仕事量・判断範囲・対人負荷・評価の一つに分けたとき、本人はどれを選び、何が起きたら誰の権限で保留又は一段戻しますか。',
    branches: [
      {
        branchId: 'M07-B1',
        conditionJa:
          '本人が限定した復帰を望み、健康・安全確認と実装権限がそろい、戻す基準を決められる。',
        nextMoveJa:
          '一期間に一条件だけ増やし、当日遂行、翌日以降の回復、仕事品質、本人・周囲負担を確認してから次段階を選ぶ。',
        guideUnitId: 'GUIDE-05',
        readinessSystemId: 'WDG2-06',
      },
      {
        branchId: 'M07-B2',
        conditionJa:
          '出勤はできるが、実際の仕事密度、会議、判断、評価が計画より先に通常化している。',
        nextMoveJa:
          '勤務時間だけを減らさず、仕事量・判断・会議・締切を段階表へ戻し、増やす仕事と同時に減らす仕事を決める。',
        guideUnitId: 'GUIDE-04',
        readinessSystemId: 'WDG2-04',
      },
      {
        branchId: 'M07-B3',
        conditionJa:
          '本人が保留・再休養を望む、急な悪化又は安全懸念がある、必要な専門確認又は職場権限がない。',
        nextMoveJa:
          '通常化と仕事試行を止め、本人の選択、健康・安全確認、就業判断、職場実装の権限を分けて再確認する。',
        guideUnitId: 'GUIDE-05',
        readinessSystemId: 'WDG2-07',
      },
    ],
    personControlJa:
      '本人は増やす、維持する、戻す、保留する、再休養する選択と、健康情報の共有範囲、確認参加者を決められる。復職速度を意欲又は協力の尺度にしない。',
    authorityBoundaryJa:
      '本人が目標と共有を選び、医療・産業保健が役割内の健康・機能上の見解を、人事・職場権限者が就業・工程・評価判断を担う。支援者とNBLは復職可否や予後を確定しない。',
    stopConditionsJa:
      '急な健康・安全悪化、本人が望まない増加、戻す選択の消失、評価・雇用不利益への短絡、権限者不在、計画外の仕事密度増加では段階試行を止める。',
    outcomeRevisionJa:
      '出勤だけでなく、仕事量・品質、判断・対人負荷、当日と翌日以降の回復、生活、本人選択、同僚・家族負担、未実装を分け、段階と仮説を更新する。',
    claimCeiling: 'product_development_hypothesis',
  },
  {
    briefId: 'CC2-MIG-08',
    gapId: 'MIGRATION-support-agency-delay',
    portfolioRole: 'current_portfolio_migration',
    legacyEntries: [
      {
        caseId: 'support-agency-delay',
        labelJa: '支援がいつも後手になる',
        disposition: 'deep_rebuild',
      },
    ],
    currentQuestionJa: '問題が起きたら支援機関に連絡すればよいか。',
    migrationDeltaJa:
      '早期接続を無条件に善とせず、どの観察が誰のものか、本人が相談を望むか、相談による不利益・説明負担は何か、支援側の応答期限と担当は誰か、高損失時に通常経路を止める条件は何かを分ける。相談入口の設置ではなく、既知の小さなサインから本人統制のある応答を実装する事例へ変える。',
    titleJa: '支援を早める前に、本人統制と応答責任を設計する',
    openingFragmentJa:
      '休憩や確認ミスが増えてから支援へ連絡しようとしても、本人は大ごとにされたくなく、職場も支援側も誰がいつ応答するのか決まっていません。',
    primaryPositionId: 'employment_supporter',
    phaseId: 'strain_leave_return',
    risk: 'high_loss',
    partialPerspectiveJa:
      '職場の小さな変化、本人の沈黙、支援者の過去経験は部分的観察であり、悪化、支援必要性、本人の意思、緊急性を単独では確定しない。早期連絡は利益だけでなく問題化、監視、説明負担、情報拡散を生む可能性がある。',
    sourceLensRefs: [
      'person_nanbyo',
      'person_employment',
      'supporter_toku18',
      'supporter_nanbyo',
      'workplace_company',
      'historical_abc_b',
      'historical_abc_c',
      'workshop_analyst_lens_1',
      'document_japanese_domestic',
      'bounded_outcome_revision',
    ],
    knowledgeLayers: [
      layer(
        'respondent_data',
        ['person_nanbyo', 'person_employment'],
        '本人の相談希望、非相談理由、過去の不利益、説明負担、仕事・健康・生活の変化を別々に保持する。',
      ),
      layer(
        'supporter_data',
        ['supporter_toku18', 'supporter_nanbyo'],
        '支援者の早期接続経験を、本人を支援対象化する規則ではなく応答候補と支援側負担の部分視点として使う。',
      ),
      layer(
        'external_evidence',
        ['document_japanese_domestic'],
        '相談アクセス、職場連携、危機経路の論点を参照するが、個人の支援必要性又は標準対応を確定しない。',
      ),
      layer(
        'implementation_actor_conditions',
        [
          'workplace_company',
          'historical_abc_b',
          'historical_abc_c',
          'workshop_analyst_lens_1',
          'bounded_outcome_revision',
        ],
        '観察者、相談者、受領者、応答責任者、仕事決定者を分け、連絡・非連絡、応答時間、実装、負担、不利益を追う。',
      ),
    ],
    hypotheses: [
      {
        hypothesisId: 'M08-H1',
        kind: 'primary',
        statementJa:
          '本人と職場が軽く相談できる範囲、受領者、応答期限がなく、重大化するまで正式依頼として受け付けられない。',
        wouldReviseJa:
          '低負担の入口と応答責任はあるが、本人が過去の不利益又は別の希望から利用を望まない。',
      },
      {
        hypothesisId: 'M08-H2',
        kind: 'alternative',
        statementJa:
          '早期サインとされる変化が繁忙、工程変更、上司不在など一般的職場条件で生じ、個別支援へ接続する前に職場側で確認できる。',
        wouldReviseJa: '一般的な仕事条件を戻しても本人が選ぶ個別相談の必要が残る。',
      },
      {
        hypothesisId: 'M08-H3',
        kind: 'counter',
        statementJa:
          '本人は支援接続を望まず、急迫した高損失懸念もないため、支援を早めるより非相談を守り、組織一般の仕事条件だけを改善する方が適切である。',
        wouldReviseJa: '本人が限定相談を望む、又は具体的な安全・健康・雇用上の高損失情報が生じる。',
      },
    ],
    discriminatingQuestionJa:
      '観察された一つの変化について、本人は何を望み、何を共有せず、誰がいつまでにどの仕事判断へ応答し、応答が遅れた場合に先に失われるものは何ですか。',
    branches: [
      {
        branchId: 'M08-B1',
        conditionJa:
          '本人が限定した軽い相談を望み、急迫した高損失懸念はなく、支援側の応答担当と期限を置ける。',
        nextMoveJa:
          '一つの仕事場面、共有範囲、受領者、一次回答日を合意し、支援依頼ではなく仕事条件の短い確認として往復させる。',
        guideUnitId: 'GUIDE-05',
        readinessSystemId: 'WDG2-07',
      },
      {
        branchId: 'M08-B2',
        conditionJa:
          '本人は連絡を望まない、又は変化は繁忙・工程・上司不在など一般的職場条件で説明可能で、高損失懸念がない。',
        nextMoveJa:
          '個人情報を集めず支援接続を保留し、誰にでも使える仕事条件と、本人が後から選べる相談入口を維持する。',
        guideUnitId: 'GUIDE-04',
        readinessSystemId: 'WDG2-01',
      },
      {
        branchId: 'M08-B3',
        conditionJa:
          '具体的な健康・安全・報復・離職上の高損失懸念があり、通常の応答期限では先に損失が生じる。',
        nextMoveJa:
          '通常の低負担確認を止め、本人の参加可能性を確保しつつ、健康・安全・雇用の該当権限者へ分けて緊急接続する。支援者だけで結論を所有しない。',
        guideUnitId: 'GUIDE-04',
        readinessSystemId: 'WDG2-01',
      },
      {
        branchId: 'M08-B4',
        conditionJa: '本人は相談を望むが、紹介先が引き受けたか分からない、対象外、又は待機中である。',
        nextMoveJa:
          '紹介したことと受理されたことを分ける。本人が選ぶ連絡役が、相手の対応範囲・受入・次の返答を確認し、引き受けられなければ代替先と待つ間に職場でできる対応を相談する。就職や担当交代を支援の自動終了にせず、再相談先と引継ぎ範囲を本人と決める。恒常的な追跡や無断共有は行わない。',
        guideUnitId: 'GUIDE-05',
        readinessSystemId: 'WDG2-07',
      },
    ],
    personControlJa:
      '本人は相談する、限定する、保留する、別経路を選ぶ、訂正・撤回する選択を持つ。急迫時も可能な範囲で目的、共有、参加、事後確認を本人へ戻す。',
    authorityBoundaryJa:
      '支援機関が相談受領と翻訳を、職場権限者が仕事実装を、該当専門職が役割内の高損失判断を担う。本人の意思、診断、危機、就業可否を支援者又はNBLが確定しない。',
    stopConditionsJa:
      '本人の非相談を遵守不足とみなす、観察だけで悪化を確定する、同意のない恒常監視、応答責任者不在、急迫情報を通常経路へ留める、支援者が雇用判断を所有する場合は停止する。',
    outcomeRevisionJa:
      '早期連絡件数ではなく、本人選択、応答時間、仕事条件の実装・未実装、健康・仕事・生活、説明負担、情報拡散、不利益、支援側負担を分け、応答仮説を人間が更新する。',
    claimCeiling: 'product_development_hypothesis',
  },
  {
    briefId: 'CC2-MIG-09',
    gapId: 'MIGRATION-medical-life-work-gap',
    portfolioRole: 'current_portfolio_migration',
    legacyEntries: [
      {
        caseId: 'medical-life-work-gap',
        labelJa: '医療・生活・仕事が分断する',
        disposition: 'deep_rebuild',
      },
    ],
    currentQuestionJa: '医療側の意見や生活側の情報を職場へ伝えれば、連携は進むのか。',
    migrationDeltaJa:
      '情報を集めて一つにすることを連携とみなさず、本人が変えたいこと、各領域で見えている部分、共有しない情報、誰のどの判断を変える情報かを分ける。生活側の負担を職場条件へ翻訳しても、医療・生活・雇用の判断権は統合しない。',
    titleJa: '医療・生活・仕事を、本人が選ぶ判断の橋でつなぐ',
    openingFragmentJa:
      '主治医、生活支援、職場にそれぞれ相談していますが、話が別々で、誰に何を戻せば仕事が変わるのか分かりません。',
    primaryPositionId: 'employment_supporter',
    phaseId: 'strain_leave_return',
    risk: 'high_loss',
    partialPerspectiveJa:
      '医療、生活、職場の情報はそれぞれ異なる場面の部分視点である。本人の目的と同意、具体的仕事条件、家族・生活側の負担、緊急性、各者の権限が分からないまま、情報を結合したり就業可否を推定したりしない。',
    sourceLensRefs: [
      'person_nanbyo',
      'person_employment',
      'supporter_toku18',
      'supporter_nanbyo',
      'workplace_company',
      'historical_abc_b',
      'workshop_analyst_lens_2',
      'document_japanese_domestic',
      'document_overseas',
      'bounded_outcome_revision',
    ],
    knowledgeLayers: [
      layer(
        'respondent_data',
        ['person_nanbyo', 'person_employment'],
        '本人から見た体調・生活時間・仕事接触・相談経験を、診断や欠勤だけへ圧縮せず保持する。',
      ),
      layer(
        'supporter_data',
        ['supporter_toku18', 'supporter_nanbyo'],
        '医療・生活・就労支援の接続と切断を、支援機関の不足や本人の説明不足へ還元せず候補化する。',
      ),
      layer(
        'external_evidence',
        ['document_japanese_domestic', 'document_overseas'],
        '分野間連携、職場調整、情報統制の選択肢を背景として使い、現行制度や個人適合を確定しない。',
      ),
      layer(
        'implementation_actor_conditions',
        [
          'workplace_company',
          'historical_abc_b',
          'workshop_analyst_lens_2',
          'bounded_outcome_revision',
        ],
        '本人の目的、情報受領者、医療・生活・職場それぞれの権限、仕事実装、家族を含む負担、結果の戻し先を分ける。',
      ),
    ],
    hypotheses: [
      {
        hypothesisId: 'M09-H1',
        kind: 'primary',
        statementJa:
          '医療・生活側で見える回復不足や負担が、職場で変更可能な時間・負荷・相談先へ翻訳されていない。',
        wouldReviseJa:
          '本人が選んだ仕事条件へ翻訳し実装しても、生活・健康・仕事の接触と負担が変わらない。',
      },
      {
        hypothesisId: 'M09-H2',
        kind: 'alternative',
        statementJa:
          '情報不足より、目的・受領者・決定者・実装者・確認日が領域ごとに異なり、誰も接続責任を持っていない。',
        wouldReviseJa: '各者の役割と戻り先が明確でも、本人が必要とする判断だけが進まない。',
      },
      {
        hypothesisId: 'M09-H3',
        kind: 'counter',
        statementJa:
          '本人は領域間共有を望まず、一般的な仕事条件の改善又は各領域内の支援を別々に進める方が妥当である。',
        wouldReviseJa: '本人が限定した情報と目的で、複数領域をつなぐ判断を希望する。',
      },
    ],
    discriminatingQuestionJa:
      '本人が今変えたいことは何で、医療・生活・仕事のどの観察が誰のどの判断を変え、何は共有しないままにしますか。',
    branches: [
      {
        branchId: 'M09-B1',
        conditionJa:
          '本人が、特定の生活・健康上の観察を一つの仕事条件へ限定して翻訳することを望む。',
        nextMoveJa:
          '診断や生活詳細を広げず、変更対象、受領者、決定者、実装者、確認日を一本の橋として合意する。',
        guideUnitId: 'GUIDE-05',
        readinessSystemId: 'WDG2-07',
      },
      {
        branchId: 'M09-B2',
        conditionJa:
          '本人が領域間共有を望まない、又は個人情報なしに一般の仕事条件を先に変えられる。',
        nextMoveJa:
          '連携を増やさず、本人が選ぶ各領域内の相談と、職場一般の時間・負荷・相談経路の改善を分けて進める。',
        guideUnitId: 'GUIDE-01',
        readinessSystemId: 'WDG2-02',
      },
      {
        branchId: 'M09-B3',
        conditionJa: '急な健康・安全上の懸念、生活基盤の破綻、又は差し迫る雇用上の不利益がある。',
        nextMoveJa:
          '通常の連携設計を止め、該当領域の権限者へ限定してつなぎ、本人参加と仕事判断を別に保持する。',
        guideUnitId: 'GUIDE-04',
        readinessSystemId: 'WDG2-01',
      },
    ],
    personControlJa:
      '本人は、つなぐ目的、共有する観察、共有しない詳細、参加者、確認・訂正・撤回、領域を別々に保つ選択を決められる。家族又は支援者の希望を本人の希望へ置き換えない。',
    authorityBoundaryJa:
      '医療側は役割内の健康・機能判断、生活支援側は生活条件と利用支援、職場は仕事条件と雇用上の実装を担う。就労支援者は接続候補を作るが、本人の意思、就業可否、各領域の最終判断を統合所有しない。',
    stopConditionsJa:
      '目的・受領者・決定権が不明な情報集約、本人不在の恒常共有、家族の無償負担を就労継続条件にする、医療情報から雇用判断へ直結する、急迫情報を通常連携へ留める場合は停止する。',
    outcomeRevisionJa:
      '連携件数ではなく、本人の選択、仕事条件の実装・未実装、健康・生活・仕事・家族・支援側の負担、情報拡散、不利益、無変化・悪化・混合結果を分け、人間が接続仮説を更新する。',
    claimCeiling: 'product_development_hypothesis',
  },
  {
    briefId: 'CC2-MIG-10',
    gapId: 'MIGRATION-self-advocacy-words',
    portfolioRole: 'current_portfolio_migration',
    legacyEntries: [
      {
        caseId: 'self-advocacy-words',
        labelJa: '本人がうまく説明できない',
        disposition: 'carry_forward_canonical',
      },
    ],
    currentQuestionJa: '本人が十分に説明できないとき、支援者が代わりに詳しく説明すべきか。',
    migrationDeltaJa:
      '説明量や説明能力を支援の入口条件にせず、本人の短い言葉を保持したまま、仕事場面を一つだけ確かめ、本人が選んだ意味だけを仕事条件へ翻訳する。支援者の補足、職場の確認、本人の訂正・非共有を分け、代理説明による参加侵害を成功扱いしない。',
    titleJa: '短い言葉を奪わず、本人参加のまま仕事条件へ翻訳する',
    openingFragmentJa:
      '本人は「疲れる」とだけ言います。詳しく説明できないなら、支援者が代わりに職場へ話すしかないのでしょうか。',
    primaryPositionId: 'employment_supporter',
    phaseId: 'ongoing_work',
    risk: 'high_loss',
    partialPerspectiveJa:
      '短い言葉は説明能力、意思、就労能力の不足を示さない。本人が話さない選択、質問形式・関係・時間・言語・認知負荷、具体的仕事接触、支援者の推測、職場が必要とする判断を分けて確認する。',
    sourceLensRefs: [
      'person_nanbyo',
      'person_employment',
      'supporter_toku18',
      'supporter_nanbyo',
      'workplace_company',
      'historical_abc_a',
      'workshop_analyst_lens_1',
      'workshop_analyst_lens_2',
      'document_japanese_domestic',
      'document_overseas',
      'bounded_outcome_revision',
    ],
    knowledgeLayers: [
      layer(
        'respondent_data',
        ['person_nanbyo', 'person_employment'],
        '本人の短い表現、非共有、仕事場面、体調・生活との接触を、支援者が意味を補う前の位置で保持する。',
      ),
      layer(
        'supporter_data',
        ['supporter_toku18', 'supporter_nanbyo'],
        '質問、翻訳、代理説明、関係調整の実践を、本人参加を支える場合と奪う場合の両方から扱う。',
      ),
      layer(
        'external_evidence',
        ['document_japanese_domestic', 'document_overseas'],
        '情報アクセス、コミュニケーション、職場調整の選択肢を参照し、特定手段の個人適合や効果を確定しない。',
      ),
      layer(
        'implementation_actor_conditions',
        [
          'workplace_company',
          'historical_abc_a',
          'workshop_analyst_lens_1',
          'workshop_analyst_lens_2',
          'bounded_outcome_revision',
        ],
        '本人の表現・確認・撤回、支援者の翻訳限界、職場の工程責任、自然な小試行、参加侵害を含む結果更新を分ける。',
      ),
    ],
    hypotheses: [
      {
        hypothesisId: 'M10-H1',
        kind: 'primary',
        statementJa:
          '本人の短い言葉には仕事接触の手掛かりがあるが、説明量を増やすことが先行し、次の判断を分ける一場面が確かめられていない。',
        wouldReviseJa:
          '本人が選んだ方法で具体的仕事場面を確かめても、困難の現れ方や望む変更が区別できない。',
      },
      {
        hypothesisId: 'M10-H2',
        kind: 'alternative',
        statementJa:
          '内容の不足ではなく、質問形式、時間、相手、言語、感覚・認知負荷、又は職場の確認方法が表現を狭めている。',
        wouldReviseJa:
          '本人が選ぶ表現方法や確認手順へ変えても、伝えたい範囲と仕事条件が変わらない。',
      },
      {
        hypothesisId: 'M10-H3',
        kind: 'counter',
        statementJa:
          '本人は詳しく説明することも支援者の補足も望まず、個人情報を使わない一般的な仕事条件の改善を選んでいる。',
        wouldReviseJa: '本人が一文又は限定した補足を選び、特定の仕事判断へ使うことを望む。',
      },
    ],
    discriminatingQuestionJa:
      '本人が残したい一文は何で、どの仕事場面を一つ確かめると、支援者が意味を足さずに次の判断を分けられますか。',
    branches: [
      {
        branchId: 'M10-B1',
        conditionJa: '本人が一文と一つの仕事場面を選び、限定した仕事条件への翻訳を望む。',
        nextMoveJa:
          '本人の原文と支援者の補足を分け、本人確認後に作業・時間・情報・環境の一条件だけを職場へ渡す。',
        guideUnitId: 'GUIDE-01',
        readinessSystemId: 'WDG2-02',
      },
      {
        branchId: 'M10-B2',
        conditionJa: '表現方法、質問形式、時間、相手又は情報アクセスが主な障壁である。',
        nextMoveJa:
          '長い説明を求めず、本人が選ぶ短文、選択肢、図、時間差回答など一つの確認方法を試す。',
        guideUnitId: 'GUIDE-04',
        readinessSystemId: 'WDG2-05',
      },
      {
        branchId: 'M10-B3',
        conditionJa: '本人が補足・共有を望まない、又は支援者と本人の意味が一致しない。',
        nextMoveJa:
          '代理説明を止め、非共有を保持する。個人情報なしの一般的な仕事条件だけを職場側で点検する。',
        guideUnitId: 'GUIDE-01',
        readinessSystemId: 'WDG2-02',
      },
    ],
    personControlJa:
      '本人は短い言葉のまま相談する、別の表現方法を選ぶ、原文を残す、補足を修正・拒否・撤回する、詳しく話さず一般条件だけを変える選択を持つ。',
    authorityBoundaryJa:
      '本人が意味と共有範囲を、支援者が本人確認済みの仕事条件への翻訳候補を、職場権限者が工程・品質・負担の実装を担う。支援者又はAIは本人の意思・診断・能力・適性を代理決定しない。',
    stopConditionsJa:
      '本人の原文が消える、支援者の推測を本人発言として扱う、拒否後も説明を続ける、長い説明を支援条件にする、本人不在で共有・評価・雇用判断へ進む、重大安全信号を通常翻訳で扱う場合は停止する。',
    outcomeRevisionJa:
      '説明量や合意成立だけで成功とせず、本人参加・情報境界、仕事品質、本人・同僚・支援者の負担、実装・不実装、無変化・悪化・混合、撤回を分け、人間が翻訳仮説を更新する。',
    claimCeiling: 'product_development_hypothesis',
  },
  {
    briefId: 'CC2-MIG-11',
    gapId: 'MIGRATION-priority-switching',
    portfolioRole: 'current_portfolio_migration',
    legacyEntries: [
      {
        caseId: 'priority-switching',
        labelJa: '優先順位がすぐ変わる',
        disposition: 'carry_forward_canonical',
      },
    ],
    currentQuestionJa: '段取りが苦手な人には、タスク管理を教えればよいか。',
    migrationDeltaJa:
      '本人の段取り方を直す前に、複数依頼の優先順位を決める権限、変更時に旧依頼者へ連絡する責任、期限・品質・評価を更新する責任を職場側へ戻す。本人用ツールの導入だけで、競合する業務命令を個人責任へ移さない。',
    titleJa: '優先順位を、本人の段取りではなく職場の決定として管理する',
    openingFragmentJa:
      '複数の人から依頼が来て途中で優先順位も変わり、何から手をつけても「違う」と言われそうで止まります。',
    primaryPositionId: 'person_current_worker',
    phaseId: 'ongoing_work',
    risk: 'standard',
    partialPerspectiveJa:
      '本人の停止や遅れは重要な観察だが、段取り能力の不足を確定しない。依頼者間の権限、変更基準、旧期限、完了条件、確認先、評価責任、本人が使いやすい外部化方法はまだ分からない。',
    sourceLensRefs: [
      'person_employment',
      'supporter_toku18',
      'workplace_company',
      'historical_abc_b',
      'historical_abc_c',
      'document_japanese_domestic',
      'document_overseas',
      'bounded_outcome_revision',
    ],
    knowledgeLayers: [
      layer(
        'respondent_data',
        ['person_employment'],
        '複数依頼、途中変更、確認行動、遅れの評価を、本人の認知特性だけへ圧縮せず保持する。',
      ),
      layer(
        'supporter_data',
        ['supporter_toku18'],
        '本人用の段取り支援と、職場が担う優先順位・変更管理を混同しない翻訳候補として使う。',
      ),
      layer(
        'external_evidence',
        ['document_japanese_domestic', 'document_overseas'],
        '仕事の可視化と情報アクセスの選択肢を背景として使い、個人の能力や適性を確定しない。',
      ),
      layer(
        'implementation_actor_conditions',
        ['workplace_company', 'historical_abc_b', 'historical_abc_c', 'bounded_outcome_revision'],
        '依頼者、優先順位決定者、旧依頼者への連絡者、期限・評価更新者、本人の確認先を分けて追う。',
      ),
    ],
    hypotheses: [
      {
        hypothesisId: 'M11-H1',
        kind: 'primary',
        statementJa:
          '複数依頼の優先順位を決める単一の権限者が不在で、競合の解消を本人が引き受けている。',
        wouldReviseJa: '優先順位の決定者と基準が一貫していても、着手・切替・再開の困難が残る。',
      },
      {
        hypothesisId: 'M11-H2',
        kind: 'alternative',
        statementJa:
          '変更の決定自体は妥当だが、旧依頼者への連絡、元の期限、完了条件、評価が更新されず、本人だけが未完了責任を負っている。',
        wouldReviseJa: '変更時に関係者・期限・評価が更新されても、同じ板挟みと遅れが続く。',
      },
      {
        hypothesisId: 'M11-H3',
        kind: 'counter',
        statementJa:
          '職場の優先順位と変更手順は十分明確で、本人が選ぶ外部化方法又は切替後の再開手順を整えるだけで足りる可能性がある。',
        wouldReviseJa: '本人が使いやすい方法を選んでも、競合命令又は評価責任の曖昧さが再発する。',
      },
    ],
    discriminatingQuestionJa:
      'いまの一位を誰が決め、変更するとき、誰が元の依頼者・期限・完了条件・評価を更新しますか。',
    branches: [
      {
        branchId: 'M11-B1',
        conditionJa: '優先順位を決める権限者又は競合を戻す先がない。',
        nextMoveJa:
          '複数依頼を一つの一覧へ置き、職場の権限者が一位と保留理由を決める。本人を依頼者間の調整役にしない。',
        guideUnitId: 'GUIDE-05',
        readinessSystemId: 'WDG2-01',
      },
      {
        branchId: 'M11-B2',
        conditionJa: '変更後も旧期限・完了条件・評価が残っている。',
        nextMoveJa:
          '変更決定と同時に、元依頼者への連絡者、延期又は中止、再開地点、評価基準を更新する。',
        guideUnitId: 'GUIDE-02',
        readinessSystemId: 'WDG2-03',
      },
      {
        branchId: 'M11-B3',
        conditionJa: '権限と変更手順は明確で、本人が切替・再開方法を選びたい。',
        nextMoveJa:
          '一つの外部化方法を本人が選び、切替前の保存点と再開確認だけを小さく試す。特定ツールを義務化しない。',
        guideUnitId: 'GUIDE-04',
        readinessSystemId: 'WDG2-05',
      },
    ],
    personControlJa:
      '本人は確認する、競合を権限者へ戻す、外部化方法を選ぶ、途中変更を記録してもらう、特定ツールを使わない選択を持つ。',
    authorityBoundaryJa:
      '優先順位・期限・品質・評価は職場の権限者が決め、本人は使う確認・外部化方法を選ぶ。支援者は競合構造を可視化できるが、業務命令を代理決定しない。',
    stopConditionsJa:
      '相反する業務命令のまま不利益評価を行う、確認行動を懲戒・報復へ結びつける、重大な安全・品質判断を本人だけに委ねる、本人の状態を診断名で確定する場合は通常試行を止める。',
    outcomeRevisionJa:
      '完了件数だけでなく、競合解消時間、旧依頼者への連絡、手戻り、品質、本人・管理者・同僚負担、評価の更新、不変・悪化・混合を分けて仮説を見直す。',
    claimCeiling: 'product_development_hypothesis',
  },
  {
    briefId: 'CC2-MIG-12',
    gapId: 'MIGRATION-short-time-evaluation',
    portfolioRole: 'current_portfolio_migration',
    legacyEntries: [
      {
        caseId: 'short-time-evaluation',
        labelJa: '短時間勤務の評価が曖昧',
        disposition: 'deep_rebuild',
      },
    ],
    currentQuestionJa: '短時間勤務では、どの程度の成果を求めればよいか。',
    migrationDeltaJa:
      '勤務時間の比率だけで評価を調整せず、本人が担う役割、成果物・品質、引継ぎ、勤務時間外へこぼれた仕事、同僚負担、処遇・学習・再選択を別々にする。評価を個人の成果測定だけでなく、仕事配分と雇用の質の設計へ広げる。',
    titleJa: '短時間勤務を、時間の不足ではなく役割・成果・こぼれ仕事で評価する',
    openingFragmentJa:
      '短時間勤務なので評価しにくいと言われますが、終えた仕事より不在時間の対応件数だけが見られています。',
    primaryPositionId: 'hr_employment',
    phaseId: 'quality_growth',
    risk: 'standard',
    partialPerspectiveJa:
      '短い勤務時間も対応件数も一部の観察であり、貢献・能力・公正を単独では決めない。役割、成果物、品質、引継ぎ、時間外へこぼれる仕事、処遇、本人が望む安定・成長、同僚負担はまだ分からない。',
    sourceLensRefs: [
      'person_employment',
      'supporter_toku18',
      'workplace_company',
      'historical_abc_a',
      'historical_abc_c',
      'document_japanese_domestic',
      'document_overseas',
      'bounded_outcome_revision',
    ],
    knowledgeLayers: [
      layer(
        'respondent_data',
        ['person_employment'],
        '勤務時間、役割、評価、所得、成長、継続希望を一つの肯定又は不足尺度にまとめない。',
      ),
      layer(
        'supporter_data',
        ['supporter_toku18'],
        '短時間勤務を本人の準備性へ還元せず、成果と負担の見え方を職場条件へ翻訳する。',
      ),
      layer(
        'external_evidence',
        ['document_japanese_domestic', 'document_overseas'],
        '評価・役割・勤務条件の論点を背景として使い、賃金・契約・法的妥当性を確定しない。',
      ),
      layer(
        'implementation_actor_conditions',
        ['workplace_company', 'historical_abc_a', 'historical_abc_c', 'bounded_outcome_revision'],
        '役割設定者、仕事配分者、評価者、引継ぎ先、本人の選択、処遇判断、結果更新を分ける。',
      ),
    ],
    hypotheses: [
      {
        hypothesisId: 'M12-H1',
        kind: 'primary',
        statementJa:
          '評価軸がフルタイムで接触できる時間・件数を暗黙の基準にし、短時間内に完了した成果物・品質・引継ぎを捉えていない。',
        wouldReviseJa:
          '役割と成果物を勤務条件に合わせて明示しても、期待した品質又は安定性が確認できない。',
      },
      {
        hypothesisId: 'M12-H2',
        kind: 'alternative',
        statementJa:
          '本人の担当範囲は明確でも、勤務時間外へこぼれた仕事と同僚負担が記録されず、本人評価とチーム資源の問題が混ざっている。',
        wouldReviseJa: 'こぼれ仕事と負担を調整しても、本人の役割・処遇・学習機会の不透明さが残る。',
      },
      {
        hypothesisId: 'M12-H3',
        kind: 'counter',
        statementJa:
          '本人が現在の役割と時間を選び、成果・処遇・再選択条件も明確で、異なる仕事量は不利益ではなく合意された仕事設計である可能性がある。',
        wouldReviseJa: '本人が異なる役割・評価機会を望む、又は時間外負担や不利益を選択できない。',
      },
    ],
    discriminatingQuestionJa:
      '本人の役割・成果物・品質・引継ぎと、勤務時間外へこぼれた仕事を分けると、何を評価し、残りを誰が担っていますか。',
    branches: [
      {
        branchId: 'M12-B1',
        conditionJa: '勤務時間又は対応件数だけが評価軸になっている。',
        nextMoveJa:
          '対象期間を限定し、役割、完了成果物、品質、引継ぎを評価項目として明文化する。評価結果はまだ確定しない。',
        guideUnitId: 'GUIDE-03',
        readinessSystemId: 'WDG2-09',
      },
      {
        branchId: 'M12-B2',
        conditionJa: '勤務時間外の仕事が同僚又は本人の無償負担としてこぼれている。',
        nextMoveJa:
          'こぼれ仕事を記録し、廃止・移管・当番化・役割再配分を選ぶ。本人の評価とチーム資源の問題を分ける。',
        guideUnitId: 'GUIDE-02',
        readinessSystemId: 'WDG2-08',
      },
      {
        branchId: 'M12-B3',
        conditionJa: '処遇・契約・キャリア上の不利益又は本人不在の変更が疑われる。',
        nextMoveJa:
          '通常の評価改善を止め、決定者・基準・時点・代替案を保全し、本人が選ぶ人事・専門確認経路へ分ける。',
        guideUnitId: 'GUIDE-03',
        readinessSystemId: 'WDG2-01',
      },
    ],
    personControlJa:
      '本人は現在の時間と役割を保つ、評価項目を確認する、役割・学習機会を選び直す、同席・別経路・保留を求める選択を持つ。',
    authorityBoundaryJa:
      '役割・仕事配分・評価・処遇は職場の権限者が説明し、本人は希望と参加を選ぶ。支援者は成果・負担構造の翻訳までで、評価・契約・法的判断を代行しない。',
    stopConditionsJa:
      '合意のない時間外労働・持ち帰り、本人不在の役割・処遇変更、目的不明の健康情報要求、短時間勤務だけを能力の代理にする、評価から即時に雇用判断へ進む場合は通常試行を止める。',
    outcomeRevisionJa:
      '成果物・品質・引継ぎ、本人選択、評価の納得、所得・役割・学習機会、こぼれ仕事、本人・同僚・管理負担、不変・悪化・混合を別々に記録して仮説を見直す。',
    claimCeiling: 'product_development_hypothesis',
  },
  {
    briefId: 'CC2-MIG-13',
    gapId: 'MIGRATION-ojt-overload',
    portfolioRole: 'current_portfolio_migration',
    legacyEntries: [
      {
        caseId: 'ojt-overload',
        labelJa: 'OJTが噛み合わない',
        disposition: 'deep_rebuild',
      },
    ],
    currentQuestionJa: '覚えるのに時間がかかる人には、何回まで教えればよいか。',
    migrationDeltaJa:
      '本人の習得回数を数える前に、定型・例外・判断の分解、練習と本番評価の分離、OJT担当者の時間・権限・代替、本人の確認方法、支援への移管を一つの教育システムとして扱う。教える側の善意と本人の記憶へ負担を閉じない。',
    titleJa: 'OJTを、本人の記憶力ではなく教える仕事システムとして設計する',
    openingFragmentJa:
      '同じ説明を何度しても本番の例外処理で止まり、本人もOJT担当者も疲れています。',
    primaryPositionId: 'manager_supervisor',
    phaseId: 'transition_ojt',
    risk: 'standard',
    partialPerspectiveJa:
      '教える側の反復感と本人の停止は重要だが、能力・努力・職務適合を確定しない。仕事の粒度、定型と例外、練習機会、確認方法、評価時点、指導時間、支援移管、安全境界はまだ分からない。',
    sourceLensRefs: [
      'person_employment',
      'supporter_toku18',
      'workplace_company',
      'historical_abc_a',
      'historical_abc_b',
      'workshop_analyst_lens_1',
      'document_japanese_domestic',
      'document_overseas',
      'bounded_outcome_revision',
    ],
    knowledgeLayers: [
      layer(
        'respondent_data',
        ['person_employment'],
        '本人が理解・確認・練習しやすい条件と、評価・参加経験を能力ラベルへ圧縮せず保持する。',
      ),
      layer(
        'supporter_data',
        ['supporter_toku18', 'workshop_analyst_lens_1'],
        '学習支援、仕事分解、支援移管を、本人の反復訓練だけにしない部分視点として使う。',
      ),
      layer(
        'external_evidence',
        ['document_japanese_domestic', 'document_overseas'],
        '教育・職務設計・支援選択肢を背景として使い、特定手法の効果又は適性を確定しない。',
      ),
      layer(
        'implementation_actor_conditions',
        ['workplace_company', 'historical_abc_a', 'historical_abc_b', 'bounded_outcome_revision'],
        '業務設計者、OJT担当、評価者、支援者、本人の確認方法、代替要員、結果更新を分ける。',
      ),
    ],
    hypotheses: [
      {
        hypothesisId: 'M13-H1',
        kind: 'primary',
        statementJa:
          '業務が定型・例外・判断へ分解されず、一連の説明と本番経験だけで習得を求めている。',
        wouldReviseJa: '仕事を分解し、例外練習と確認手順を置いても、同じ箇所で困難が残る。',
      },
      {
        hypothesisId: 'M13-H2',
        kind: 'alternative',
        statementJa:
          'OJT担当者の指導時間・範囲・代替・評価役割が未設計で、随時対応の負担が本人への否定的評価へ変わっている。',
        wouldReviseJa: '担当時間と役割を整えても、本人・担当者双方の負担と品質が変わらない。',
      },
      {
        hypothesisId: 'M13-H3',
        kind: 'counter',
        statementJa:
          '教育システムは十分明確で、本人が別の確認方法、仕事範囲、支援又は配置の選び直しを望む可能性がある。',
        wouldReviseJa: '本人が現在の仕事と方法を望み、未設計の教育条件が具体的に確認される。',
      },
    ],
    discriminatingQuestionJa:
      '定型・例外・判断、練習・本番評価、OJT担当者の時間・確認範囲を分けると、どこで誰の仕事が止まっていますか。',
    branches: [
      {
        branchId: 'M13-B1',
        conditionJa: '定型・例外・判断と、練習・本番評価が分かれていない。',
        nextMoveJa:
          '一業務を三種類へ分け、例外一つを安全な練習場面で確認する。評価は練習期間と分ける。',
        guideUnitId: 'GUIDE-05',
        readinessSystemId: 'WDG2-03',
      },
      {
        branchId: 'M13-B2',
        conditionJa: 'OJT担当者の随時対応と評価負担が固定化している。',
        nextMoveJa:
          '指導時間、質問の置き場、代替担当、評価者を明示し、担当者の善意ではなく勤務内の資源として配分する。',
        guideUnitId: 'GUIDE-02',
        readinessSystemId: 'WDG2-08',
      },
      {
        branchId: 'M13-B3',
        conditionJa: '教育条件を整えても困難が残り、本人が方法又は仕事範囲の見直しを望む。',
        nextMoveJa:
          '能力を確定せず、本人が選ぶ確認方法、支援接続、仕事範囲、再練習又は保留を比較し、移管先と確認日を置く。',
        guideUnitId: 'GUIDE-01',
        readinessSystemId: 'WDG2-06',
      },
    ],
    personControlJa:
      '本人は確認方法、練習速度、支援者の参加、仕事範囲、再練習・保留・選び直しを選べる。失敗を避けるための質問を不利益に扱わない。',
    authorityBoundaryJa:
      '職場は業務分解・指導資源・安全・評価を、本人は参加方法と選択を、支援者は本人確認済みの学習条件への翻訳を担う。AI又はOJT担当者は能力・適性を最終決定しない。',
    stopConditionsJa:
      '重大安全リスクを練習扱いする、訓練中の失敗を即時の能力・雇用判断にする、無制限の随時対応を担当者へ課す、本人の拒否後も支援・情報共有を続ける場合は通常OJTを止める。',
    outcomeRevisionJa:
      '習得回数だけでなく、定型・例外・判断別の品質、質問・再開、本人参加、担当者・同僚負担、支援移管、不変・悪化・混合を分け、人間が教育仮説を更新する。',
    claimCeiling: 'product_development_hypothesis',
  },
  ...NBL_CONSULTATION_CASE_V2_FINAL_MIGRATION_BRIEFS,
];

export const NBL_CONSULTATION_CASE_V2_MIGRATION_ALIASES: NblConsultationCaseV2MigrationAlias[] = [
  {
    targetBriefId: 'CC2-PROD-03',
    legacyEntry: {
      caseId: 'coworker-fairness',
      labelJa: '周囲から不公平と言われる',
      disposition: 'merge_as_entry_alias',
    },
    currentQuestionJa: '周囲の納得を得るため、本人の事情をどこまで説明すればよいか。',
    migrationDeltaJa:
      '本人情報を増やす前に、同僚へ移った作業、期限、責任、相談先、評価を正式な仕事再配分として説明する。既存の同僚負担事例が、管理者の説明責任と本人参加を既に含むため、別事例を増やさず可視入口として統合する。',
    mergeRefutationJa:
      '実際の中心が負担配分ではなく、目的外の本人情報要求、報復・ハラスメント、又は差し迫る雇用不利益である場合は、このaliasから情報統制又は高損失経路へ分け直す。',
  },
  {
    targetBriefId: 'CC2-PROD-04',
    legacyEntry: {
      caseId: 'industrial-health-bridge',
      labelJa: '産業保健と現場がつながらない',
      disposition: 'merge_as_entry_alias',
    },
    currentQuestionJa: '産業保健に相談すれば、職場の対応内容まで決まるのか。',
    migrationDeltaJa:
      '産業保健の助言を最終命令とせず、本人の選択、必要最小限の仕事条件、職場の決裁・実装、結果の戻りまで分ける。既存の専門助言→職場実装事例と判断経路が同一なので、企業側の入口を可視aliasとして統合する。',
    mergeRefutationJa:
      '中心が復職の段階順序、職場による目的不明の健康情報要求、又は急迫する健康・安全判断である場合は、このaliasから各専用経路へ分け直す。',
  },
  {
    targetBriefId: 'CC2-MIG-01',
    legacyEntry: {
      caseId: 'commute-fatigue',
      labelJa: '通勤だけで消耗する',
      disposition: 'merge_as_entry_alias',
    },
    currentQuestionJa: '通勤がつらいなら、在宅勤務にすべきか。',
    migrationDeltaJa:
      '在宅か出社かへ直行せず、通勤で失われる回復・仕事時間、出社の目的、通勤直後の作業、在宅で成立する仕事、翌日の影響、評価を分ける。既存の健康時間×仕事の山の事例が通勤を明示的な条件として既に含むため、独立ページを増やさず可視入口として統合する。',
    mergeRefutationJa:
      '中心が物理アクセス・移動安全の切迫、交通手段固有の独立調整、勤務地・契約変更、又は差し迫る雇用不利益である場合は、このaliasから移動・安全・高損失経路へ分け直す。',
  },
  ...NBL_CONSULTATION_CASE_V2_FINAL_MIGRATION_ALIASES,
];

export const NBL_CONSULTATION_CASE_V2_MIGRATION_BATCH = {
  version: 'v6-current30-complete-2026-08-17',
  lane: 'Axiom Development preview',
  founderDisposition: 'proceed',
  canonicalBriefs: NBL_CONSULTATION_CASE_V2_MIGRATION_BRIEFS,
  aliasResolutions: NBL_CONSULTATION_CASE_V2_MIGRATION_ALIASES,
  legacyEntryCount: 30,
  canonicalCaseCount: 22,
  existingCanonicalAliasCount: 6,
  migrationRuleJa:
    '現行入口を消さず、同じ相互作用へ入る別表現は入口aliasとして保持する。異なる高損失境界又は次の判断が必要なら統合を取り消す。',
  claimCeilingJa:
    '現行30件を2.0へ移す内部製品仮説。網羅性、個別適合、効果、法的妥当性、専門家優越、公開可否を確定しない。',
} as const;

export function validateNblConsultationCaseV2MigrationBatch(): string[] {
  const errors: string[] = [];
  const briefs = NBL_CONSULTATION_CASE_V2_MIGRATION_BRIEFS;
  const aliases = NBL_CONSULTATION_CASE_V2_MIGRATION_ALIASES;
  const legacyEntries = [
    ...briefs.flatMap((item) => item.legacyEntries),
    ...aliases.map((item) => item.legacyEntry),
  ];
  const legacyIds = legacyEntries.map((item) => item.caseId);
  const auditById = new Map(
    NBL_CURRENT_30_CONSULTATION_CASE_AUDIT.map((item) => [item.caseId, item]),
  );
  const guideIds = new Set(NBL_WORK_DESIGN_GUIDE_V2_SYSTEMS.map((item) => item.systemId));
  const sourceIds = new Set(NBL_CONSULTATION_CASE_V2_SOURCE_LENS_IDS);
  const productionBriefIds = new Set(
    NBL_CONSULTATION_CASE_V2_PRODUCTION_BRIEFS.map((item) => item.briefId),
  );
  const requiredLayers = new Set<NblKnowledgeLayerId>([
    'respondent_data',
    'supporter_data',
    'external_evidence',
    'implementation_actor_conditions',
  ]);
  const expectedDispositions: Record<string, NblConsultationMigrationDisposition> = {
    'health-time': 'carry_forward_canonical',
    'morning-drowsiness': 'merge_as_entry_alias',
    evaluation: 'deep_rebuild',
    'quality-error-safety': 'carry_forward_canonical',
    'support-plan-not-workplace': 'carry_forward_canonical',
    'training-menu': 'carry_forward_canonical',
    'training-followup': 'merge_as_entry_alias',
    'disclosure-boundary': 'carry_forward_canonical',
    'return-to-work-step': 'carry_forward_canonical',
    'support-agency-delay': 'deep_rebuild',
    'coworker-fairness': 'merge_as_entry_alias',
    'medical-life-work-gap': 'deep_rebuild',
    'self-advocacy-words': 'carry_forward_canonical',
    'industrial-health-bridge': 'merge_as_entry_alias',
    'commute-fatigue': 'merge_as_entry_alias',
    'priority-switching': 'carry_forward_canonical',
    'short-time-evaluation': 'deep_rebuild',
    'ojt-overload': 'deep_rebuild',
    'change-info': 'merge_as_entry_alias',
    'manager-overload': 'carry_forward_canonical',
    'sensory-office': 'deep_rebuild',
    'trial-to-employment': 'carry_forward_canonical',
    'worker-employer-conflict': 'carry_forward_canonical',
    'policy-implementation-gap': 'deep_rebuild',
    'resource-network': 'deep_rebuild',
    'chat-tone-misread': 'merge_as_entry_alias',
    'job-carving-value': 'merge_as_entry_alias',
    'placement-fit': 'deep_rebuild',
    'small-company-support': 'deep_rebuild',
    'mental-health-diversity-gap': 'deep_rebuild',
  };
  const expectedBriefLegacyIds: Record<string, string[]> = {
    'CC2-MIG-01': ['health-time', 'morning-drowsiness'],
    'CC2-MIG-02': ['evaluation'],
    'CC2-MIG-03': ['quality-error-safety'],
    'CC2-MIG-04': ['support-plan-not-workplace'],
    'CC2-MIG-05': ['training-followup', 'training-menu'],
    'CC2-MIG-06': ['disclosure-boundary'],
    'CC2-MIG-07': ['return-to-work-step'],
    'CC2-MIG-08': ['support-agency-delay'],
    'CC2-MIG-09': ['medical-life-work-gap'],
    'CC2-MIG-10': ['self-advocacy-words'],
    'CC2-MIG-11': ['priority-switching'],
    'CC2-MIG-12': ['short-time-evaluation'],
    'CC2-MIG-13': ['ojt-overload'],
    'CC2-MIG-14': ['manager-overload'],
    'CC2-MIG-15': ['sensory-office'],
    'CC2-MIG-16': ['trial-to-employment'],
    'CC2-MIG-17': ['worker-employer-conflict'],
    'CC2-MIG-18': ['policy-implementation-gap'],
    'CC2-MIG-19': ['resource-network'],
    'CC2-MIG-20': ['placement-fit'],
    'CC2-MIG-21': ['small-company-support'],
    'CC2-MIG-22': ['mental-health-diversity-gap'],
  };

  if (briefs.length !== 22) errors.push(`expected 22 migration briefs, found ${briefs.length}`);
  if (aliases.length !== 6)
    errors.push(`expected 6 visible alias resolutions, found ${aliases.length}`);
  if (legacyIds.length !== 30 || new Set(legacyIds).size !== 30)
    errors.push('migration batches must resolve all thirty legacy entries exact-once');

  for (const legacy of legacyEntries) {
    if (!auditById.has(legacy.caseId))
      errors.push(`${legacy.caseId} is not in the current-30 audit`);
    if (expectedDispositions[legacy.caseId] !== legacy.disposition)
      errors.push(`${legacy.caseId} has an unexpected migration disposition`);
  }

  for (const brief of briefs) {
    const actualLegacyIds = brief.legacyEntries.map((item) => item.caseId).sort();
    const expectedLegacyIds = [...(expectedBriefLegacyIds[brief.briefId] ?? [])].sort();
    if (JSON.stringify(actualLegacyIds) !== JSON.stringify(expectedLegacyIds))
      errors.push(`${brief.briefId} must retain its fixed legacy-entry membership`);
    const layers = new Set(brief.knowledgeLayers.map((item) => item.layerId));
    if (layers.size !== 4 || [...requiredLayers].some((item) => !layers.has(item)))
      errors.push(`${brief.briefId} must preserve all four knowledge layers`);
    if (brief.hypotheses.length < 3 || !brief.hypotheses.some((item) => item.kind === 'counter'))
      errors.push(`${brief.briefId} needs plural hypotheses including a counter-hypothesis`);
    if (
      brief.branches.length < 2 ||
      new Set(brief.branches.map((item) => item.nextMoveJa)).size < 2
    )
      errors.push(`${brief.briefId} needs non-equivalent next moves`);
    if (
      brief.branches.some(
        (item) => !item.readinessSystemId || !guideIds.has(item.readinessSystemId),
      )
    )
      errors.push(`${brief.briefId} must bind every branch to a readiness system`);
    if (brief.sourceLensRefs.some((item) => !sourceIds.has(item)))
      errors.push(`${brief.briefId} contains an unknown source lens`);
    const declared = [...new Set(brief.sourceLensRefs)].sort();
    const used = [...new Set(brief.knowledgeLayers.flatMap((item) => item.sourceLensRefs))].sort();
    if (JSON.stringify(declared) !== JSON.stringify(used))
      errors.push(`${brief.briefId} source registry must equal its four-layer references`);
    if (!brief.migrationDeltaJa || brief.currentQuestionJa === brief.discriminatingQuestionJa)
      errors.push(`${brief.briefId} must state a material current-to-2.0 decision change`);
    if (
      !brief.personControlJa ||
      !brief.authorityBoundaryJa ||
      !brief.stopConditionsJa ||
      !brief.outcomeRevisionJa
    )
      errors.push(`${brief.briefId} is missing governance or revision fields`);
    if (brief.claimCeiling !== 'product_development_hypothesis')
      errors.push(`${brief.briefId} exceeds the migration claim ceiling`);
  }

  const canonicalBriefIds = new Set([...productionBriefIds, ...briefs.map((item) => item.briefId)]);
  for (const alias of aliases) {
    if (!canonicalBriefIds.has(alias.targetBriefId))
      errors.push(`${alias.legacyEntry.caseId} targets an unknown canonical production brief`);
    if (
      !alias.currentQuestionJa ||
      !alias.migrationDeltaJa ||
      !alias.mergeRefutationJa ||
      alias.legacyEntry.disposition !== 'merge_as_entry_alias'
    )
      errors.push(`${alias.legacyEntry.caseId} must remain a visible, refutable alias`);
  }

  return errors;
}
