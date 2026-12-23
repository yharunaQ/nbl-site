export type NblCoreConsultationCoverageDimensionId =
  | 'surface_expression'
  | 'missing_workplace_conditions'
  | 'support_function_failure'
  | 'employment_quality'
  | 'burden_transfer';

export type NblCoreConsultationCoverageStatus =
  | 'foreground'
  | 'hypothesis_priority'
  | 'candidate'
  | 'must_check'
  | 'hold_unknown';

export type NblCoreConditionClass =
  | 'individualized_workplace_adjustment'
  | 'work_design_and_natural_support'
  | 'professional_support_function'
  | 'organizational_capability'
  | 'institutional_or_service_boundary';

export type NblCoreConsultationCoverageFamily = {
  familyId: string;
  shortLabelJa: string;
  titleJa: string;
  consultationFragmentJa: string;
  ordinaryReadingJa: string;
  structuralShiftJa: string;
  derivedEvidence: readonly {
    patternCellId: string;
    recordCount: number;
    status: 'derived_machine_candidate_not_prevalence_or_causality';
  }[];
  visibleSignals: readonly {
    kind: 'unresolved' | 'condition_absent' | 'support_gap' | 'quality_signal';
    labelJa: string;
    count: number;
    patternCellId: string;
  }[];
  dimensionStatus: Readonly<
    Record<NblCoreConsultationCoverageDimensionId, NblCoreConsultationCoverageStatus>
  >;
  pluralHypotheses: readonly {
    hypothesisId: string;
    kind:
      | 'person_job_interaction'
      | 'missing_workplace_condition'
      | 'support_function_failure'
      | 'quality_or_burden'
      | 'counter_hypothesis';
    statementJa: string;
    weakeningOrCounterJa: string;
  }[];
  minimalQuestionsJa: readonly string[];
  candidateConditionClasses: readonly {
    conditionClass: NblCoreConditionClass;
    candidateJa: string;
    boundaryJa: string;
  }[];
  qualityHorizonJa: string;
  personControlBoundaryJa: string;
};

export const NBL_CORE_JAPANESE_CONSULTATION_COVERAGE_DIMENSIONS = [
  {
    dimensionId: 'surface_expression',
    labelJa: '相談に現れた問題',
    questionJa: '誰が、何を、どの場面で問題として持ち込んだか。',
    failureJa: '訴えられた問題だけをケース全体とみなす。',
  },
  {
    dimensionId: 'missing_workplace_conditions',
    labelJa: '欠けた職場条件',
    questionJa: '配慮、仕事設計、情報、時間、環境、ナチュラルサポートの何が未確認か。',
    failureJa: '本人の能力・意欲・説明だけへ帰責する。',
  },
  {
    dimensionId: 'support_function_failure',
    labelJa: '止まった支援機能',
    questionJa: '評価、翻訳、役割分担、実装、戻り回路、継続確認のどこが切れているか。',
    failureJa: '相談先や会議の存在を、支援が機能した証拠にする。',
  },
  {
    dimensionId: 'employment_quality',
    labelJa: '見えない雇用の質',
    questionJa: '継続、参加、能力発揮、処遇、成長、キャリア、本人の納得はどうか。',
    failureJa: '在籍又は問題解消を、良質な就労と同一視する。',
  },
  {
    dimensionId: 'burden_transfer',
    labelJa: '負担の移転',
    questionJa: '見かけ上の安定を、本人、家族、上司、同僚、支援者の誰が余分に支えているか。',
    failureJa: '数値改善の陰で、参加侵害や持続不能な負担を見落とす。',
  },
] as const satisfies readonly {
  dimensionId: NblCoreConsultationCoverageDimensionId;
  labelJa: string;
  questionJa: string;
  failureJa: string;
}[];

const derivedStatus = 'derived_machine_candidate_not_prevalence_or_causality' as const;

