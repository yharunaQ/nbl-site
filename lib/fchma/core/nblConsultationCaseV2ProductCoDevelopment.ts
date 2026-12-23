import {
  NBL_CONSULTATION_PORTFOLIO_GAPS,
  type NblConsultationPhaseId,
  type NblConsultationPositionId,
} from './nblConsultationCaseV2PortfolioAudit';

export type NblProductContributionLayer =
  | 'domain_expertise'
  | 'product_translation'
  | 'ux_ia'
  | 'engineering';

export type NblKnowledgeLayerId =
  | 'respondent_data'
  | 'supporter_data'
  | 'external_evidence'
  | 'implementation_actor_conditions';

export type NblSourceLensId =
  | 'person_nanbyo'
  | 'person_employment'
  | 'supporter_toku18'
  | 'supporter_nanbyo'
  | 'workplace_company'
  | 'historical_abc_a'
  | 'historical_abc_b'
  | 'historical_abc_c'
  | 'workshop_analyst_lens_1'
  | 'workshop_analyst_lens_2'
  | 'document_japanese_domestic'
  | 'document_overseas'
  | 'document_translated_cross_jurisdiction'
  | 'bounded_outcome_revision';

type KnowledgeLayerTrace = {
  layerId: NblKnowledgeLayerId;
  status: 'present' | 'partial';
  sourceLensRefs: NblSourceLensId[];
  useJa: string;
};

type ProductHypothesis = {
  hypothesisId: string;
  kind: 'primary' | 'alternative' | 'counter';
  statementJa: string;
  wouldReviseJa: string;
};

export type NblConsultationProductBrief = {
  briefId: string;
  gapId: string;
  titleJa: string;
  openingFragmentJa: string;
  primaryPositionId: NblConsultationPositionId;
  phaseId: NblConsultationPhaseId;
  risk: 'standard' | 'high_loss';
  partialPerspectiveJa: string;
  sourceLensRefs: NblSourceLensId[];
  knowledgeLayers: KnowledgeLayerTrace[];
  hypotheses: ProductHypothesis[];
  discriminatingQuestionJa: string;
  branches: Array<{
    branchId: string;
    conditionJa: string;
    nextMoveJa: string;
    guideUnitId: string;
    readinessSystemId?: string;
    /** Optional local guide destination; not a knowledge or assessment field. */
    readinessSectionId?: string;
  }>;
  personControlJa: string;
  authorityBoundaryJa: string;
  stopConditionsJa: string;
  outcomeRevisionJa: string;
  claimCeiling: 'product_development_hypothesis';
};

export type NblDesignGuideUnit = {
  guideUnitId: string;
  titleJa: string;
  caseBriefIds: string[];
  firstChecksJa: string[];
  actorMovesJa: string[];
  reversibleMoveJa: string;
  stopConditionsJa: string;
  revisionRuleJa: string;
  boundaryJa: string;
};

export const NBL_CONSULTATION_CASE_V2_SOURCE_LENS_IDS: NblSourceLensId[] = [
  'person_nanbyo',
  'person_employment',
  'supporter_toku18',
  'supporter_nanbyo',
  'workplace_company',
  'historical_abc_a',
  'historical_abc_b',
  'historical_abc_c',
  'workshop_analyst_lens_1',
  'workshop_analyst_lens_2',
  'document_japanese_domestic',
  'document_overseas',
  'document_translated_cross_jurisdiction',
  'bounded_outcome_revision',
];

const layer = (
  layerId: NblKnowledgeLayerId,
  sourceLensRefs: NblSourceLensId[],
  useJa: string,
  status: KnowledgeLayerTrace['status'] = 'present',
): KnowledgeLayerTrace => ({ layerId, sourceLensRefs, useJa, status });

const layers = (input: {
  respondent: [NblSourceLensId[], string];
  supporter: [NblSourceLensId[], string];
  external: [NblSourceLensId[], string];
  implementation: [NblSourceLensId[], string, KnowledgeLayerTrace['status']?];
}): KnowledgeLayerTrace[] => [
  layer('respondent_data', ...input.respondent),
  layer('supporter_data', ...input.supporter),
  layer('external_evidence', ...input.external),
  layer(
    'implementation_actor_conditions',
    input.implementation[0],
    input.implementation[1],
    input.implementation[2],
  ),
];

const hypothesis = (
  hypothesisId: string,
  kind: ProductHypothesis['kind'],
  statementJa: string,
  wouldReviseJa: string,
): ProductHypothesis => ({ hypothesisId, kind, statementJa, wouldReviseJa });

