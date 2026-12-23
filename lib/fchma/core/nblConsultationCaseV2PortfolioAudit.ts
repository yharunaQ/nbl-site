import type { NblCoreConsultationCoverageDimensionId } from './nblCoreJapaneseConsultationCoverageMap';

export type NblConsultationPortfolioDecision = 'carry_forward' | 'deep_rebuild' | 'merge_review';

export type NblConsultationPositionId =
  | 'person_current_worker'
  | 'person_jobseeker'
  | 'person_returner'
  | 'family_life_support'
  | 'manager_supervisor'
  | 'hr_employment'
  | 'coworker_team'
  | 'employment_supporter'
  | 'medical_occupational_health'
  | 'administration_training';

export type NblConsultationPhaseId =
  | 'before_entry'
  | 'recruitment'
  | 'transition_ojt'
  | 'ongoing_work'
  | 'strain_leave_return'
  | 'quality_growth'
  | 'exit_risk'
  | 'system_design';

export type NblConsultationCurrentCaseAudit = {
  caseId: string;
  labelJa: string;
  audienceJa: '当事者' | '企業' | '支援者' | '行政・研修';
  categoryJa:
    | '情報・手順'
    | '健康時間'
    | '評価・継続'
    | '開示・共有'
    | '支援・翻訳'
    | '入口・移行'
    | '研修・制度';
  primaryPositionId: NblConsultationPositionId;
  secondaryPositionIds: NblConsultationPositionId[];
  phaseId: NblConsultationPhaseId;
  dimensionIds: NblCoreConsultationCoverageDimensionId[];
  decision: NblConsultationPortfolioDecision;
  decisionReasonJa: string;
  highLossBoundary: boolean;
};

export const NBL_CONSULTATION_POSITION_LABELS: Record<NblConsultationPositionId, string> = {
  person_current_worker: '就労中の本人',
  person_jobseeker: '求職者・実習者',
  person_returner: '休職・復職者',
  family_life_support: '家族・生活側',
  manager_supervisor: '直属上司・現場管理者',
  hr_employment: '人事・雇用担当',
  coworker_team: '同僚・チーム',
  employment_supporter: '就労支援者',
  medical_occupational_health: '医療・産業保健',
  administration_training: '行政・研修設計',
};

export const NBL_CONSULTATION_PHASE_LABELS: Record<NblConsultationPhaseId, string> = {
  before_entry: '入口以前',
  recruitment: '就職活動・採用',
  transition_ojt: '実習・配置・OJT',
  ongoing_work: '就業継続',
  strain_leave_return: '悪化・休職・復職',
  quality_growth: '評価・役割・成長',
  exit_risk: '離職・雇止め危機',
  system_design: '研修・制度・地域',
};

const S: NblCoreConsultationCoverageDimensionId = 'surface_expression';
const W: NblCoreConsultationCoverageDimensionId = 'missing_workplace_conditions';
const P: NblCoreConsultationCoverageDimensionId = 'support_function_failure';
const Q: NblCoreConsultationCoverageDimensionId = 'employment_quality';
const B: NblCoreConsultationCoverageDimensionId = 'burden_transfer';