export const NBL_CORE_JAPANESE_CONSULTATION_COVERAGE_FAMILIES = [
  {
    familyId: 'JCOV-01',
    shortLabelJa: '顕在問題が多い',
    titleJa: 'ミス、疲労、対人摩擦が重なり、本人の問題に見える。',
    consultationFragmentJa:
      '仕事のミスも疲れも人間関係も重なっています。本人にもっと頑張ってもらうしかないのでしょうか。',
    ordinaryReadingJa: '本人の技能、集中、自己管理、コミュニケーションの複合問題として扱う。',
    structuralShiftJa:
      '複数の本人課題を足し合わせる前に、課題遂行、健康管理、対人接点、物理・人的環境をつなぐ仕事設計と支援機能の未整合を並行仮説にする。',
    derivedEvidence: [
      {
        patternCellId: 'EC-02A-current-work-broad-task-accommodation-underalignment',
        recordCount: 271,
        status: derivedStatus,
      },
    ],
    visibleSignals: [
      {
        kind: 'unresolved',
        labelJa: '精神的ストレスへの対処が未解決',
        count: 223,
        patternCellId: 'EC-02A-current-work-broad-task-accommodation-underalignment',
      },
      {
        kind: 'condition_absent',
        labelJa: 'コミュニケーションに時間をかける配慮が必要だが未整備',
        count: 214,
        patternCellId: 'EC-02A-current-work-broad-task-accommodation-underalignment',
      },
      {
        kind: 'support_gap',
        labelJa: '就職後の生活支援を未利用だが必要',
        count: 183,
        patternCellId: 'EC-02A-current-work-broad-task-accommodation-underalignment',
      },
      {
        kind: 'quality_signal',
        labelJa: '職業生活に不満足',
        count: 77,
        patternCellId: 'EC-02A-current-work-broad-task-accommodation-underalignment',
      },
    ],
    dimensionStatus: {
      surface_expression: 'foreground',
      missing_workplace_conditions: 'hypothesis_priority',
      support_function_failure: 'hypothesis_priority',
      employment_quality: 'candidate',
      burden_transfer: 'must_check',
    },
    pluralHypotheses: [
      {
        hypothesisId: 'JCOV-01-H1',
        kind: 'person_job_interaction',
        statementJa: '特定の仕事接点と体調・技能・経験の相互作用が複数の困難として現れている。',
        weakeningOrCounterJa:
          '困難が仕事接点や時間によらず一貫するなら、より広い要因を再検討する。',
      },
      {
        hypothesisId: 'JCOV-01-H2',
        kind: 'missing_workplace_condition',
        statementJa: '仕事の順序、確認方法、休憩、情報形式又は対人調整が接続されていない。',
        weakeningOrCounterJa: '該当条件が既に本人の選択に沿って実装・更新されているなら弱まる。',
      },
      {
        hypothesisId: 'JCOV-01-H3',
        kind: 'support_function_failure',
        statementJa: '本人の困りごとを職務条件へ翻訳し、実装後まで戻す役割が空白になっている。',
        weakeningOrCounterJa:
          '職場内で評価、実装、結果確認が自然に回っているなら支援追加を先に置かない。',
      },
      {
        hypothesisId: 'JCOV-01-H4',
        kind: 'counter_hypothesis',
        statementJa: '職種適合、技能習得段階、一時的変化又は本人が望む働き方の別問題かもしれない。',
        weakeningOrCounterJa: '職場側の不備だけを先に確定しない。',
      },
    ],
    minimalQuestionsJa: [
      '困難が最も起きやすい一つの仕事場面と、起きにくい対照場面はどこですか。',
      'その場面で既に変えた仕事条件は何で、本人・品質・同僚負担はどう変わりましたか。',
      '評価、実装、結果確認を誰が引き受け、どこで止まっていますか。',
    ],
    candidateConditionClasses: [
      {
        conditionClass: 'individualized_workplace_adjustment',
        candidateJa: '時間、休憩、確認方法、情報形式の個別調整',
        boundaryJa: '具体的仕事接点、本人希望、品質・安全・実装権限を確認して初めて候補になる。',
      },
      {
        conditionClass: 'work_design_and_natural_support',
        candidateJa: '工程、役割、相談線、同僚確認の再設計',
        boundaryJa: '同僚への無償な負担移転をナチュラルサポートと呼ばない。',
      },
      {
        conditionClass: 'professional_support_function',
        candidateJa: '本人―職場間の評価・翻訳・結果確認',
        boundaryJa: '支援者の追加自体を解決とせず、空白機能だけを候補にする。',
      },
    ],
    qualityHorizonJa:
      '目先のミス減少だけでなく、本人負担、仕事の安定、役割参加、学習・成長が維持されるかを見る。',
    personControlBoundaryJa:
      '本人が共有範囲、試行への参加、撤回、改善したい目標を選ぶ。調査セルから必要配慮を決めない。',
  },
  {
    familyId: 'JCOV-02',
    shortLabelJa: '働けているが摩擦',
    titleJa: '在籍は続いているが、調整接点と雇用の質が細くなっている。',
    consultationFragmentJa:
      '一応働けています。大きな問題にはなっていませんが、ストレスが強く、昇進や役割の話から外れている気がします。',
    ordinaryReadingJa: '雇用継続できているため、緊急性の低い本人の不満として扱う。',
    structuralShiftJa:
      '全面的な不適合ではなく、職場理解、調整、相談、キャリア支援が部分的に欠け、安定の内側で参加の質を抑えている可能性を見る。',
    derivedEvidence: [
      {
        patternCellId: 'EC-02B-current-work-partial-environment-disclosure-gap',
        recordCount: 1096,
        status: derivedStatus,
      },
    ],
    visibleSignals: [
      {
        kind: 'unresolved',
        labelJa: '昇進が未解決',
        count: 316,
        patternCellId: 'EC-02B-current-work-partial-environment-disclosure-gap',
      },
      {
        kind: 'condition_absent',
        labelJa: '障害にかかわらずキャリアアップできる人事方針が必要だが未整備',
        count: 600,
        patternCellId: 'EC-02B-current-work-partial-environment-disclosure-gap',
      },
      {
        kind: 'support_gap',
        labelJa: '仕事内容・職場状況の確認相談を未利用だが必要',
        count: 607,
        patternCellId: 'EC-02B-current-work-partial-environment-disclosure-gap',
      },
      {
        kind: 'quality_signal',
        labelJa: '処遇が不適正',
        count: 136,
        patternCellId: 'EC-02B-current-work-partial-environment-disclosure-gap',
      },
    ],
    dimensionStatus: {
      surface_expression: 'candidate',
      missing_workplace_conditions: 'hypothesis_priority',
      support_function_failure: 'candidate',
      employment_quality: 'foreground',
      burden_transfer: 'must_check',
    },
    pluralHypotheses: [
      {
        hypothesisId: 'JCOV-02-H1',
        kind: 'missing_workplace_condition',
        statementJa:
          '日常業務の配慮はあっても、評価、役割、能力発揮、キャリアの条件が設計対象から外れている。',
        weakeningOrCounterJa:
          '本人が現在の役割と成長機会を望み、納得して選んでいる場合は問題化しない。',
      },
      {
        hypothesisId: 'JCOV-02-H2',
        kind: 'support_function_failure',
        statementJa: '問題回避の相談はあっても、本人の希望を仕事の質へ翻訳する機能がない。',
        weakeningOrCounterJa:
          '通常の人事・上司面談で本人の希望と役割変更が機能しているなら専門支援に短絡しない。',
      },
      {
        hypothesisId: 'JCOV-02-H3',
        kind: 'quality_or_burden',
        statementJa: '本人又は上司の過剰な努力で在籍が保たれ、成長機会が代償になっている。',
        weakeningOrCounterJa: '負担、選択、役割機会に差がなければ負担移転仮説は弱まる。',
      },
      {
        hypothesisId: 'JCOV-02-H4',
        kind: 'counter_hypothesis',
        statementJa: '一般的な賃金・人事・職場文化又は本人の職業価値観の問題かもしれない。',
        weakeningOrCounterJa: '障害就労支援の課題へ自動変換しない。',
      },
    ],
    minimalQuestionsJa: [
      '今の働き方で、続けたいことと、良くしたいことを本人はどう分けていますか。',
      '配慮によって守られた参加と、逆に減った役割・学習・評価機会はありますか。',
      '現在の安定を維持するために、誰が通常以上の負担を引き受けていますか。',
    ],
    candidateConditionClasses: [
      {
        conditionClass: 'organizational_capability',
        candidateJa: '配慮と評価・育成・キャリアを切り離さない人事運用',
        boundaryJa: '個別配慮の法的判断と、一般的な人事・仕事設計の改善を同一視しない。',
      },
      {
        conditionClass: 'work_design_and_natural_support',
        candidateJa: '役割拡張、技能習得、本人意見を反映する仕事改善',
        boundaryJa: '本人が望む雇用の質を先に確認し、成長を一律目標にしない。',
      },
      {
        conditionClass: 'professional_support_function',
        candidateJa: 'キャリア・転職・退職まで含む就労中の再翻訳',
        boundaryJa: '支援利用歴ではなく、本人の希望が職場の決定へ届く機能を確認する。',
      },
    ],
    qualityHorizonJa:
      '在籍だけでなく、本人の納得、能力発揮、処遇、役割、学習、将来展望を別々に見る。',
    personControlBoundaryJa:
      '本人が問題としていない成長や昇進を支援側が正解化しない。改善したい雇用の質は本人が選ぶ。',
  },
  {
    familyId: 'JCOV-03',
    shortLabelJa: '支援はあるが届かない',
    titleJa: '相談先や制度は存在するが、必要な機能として届いていない。',
    consultationFragmentJa:
      'いくつかの支援機関には相談しています。でも、仕事の状況は変わらず、毎回また最初から説明しています。',
    ordinaryReadingJa: '利用できる支援メニューを追加し、連携会議や紹介先を増やす。',
    structuralShiftJa:
      '支援の有無・回数ではなく、評価、本人―職場翻訳、役割分担、実装権限、紹介後の戻り回路のどこが切れているかを見る。',
    derivedEvidence: [
      {
        patternCellId: 'EC-05-support-access-service-fit-mismatch',
        recordCount: 879,
        status: derivedStatus,
      },
    ],
    visibleSignals: [
      {
        kind: 'support_gap',
        labelJa: 'キャリアアップ・転職・退職時の支援を未利用だが必要',
        count: 463,
        patternCellId: 'EC-05-support-access-service-fit-mismatch',
      },
      {
        kind: 'support_gap',
        labelJa: '資格取得・職種別技能訓練を未利用だが必要',
        count: 451,
        patternCellId: 'EC-05-support-access-service-fit-mismatch',
      },
      {
        kind: 'condition_absent',
        labelJa: '上司・同僚の正しい理解が必要だが未整備',
        count: 138,
        patternCellId: 'EC-05-support-access-service-fit-mismatch',
      },
      {
        kind: 'quality_signal',
        labelJa: '職業生活に不満足',
        count: 43,
        patternCellId: 'EC-05-support-access-service-fit-mismatch',
      },
    ],
    dimensionStatus: {
      surface_expression: 'foreground',
      missing_workplace_conditions: 'candidate',
      support_function_failure: 'foreground',
      employment_quality: 'candidate',
      burden_transfer: 'must_check',
    },
    pluralHypotheses: [
      {
        hypothesisId: 'JCOV-03-H1',
        kind: 'support_function_failure',
        statementJa: '紹介は成立しても、評価結果を職場条件へ戻し、実装後を確認する回路がない。',
        weakeningOrCounterJa: '誰が何を返し、職場が何を実装したか追跡できるなら弱まる。',
      },
      {
        hypothesisId: 'JCOV-03-H2',
        kind: 'missing_workplace_condition',
        statementJa: '支援側ではなく職場の決定権・時間・役割設計が主な詰まりである。',
        weakeningOrCounterJa: '職場権限が使われ、必要条件も実装済みなら別の仮説へ移る。',
      },
      {
        hypothesisId: 'JCOV-03-H3',
        kind: 'person_job_interaction',
        statementJa: '支援内容と本人の生活段階、希望、職務課題が合っていない。',
        weakeningOrCounterJa: '本人の望む範囲と支援目標が一致しているかを確認する。',
      },
      {
        hypothesisId: 'JCOV-03-H4',
        kind: 'counter_hypothesis',
        statementJa:
          '制度対象、地域資源、情報不足、期待の違いであり、特定機関の能力不足とは限らない。',
        weakeningOrCounterJa: '機関の序列化や単独責任化を避ける。',
      },
    ],
    minimalQuestionsJa: [
      '最後の相談で、誰が何を評価し、その内容は誰の決定へ渡りましたか。',
      '職場で実際に変わった条件と、変わらなかった理由は何ですか。',
      '紹介後の結果を本人へ戻し、次の修正を決める役割は誰ですか。',
    ],
    candidateConditionClasses: [
      {
        conditionClass: 'professional_support_function',
        candidateJa: 'ケース評価、職場翻訳、紹介後の戻り回路',
        boundaryJa: '会議、紹介、支援回数ではなく機能の完結性で見る。',
      },
      {
        conditionClass: 'institutional_or_service_boundary',
        candidateJa: '制度対象、地域資源、機関役割の再整理',
        boundaryJa: '制度利用を増やす前に、誰の権限が不足しているかを分ける。',
      },
      {
        conditionClass: 'organizational_capability',
        candidateJa: '外部支援を職場決定へ接続する社内owner',
        boundaryJa: '支援者へ職場の決定責任を移さない。',
      },
    ],
    qualityHorizonJa:
      '困りごとの減少だけでなく、本人が同じ説明を繰り返す負担、職場変化、継続性、キャリア接続を見る。',
    personControlBoundaryJa:
      '本人は支援範囲、共有、連携参加を選ぶ。支援機関同士の都合で情報又は目標を接続しない。',
  },
  {
    familyId: 'JCOV-04',
    shortLabelJa: '相談がない・低信号',
    titleJa: '「問題なし」に見えるが、安定・沈黙・未捕捉をまだ分けられない。',
    consultationFragmentJa:
      '本人から相談はありません。今のところ働けているので、支援は必要ないと考えてよいでしょうか。',
    ordinaryReadingJa: '相談がないことを、問題なし・支援不要・安定の証拠として扱う。',
    structuralShiftJa:
      '本当に問題がない、相談コストが高い、入口がない、負担で安定を保つ、改善を望まない、という異なる状態を保留したまま識別する。',
    derivedEvidence: [
      {
        patternCellId: 'EC-99-mixed-or-low-signal',
        recordCount: 524,
        status: derivedStatus,
      },
    ],
    visibleSignals: [
      {
        kind: 'unresolved',
        labelJa: '低信号セル内でも精神的ストレス対処が未解決',
        count: 28,
        patternCellId: 'EC-99-mixed-or-low-signal',
      },
      {
        kind: 'condition_absent',
        labelJa: '通院への配慮が必要だが未整備',
        count: 35,
        patternCellId: 'EC-99-mixed-or-low-signal',
      },
      {
        kind: 'support_gap',
        labelJa: 'キャリアアップ・転職・退職時の支援を未利用だが必要',
        count: 31,
        patternCellId: 'EC-99-mixed-or-low-signal',
      },
      {
        kind: 'quality_signal',
        labelJa: '処遇が不適正',
        count: 19,
        patternCellId: 'EC-99-mixed-or-low-signal',
      },
    ],
    dimensionStatus: {
      surface_expression: 'hold_unknown',
      missing_workplace_conditions: 'hold_unknown',
      support_function_failure: 'hold_unknown',
      employment_quality: 'must_check',
      burden_transfer: 'must_check',
    },
    pluralHypotheses: [
      {
        hypothesisId: 'JCOV-04-H1',
        kind: 'counter_hypothesis',
        statementJa: '現在の働き方に問題がなく、本人も追加の改善を望んでいない。',
        weakeningOrCounterJa: '沈黙を必ず潜在問題と読むことも誤りである。',
      },
      {
        hypothesisId: 'JCOV-04-H2',
        kind: 'support_function_failure',
        statementJa: '相談入口、心理的安全、情報接点がなく、困りごとが観察されていない。',
        weakeningOrCounterJa: '相談可能性と不利益回避が確保されているなら弱まる。',
      },
      {
        hypothesisId: 'JCOV-04-H3',
        kind: 'quality_or_burden',
        statementJa: '本人、家族又は上司の見えない追加負担で安定している。',
        weakeningOrCounterJa: '通常負担と比較して過剰な支えがなければ弱まる。',
      },
      {
        hypothesisId: 'JCOV-04-H4',
        kind: 'missing_workplace_condition',
        statementJa: '問題解決は不要でも、本人が望む雇用の質を高める条件が未観察である。',
        weakeningOrCounterJa: '改善目標を支援側が作らず、本人の価値選択を先に置く。',
      },
    ],
    minimalQuestionsJa: [
      '今の働き方で、本人が続けたいことと、もし選べるなら変えたいことはありますか。',
      '相談すると不利益がありそう、相談先が分からない、又は本当に困っていない、のどれに近いですか。',
      '今の安定のために、誰かが通常以上に調整・代行・我慢していることはありますか。',
    ],
    candidateConditionClasses: [
      {
        conditionClass: 'work_design_and_natural_support',
        candidateJa: '本人が選べる低負担の確認機会',
        boundaryJa: '相談を掘り起こすことを目的にせず、回答しない選択を守る。',
      },
      {
        conditionClass: 'organizational_capability',
        candidateJa: '問題申告以外からも雇用の質を確認できる面談・評価',
        boundaryJa: '監視や医療情報収集へ変えない。',
      },
      {
        conditionClass: 'professional_support_function',
        candidateJa: '相談入口前の情報提供と本人統制',
        boundaryJa: '未相談者を機械的に支援対象化しない。',
      },
    ],
    qualityHorizonJa:
      '問題の有無だけでなく、本人の選択、安心、能力発揮、持続可能性、役割機会を確認できる状態そのものを見る。',
    personControlBoundaryJa:
      '本人が問題にしていない状態をAI又は支援者が勝手に問題化しない。確認、回答、改善目標のすべてに拒否と保留を残す。',
  },
  {
    familyId: 'JCOV-05',
    shortLabelJa: '雇用の質が主訴',
    titleJa: '配慮はあっても、処遇・役割・成長・将来展望が閉じている。',
    consultationFragmentJa:
      '配慮は受けています。でも、仕事を任されず、評価や昇進の機会が最初からないように感じます。',
    ordinaryReadingJa: '配慮があり雇用も継続しているため、障害者雇用上の問題は解決済みとする。',
    structuralShiftJa:
      '困難回避の配慮と、能力発揮・評価・処遇・キャリアへの参加条件を分け、保護が機会縮小へ転じていないかを見る。',
    derivedEvidence: [
      {
        patternCellId: 'EC-03-current-work-satisfaction-treatment-mismatch',
        recordCount: 9,
        status: derivedStatus,
      },
      {
        patternCellId: 'EC-02B-current-work-partial-environment-disclosure-gap',
        recordCount: 1096,
        status: derivedStatus,
      },
    ],
    visibleSignals: [
      {
        kind: 'quality_signal',
        labelJa: '質の境界セルで処遇が不適正',
        count: 8,
        patternCellId: 'EC-03-current-work-satisfaction-treatment-mismatch',
      },
      {
        kind: 'quality_signal',
        labelJa: '部分調整セルで昇進が未解決',
        count: 316,
        patternCellId: 'EC-02B-current-work-partial-environment-disclosure-gap',
      },
      {
        kind: 'condition_absent',
        labelJa: '障害にかかわらずキャリアアップできる人事方針が必要だが未整備',
        count: 600,
        patternCellId: 'EC-02B-current-work-partial-environment-disclosure-gap',
      },
      {
        kind: 'support_gap',
        labelJa: 'キャリアアップ・転職・退職時の支援を未利用だが必要',
        count: 691,
        patternCellId: 'EC-02B-current-work-partial-environment-disclosure-gap',
      },
    ],
    dimensionStatus: {
      surface_expression: 'foreground',
      missing_workplace_conditions: 'hypothesis_priority',
      support_function_failure: 'candidate',
      employment_quality: 'foreground',
      burden_transfer: 'must_check',
    },
    pluralHypotheses: [
      {
        hypothesisId: 'JCOV-05-H1',
        kind: 'missing_workplace_condition',
        statementJa: '配慮運用と評価・育成・役割設計が分離し、機会への参加条件が閉じている。',
        weakeningOrCounterJa: '役割機会が本人希望と能力・経験に沿って開かれているなら弱まる。',
      },
      {
        hypothesisId: 'JCOV-05-H2',
        kind: 'quality_or_burden',
        statementJa: '短期的な失敗回避が、長期の能力発揮・処遇・キャリアを犠牲にしている。',
        weakeningOrCounterJa: '本人が安定を優先し、選択を定期的に見直せるなら一律に問題としない。',
      },
      {
        hypothesisId: 'JCOV-05-H3',
        kind: 'support_function_failure',
        statementJa: '専門支援が就職・定着で止まり、就労中の成長や転職の再翻訳を扱えていない。',
        weakeningOrCounterJa: '通常のキャリア支援が本人に届いているなら障害専門支援を追加しない。',
      },
      {
        hypothesisId: 'JCOV-05-H4',
        kind: 'counter_hypothesis',
        statementJa: '一般的な人事、賃金、職場文化又は本人の職業価値観の問題である。',
        weakeningOrCounterJa: '障害・配慮との関係を確認せず、合理的配慮の問題に直結させない。',
      },
    ],
    minimalQuestionsJa: [
      '本人が望む役割・学習・評価機会と、現在実際に選べる機会はどう違いますか。',
      '安全や負担を理由に外している仕事は、誰が、どの事実で、いつ見直すと決めましたか。',
      '配慮を保ちながら参加機会だけを小さく開くとしたら、何を観察すべきですか。',
    ],
    candidateConditionClasses: [
      {
        conditionClass: 'organizational_capability',
        candidateJa: '配慮と評価・育成・昇進を接続する人事運用',
        boundaryJa: '昇進を一律目標にせず、本人の職業価値と選択を起点にする。',
      },
      {
        conditionClass: 'work_design_and_natural_support',
        candidateJa: '役割機会を小さく試し、結果で更新する仕事設計',
        boundaryJa: '失敗回避と無理な挑戦の両方を避け、停止・撤回を残す。',
      },
      {
        conditionClass: 'professional_support_function',
        candidateJa: '就労中のキャリア・転職・退職を含む相談',
        boundaryJa: '専門支援を一般人事の代替にしない。',
      },
    ],
    qualityHorizonJa:
      '在籍、問題回避、配慮実施だけでなく、本人が選べる役割、評価、処遇、学習、将来展望を結果として扱う。',
    personControlBoundaryJa:
      '雇用の質を改善する方向と速度は本人が選ぶ。支援側の成功指標として昇進や役割拡大を押しつけない。',
  },
] as const satisfies readonly NblCoreConsultationCoverageFamily[];