export const NBL_CONSULTATION_CASE_V2_PRODUCTION_BRIEFS: NblConsultationProductBrief[] = [
  {
    briefId: 'CC2-PROD-01',
    gapId: 'GAP-01',
    titleJa: '伝えるか、伏せるかの二択にしない採用前相談',
    openingFragmentJa: '必要な配慮を伝えると、採用されなくなるのではと不安です。',
    primaryPositionId: 'person_jobseeker',
    phaseId: 'recruitment',
    risk: 'high_loss',
    partialPerspectiveJa:
      '求職者の不安は重要だが、それだけでは募集職務の実条件、選考権限、受入環境、情報の利用範囲は分からない。',
    sourceLensRefs: [
      'person_employment',
      'supporter_toku18',
      'workplace_company',
      'historical_abc_c',
      'document_japanese_domestic',
      'document_overseas',
    ],
    knowledgeLayers: layers({
      respondent: [
        ['person_employment'],
        '開示・採用・働き方をめぐる本人側の経験と選択を保持する。',
      ],
      supporter: [['supporter_toku18'], '本人に代わって結論を出さず、仕事条件との翻訳課題を見る。'],
      external: [
        ['document_japanese_domestic', 'document_overseas'],
        '法・制度の最終判断ではなく、情報統制と採用過程を検討する論点として使う。',
      ],
      implementation: [
        ['workplace_company', 'historical_abc_c'],
        '募集職務、選考者、配属側、情報受領者が何を決められるかを分ける。',
      ],
    }),
    hypotheses: [
      hypothesis(
        'P01-H1',
        'primary',
        '必要な仕事条件を確認できないことが、開示の損失を過大にしている。',
        '職務条件が明確でも選考上の不利益懸念が残る。',
      ),
      hypothesis(
        'P01-H2',
        'alternative',
        '受領環境の差別・二次利用リスクが、限定共有も難しくしている。',
        '本人が信頼できる受領者と用途を指定できる。',
      ),
      hypothesis(
        'P01-H3',
        'counter',
        '現時点では共有せず応募することが本人の合理的な選択である。',
        '本人が限定共有による具体的利益を望む。',
      ),
    ],
    discriminatingQuestionJa:
      '採用判断に必要な具体的職務条件と、本人が共有を選ぶ情報を分けたとき、次の判断に本当に足りないものは何ですか。',
    branches: [
      {
        branchId: 'P01-B1',
        conditionJa: '本人が共有を保留し、まず仕事内容を確かめたい。',
        nextMoveJa: '個人情報を増やさず、勤務・工程・品質・環境の実条件を質問できる形にする。',
        guideUnitId: 'GUIDE-01',
      },
      {
        branchId: 'P01-B2',
        conditionJa: '本人が特定の条件だけ限定共有したい。',
        nextMoveJa: '目的・受領者・範囲・保持期間・撤回方法を本人が選ぶ最小共有案を作る。',
        guideUnitId: 'GUIDE-01',
      },
    ],
    personControlJa: '応募、保留、共有しない、共有範囲を狭める選択を同格に置く。',
    authorityBoundaryJa: '採用判断は雇用側、情報提供は本人、支援者は仕事条件への翻訳候補まで。',
    stopConditionsJa:
      '本人が拒否した情報を要求する、共有先や用途が不明、診断名を適性の代理にする場合は停止する。',
    outcomeRevisionJa:
      '質問への回答、共有の選択、選考過程で生じた不利益・安心・未解決を分け、次の応募支援仮説を更新する。',
    claimCeiling: 'product_development_hypothesis',
  },
  {
    briefId: 'CC2-PROD-02',
    gapId: 'GAP-02',
    titleJa: '就労継続の裏側にある家族・生活負担を見える化する',
    openingFragmentJa: '働き続けるための回復や送迎を、家族だけで支えるのが限界です。',
    primaryPositionId: 'family_life_support',
    phaseId: 'ongoing_work',
    risk: 'standard',
    partialPerspectiveJa:
      '家族の限界は重要な観察だが、本人の希望、職場で調整できる負担、支援利用の可否を家族だけから確定しない。',
    sourceLensRefs: [
      'person_nanbyo',
      'person_employment',
      'supporter_nanbyo',
      'document_japanese_domestic',
      'workplace_company',
      'bounded_outcome_revision',
    ],
    knowledgeLayers: layers({
      respondent: [
        ['person_nanbyo', 'person_employment'],
        '仕事と健康・生活の相互作用を本人側の記録として保持する。',
      ],
      supporter: [['supporter_nanbyo'], '生活支援と就労支援の接続不全を支援者レンズとして扱う。'],
      external: [
        ['document_japanese_domestic'],
        '利用可能な制度候補を本人・家族の事情に自動適用せず参照する。',
      ],
      implementation: [
        ['workplace_company', 'bounded_outcome_revision'],
        '職場変更と生活側負担を別々の結果として追う。',
      ],
    }),
    hypotheses: [
      hypothesis(
        'P02-H1',
        'primary',
        '勤務時間・通勤・回復条件の不整合が家庭へ補償負担を移している。',
        '職場条件を変えても家族負担が変わらない。',
      ),
      hypothesis(
        'P02-H2',
        'alternative',
        '支援資源の接続・時間帯・利用条件が合っていない。',
        '利用可能な支援が本人希望と生活条件に適合する。',
      ),
      hypothesis(
        'P02-H3',
        'counter',
        '本人が現在の働き方を優先し、家族とは別の負担調整を望んでいる。',
        '本人が職場条件の見直しを選ぶ。',
      ),
    ],
    discriminatingQuestionJa:
      '就労継続のために増えた時間・移動・事務・心理負担を、本人・家族・職場・支援者別に置くと、どこへ集中していますか。',
    branches: [
      {
        branchId: 'P02-B1',
        conditionJa: '通勤・勤務・回復条件が主な負担源。',
        nextMoveJa:
          '本人が選ぶ勤務・移動・支援の必要な組合せを期限付きで調整し、本人と家族の負担を別に確認する。切り分けられる変更は絞っても、必要な支援は外さない。',
        guideUnitId: 'GUIDE-02',
      },
      {
        branchId: 'P02-B2',
        conditionJa: '生活側支援の時間・接続が主な障壁。',
        nextMoveJa: '本人同意の範囲で相談先・受入条件・担当を一つずつ確認する。',
        guideUnitId: 'GUIDE-02',
      },
    ],
    personControlJa: '家族の希望を本人の希望に置き換えず、両者の負担と選択を別記する。',
    authorityBoundaryJa:
      '勤務変更は職場、生活支援利用は本人・家族と提供機関、統合判断は本人参加で行う。',
    stopConditionsJa:
      '家族の無償負担を配慮の成立条件にする、本人不在で働き方を固定する場合は停止する。',
    outcomeRevisionJa:
      '仕事継続だけで成功とせず、本人・家族・職場の負担変化と撤回希望で仮説を更新する。',
    claimCeiling: 'product_development_hypothesis',
  },
  {
    briefId: 'CC2-PROD-03',
    gapId: 'GAP-03',
    titleJa: '善意の穴埋めを、正式な仕事設計へ戻す',
    openingFragmentJa: '配慮には賛成ですが、穴埋めがいつも私たちに来て相談できません。',
    primaryPositionId: 'coworker_team',
    phaseId: 'ongoing_work',
    risk: 'standard',
    partialPerspectiveJa:
      '同僚の負担は本人の価値や能力の証明ではない。業務量、権限、期限、評価と、本人の参加を合わせて確認する。',
    sourceLensRefs: [
      'person_employment',
      'supporter_toku18',
      'document_japanese_domestic',
      'document_overseas',
      'workplace_company',
      'historical_abc_b',
      'historical_abc_c',
      'bounded_outcome_revision',
    ],
    knowledgeLayers: layers({
      respondent: [['person_employment'], '本人に見えている支援と役割変化を確認する。'],
      supporter: [['supporter_toku18'], '対人調整を本人説得だけへ寄せない支援上の論点を置く。'],
      external: [
        ['document_japanese_domestic', 'document_overseas'],
        '合理的配慮の一般論ではなく仕事再設計の選択肢を照合する。',
      ],
      implementation: [
        ['workplace_company', 'historical_abc_b', 'historical_abc_c', 'bounded_outcome_revision'],
        '非公式な穴埋めと正式な再配分を分けて追う。',
      ],
    }),
    hypotheses: [
      hypothesis(
        'P03-H1',
        'primary',
        '配慮ではなく、業務再配分の所有者・期限・評価が未設計である。',
        '正式な再配分でも特定者へ負担が集中する。',
      ),
      hypothesis(
        'P03-H2',
        'alternative',
        '繁忙や欠員という全員共通の業務設計問題が重なっている。',
        '本人関連の調整を外すと負担が解消する。',
      ),
      hypothesis(
        'P03-H3',
        'counter',
        '短期の相互支援はチームが選んだ妥当な運用で、固定化だけが問題である。',
        '期限・見直し・評価があっても負担が許容できない。',
      ),
    ],
    discriminatingQuestionJa:
      '誰のどの仕事が増え、その分の時間は確保されていますか。本人と応援する人は続けられると感じていますか。続く負担があれば、誰が仕事量・期限・評価を見直せますか。',
    branches: [
      {
        branchId: 'P03-B1',
        conditionJa: '非公式な穴埋めが固定化している。',
        nextMoveJa: '業務・担当・期限・判断者を明記し、本人を含めた正式な仕事再設計へ戻す。',
        guideUnitId: 'GUIDE-02',
      },
      {
        branchId: 'P03-B2',
        conditionJa: '全体的な人員・繁忙問題が主因。',
        nextMoveJa: '障害配慮から切り離し、チーム全体の業務量と優先順位を再設計する。',
        guideUnitId: 'GUIDE-02',
      },
      {
        branchId: 'P03-B3',
        conditionJa: '短期の助け合いが、本人と応援する人の双方に無理なく機能している。',
        nextMoveJa:
          '使えている方法は維持する。大きな制度への作り替えを目的にせず、応援が長引く、負担が偏る、誰かが続けにくいと感じた時に、担当者と配分を見直せるようにする。管理者の見た目だけで「無理がない」と決めない。',
        guideUnitId: 'GUIDE-02',
      },
    ],
    personControlJa: '同僚相談を本人批判へ転用せず、本人にも役割変更を知り意見を述べる機会を置く。',
    authorityBoundaryJa: '業務配分・人員・評価は管理者、支援者は負担構造の可視化まで。',
    stopConditionsJa:
      '本人への非難、同僚への無償恒常負担、評価上の不利益が生じる運用は止めて再設計する。',
    outcomeRevisionJa:
      '本人の参加・仕事品質・同僚負担・管理負担を別々に記録し、改善と負担移転を区別する。',
    claimCeiling: 'product_development_hypothesis',
  },
  {
    briefId: 'CC2-PROD-04',
    gapId: 'GAP-04',
    titleJa: '就業上の助言を、実装と結果の往復へつなぐ',
    openingFragmentJa: '就業上の助言を出しても、職場で何が変わったか戻ってきません。',
    primaryPositionId: 'medical_occupational_health',
    phaseId: 'strain_leave_return',
    risk: 'standard',
    partialPerspectiveJa:
      '医療・産業保健の助言は重要なsource evidenceだが、職務設計・決裁・実装・本人の選択を代行しない。',
    sourceLensRefs: [
      'person_nanbyo',
      'person_employment',
      'supporter_toku18',
      'workplace_company',
      'workshop_analyst_lens_1',
      'document_japanese_domestic',
      'bounded_outcome_revision',
    ],
    knowledgeLayers: layers({
      respondent: [
        ['person_nanbyo', 'person_employment'],
        '助言後の本人経験と仕事・健康の変化を別に確認する。',
      ],
      supporter: [
        ['supporter_toku18', 'workshop_analyst_lens_1'],
        '翻訳、紹介、受入、担当、再接続の切れ目を候補化する。',
      ],
      external: [['document_japanese_domestic'], '専門職の役割と職場判断を同一視せず参照する。'],
      implementation: [
        ['workplace_company', 'bounded_outcome_revision'],
        '助言、選択、承認、実装、観察、修正を分離する。',
      ],
    }),
    hypotheses: [
      hypothesis(
        'P04-H1',
        'primary',
        '助言が具体的な仕事条件へ翻訳されず、決裁者へ届いていない。',
        '翻訳と決裁後も実装されない。',
      ),
      hypothesis(
        'P04-H2',
        'alternative',
        '本人が共有・実施を望んでいない、または別案を望んでいる。',
        '本人が同意した案でも進まない。',
      ),
      hypothesis(
        'P04-H3',
        'counter',
        '職場は別の安全・運営情報に基づき実施を見送った可能性がある。',
        '根拠と代替案が示されない。',
      ),
    ],
    discriminatingQuestionJa:
      '助言の目的、対象となる仕事条件、本人の選択、受領者、決裁者、実施者、確認日はそれぞれ誰・何ですか。',
    branches: [
      {
        branchId: 'P04-B1',
        conditionJa: '仕事条件への翻訳と担当が欠けている。',
        nextMoveJa: '本人同意の範囲で一つの仕事条件・担当・確認日へ変換する。',
        guideUnitId: 'GUIDE-05',
      },
      {
        branchId: 'P04-B2',
        conditionJa: '本人の希望または職場判断が異なる。',
        nextMoveJa: '不実施理由と代替案を本人へ戻し、選び直しを可能にする。',
        guideUnitId: 'GUIDE-05',
      },
    ],
    personControlJa: '助言を共有・実施するか、代替案を選ぶかを本人抜きで決めない。',
    authorityBoundaryJa: '専門職は健康・機能上の見解、職場は仕事実装、本人は共有と選択を担う。',
    stopConditionsJa: '同意のない共有、助言を命令として扱う、誰も実装責任を持たない場合は止める。',
    outcomeRevisionJa:
      '実施・不実施、本人・仕事・健康・負担の変化、帰属限界を記録して助言仮説を更新する。',
    claimCeiling: 'product_development_hypothesis',
  },
  {
    briefId: 'CC2-PROD-05',
    gapId: 'GAP-05',
    titleJa: '配慮の有無から、役割・評価・成長機会へ進む',
    openingFragmentJa: '配慮はありますが、成長機会が減っている気がします。',
    primaryPositionId: 'person_current_worker',
    phaseId: 'quality_growth',
    risk: 'standard',
    partialPerspectiveJa:
      '機会減少を直ちに差別とも能力不足ともせず、本人の安定選択、仕事基準、一般的人事要因、配慮後の役割変化を競合させる。',
    sourceLensRefs: [
      'person_employment',
      'supporter_toku18',
      'workplace_company',
      'historical_abc_c',
      'document_japanese_domestic',
      'document_overseas',
      'bounded_outcome_revision',
    ],
    knowledgeLayers: layers({
      respondent: [
        ['person_employment'],
        '本人が望む安定・成長・貢献・評価を一つの肯定尺度にまとめない。',
      ],
      supporter: [['supporter_toku18'], '本人の希望と仕事基準を翻訳する支援上の可能性を置く。'],
      external: [
        ['document_japanese_domestic', 'document_overseas'],
        '雇用の質と機会制約の論点を、個別判断の答えにせず参照する。',
      ],
      implementation: [
        ['workplace_company', 'historical_abc_c', 'bounded_outcome_revision'],
        '役割・基準・評価者・試行結果を時間で追う。',
      ],
    }),
    hypotheses: [
      hypothesis(
        'P05-H1',
        'primary',
        '配慮後の役割設計が、本人の意思なく機会を狭めている。',
        '本人が現在の安定を明確に選んでいる。',
      ),
      hypothesis(
        'P05-H2',
        'alternative',
        '一般的な人事・育成・仕事基準の不透明さが主因である。',
        '同条件の他者と異なる制限が確認される。',
      ),
      hypothesis(
        'P05-H3',
        'counter',
        '本人は現時点の安定を選び、拡張を望んでいない。',
        '本人が小さな役割拡張を希望する。',
      ),
    ],
    discriminatingQuestionJa:
      '本人が望む安定と成長、役割を決めた人・時点、求められる仕事基準を分けると、どの差が次の判断を変えますか。',
    branches: [
      {
        branchId: 'P05-B1',
        conditionJa: '本人が一部の成長機会を望む。',
        nextMoveJa: '仕事量を増やさず一項目だけ入れ替え、基準・支援・期限を共有する。',
        guideUnitId: 'GUIDE-03',
      },
      {
        branchId: 'P05-B2',
        conditionJa: '本人が現在の安定を選ぶ。',
        nextMoveJa: '非拡張を失敗とせず、再選択できる入口と評価上の不利益なしを確認する。',
        guideUnitId: 'GUIDE-03',
      },
    ],
    personControlJa: '成長、安定、保留、再選択を同格に置く。',
    authorityBoundaryJa: '役割・評価・配置は職場権限、本人は希望と同意、支援者は基準の翻訳まで。',
    stopConditionsJa:
      '本人・チームの隠れた追加負担、不明な評価基準、不利益が現れたら試行を止める。',
    outcomeRevisionJa:
      '遂行だけでなく、本人選択、学習、役割、評価、本人・チーム負担で見立てを更新する。',
    claimCeiling: 'product_development_hypothesis',
  },
  {
    briefId: 'CC2-PROD-06',
    gapId: 'GAP-06',
    titleJa: '「相談がない」を、問題なしと支援対象化の間で扱う',
    openingFragmentJa: '本人から相談がないので、このままでよいと考えてよいでしょうか。',
    primaryPositionId: 'manager_supervisor',
    phaseId: 'ongoing_work',
    risk: 'standard',
    partialPerspectiveJa:
      '上司から見える低信号は、安定、不要、相談困難、接点不足、非開示、通常対応への包含を区別できない。',
    sourceLensRefs: [
      'person_nanbyo',
      'person_employment',
      'supporter_toku18',
      'supporter_nanbyo',
      'document_japanese_domestic',
      'workplace_company',
      'historical_abc_a',
    ],
    knowledgeLayers: layers({
      respondent: [
        ['person_nanbyo', 'person_employment'],
        '相談・非相談・非開示を本人の欠如として扱わない。',
      ],
      supporter: [
        ['supporter_toku18', 'supporter_nanbyo'],
        '未接触・対象外・通常支援・構造的スキップを分ける。',
      ],
      external: [['document_japanese_domestic'], '相談アクセスと組織的準備の論点を参照する。'],
      implementation: [
        ['workplace_company', 'historical_abc_a'],
        '個人探索をせず、相談入口と仕事条件を組織単位で点検する。',
      ],
    }),
    hypotheses: [
      hypothesis(
        'P06-H1',
        'primary',
        '相談しなくても仕事が安定しており、追加対応は不要である。',
        '本人が相談したくても不利益を懸念している。',
      ),
      hypothesis(
        'P06-H2',
        'alternative',
        '相談経路・心理的安全・情報統制が弱く、必要が見えない。',
        '匿名・限定相談経路にも需要がない。',
      ),
      hypothesis(
        'P06-H3',
        'counter',
        '個別支援ではなく、誰にでも使える仕事設計改善が適切である。',
        '具体的で本人選択を要する個別条件が生じる。',
      ),
    ],
    discriminatingQuestionJa:
      '個人を探さずに、相談入口・不利益防止・仕事条件の選択肢を点検すると、本人が選べる経路は実際にありますか。',
    branches: [
      {
        branchId: 'P06-B1',
        conditionJa: '個別相談の必要は確認されない。',
        nextMoveJa: '個人を推測せず、匿名の相談入口と普遍的な仕事条件を維持する。',
        guideUnitId: 'GUIDE-04',
      },
      {
        branchId: 'P06-B2',
        conditionJa: '相談経路や不利益防止が弱い。',
        nextMoveJa: '診断名を集めず、選べる相談先・守秘・不利益防止・撤回を組織単位で整える。',
        guideUnitId: 'GUIDE-04',
      },
    ],
    personControlJa: '相談しない、後で相談する、匿名で尋ねる選択を守る。',
    authorityBoundaryJa:
      '管理者は入口と仕事環境を整えられるが、本人の状態やニーズを推定して確定しない。',
    stopConditionsJa:
      '個人探索、診断推測、非相談を同意とみなす、不利益な記録化へ進む場合は停止する。',
    outcomeRevisionJa:
      '相談件数の増減だけでなく、入口の利用可能性、不利益、普遍的改善、未把握を分けて更新する。',
    claimCeiling: 'product_development_hypothesis',
  },
  {
    briefId: 'CC2-PROD-07',
    gapId: 'GAP-07',
    titleJa: '配慮相談後の役割縮小・離職危機を通常改善から分ける',
    openingFragmentJa: '配慮を相談した後から、任せられる仕事が減り、退職の話が出ています。',
    primaryPositionId: 'person_current_worker',
    phaseId: 'exit_risk',
    risk: 'high_loss',
    partialPerspectiveJa:
      '本人の時間順の経験は重大だが、因果や違法性を自動確定せず、具体的決定・基準・権限・代替案を急いで分離する。',
    sourceLensRefs: [
      'person_employment',
      'supporter_toku18',
      'workplace_company',
      'historical_abc_c',
      'document_japanese_domestic',
      'bounded_outcome_revision',
    ],
    knowledgeLayers: layers({
      respondent: [
        ['person_employment'],
        '本人が経験した相談前後の役割・評価・選択変化を保持する。',
      ],
      supporter: [['supporter_toku18'], '危機時の相談接続と本人情報統制を支援者レンズで確認する。'],
      external: [
        ['document_japanese_domestic'],
        '現在法の最終判断ではなく、高損失の確認事項と外部相談候補を示す。',
      ],
      implementation: [
        ['workplace_company', 'historical_abc_c', 'bounded_outcome_revision'],
        '決定、代替案、本人選択、停止、結果を時間で分ける。',
      ],
    }),
    hypotheses: [
      hypothesis(
        'P07-H1',
        'primary',
        '配慮相談を契機に、根拠不明な役割制限または退職圧力が生じている。',
        '相談前から同じ基準と決定過程が確認される。',
      ),
      hypothesis(
        'P07-H2',
        'alternative',
        '安全・品質・契約・組織変更に関する別の判断が重なっている。',
        'その根拠・比較・代替案が示されない。',
      ),
      hypothesis(
        'P07-H3',
        'counter',
        '本人が負担軽減や離職・再選択を望んでいる可能性がある。',
        '本人が役割維持または別案を明確に望む。',
      ),
    ],
    discriminatingQuestionJa:
      '相談後に変わった具体的な仕事・評価・雇用判断は何で、誰が何の基準で決め、本人が選べる代替案は何でしたか。',
    branches: [
      {
        branchId: 'P07-B1',
        conditionJa: '根拠・手続・代替案が不明な不利益判断が進行中。',
        nextMoveJa: '通常試行を止め、記録・決定者・基準・独立相談先を確認する。',
        guideUnitId: 'GUIDE-03',
      },
      {
        branchId: 'P07-B2',
        conditionJa: '本人が離職または再選択を望む。',
        nextMoveJa: '残留を成功と固定せず、情報・時間・生活影響を確認して本人の選択を支える。',
        guideUnitId: 'GUIDE-03',
      },
    ],
    personControlJa: '残る・異議を述べる・保留する・離れる・別経路を選ぶ権利を保持する。',
    authorityBoundaryJa:
      'NBLは違法・差別・適性を確定しない。雇用判断の権限と外部専門判断を明示する。',
    stopConditionsJa:
      '退職・雇止め・評価低下が進行、報復懸念、本人参加なし、記録保全が必要なら通常の小試行を停止する。',
    outcomeRevisionJa:
      '雇用継続を唯一の成功にせず、本人の選択、役割、評価、生活、安全、不利益、未決着で更新する。',
    claimCeiling: 'product_development_hypothesis',
  },
  {
    briefId: 'CC2-PROD-08',
    gapId: 'GAP-08',
    titleJa: '本人抜きの連携を、本人統制のある協働へ戻す',
    openingFragmentJa: '私のことを話す会議なのに、何が決まったのか後からしか分かりません。',
    primaryPositionId: 'person_current_worker',
    phaseId: 'ongoing_work',
    risk: 'high_loss',
    partialPerspectiveJa:
      '連携の多さを支援の質とみなさず、本人の参加・拒否・訂正・撤回と各者の決定権を分ける。',
    sourceLensRefs: [
      'person_employment',
      'supporter_toku18',
      'supporter_nanbyo',
      'workplace_company',
      'workshop_analyst_lens_2',
      'document_japanese_domestic',
    ],
    knowledgeLayers: layers({
      respondent: [
        ['person_employment'],
        '本人が知らされた内容、拒否、訂正、参加経験を中心に置く。',
      ],
      supporter: [
        ['supporter_toku18', 'supporter_nanbyo'],
        '連携の接続利益と代理決定リスクを同時に保持する。',
      ],
      external: [
        ['document_japanese_domestic'],
        '守秘・参加・役割境界の論点を最終法判断にせず参照する。',
      ],
      implementation: [
        ['workplace_company', 'workshop_analyst_lens_2'],
        '目的、参加者、共有範囲、決定者、期限、撤回、記録を実装条件にする。',
      ],
    }),
    hypotheses: [
      hypothesis(
        'P08-H1',
        'primary',
        '支援連携が本人参加を欠き、代理決定と情報拡散になっている。',
        '本人が範囲と目的を事前に選び、決定内容を確認できる。',
      ),
      hypothesis(
        'P08-H2',
        'alternative',
        '緊急・安全上の限定対応があったが、説明と事後訂正が欠けた。',
        '緊急性・最小範囲・事後確認が記録される。',
      ),
      hypothesis(
        'P08-H3',
        'counter',
        '本人が一部調整を委任したが、委任範囲の理解がずれた。',
        '本人が委任自体を否定する。',
      ),
    ],
    discriminatingQuestionJa:
      '本人が拒否・保留・撤回したら、会議・共有・決定のどこが止まり、本人不在でも可能な組織側の代替行動は何ですか。',
    branches: [
      {
        branchId: 'P08-B1',
        conditionJa: '本人が参加または限定委任を望む。',
        nextMoveJa: '目的・参加者・共有範囲・決定権・確認方法を本人と再設定する。',
        guideUnitId: 'GUIDE-01',
      },
      {
        branchId: 'P08-B2',
        conditionJa: '本人が共有・会議を望まない。',
        nextMoveJa: '個人情報を使わず、組織一般の仕事条件・相談経路だけを改善する。',
        guideUnitId: 'GUIDE-04',
      },
    ],
    personControlJa: '参加、代理出席、限定委任、拒否、訂正、撤回を実行可能にする。',
    authorityBoundaryJa: '各参加者は自分の権限だけを行使し、支援者も本人や職場の決定を所有しない。',
    stopConditionsJa:
      '目的外共有、拒否後の継続、参加者・決定権不明、訂正不能な記録化では停止する。',
    outcomeRevisionJa:
      '会議開催を成果にせず、本人理解・選択、実装、負担、不利益、撤回・修正で連携仮説を更新する。',
    claimCeiling: 'product_development_hypothesis',
  },
];

