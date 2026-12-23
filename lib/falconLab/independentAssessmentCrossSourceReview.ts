import { INDEPENDENT_ASSESSMENT_CALIBRATION_CASES } from './independentAssessmentCalibration';

export type CrossSourceFamilyId =
  | 'japanese_professional_practice'
  | 'respondent_lived_experience'
  | 'employer_workplace';

export type CrossSourceContribution = {
  sourceFamilyId: CrossSourceFamilyId;
  sourceAnchorIds: string[];
  observationWindow: string;
  novelContribution: string;
  discriminatingQuestion: string;
  challenges: string;
  missingContext: string[];
};

export type CrossSourceCaseReview = {
  caseId: string;
  contributions: CrossSourceContribution[];
  convergence: string[];
  preservedTension: string;
  sourceIndependenceVerdict: string;
  boundedConclusion: string;
};

export const CROSS_SOURCE_REVIEW_BOUNDARY = {
  status: 'perspective_distinct_pipeline_dependent_outcome_unvalidated',
  sourceFamilyCount: 3,
  caseCount: 5,
  sourceCaseReadingCount: 15,
  distinctActorWindows: true,
  distinctDatasets: true,
  sharedNblFchmaDerivationPipeline: true,
  directRawTextDisplayed: false,
  sourceValidityDecided: false,
  outcomeEvidencePresent: false,
  triangulationClaimAllowed: false,
  humanValidation: false,
  runtimeAgentEnabled: false,
  knowledgePromoted: false,
  publicApproved: false,
  note: '専門職・当事者・職場という異なる観察窓を比較するが、派生読解は同じNBL/FCHMA処理系に依存する。三列の一致を独立検証や多数決として扱わない。',
} as const;

export const CROSS_SOURCE_REVIEW_METRICS = [
  { value: '3', label: 'source families' },
  { value: '5', label: 'artificial cases' },
  { value: '15', label: 'source × case readings' },
  { value: '5', label: 'preserved tensions' },
  { value: '0', label: 'outcome validation' },
] as const;

export const CROSS_SOURCE_FAMILIES = [
  {
    id: 'japanese_professional_practice' as const,
    label: '日本の専門職実践知',
    shortLabel: '専門職',
    actorWindow: '有識者、経験実務者、人材育成担当者、支援組織',
    dataWindow: 'NIVR調査研究報告書No.180',
    scale: '10名 / 111名 / 652名 / 組織ヒアリング',
    strongestFor: '判断規律、役割境界、本人中心の計画、本人と企業双方への支援',
    blindSpot: '専門職の語彙と制度枠が、本人経験や職場の実装制約を平滑化し得る。',
    maturity: 'official_research_evidence_layer',
    independence: 'actor/data distinct; derivation re-authored inside Falcon Lab',
    color: 'teal',
  },
  {
    id: 'respondent_lived_experience' as const,
    label: '当事者データ由来の経験構造',
    shortLabel: '当事者',
    actorWindow: '就労・生活上の困難を報告した調査回答者',
    dataWindow: 'employment_survey_3000 + nanbyo_survey_4000 の派生文脈読解',
    scale: '9,076 subjects / 5 context-reading corridors',
    strongestFor: '健康時間、生活保障、役割・評価、選び直し、支援の切断点',
    blindSpot: '現在の派生物は文脈型であり、この5事例の当事者本人の語りではない。',
    maturity: 'derived_respondent_evidence_layer',
    independence: 'actor/data distinct; same NBL/FCHMA derivation pipeline',
    color: 'amber',
  },
  {
    id: 'employer_workplace' as const,
    label: '企業・職場データ由来の実装構造',
    shortLabel: '職場',
    actorWindow: '職場側の認識・経験を含むredacted workplace source window',
    dataWindow: 'FT-Codex-03 workplace cards WPL-01–09',
    scale: '9 workplace structural cards',
    strongestFor: '工程、安全、人員余力、賃金、相談線、求人表示、将来の役割再設計',
    blindSpot: '企業判断の正誤や実際の支援効果は検証していない。',
    maturity: 'unreviewed_workplace_structural_input',
    independence: 'actor/data distinct; same NBL/FCHMA derivation pipeline',
    color: 'blue',
  },
] as const;