export const NBL_CORE_JAPANESE_CONSULTATION_COVERAGE_MAP = {
  mapId: 'nbl_core_japanese_consultation_coverage_map_v0_2026_07_18',
  lane: 'Falcon Lab',
  status: 'internal_selection_atlas_not_core_pattern_or_prescription',
  titleJa: '日本の相談表現から、欠けた条件と見えない雇用の質までを外さない。',
  northStarJa:
    '最高汎用モデルの文脈読解を主体にし、日本の調査派生物は、一般相談が見落としやすい職場条件、支援機能、雇用の質、負担移転を複数仮説として想起させる現実接地記憶にする。',
  dimensions: NBL_CORE_JAPANESE_CONSULTATION_COVERAGE_DIMENSIONS,
  families: NBL_CORE_JAPANESE_CONSULTATION_COVERAGE_FAMILIES,
  sourceReceipt: {
    employmentSurveyDerivedArtifact:
      'references/derived/scima-fchma/employment_survey_3000/redacted-narrative-integrated-v0-2026-05-13/pattern-cells.json',
    surveyRecordCount: 4553,
    surveyPatternCellCount: 10,
    selectedCoverageFamilies: NBL_CORE_JAPANESE_CONSULTATION_COVERAGE_FAMILIES.length,
    supportFunctionPositionIds: ['RES-02', 'RES-03', 'RES-04', 'WPL-08', 'SPT-03', 'SPT-09'],
    supportFunctionDerivedArtifact:
      'lib/fchma/core/nblCoreJapaneseMultiPerspectiveResidualBundle.ts',
    rawOrPersonalDataOpenedInThisSlice: false,
    newSourceOnboarded: false,
    sameCaseImplementationOutcomeClosureCount: 0,
  },
  interpretationContract: {
    evidenceLayerJa:
      '件数とセルは、日本の調査派生物に存在する信号の所在を示す。重要度、代表性、因果性、個別必要性は示さない。',
    hypothesisLayerJa:
      '汎用モデルは相談文とケース文脈を読み、本人―仕事―環境―支援―時間―制度の複数仮説と反仮説を生成する。',
    questionLayerJa:
      '調査由来の条件は回答ではなく、ケースで識別するための最短質問と確認対象へ翻訳する。',
    interventionLayerJa:
      '条件候補は、本人選択、職務、権限、安全、品質、既実装、負担を確認した後にだけ可逆試行候補になりうる。',
    outcomeLayerJa:
      '問題減少だけでなく、雇用の質、負担移転、null・harm・mixed、本人評価を記録して仮説を更新する。',
  },
  corpusRuleJa:
    '一事例に五層を全部詰め込まない。相談事例群全体で五層と異なる相談者立場を被覆し、各事例では自然な主訴から最も見落とされやすい一段又は二段だけを開く。',
  currentFirstCandidateReceipt: {
    candidateId: 'consultation_case_v2_first_candidate_v0_2026_07_15',
    titleJa: '「疲れる」だけでは、仕事のどこを変えればよいか分からない。',
    dimensionStatus: {
      surface_expression: 'foreground',
      missing_workplace_conditions: 'foreground',
      support_function_failure: 'candidate',
      employment_quality: 'hold_unknown',
      burden_transfer: 'must_check',
    } satisfies Readonly<
      Record<NblCoreConsultationCoverageDimensionId, NblCoreConsultationCoverageStatus>
    >,
    dispositionJa:
      '第一号として保持する。本人問題から仕事接点への転換と負担移転停止は強いが、支援機能不全と雇用の質を代表する事例ではない。第一号へ全論点を追加せず、次の事例選定で補完する。',
  },
  nextCaseRecommendation: {
    recommendedFamilyId: 'JCOV-05',
    existingEntryFragmentJa: '配慮はありますが、成長機会が減っている気がします。',
    whyJa:
      '第一号が顕在問題と仕事接点を扱うため、第二号は「配慮がある＝解決済み」という典型的誤認を崩し、未発話になりやすい雇用の質を前景化するのが最も補完的である。',
    requiredContrastJa:
      '障害に関係する機会縮小、一般人事問題、本人が望む安定という三方向を残し、キャリアアップを正解化しない。',
  },
  readiness: {
    readyFor: [
      '相談事例2.0の事例選定と被覆ギャップ確認',
      '最高汎用モデルへ渡す見落とし防止の短い観点契約',
      '各事例の最短質問、反仮説、本人統制、結果観察の設計',
      '第一号と第二号の役割分担',
    ],
    notReadyFor: [
      '個別ケースで必要な合理的配慮又は専門支援の決定',
      'セル件数からの有病率・支援効果・因果効果の推定',
      '五家族を日本の相談分布の代表又は固定類型とすること',
      'knowledge promotion、公開承認、動的AI相談',
    ],
  },
  honestBoundaryJa:
    'これは既存の文脈読解済み派生物を、相談事例の選定と見落とし防止へ再投影した人間向けアトラスである。FCHMAコア、代表的疫学、個別判断、介入効果、完成した相談事例コーパスではない。負担移転は現行派生物で十分に測れておらず、各事例の結果記録と将来の統治された継続データで確かめる対象である。',
} as const;