export const NBL_CURRENT_30_CONSULTATION_CASE_AUDIT: NblConsultationCurrentCaseAudit[] = [
  {
    caseId: 'change-info',
    labelJa: '急な予定変更が続く',
    audienceJa: '当事者',
    categoryJa: '情報・手順',
    primaryPositionId: 'person_current_worker',
    secondaryPositionIds: ['manager_supervisor'],
    phaseId: 'ongoing_work',
    dimensionIds: [S, W],
    decision: 'carry_forward',
    decisionReasonJa: '本人特性に見える問題を変更情報・確認先・評価条件へ戻す入口が明確。',
    highLossBoundary: false,
  },
  {
    caseId: 'health-time',
    labelJa: '通院と回復時間が読めない',
    audienceJa: '当事者',
    categoryJa: '健康時間',
    primaryPositionId: 'person_current_worker',
    secondaryPositionIds: ['manager_supervisor', 'medical_occupational_health'],
    phaseId: 'ongoing_work',
    dimensionIds: [S, W],
    decision: 'carry_forward',
    decisionReasonJa: '健康時間と仕事工程の相互作用を示す第一号の基礎として残す。',
    highLossBoundary: false,
  },
  {
    caseId: 'evaluation',
    labelJa: '意欲が続かないと言われる',
    audienceJa: '企業',
    categoryJa: '評価・継続',
    primaryPositionId: 'manager_supervisor',
    secondaryPositionIds: ['person_current_worker', 'hr_employment'],
    phaseId: 'quality_growth',
    dimensionIds: [S, W, Q],
    decision: 'deep_rebuild',
    decisionReasonJa: '「意欲」を外すだけでなく、能力発揮・育成・役割・評価の競合仮説まで必要。',
    highLossBoundary: false,
  },
  {
    caseId: 'disclosure-boundary',
    labelJa: 'どこまで聞いてよいか分からない',
    audienceJa: '企業',
    categoryJa: '開示・共有',
    primaryPositionId: 'hr_employment',
    secondaryPositionIds: ['person_current_worker', 'manager_supervisor'],
    phaseId: 'ongoing_work',
    dimensionIds: [S, W, P],
    decision: 'carry_forward',
    decisionReasonJa: '本人統制と仕事上必要な情報を分ける独立した相談入口として重要。',
    highLossBoundary: true,
  },
  {
    caseId: 'manager-overload',
    labelJa: '配慮が上司任せになる',
    audienceJa: '企業',
    categoryJa: '支援・翻訳',
    primaryPositionId: 'manager_supervisor',
    secondaryPositionIds: ['hr_employment', 'coworker_team'],
    phaseId: 'ongoing_work',
    dimensionIds: [S, W, P, B],
    decision: 'carry_forward',
    decisionReasonJa: '善意依存と負担移転を同時に扱えるため、組織改善の核として残す。',
    highLossBoundary: false,
  },
  {
    caseId: 'sensory-office',
    labelJa: '職場にいるだけで消耗する',
    audienceJa: '当事者',
    categoryJa: '健康時間',
    primaryPositionId: 'person_current_worker',
    secondaryPositionIds: ['manager_supervisor'],
    phaseId: 'ongoing_work',
    dimensionIds: [S, W],
    decision: 'deep_rebuild',
    decisionReasonJa: '感覚要因だけに固定せず、作業品質・時間帯・環境・回復の競合仮説を強化する。',
    highLossBoundary: false,
  },
  {
    caseId: 'trial-to-employment',
    labelJa: '実習ではできたのに続かない',
    audienceJa: '支援者',
    categoryJa: '入口・移行',
    primaryPositionId: 'employment_supporter',
    secondaryPositionIds: ['person_jobseeker', 'manager_supervisor'],
    phaseId: 'transition_ojt',
    dimensionIds: [S, W, P, Q],
    decision: 'carry_forward',
    decisionReasonJa: '成功条件の持越しと支援減衰を扱う、移行期の代表入口。',
    highLossBoundary: false,
  },
  {
    caseId: 'support-agency-delay',
    labelJa: '支援がいつも後手になる',
    audienceJa: '支援者',
    categoryJa: '支援・翻訳',
    primaryPositionId: 'employment_supporter',
    secondaryPositionIds: ['person_current_worker', 'manager_supervisor'],
    phaseId: 'strain_leave_return',
    dimensionIds: [S, P, B],
    decision: 'deep_rebuild',
    decisionReasonJa: '早期接続を善とせず、本人希望、相談しない理由、支援負担も含めて再構成する。',
    highLossBoundary: true,
  },
  {
    caseId: 'worker-employer-conflict',
    labelJa: '本人希望と職場都合がぶつかる',
    audienceJa: '支援者',
    categoryJa: '開示・共有',
    primaryPositionId: 'employment_supporter',
    secondaryPositionIds: ['person_current_worker', 'hr_employment'],
    phaseId: 'ongoing_work',
    dimensionIds: [S, W, P, Q, B],
    decision: 'carry_forward',
    decisionReasonJa: '本人希望と職場制約を対称に置き、支援者が結論を所有しない境界事例。',
    highLossBoundary: true,
  },
  {
    caseId: 'training-menu',
    labelJa: '研修メニューが作れない',
    audienceJa: '行政・研修',
    categoryJa: '研修・制度',
    primaryPositionId: 'administration_training',
    secondaryPositionIds: ['hr_employment', 'employment_supporter'],
    phaseId: 'system_design',
    dimensionIds: [S, P],
    decision: 'merge_review',
    decisionReasonJa: 'training-followupと研修の設計―実装―結果を一つの時間軸で扱える可能性が高い。',
    highLossBoundary: false,
  },
  {
    caseId: 'policy-implementation-gap',
    labelJa: '制度説明が現場に届かない',
    audienceJa: '行政・研修',
    categoryJa: '研修・制度',
    primaryPositionId: 'administration_training',
    secondaryPositionIds: ['hr_employment', 'employment_supporter'],
    phaseId: 'system_design',
    dimensionIds: [S, W, P],
    decision: 'deep_rebuild',
    decisionReasonJa:
      '制度情報の不足ではなく、職場実装へ降りる責任・余力・戻り回路を開く必要がある。',
    highLossBoundary: false,
  },
  {
    caseId: 'resource-network',
    labelJa: '地域資源がつながらない',
    audienceJa: '行政・研修',
    categoryJa: '支援・翻訳',
    primaryPositionId: 'administration_training',
    secondaryPositionIds: ['employment_supporter', 'medical_occupational_health'],
    phaseId: 'system_design',
    dimensionIds: [S, P],
    decision: 'deep_rebuild',
    decisionReasonJa:
      '連携の多さではなく、本人参加、翻訳責任、職場実装、継続接続を問う形へ改訂する。',
    highLossBoundary: true,
  },
  {
    caseId: 'return-to-work-step',
    labelJa: '復職後の戻り方が分からない',
    audienceJa: '当事者',
    categoryJa: '健康時間',
    primaryPositionId: 'person_returner',
    secondaryPositionIds: ['manager_supervisor', 'medical_occupational_health'],
    phaseId: 'strain_leave_return',
    dimensionIds: [S, W, P, Q, B],
    decision: 'carry_forward',
    decisionReasonJa: '段階復帰、評価、回復、再悪化、本人選択を同時に扱う高損失入口。',
    highLossBoundary: true,
  },
  {
    caseId: 'morning-drowsiness',
    labelJa: '午前中の眠気で注意される',
    audienceJa: '当事者',
    categoryJa: '健康時間',
    primaryPositionId: 'person_current_worker',
    secondaryPositionIds: ['manager_supervisor'],
    phaseId: 'ongoing_work',
    dimensionIds: [S, W],
    decision: 'merge_review',
    decisionReasonJa:
      'health-timeの症状別派生にせず、時間帯×薬剤・睡眠×作業配置の表現違いとして統合検討する。',
    highLossBoundary: false,
  },
  {
    caseId: 'commute-fatigue',
    labelJa: '通勤だけで消耗する',
    audienceJa: '当事者',
    categoryJa: '健康時間',
    primaryPositionId: 'person_current_worker',
    secondaryPositionIds: ['hr_employment'],
    phaseId: 'ongoing_work',
    dimensionIds: [S, W],
    decision: 'carry_forward',
    decisionReasonJa: '在宅勤務という配慮名ではなく、通勤・業務・評価を分ける独立入口として残す。',
    highLossBoundary: false,
  },
  {
    caseId: 'chat-tone-misread',
    labelJa: 'チャットの意図が読めない',
    audienceJa: '当事者',
    categoryJa: '情報・手順',
    primaryPositionId: 'person_current_worker',
    secondaryPositionIds: ['manager_supervisor', 'coworker_team'],
    phaseId: 'ongoing_work',
    dimensionIds: [S, W],
    decision: 'merge_review',
    decisionReasonJa:
      'change-info、priority-switchingとの重複を確認し、媒体固有でなく情報統制の差分が残る場合だけ独立させる。',
    highLossBoundary: false,
  },
  {
    caseId: 'priority-switching',
    labelJa: '優先順位がすぐ変わる',
    audienceJa: '当事者',
    categoryJa: '情報・手順',
    primaryPositionId: 'person_current_worker',
    secondaryPositionIds: ['manager_supervisor'],
    phaseId: 'ongoing_work',
    dimensionIds: [S, W, B],
    decision: 'carry_forward',
    decisionReasonJa: '優先順位の決定権と評価責任が本人へ移る構造を明確に扱える。',
    highLossBoundary: false,
  },
  {
    caseId: 'coworker-fairness',
    labelJa: '周囲から不公平と言われる',
    audienceJa: '企業',
    categoryJa: '開示・共有',
    primaryPositionId: 'manager_supervisor',
    secondaryPositionIds: ['coworker_team', 'person_current_worker'],
    phaseId: 'ongoing_work',
    dimensionIds: [S, W, P, B],
    decision: 'carry_forward',
    decisionReasonJa: '本人情報の開示ではなく、業務説明と周囲の負担設計へ転換できる。',
    highLossBoundary: true,
  },
  {
    caseId: 'short-time-evaluation',
    labelJa: '短時間勤務の評価が曖昧',
    audienceJa: '企業',
    categoryJa: '評価・継続',
    primaryPositionId: 'hr_employment',
    secondaryPositionIds: ['person_current_worker', 'manager_supervisor'],
    phaseId: 'quality_growth',
    dimensionIds: [S, W, Q, B],
    decision: 'deep_rebuild',
    decisionReasonJa:
      '時間比例だけでなく、処遇、役割、キャリア、こぼれた仕事を含む雇用の質へ広げる。',
    highLossBoundary: false,
  },
  {
    caseId: 'ojt-overload',
    labelJa: 'OJTが噛み合わない',
    audienceJa: '企業',
    categoryJa: '入口・移行',
    primaryPositionId: 'manager_supervisor',
    secondaryPositionIds: ['person_jobseeker', 'coworker_team'],
    phaseId: 'transition_ojt',
    dimensionIds: [S, W, P, B],
    decision: 'deep_rebuild',
    decisionReasonJa: '本人の習得だけでなく、教える側の時間、評価場面、例外処理、支援移管を扱う。',
    highLossBoundary: false,
  },
  {
    caseId: 'quality-error-safety',
    labelJa: 'ミスをどう扱うか迷う',
    audienceJa: '企業',
    categoryJa: '評価・継続',
    primaryPositionId: 'manager_supervisor',
    secondaryPositionIds: ['person_current_worker', 'hr_employment'],
    phaseId: 'ongoing_work',
    dimensionIds: [S, W, Q],
    decision: 'carry_forward',
    decisionReasonJa: '安全・品質・手戻りを分け、安易な継続又は排除を止める境界事例。',
    highLossBoundary: true,
  },
  {
    caseId: 'job-carving-value',
    labelJa: '職務切り出しが雑用になる',
    audienceJa: '企業',
    categoryJa: '支援・翻訳',
    primaryPositionId: 'hr_employment',
    secondaryPositionIds: ['person_current_worker', 'manager_supervisor'],
    phaseId: 'quality_growth',
    dimensionIds: [S, W, P, Q],
    decision: 'carry_forward',
    decisionReasonJa: '配置の成立と役割・成長・処遇の閉鎖を分ける、雇用の質の中核候補。',
    highLossBoundary: false,
  },
  {
    caseId: 'support-plan-not-workplace',
    labelJa: '支援計画が職場に届かない',
    audienceJa: '支援者',
    categoryJa: '支援・翻訳',
    primaryPositionId: 'employment_supporter',
    secondaryPositionIds: ['manager_supervisor', 'person_current_worker'],
    phaseId: 'ongoing_work',
    dimensionIds: [S, W, P],
    decision: 'carry_forward',
    decisionReasonJa: '支援用語を仕事条件へ再翻訳し、実行者と確認日まで降ろす代表入口。',
    highLossBoundary: false,
  },
  {
    caseId: 'medical-life-work-gap',
    labelJa: '医療・生活・仕事が分断する',
    audienceJa: '支援者',
    categoryJa: '健康時間',
    primaryPositionId: 'employment_supporter',
    secondaryPositionIds: ['family_life_support', 'medical_occupational_health'],
    phaseId: 'strain_leave_return',
    dimensionIds: [S, W, P, B],
    decision: 'deep_rebuild',
    decisionReasonJa:
      '生活側の影を本人同意の下で仕事条件へ翻訳し、家族負担も外さない形へ改訂する。',
    highLossBoundary: true,
  },
  {
    caseId: 'self-advocacy-words',
    labelJa: '本人がうまく説明できない',
    audienceJa: '支援者',
    categoryJa: '開示・共有',
    primaryPositionId: 'employment_supporter',
    secondaryPositionIds: ['person_current_worker', 'hr_employment'],
    phaseId: 'ongoing_work',
    dimensionIds: [S, W, P],
    decision: 'carry_forward',
    decisionReasonJa: '本人の短い言葉を消さず、代弁の暴走を止める人間―AI境界にもなる。',
    highLossBoundary: true,
  },
  {
    caseId: 'placement-fit',
    labelJa: '配置先が合わない',
    audienceJa: '支援者',
    categoryJa: '入口・移行',
    primaryPositionId: 'employment_supporter',
    secondaryPositionIds: ['person_jobseeker', 'hr_employment'],
    phaseId: 'recruitment',
    dimensionIds: [S, W, P, Q],
    decision: 'deep_rebuild',
    decisionReasonJa:
      '職種適性を決めず、本人希望、具体的接触点、評価条件、職場変容可能性を比較する。',
    highLossBoundary: false,
  },
  {
    caseId: 'training-followup',
    labelJa: '研修後の変化が追えない',
    audienceJa: '行政・研修',
    categoryJa: '研修・制度',
    primaryPositionId: 'administration_training',
    secondaryPositionIds: ['hr_employment', 'manager_supervisor'],
    phaseId: 'system_design',
    dimensionIds: [S, P],
    decision: 'merge_review',
    decisionReasonJa: 'training-menuと統合し、研修設計から職場実装・戻り結果までを一事例で追える。',
    highLossBoundary: false,
  },
  {
    caseId: 'small-company-support',
    labelJa: '中小企業が支援を使えない',
    audienceJa: '行政・研修',
    categoryJa: '支援・翻訳',
    primaryPositionId: 'administration_training',
    secondaryPositionIds: ['hr_employment', 'manager_supervisor'],
    phaseId: 'system_design',
    dimensionIds: [S, W, P, B],
    decision: 'deep_rebuild',
    decisionReasonJa: '企業規模を能力不足とせず、時間・権限・支援導入負担・実行余力を具体化する。',
    highLossBoundary: false,
  },
  {
    caseId: 'mental-health-diversity-gap',
    labelJa: 'メンタルヘルス研修と分断する',
    audienceJa: '行政・研修',
    categoryJa: '研修・制度',
    primaryPositionId: 'administration_training',
    secondaryPositionIds: ['hr_employment', 'medical_occupational_health'],
    phaseId: 'system_design',
    dimensionIds: [S, W, P],
    decision: 'deep_rebuild',
    decisionReasonJa: '共通の仕事条件と、制度・同意・支援資源の差を同時に保持する必要がある。',
    highLossBoundary: false,
  },
  {
    caseId: 'industrial-health-bridge',
    labelJa: '産業保健と現場がつながらない',
    audienceJa: '企業',
    categoryJa: '健康時間',
    primaryPositionId: 'hr_employment',
    secondaryPositionIds: ['medical_occupational_health', 'person_current_worker'],
    phaseId: 'strain_leave_return',
    dimensionIds: [S, W, P],
    decision: 'carry_forward',
    decisionReasonJa: '医療判断と職場実装の責任を混ぜず、本人同意を保つ接続事例として残す。',
    highLossBoundary: true,
  },
];