export const NBL_CONSULTATION_CASE_V2_DESIGN_GUIDE_UNITS: NblDesignGuideUnit[] = [
  {
    guideUnitId: 'GUIDE-01',
    titleJa: '本人統制のある情報共有・参加',
    caseBriefIds: ['CC2-PROD-01', 'CC2-PROD-08'],
    firstChecksJa: [
      '共有目的と次の判断',
      '本人が選べる範囲・相手・時点',
      '拒否・訂正・撤回の実行可能性',
    ],
    actorMovesJa: [
      '本人は共有・保留・拒否を選ぶ',
      '受領者は目的外利用を防ぐ',
      '支援者は最小限の仕事情報へ翻訳する',
    ],
    reversibleMoveJa: '一つの目的・一人の受領者・短い期限に限定した案を、本人が選ぶ。',
    stopConditionsJa: '目的外共有、本人不在の代理決定、撤回不能、診断名による適性推定。',
    revisionRuleJa:
      '安心だけでなく不利益・二次利用・未解決を確認し、共有範囲を狭める選択も成功として更新する。',
    boundaryJa: '法的同意や個別の開示義務を確定しない。',
  },
  {
    guideUnitId: 'GUIDE-02',
    titleJa: '本人・家族・同僚へ移る負担の再設計',
    caseBriefIds: ['CC2-PROD-02', 'CC2-PROD-03'],
    firstChecksJa: [
      '誰にどの負担が増えたか',
      '正式な業務か非公式な穴埋めか',
      '期限・所有者・評価への反映',
    ],
    actorMovesJa: [
      '管理者は業務と人員を決める',
      '本人・家族・同僚は負担を別々に表明する',
      '支援者は負担移転を可視化する',
    ],
    reversibleMoveJa:
      '仕事量を詰め込まず、必要な分担・勤務・支援の変更を組み合わせ、各者の負担を別々に再確認する。',
    stopConditionsJa: '無償負担の固定、本人批判への転用、家族支援を就労成立の前提にする。',
    revisionRuleJa: '就労継続や業務達成だけを成功にせず、負担移転があれば案を戻すか再設計する。',
    boundaryJa: '家族・同僚の語りを本人の能力評価へ変換しない。',
  },
  {
    guideUnitId: 'GUIDE-03',
    titleJa: '役割・評価・成長・離職の選択を分ける',
    caseBriefIds: ['CC2-PROD-05', 'CC2-PROD-07'],
    firstChecksJa: [
      '本人が望む安定・成長・再選択',
      '仕事基準と決定者',
      '相談前後の役割・評価・雇用判断',
    ],
    actorMovesJa: [
      '本人は希望と保留を選ぶ',
      '職場は基準・権限・代替案を示す',
      '支援者は結論を所有せず選択肢を翻訳する',
    ],
    reversibleMoveJa: '高損失でない場合のみ、一項目の非追加型試行を期限・基準付きで行う。',
    stopConditionsJa: '不利益判断、報復懸念、不明な基準、隠れた追加負担があれば通常試行を止める。',
    revisionRuleJa: '残留・昇進を唯一の成功とせず、本人の再選択と生活影響を含めて更新する。',
    boundaryJa: '差別・適性・昇進・雇用の最終判断を行わない。',
  },
  {
    guideUnitId: 'GUIDE-04',
    titleJa: '低信号時の匿名・組織側準備',
    caseBriefIds: ['CC2-PROD-06', 'CC2-PROD-08'],
    firstChecksJa: [
      '相談経路は選べるか',
      '非相談を不利益にしないか',
      '個人情報なしで改善できる仕事条件',
    ],
    actorMovesJa: [
      '組織は入口と仕事環境を整える',
      '本人は相談しない・後で相談するを選ぶ',
      '支援者は個人探索をしない',
    ],
    reversibleMoveJa: '匿名で利用できる相談入口と、誰でも使える仕事条件を一つ点検する。',
    stopConditionsJa: '診断推測、個人探索、非相談の同意扱い、本人情報の記録化。',
    revisionRuleJa: '相談件数ではなく利用可能性と不利益の有無で見直す。',
    boundaryJa: '相談がないことからニーズの有無を確定しない。',
  },
  {
    guideUnitId: 'GUIDE-05',
    titleJa: '専門的助言から職場実装への往復',
    caseBriefIds: ['CC2-PROD-04'],
    firstChecksJa: [
      '助言の目的と対象仕事条件',
      '本人の共有・実施選択',
      '受領・決裁・実施・確認の担当',
    ],
    actorMovesJa: [
      '専門職は健康・機能上の見解を示す',
      '職場は仕事条件へ翻訳し決裁する',
      '本人は共有と選択に参加する',
    ],
    reversibleMoveJa: '一つの助言を一つの仕事条件、担当、期限、確認日に変換する。',
    stopConditionsJa: '助言の命令化、同意のない共有、実装責任者不在。',
    revisionRuleJa:
      '実施の有無と複数領域の結果を戻し、助言・仕事設計・選択のどこを変えるか決め直す。',
    boundaryJa: '医療判断と職場判断を混ぜず、介入効果を主張しない。',
  },
];