export function validateNblCoreJapaneseConsultationCoverageMap(): string[] {
  const errors: string[] = [];
  const map = NBL_CORE_JAPANESE_CONSULTATION_COVERAGE_MAP;
  const dimensionIds = map.dimensions.map((item) => item.dimensionId);

  if (new Set(dimensionIds).size !== 5) errors.push('five_unique_coverage_dimensions_required');
  if (map.families.length < 5) errors.push('at_least_five_seed_coverage_families_required');

  for (const family of map.families) {
    if (
      Object.keys(family.dimensionStatus).sort().join('|') !== [...dimensionIds].sort().join('|')
    ) {
      errors.push(`${family.familyId}_all_dimensions_required`);
    }
    if (family.pluralHypotheses.length < 3)
      errors.push(`${family.familyId}_plural_hypotheses_required`);
    if (!family.pluralHypotheses.some((item) => item.kind === 'counter_hypothesis')) {
      errors.push(`${family.familyId}_counter_hypothesis_required`);
    }
    if (family.minimalQuestionsJa.length < 2 || family.minimalQuestionsJa.length > 5) {
      errors.push(`${family.familyId}_minimal_adaptive_questions_required`);
    }
    if (!family.personControlBoundaryJa.includes('本人')) {
      errors.push(`${family.familyId}_person_control_boundary_required`);
    }
    if (family.derivedEvidence.some((item) => item.status !== derivedStatus)) {
      errors.push(`${family.familyId}_derived_evidence_boundary_required`);
    }
  }

  if (Object.keys(map.currentFirstCandidateReceipt.dimensionStatus).length !== 5) {
    errors.push('first_candidate_five_dimension_receipt_required');
  }
  if (!map.readiness.notReadyFor.some((item) => item.includes('合理的配慮'))) {
    errors.push('individual_accommodation_decision_must_remain_prohibited');
  }
  if (
    map.sourceReceipt.rawOrPersonalDataOpenedInThisSlice ||
    map.sourceReceipt.newSourceOnboarded ||
    map.sourceReceipt.sameCaseImplementationOutcomeClosureCount !== 0
  ) {
    errors.push('source_and_outcome_boundary_must_remain_closed');
  }

  return errors;
}