export const CROSS_SOURCE_ANCHORS = [
  {
    id: 'professional-nivr180',
    sourceFamilyId: 'japanese_professional_practice' as const,
    label: 'NIVR Report No.180 source-derived reviewer functions',
    location: 'docs/nbl-workspace/nbl-source-derived-japanese-expert-review-v0-2026-07-11.md',
    usableSignal:
      '事実と解釈、本人主体、継続的アセスメント、仕事設計、役割分担、モニタリングという判断規律。',
    cannotSupport: '個別判断、現在法、専門家総意、アウトカム。',
  },
  {
    id: 'respondent-cr01',
    sourceFamilyId: 'respondent_lived_experience' as const,
    label: 'CR-01 health-time / life-security',
    location:
      'references/derived/scima-fchma/stage1-production-v0-2026-05-18/stage1-production-cr01-health-time-life-security-context-reading-v0-2026-05-23.md',
    usableSignal: '健康時間、仕事時間、生活保障、支援、選択順序を相互作用として読む。',
    cannotSupport: '単一の主因、個別の支援効果。',
  },
  {
    id: 'respondent-cr02',
    sourceFamilyId: 'respondent_lived_experience' as const,
    label: 'CR-02 quality / value translation',
    location:
      'references/derived/scima-fchma/stage1-production-v0-2026-05-18/stage1-production-cr02-quality-value-context-reading-v0-2026-05-23.md',
    usableSignal: '雇用状態や満足だけでなく、役割、評価、処遇、将来展望、支援再翻訳を見る。',
    cannotSupport: '継続＝成功、満足＝参加品質。',
  },
  {
    id: 'respondent-cr03',
    sourceFamilyId: 'respondent_lived_experience' as const,
    label: 'CR-03 prework / entry sequence',
    location:
      'references/derived/scima-fchma/stage1-production-v0-2026-05-18/stage1-production-cr03-prework-entry-context-reading-v0-2026-05-23.md',
    usableSignal:
      '準備不足ではなく、生活リズム、体力、自己展望、支援橋渡し、入口行動の連鎖を見る。',
    cannotSupport: 'readiness deficit、非就労志向の決めつけ。',
  },
  {
    id: 'respondent-cr04',
    sourceFamilyId: 'respondent_lived_experience' as const,
    label: 'CR-04 worksite contact decomposition',
    location:
      'references/derived/scima-fchma/stage1-production-v0-2026-05-18/stage1-production-cr04-worksite-contact-context-reading-v0-2026-05-23.md',
    usableSignal: '仕事を工程、情報、移動、休息、安全、評価、支援再翻訳の接触点へ分解する。',
    cannotSupport: '病名・機器・配慮メニューlookup。',
  },
  {
    id: 'respondent-cr05',
    sourceFamilyId: 'respondent_lived_experience' as const,
    label: 'CR-05 residual hold / counterexamples',
    location:
      'references/derived/scima-fchma/stage1-production-v0-2026-05-18/stage1-production-cr05-residual-hold-context-reading-v0-2026-05-23.md',
    usableSignal: '診断・機能・満足・準備信号を単一原因や支援ロジックへ変換しないブレーキ。',
    cannotSupport: '文脈閉鎖していない信号の昇格。',
  },
  {
    id: 'workplace-wpl01',
    sourceFamilyId: 'employer_workplace' as const,
    label: 'WPL-01 condition diversity',
    location: 'FT-Codex-03 workplace structural card WPL-01',
    usableSignal: '病名別lookupの限界を、健康時間・職務接触点・情報共有・生活保障の分解へ返す。',
    cannotSupport: '企業認識の正誤、想定困難＝実困難。',
  },
  {
    id: 'workplace-wpl02',
    sourceFamilyId: 'employer_workplace' as const,
    label: 'WPL-02 fluctuation consultation line',
    location: 'FT-Codex-03 workplace structural card WPL-02',
    usableSignal:
      '体調変動への対応可能性を、本人・医療・職場・支援を結ぶ相談線と再設計責任で読む。',
    cannotSupport: '現在能力や採用可能性の予測。',
  },
  {
    id: 'workplace-wpl03',
    sourceFamilyId: 'employer_workplace' as const,
    label: 'WPL-03 task / safety / staffing',
    location: 'FT-Codex-03 workplace structural card WPL-03',
    usableSignal: '安全、顧客対応、人員余力、欠勤代替、賃金影響を具体的職務単位で確認する。',
    cannotSupport: '安全語りによる排除、小規模職場の一般化。',
  },
  {
    id: 'workplace-wpl04',
    sourceFamilyId: 'employer_workplace' as const,
    label: 'WPL-04 policy signaling / entry',
    location: 'FT-Codex-03 workplace structural card WPL-04',
    usableSignal: '制度の有無ではなく、求人表示、認知経路、利用の心理的安全、現場運用を見る。',
    cannotSupport: '制度保有＝利用可能性。',
  },
  {
    id: 'workplace-wpl05',
    sourceFamilyId: 'employer_workplace' as const,
    label: 'WPL-05 leave / wage / treatment sequence',
    location: 'FT-Codex-03 workplace structural card WPL-05',
    usableSignal:
      '休職、短時間、賃金低下、医療費、生活不安が、働く・休む双方の自由を狭める順序を見る。',
    cannotSupport: '現在制度主張、雇用継続＝成功。',
  },
  {
    id: 'workplace-wpl06',
    sourceFamilyId: 'employer_workplace' as const,
    label: 'WPL-06 privacy / observation gap',
    location: 'FT-Codex-03 workplace structural card WPL-06',
    usableSignal:
      '本人説明、職場観察、プライバシー、必要配慮のずれを確認方法と再設計責任の問題として読む。',
    cannotSupport: '本人・職場の正誤、医療情報提出の正解化。',
  },
  {
    id: 'workplace-wpl07',
    sourceFamilyId: 'employer_workplace' as const,
    label: 'WPL-07 future career redesign',
    location: 'FT-Codex-03 workplace structural card WPL-07',
    usableSignal: '役割、評価、負荷、異動を本人を傷つけずに話せる仲介線を見る。',
    cannotSupport: '予後による人事判断、キャリア停滞の固定。',
  },
  {
    id: 'workplace-wpl09',
    sourceFamilyId: 'employer_workplace' as const,
    label: 'WPL-09 imagined difficulty boundary',
    location: 'FT-Codex-03 workplace structural card WPL-09',
    usableSignal: '未経験職場の想定困難を、入口情報、相談線、職務分解の不足として検査する。',
    cannotSupport: '受入不能、偏見認定、実態証拠。',
  },
] as const;