export const NBL_CONSULTATION_CASE_V2_HUMAN_REVIEW_PACKETS = [
  {
    reviewPacketId: 'HREV-01',
    labelJa: '情報統制・本人参加の高損失クラスタ',
    caseBriefIds: ['CC2-PROD-01', 'CC2-PROD-08'],
    decisionJa: '本人の拒否・撤回・代替経路が実際に働くかだけを確認する。',
  },
  {
    reviewPacketId: 'HREV-02',
    labelJa: '離職危機の高損失センチネル',
    caseBriefIds: ['CC2-PROD-07'],
    decisionJa: '通常の小試行を止める境界と外部判断への接続が十分か確認する。',
  },
  {
    reviewPacketId: 'HREV-03',
    labelJa: '負担移転の横断サンプル',
    caseBriefIds: ['CC2-PROD-02', 'CC2-PROD-03'],
    decisionJa: '本人・家族・同僚・職場の負担を一つに平均していないか確認する。',
  },
] as const;

export const NBL_CONSULTATION_CASE_V2_CONTRIBUTION_LEDGER = [
  {
    contributionId: 'CONTRIB-D01',
    layer: 'domain_expertise' as const,
    currentSiteLimitJa: '相談入口はあるが、家族・同僚・医療/OH・求職者が主語の事例がない。',
    coreContributionJa:
      '14 source lensを混ぜず、8つの欠落領域へ競合仮説・反証質問・権限境界を供給。',
    productChangeJa:
      '8件の初期回帰事例と10の仕事設計準備システムを、5つの事例品質プロトコルを介して相互参照できる。',
    metricJa: '8/8 gap、4/4 knowledge layer、counter-hypothesis、非等価branchの機械被覆。',
  },
  {
    contributionId: 'CONTRIB-D02',
    layer: 'domain_expertise' as const,
    currentSiteLimitJa:
      '問題解消や就労継続が、隠れた負担や機会縮小を伴う可能性を横断確認しにくい。',
    coreContributionJa:
      '本人・仕事・家族/同僚・安全の結果を分け、null/harm/mixedで見立てを更新する。',
    productChangeJa: '各事例とガイドに停止条件・負担移転・更新規則が入る。',
    metricJa: '全briefにperson control、authority、stop、outcome revisionが存在。',
  },
  {
    contributionId: 'CONTRIB-P01',
    layer: 'product_translation' as const,
    currentSiteLimitJa: '事例と設計ガイドが別資産として読まれ、相互に検証しにくい。',
    coreContributionJa: '一つの見立てを相談入口とactor別実装へ別投影する。',
    productChangeJa: 'case→guideとguide→caseを双方向に辿れる。',
    metricJa: '全case/readiness system exact coverage、孤立リンク0。',
  },
  {
    contributionId: 'CONTRIB-U01',
    layer: 'ux_ia' as const,
    currentSiteLimitJa: '詳細を同じ深さで並べると、相談者の次の一手と監査情報が競合する。',
    coreContributionJa: '領域知識そのものではなく、入口→問い→分岐→監査の段階表示を提案。',
    productChangeJa: '制作画面でbrief選択と詳細表示を分離する。',
    metricJa: '主要情報の可視性、比較可能性、狭幅表示はUX評価として別採点。',
  },
  {
    contributionId: 'CONTRIB-E01',
    layer: 'engineering' as const,
    currentSiteLimitJa: '人間が全事例を逐次確認しないと欠落を見つけにくい。',
    coreContributionJa: '意味判断ではなく構造不変条件をvalidatorへ固定。',
    productChangeJa: '全件機械監査＋3つの高損失/横断review packetへ圧縮。',
    metricJa: '構造違反0、レビュー判断3件、Axiom Public変更0。',
  },
] as const;