export type NblConsultationPortfolioGap = {
  gapId: string;
  missingPrimaryPositionId: NblConsultationPositionId;
  phaseId: NblConsultationPhaseId;
  proposedFragmentJa: string;
  whyDistinctJa: string;
  priority: 'next' | 'high' | 'later';
  dimensionIds: NblCoreConsultationCoverageDimensionId[];
};

export const NBL_CONSULTATION_PORTFOLIO_GAPS: NblConsultationPortfolioGap[] = [
  {
    gapId: 'GAP-01',
    missingPrimaryPositionId: 'person_jobseeker',
    phaseId: 'recruitment',
    proposedFragmentJa: '必要な配慮を伝えると、採用されなくなるのではと不安です。',
    whyDistinctJa:
      '現行は支援者から見た配置適合が中心で、求職者自身の選択・開示・採用条件が主語になっていない。',
    priority: 'high',
    dimensionIds: [S, W, P, Q],
  },
  {
    gapId: 'GAP-02',
    missingPrimaryPositionId: 'family_life_support',
    phaseId: 'ongoing_work',
    proposedFragmentJa: '働き続けるための回復や送迎を、家族だけで支えるのが限界です。',
    whyDistinctJa: '仕事が成立して見える裏側で、家庭・生活側へ補償負担が移る相談が独立していない。',
    priority: 'high',
    dimensionIds: [S, W, P, Q, B],
  },
  {
    gapId: 'GAP-03',
    missingPrimaryPositionId: 'coworker_team',
    phaseId: 'ongoing_work',
    proposedFragmentJa: '配慮には賛成ですが、穴埋めがいつも私たちに来て相談できません。',
    whyDistinctJa:
      '同僚は現行事例の観察対象であり、正当な困りごとを持つ相談者として扱われていない。',
    priority: 'high',
    dimensionIds: [S, W, P, Q, B],
  },
  {
    gapId: 'GAP-04',
    missingPrimaryPositionId: 'medical_occupational_health',
    phaseId: 'strain_leave_return',
    proposedFragmentJa: '就業上の助言を出しても、職場で何が変わったか戻ってきません。',
    whyDistinctJa:
      '企業から見た産業保健接続はあるが、医療・産業保健側の情報限界と結果回収が主語になっていない。',
    priority: 'later',
    dimensionIds: [S, W, P, Q],
  },
  {
    gapId: 'GAP-05',
    missingPrimaryPositionId: 'person_current_worker',
    phaseId: 'quality_growth',
    proposedFragmentJa: '配慮はありますが、成長機会が減っている気がします。',
    whyDistinctJa:
      '問題解消ではなく、役割・評価・処遇・キャリアの閉鎖を本人選択と一般的人事要因から分けて扱う。',
    priority: 'next',
    dimensionIds: [S, W, P, Q, B],
  },
  {
    gapId: 'GAP-06',
    missingPrimaryPositionId: 'manager_supervisor',
    phaseId: 'ongoing_work',
    proposedFragmentJa: '本人から相談がないので、このままでよいと考えてよいでしょうか。',
    whyDistinctJa:
      '相談の不在をニーズの不在とせず、同時に本人を勝手に支援対象化しない低信号境界が必要。',
    priority: 'high',
    dimensionIds: [S, W, P, Q, B],
  },
  {
    gapId: 'GAP-07',
    missingPrimaryPositionId: 'person_current_worker',
    phaseId: 'exit_risk',
    proposedFragmentJa: '配慮を相談した後から、任せられる仕事が減り、退職の話が出ています。',
    whyDistinctJa:
      '低頻度でも損失が大きい、不利益・役割縮小・離職危機を通常の改善試行と同じ速度で扱わないため。',
    priority: 'high',
    dimensionIds: [S, W, P, Q, B],
  },
  {
    gapId: 'GAP-08',
    missingPrimaryPositionId: 'person_current_worker',
    phaseId: 'ongoing_work',
    proposedFragmentJa: '私のことを話す会議なのに、何が決まったのか後からしか分かりません。',
    whyDistinctJa:
      '連携を善とせず、本人参加・訂正機会・共有範囲・決定権を独立した高損失境界として扱う。',
    priority: 'high',
    dimensionIds: [S, P, Q, B],
  },
];