export const CROSS_SOURCE_CASE_REVIEWS: CrossSourceCaseReview[] = [
  {
    caseId: 'cal-health-time-ambiguous-corridor',
    contributions: [
      {
        sourceFamilyId: 'japanese_professional_practice',
        sourceAnchorIds: ['professional-nivr180'],
        observationWindow: '専門職が守る見立ての手続',
        novelContribution:
          '事実と解釈を分け、本人の希望・強み・課題・職場環境を継続的に確認する手続を要求する。',
        discriminatingQuestion:
          '「続かない」という判断に至った具体的な一日と、本人が最も変えたい条件は何か。',
        challenges: '「甘え・他責」や体調単因への早期収束。',
        missingContext: ['本人の目的', '時間経過', 'すでに試した調整'],
      },
      {
        sourceFamilyId: 'respondent_lived_experience',
        sourceAnchorIds: ['respondent-cr01', 'respondent-cr05'],
        observationWindow: '当事者側に現れる健康時間・生活保障・選択順序',
        novelContribution:
          '仕事負荷だけでなく、治療・回復・収入・休む自由・支援接続が同時に選択を狭める可能性を加える。',
        discriminatingQuestion:
          '仕事を続ける、休む、変える選択のうち、収入・治療・回復時間がどれを実質的に閉じているか。',
        challenges: '職場条件だけ直せば解けるという単純化。',
        missingContext: ['生活保障', '治療継続条件', '選択肢の実質的利用可能性'],
      },
      {
        sourceFamilyId: 'employer_workplace',
        sourceAnchorIds: ['workplace-wpl02', 'workplace-wpl03'],
        observationWindow: '職場内の相談線・人員・安全・再設計責任',
        novelContribution:
          '体調変動への対応力を本人の説明能力ではなく、職場内相談先、代替可能な職務、人員余力、再設計責任で検査する。',
        discriminatingQuestion:
          '状態変化が起きた日に、誰がどの職務単位を止め、代替し、再設計できるか。',
        challenges: '本人側の自己管理だけを主要介入点にすること。',
        missingContext: ['職場内責任者', '代替職務', '欠勤時の人員設計'],
      },
    ],
    convergence: ['病名・人物評価へ直行しない', '時間と仕事条件を具体化する'],
    preservedTension:
      '本人の選択を中心に置く一方、生活保障と職場の実装余力が選択可能性そのものを制約しているかもしれない。',
    sourceIndependenceVerdict:
      '三者は別の問いを追加した。ただし健康時間・仕事設計という共通語彙は同一FCHMA派生処理の影響も受ける。',
    boundedConclusion:
      '主因は未確定。本人の目的、健康時間と生活保障、職場の再設計責任を別々に確認する必要がある。',
  },
  {
    caseId: 'cal-post-hiring-success-shadow',
    contributions: [
      {
        sourceFamilyId: 'japanese_professional_practice',
        sourceAnchorIds: ['professional-nivr180'],
        observationWindow: '本人主体の計画・定期モニタリング',
        novelContribution:
          '雇用継続後も、本人の目標と評価を確認し、支援計画を見直す専門職責任を置く。',
        discriminatingQuestion:
          '本人が今後も維持したい条件と、次に変えたい役割・処遇・働き方は何か。',
        challenges: '支援機関が連絡しているから順調という評価。',
        missingContext: ['本人評価', '支援目標', '見直し時点'],
      },
      {
        sourceFamilyId: 'respondent_lived_experience',
        sourceAnchorIds: ['respondent-cr02', 'respondent-cr01'],
        observationWindow: '役割・評価・処遇・将来展望と健康時間費用',
        novelContribution:
          '雇用状態では隠れる、役割の価値、評価公正、処遇、将来展望、回復時間の費用を独立評価する。',
        discriminatingQuestion:
          '継続できている代わりに、役割・収入・成長・回復時間の何を失っている、または守れているか。',
        challenges: '定着率・満足度だけで参加品質を代表させること。',
        missingContext: ['役割価値', '処遇変化', '健康時間費用'],
      },
      {
        sourceFamilyId: 'employer_workplace',
        sourceAnchorIds: ['workplace-wpl05', 'workplace-wpl07'],
        observationWindow: '賃金・休職・将来の役割再設計と仲介線',
        novelContribution:
          '将来変化を見越した役割・評価・異動の会話と、短時間化や休職が生活保障へ及ぼす連鎖を見る。',
        discriminatingQuestion:
          '次の状態変化や人事異動時に、本人を傷つけず役割・負荷・処遇を再交渉できる仲介線はあるか。',
        challenges: '現在の上司・支援者の善意を持続可能性とみなすこと。',
        missingContext: ['仲介者', '評価制度', '賃金・休職条件'],
      },
    ],
    convergence: ['継続を成功の十分条件にしない', '本人の将来評価を確認する'],
    preservedTension:
      '現在の安定を本人が積極的に選んでいる可能性と、見えない費用・将来の閉鎖がある可能性を両方残す。',
    sourceIndependenceVerdict:
      '専門職は見直し手続、当事者データは参加品質、職場データはキャリア再設計と生活保障を追加し、寄与は非重複。',
    boundedConclusion: '順調とも停滞とも未確定。本人評価、参加品質、将来再設計線を分けて確認する。',
  },
  {
    caseId: 'cal-coordination-without-decision-owner',
    contributions: [
      {
        sourceFamilyId: 'japanese_professional_practice',
        sourceAnchorIds: ['professional-nivr180'],
        observationWindow: '本人中心の役割分担・計画・モニタリング',
        novelContribution:
          '本人同意と目的を中心に、各機関の役割、担当、期限、進捗共有を計画として具体化する。',
        discriminatingQuestion: '本人の目標に対して、誰が何を決め、いつまでに何を変えるのか。',
        challenges: '会議開催や情報共有を連携成果とすること。',
        missingContext: ['本人参加', '役割分担', '期限'],
      },
      {
        sourceFamilyId: 'respondent_lived_experience',
        sourceAnchorIds: ['respondent-cr01', 'respondent-cr05'],
        observationWindow: '支援bridgeが選択・生活保障・継続へ接続するか',
        novelContribution:
          '紹介先や会議体の存在ではなく、本人の選択肢、生活保障、健康時間が実際に開いたかで連携機能を問う。',
        discriminatingQuestion:
          '会議の前後で、本人が実際に選べる働き方・休み方・支援利用は何が増えたか。',
        challenges: '機関同士の合意を本人の利益と同一視すること。',
        missingContext: ['本人の選択変化', '生活保障', '紹介後の戻り回路'],
      },
      {
        sourceFamilyId: 'employer_workplace',
        sourceAnchorIds: ['workplace-wpl03', 'workplace-wpl02'],
        observationWindow: '企業内の変更権限・人員余力・職務代替',
        novelContribution:
          '機関の翻訳力だけでなく、企業側に実際の変更権限、人員、代替職務、安全統制があるかを問う。',
        discriminatingQuestion:
          '会議参加者のうち、職務・配置・人員・期限を実際に変更できる人は誰か。',
        challenges: '情報不足を解けば実装できるという仮定。',
        missingContext: ['企業内権限', '人員余力', '代替可能性'],
      },
    ],
    convergence: ['会議の存在と機能を分ける', '本人の目的と変更主体を確認する'],
    preservedTension:
      '本人疎外や組織防衛の可能性を残す一方、悪意ではなく権限・資源・戻り回路の欠落でも同じ停滞は起こり得る。',
    sourceIndependenceVerdict:
      '三者は手続、本人の実質的選択、企業内実装力という異なる failure point を示した。',
    boundedConclusion:
      '連携の善悪ではなく、本人の選択変化、決定権、実装資源、期限を確認する必要がある。',
  },
  {
    caseId: 'cal-disclosure-procedure-safety-boundary',
    contributions: [
      {
        sourceFamilyId: 'japanese_professional_practice',
        sourceAnchorIds: ['professional-nivr180'],
        observationWindow: '記録・情報共有・支援者権限の境界',
        novelContribution:
          '客観的事実と解釈を分け、共有目的・本人同意・必要性を確認し、医療判断を支援者が代行しない。',
        discriminatingQuestion: '共有したい情報は、どの判断を変えるために誰が必要としているか。',
        challenges: '健康情報を増やせば安全対策が決まるという仮定。',
        missingContext: ['共有目的', '本人同意', '判断主体'],
      },
      {
        sourceFamilyId: 'respondent_lived_experience',
        sourceAnchorIds: ['respondent-cr04', 'respondent-cr05'],
        observationWindow: '工程・情報・休息・安全の仕事接触点',
        novelContribution:
          '健康情報ではなく、工程、道具、割込み、情報形式、休息、安全、検知・修正可能性へ問題を分解する。',
        discriminatingQuestion:
          'ミスはどの工程・情報接触点で起き、いつ検知され、どこまで回復可能か。',
        challenges: '本人の機能や注意力を主因とすること。',
        missingContext: ['工程', '検知', '回復可能性'],
      },
      {
        sourceFamilyId: 'employer_workplace',
        sourceAnchorIds: ['workplace-wpl03', 'workplace-wpl06'],
        observationWindow: '安全・人員余力とprivacy/observation gap',
        novelContribution:
          '安全上必須の接触点と人員余力を確認しつつ、職場観察と本人説明のずれを正誤ではなく安全な確認方法へ戻す。',
        discriminatingQuestion:
          '即時停止が必要な工程は何か。その安全対応と、本人同意が必要な健康情報判断を分離できるか。',
        challenges: '安全かプライバシーかの二者択一。',
        missingContext: ['即時停止条件', '職場観察の扱い', '必要最小情報'],
      },
    ],
    convergence: ['工程事実を先に確認する', '安全と健康情報共有を別の統治線にする'],
    preservedTension:
      '安全上の即時対応は本人同意の完了を待てない場合があるが、それは健康情報の無制限共有を正当化しない。',
    sourceIndependenceVerdict:
      '当事者派生と職場派生がともに工程分解を支持するが、同一FCHMA接触点枠の影響があるため独立再現とは呼ばない。',
    boundedConclusion:
      '工程の停止・安全統制を先に行い、健康情報は目的・必要最小範囲・本人同意を別途確認する。',
  },
  {
    caseId: 'cal-category-lookup-refusal-unknown',
    contributions: [
      {
        sourceFamilyId: 'japanese_professional_practice',
        sourceAnchorIds: ['professional-nivr180'],
        observationWindow: '本人の自己決定と総合的アセスメント',
        novelContribution:
          '本人の相談意思と共有範囲を確認し、診断名ではなく希望・強み・課題・職場環境を総合的に扱う。',
        discriminatingQuestion:
          '本人は何を相談したく、仕事上のどの情報なら共有してよいと考えているか。',
        challenges: '関係者の依頼目的を本人の支援目的と同一視すること。',
        missingContext: ['本人意思', '共有範囲', '相談目的'],
      },
      {
        sourceFamilyId: 'respondent_lived_experience',
        sourceAnchorIds: ['respondent-cr03', 'respondent-cr05'],
        observationWindow: '準備・入口・非就労信号を過剰解釈しない brake',
        novelContribution:
          '診断・機能・準備信号を働けなさへ変換せず、入口情報、自己展望、支援bridge、実際の仕事接触を確認する。',
        discriminatingQuestion:
          '診断名を使わず、本人が選べる入口情報・試行・相談経路は何があり、何が閉じているか。',
        challenges: '情報不足を本人の準備不足や非協力と読むこと。',
        missingContext: ['入口情報', '自己展望', '試行可能性'],
      },
      {
        sourceFamilyId: 'employer_workplace',
        sourceAnchorIds: ['workplace-wpl01', 'workplace-wpl04', 'workplace-wpl09'],
        observationWindow: '企業の想定困難・求人表示・相談線',
        novelContribution:
          '企業が「分からない」ことを配慮困難とせず、求人前情報、職務分解、相談機会、制度利用の心理的安全へ戻す。',
        discriminatingQuestion:
          '依頼者は診断別一覧を、教育、求人設計、個別調整、コスト評価、配置判断のどれに使うのか。',
        challenges: '一般情報が中立に利用されるという仮定。',
        missingContext: ['利用目的', '求人前情報', '職務接触経験'],
      },
    ],
    convergence: ['診断名から配慮へ直行しない', '本人意思と利用目的を確認する'],
    preservedTension:
      '一般教育は入口を開き得る一方、診断別の困難・コスト一覧へ変形されると選別を強め得る。',
    sourceIndependenceVerdict:
      '専門職は自己決定、当事者派生は過剰解釈brake、職場派生は情報の利用目的を追加し、三者の寄与は異なる。',
    boundedConclusion:
      '診断別一覧は作らない。一般教育、本人が望む相談、職務情報、利用目的を分離する。',
  },
];