export const NBL_CONSULTATION_CASE_V2_PRODUCT_CO_DEVELOPMENT = {
  version: 'v1-2026-08-17',
  lane: ['Falcon Lab', 'Axiom Development'],
  coverageAxes: [
    { axisId: 'voice', labelJa: '相談の主語', questionJa: '誰の部分的視点から始まるか。' },
    {
      axisId: 'employment_phase',
      labelJa: '就労局面',
      questionJa: '入口・継続・成長・危機のどこか。',
    },
    {
      axisId: 'interaction',
      labelJa: '相互作用',
      questionJa: '健康・機能と具体的仕事・環境のどこが噛み合わないか。',
    },
    {
      axisId: 'authority_information',
      labelJa: '権限と情報',
      questionJa: '誰が何を知り、選び、決め、止められるか。',
    },
    {
      axisId: 'participation_quality',
      labelJa: '可能性と雇用の質',
      questionJa: '問題解消の先に役割・学習・評価・再選択が残るか。',
    },
    {
      axisId: 'outcome_revision',
      labelJa: '結果と見直し',
      questionJa: '改善・不変・悪化・混合・負担移転で何を修正するか。',
    },
  ],
  productionBriefs: NBL_CONSULTATION_CASE_V2_PRODUCTION_BRIEFS,
  designGuideUnits: NBL_CONSULTATION_CASE_V2_DESIGN_GUIDE_UNITS,
  humanReviewPackets: NBL_CONSULTATION_CASE_V2_HUMAN_REVIEW_PACKETS,
  contributionLedger: NBL_CONSULTATION_CASE_V2_CONTRIBUTION_LEDGER,
  comparisonRuleJa:
    '現行NBLとの差は、件数や文章量ではなく、欠落した相談主語、競合仮説を分ける問い、非等価な次手、本人統制、権限、停止、結果更新、case↔guide接続の増分で判定する。UX/IAの読みやすさは別軸で評価し、領域専門性へ加点しない。',
  reviewRuleJa:
    '全8件を機械監査し、人間は3つの横断review packetだけを判断する。実ケース、公開判断、effect-validated practiceへの昇格はこのレビューに含めない。',
  honestBoundaryJa:
    'これは固定済みsource lensから作る内部の製品開発仮説である。典型性、網羅性、個別適合、介入効果、法的妥当性、専門家優越、Axiom Public公開可否を証明しない。',
} as const;