const countBy = <T extends string>(items: T[]): Record<T, number> =>
  items.reduce<Record<T, number>>(
    (acc, item) => {
      acc[item] = (acc[item] ?? 0) + 1;
      return acc;
    },
    {} as Record<T, number>,
  );

export const NBL_CONSULTATION_CASE_V2_PORTFOLIO_AUDIT = {
  version: 'v0-2026-07-18',
  lane: 'Falcon Lab',
  currentCaseCount: NBL_CURRENT_30_CONSULTATION_CASE_AUDIT.length,
  recommendedFinalRange: { minimum: 36, maximum: 45 },
  decisionCounts: countBy(NBL_CURRENT_30_CONSULTATION_CASE_AUDIT.map((item) => item.decision)),
  primaryPositionCounts: countBy(
    NBL_CURRENT_30_CONSULTATION_CASE_AUDIT.map((item) => item.primaryPositionId),
  ),
  phaseCounts: countBy(NBL_CURRENT_30_CONSULTATION_CASE_AUDIT.map((item) => item.phaseId)),
  dimensionCounts: countBy(
    NBL_CURRENT_30_CONSULTATION_CASE_AUDIT.flatMap((item) => item.dimensionIds),
  ),
  highLossBoundaryCount: NBL_CURRENT_30_CONSULTATION_CASE_AUDIT.filter(
    (item) => item.highLossBoundary,
  ).length,
  gaps: NBL_CONSULTATION_PORTFOLIO_GAPS,
  productionRuleJa:
    '一件ずつ増やすのではなく、相談者立場・就労局面・五層・高損失境界のうち、既存事例では開かない重要領域だけを追加する。新しい事例が新しい重要領域をほぼ開かなくなった時を被覆収束とする。',
  publicReplacementBoundaryJa:
    '第一号・第二号は表示と専門性の校正用である。現行30件と同等以上の相談入口を、2.0品質で被覆するまで、現行公開相談事例を少数版へ置き換えない。',
  honestBoundaryJa:
    'これは現行30件の内部制作監査であり、典型性の統計的推定、全国相談の代表性、個別ニーズ、介入効果、公開承認を示さない。分類は制作順序を決める仮説であり、事例本文の2.0再構成時に反証可能である。',
} as const;