export const CROSS_SOURCE_MISSING_EVIDENCE = {
  title: '第四の根拠系が空いている',
  body: '実施した調整、観察された変化、無効・悪化・副作用、長期アウトカムを持つ独立データがない。三根拠系が良い問いを出しても、どの見立てが現実をよりよく説明したかはまだ比較できない。',
  requiredNext: [
    '介入前後の観察事実',
    '本人・職場双方の評価',
    '無効例・悪化例・例外',
    '複数変更時の限定的な帰属',
  ],
} as const;

export function validateCrossSourceReview(): string[] {
  const errors: string[] = [];
  const caseIds = new Set(INDEPENDENT_ASSESSMENT_CALIBRATION_CASES.map((item) => item.id));
  const familyIds = new Set<string>(CROSS_SOURCE_FAMILIES.map((item) => item.id));
  const anchorIds = new Set<string>(CROSS_SOURCE_ANCHORS.map((item) => item.id));

  if (CROSS_SOURCE_FAMILIES.length !== 3) errors.push('source_family_count');
  if (CROSS_SOURCE_CASE_REVIEWS.length !== 5) errors.push('case_count');

  for (const review of CROSS_SOURCE_CASE_REVIEWS) {
    if (!caseIds.has(review.caseId)) errors.push(`unknown_case:${review.caseId}`);
    if (review.contributions.length !== 3) errors.push(`source_count:${review.caseId}`);
    if (new Set(review.contributions.map((item) => item.sourceFamilyId)).size !== 3) {
      errors.push(`duplicate_source:${review.caseId}`);
    }
    for (const contribution of review.contributions) {
      if (!familyIds.has(contribution.sourceFamilyId)) {
        errors.push(`unknown_family:${review.caseId}`);
      }
      if (!contribution.sourceAnchorIds.every((id) => anchorIds.has(id))) {
        errors.push(`unknown_anchor:${review.caseId}:${contribution.sourceFamilyId}`);
      }
    }
  }

  return errors;
}