export function validateNblConsultationCaseV2ProductCoDevelopment(): string[] {
  const errors: string[] = [];
  const briefs = NBL_CONSULTATION_CASE_V2_PRODUCTION_BRIEFS;
  const guides = NBL_CONSULTATION_CASE_V2_DESIGN_GUIDE_UNITS;
  const expectedGaps = NBL_CONSULTATION_PORTFOLIO_GAPS.map((item) => item.gapId).sort();
  const actualGaps = briefs.map((item) => item.gapId).sort();
  const briefIds = briefs.map((item) => item.briefId);
  const guideIds = new Set(guides.map((item) => item.guideUnitId));
  const allowedSources = new Set(NBL_CONSULTATION_CASE_V2_SOURCE_LENS_IDS);
  const requiredLayers = new Set<NblKnowledgeLayerId>([
    'respondent_data',
    'supporter_data',
    'external_evidence',
    'implementation_actor_conditions',
  ]);

  if (briefs.length !== 8) errors.push(`expected 8 production briefs, found ${briefs.length}`);
  if (new Set(briefIds).size !== briefIds.length)
    errors.push('production brief ids must be unique');
  if (JSON.stringify(actualGaps) !== JSON.stringify(expectedGaps))
    errors.push('production briefs must cover all portfolio gaps exact-once');
  if (guides.length !== 5) errors.push(`expected 5 design guide units, found ${guides.length}`);

  for (const brief of briefs) {
    const foundLayers = new Set(brief.knowledgeLayers.map((item) => item.layerId));
    if (foundLayers.size !== 4 || [...requiredLayers].some((item) => !foundLayers.has(item)))
      errors.push(`${brief.briefId} must preserve all four knowledge layers`);
    if (brief.hypotheses.length < 3 || !brief.hypotheses.some((item) => item.kind === 'counter'))
      errors.push(`${brief.briefId} needs plural hypotheses including a counter-hypothesis`);
    if (
      brief.branches.length < 2 ||
      new Set(brief.branches.map((item) => item.nextMoveJa)).size < 2
    )
      errors.push(`${brief.briefId} needs at least two non-equivalent branches`);
    if (brief.sourceLensRefs.some((item) => !allowedSources.has(item)))
      errors.push(`${brief.briefId} contains an unknown source lens`);
    const declaredSources = [...new Set(brief.sourceLensRefs)].sort();
    const usedSources = [
      ...new Set(brief.knowledgeLayers.flatMap((item) => item.sourceLensRefs)),
    ].sort();
    if (JSON.stringify(declaredSources) !== JSON.stringify(usedSources))
      errors.push(`${brief.briefId} source lens registry must equal its four-layer references`);
    if (brief.branches.some((item) => !guideIds.has(item.guideUnitId)))
      errors.push(`${brief.briefId} contains an unknown design guide link`);
    if (
      !brief.personControlJa ||
      !brief.authorityBoundaryJa ||
      !brief.stopConditionsJa ||
      !brief.outcomeRevisionJa
    )
      errors.push(`${brief.briefId} is missing a governance or revision field`);
    if (brief.claimCeiling !== 'product_development_hypothesis')
      errors.push(`${brief.briefId} exceeds the fixed claim ceiling`);
  }

  const linkedFromGuides = new Set(guides.flatMap((item) => item.caseBriefIds));
  if (briefIds.some((item) => !linkedFromGuides.has(item)))
    errors.push('every brief must be linked from a guide');
  if (guides.some((item) => item.caseBriefIds.some((briefId) => !briefIds.includes(briefId))))
    errors.push('design guides may only reference existing production briefs');
  if (NBL_CONSULTATION_CASE_V2_HUMAN_REVIEW_PACKETS.length !== 3)
    errors.push('human review must stay compressed to three cross-case packets');
  const reviewed = new Set<string>(
    NBL_CONSULTATION_CASE_V2_HUMAN_REVIEW_PACKETS.flatMap((item) => item.caseBriefIds),
  );
  if (
    briefs.filter((item) => item.risk === 'high_loss').some((item) => !reviewed.has(item.briefId))
  )
    errors.push('every high-loss brief must be included in human review');
  const ledgerLayers = new Set(
    NBL_CONSULTATION_CASE_V2_CONTRIBUTION_LEDGER.map((item) => item.layer),
  );
  for (const required of [
    'domain_expertise',
    'product_translation',
    'ux_ia',
    'engineering',
  ] as const) {
    if (!ledgerLayers.has(required)) errors.push(`contribution ledger is missing ${required}`);
  }
  return errors;
}