export function validateNblConsultationCaseV2PortfolioAudit(): string[] {
  const errors: string[] = [];
  const ids = NBL_CURRENT_30_CONSULTATION_CASE_AUDIT.map((item) => item.caseId);
  if (ids.length !== 30) errors.push(`expected 30 current cases, found ${ids.length}`);
  if (new Set(ids).size !== ids.length) errors.push('current case ids must be unique');
  if (NBL_CONSULTATION_PORTFOLIO_GAPS.length < 6)
    errors.push('portfolio needs at least six distinct gap candidates');
  if (!NBL_CURRENT_30_CONSULTATION_CASE_AUDIT.every((item) => item.dimensionIds.includes(S)))
    errors.push('every current case must preserve its consultation surface');
  if (!NBL_CURRENT_30_CONSULTATION_CASE_AUDIT.some((item) => item.decision === 'merge_review'))
    errors.push('audit must test redundancy rather than only adding cases');
  if (!NBL_CONSULTATION_PORTFOLIO_GAPS.some((item) => item.phaseId === 'exit_risk'))
    errors.push('a low-frequency high-loss exit-risk gap must be visible');
  if (
    !NBL_CONSULTATION_PORTFOLIO_GAPS.some(
      (item) => item.missingPrimaryPositionId === 'family_life_support',
    )
  )
    errors.push('family or life-side burden must be visible as a primary consultation gap');
  return errors;
}
