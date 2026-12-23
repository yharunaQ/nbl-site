import type {
  NblConsultationProductBrief,
  NblKnowledgeLayerId,
  NblSourceLensId,
} from './nblConsultationCaseV2ProductCoDevelopment';

type MigrationDisposition = 'carry_forward_canonical' | 'merge_as_entry_alias' | 'deep_rebuild';

type MigrationBrief = NblConsultationProductBrief & {
  portfolioRole: 'current_portfolio_migration';
  legacyEntries: Array<{
    caseId: string;
    labelJa: string;
    disposition: MigrationDisposition;
  }>;
  currentQuestionJa: string;
  migrationDeltaJa: string;
  mergeRefutationJa?: string;
};

type MigrationAlias = {
  targetBriefId: string;
  legacyEntry: MigrationBrief['legacyEntries'][number];
  currentQuestionJa: string;
  migrationDeltaJa: string;
  mergeRefutationJa: string;
};

type Layer = {
  layerId: NblKnowledgeLayerId;
  status: 'present' | 'partial';
  sourceLensRefs: NblSourceLensId[];
  useJa: string;
};

const layer = (
  layerId: NblKnowledgeLayerId,
  sourceLensRefs: NblSourceLensId[],
  useJa: string,
  status: Layer['status'] = 'present',
): Layer => ({ layerId, status, sourceLensRefs, useJa });

const brief = (input: Omit<MigrationBrief, 'sourceLensRefs'>): MigrationBrief => ({
  ...input,
  sourceLensRefs: [...new Set(input.knowledgeLayers.flatMap((item) => item.sourceLensRefs))],
});

export const NBL_CONSULTATION_CASE_V2_FINAL_MIGRATION_BRIEFS: MigrationBrief[] = [
  brief({
    briefId: 'CC2-MIG-14',
    gapId: 'MIGRATION-manager-overload',
    portfolioRole: 'current_portfolio_migration',
    legacyEntries: [
      {
        caseId: 'manager-overload',
        labelJa: '配慮が上司任せになる',
        disposition: 'carry_forward_canonical',
      },
    ],
    currentQuestionJa: '上司がもっと理解し、個別に調整すれば配慮は続くのか。',
    migrationDeltaJa:
      '理解ある上司を解決主体にせず、調整判断、本人との確認、同僚への業務説明、支援者連絡を正式な仕事として分解し、代替担当・減らす仕事・決裁・見直し日まで組織へ戻す。',
    titleJa: '上司の善意を、代替可能な配慮運用へ変える',
    openingFragmentJa:
      '休憩、仕事配分、同僚への説明、支援者連絡を直属上司が全部抱え、繁忙期には本人もチームも待つようになります。',
    primaryPositionId: 'manager_supervisor',
    phaseId: 'ongoing_work',
    risk: 'standard',
    partialPerspectiveJa:
      '上司の負担感は重要だが、理解不足又は本人への配慮量だけを原因にしない。判断の種類、決裁権、代替者、記録、業務量、本人の情報境界、同僚へ移った仕事はまだ分からない。',
    knowledgeLayers: [
      layer(
        'respondent_data',
        ['person_employment'],
        '本人から見た確認待ち、対応の揺れ、評価不安を、上司との相性だけへ圧縮せず保持する。',
      ),
      layer(
        'supporter_data',
        ['supporter_toku18', 'supporter_nanbyo'],
        '支援者連絡と職場調整を、上司への助言量ではなく役割・代替・負担の候補として読む。',
      ),
      layer(
        'external_evidence',
        ['document_japanese_domestic', 'document_overseas'],
        '配慮運用と管理職支援の選択肢を背景として使い、特定体制の効果又は法的十分性を確定しない。',
      ),
      layer(
        'implementation_actor_conditions',
        ['workplace_company', 'historical_abc_b', 'historical_abc_c', 'bounded_outcome_revision'],
        '本人、上司、人事、同僚、支援者の判断・実装・代替・負担・結果更新を分ける。',
      ),
    ],
    hypotheses: [
      {
        hypothesisId: 'M14-H1',
        kind: 'primary',
        statementJa:
          '配慮に伴う反復判断が正式業務にならず、直属上司一人の記憶・裁量・時間へ集中している。',
        wouldReviseJa:
          '判断を標準化し代替者を置いても、本人・上司・同僚の待ち時間と負担が変わらない。',
      },
      {
        hypothesisId: 'M14-H2',
        kind: 'alternative',
        statementJa:
          '役割表はあっても、調整業務に使う時間・要員が配分されず、通常業務との競合が放置されている。',
        wouldReviseJa: '調整時間と減らす仕事を決裁しても、運用の属人性が残らない。',
      },
      {
        hypothesisId: 'M14-H3',
        kind: 'counter',
        statementJa:
          '配慮固有の問題より、部署全体の優先順位・引継ぎ・管理幅の不備が中心で、一般の業務改善を先にすべきである。',
        wouldReviseJa: '一般運用を整えても、本人が選ぶ情報・仕事条件の決定だけが止まる。',
      },
    ],
    discriminatingQuestionJa:
      '上司が毎回行う判断を一つ選ぶと、誰が代われて、そのために誰のどの仕事を減らす必要がありますか。',
    branches: [
      {
        branchId: 'M14-B1',
        conditionJa: '反復判断が上司の頭の中にあり、代替者と記録がない。',
        nextMoveJa:
          '本人が共有を選んだ仕事条件だけを、判断基準、主担当、代替者、記録場所、確認日に分ける。',
        guideUnitId: 'GUIDE-04',
        readinessSystemId: 'WDG2-01',
      },
      {
        branchId: 'M14-B2',
        conditionJa: '担当は決まっているが、調整時間と人員がない。',
        nextMoveJa: '調整を勤務内の正式業務として計上し、同時に減らす仕事又は追加資源を決裁する。',
        guideUnitId: 'GUIDE-02',
        readinessSystemId: 'WDG2-08',
      },
      {
        branchId: 'M14-B3',
        conditionJa: '部署全体の変更・引継ぎ不全が同様に起きている。',
        nextMoveJa:
          '個人情報を広げず、部署共通の優先順位、変更通知、引継ぎを先に直し、残る個別条件だけを再確認する。',
        guideUnitId: 'GUIDE-05',
        readinessSystemId: 'WDG2-03',
      },
    ],
    personControlJa:
      '本人は共有範囲、確認方法、同席者、個別運用又は共通運用、保留・撤回を選べる。上司負担の解消を理由に本人情報を広げない。',
    authorityBoundaryJa:
      '人事・部門責任者が役割と資源を、現場管理者が日常運用を、本人が情報と参加方法を決める。支援者は業務命令や人員決裁を代行しない。',
    stopConditionsJa:
      '本人への不利益・報復、同僚又は上司の無償過重負担、目的外の健康情報共有、重大な安全判断の属人化があれば通常運用試行を止める。',
    outcomeRevisionJa:
      '対応件数でなく、待ち時間、実装の一貫性、本人・上司・同僚・支援者の負担、品質、不利益、無変化・悪化を分けて人間が見直す。',
    claimCeiling: 'product_development_hypothesis',
  }),
  brief({
    briefId: 'CC2-MIG-15',
    gapId: 'MIGRATION-sensory-office',
    portfolioRole: 'current_portfolio_migration',
    legacyEntries: [
      {
        caseId: 'sensory-office',
        labelJa: '職場にいるだけで消耗する',
        disposition: 'deep_rebuild',
      },
    ],
    currentQuestionJa: '集中力を上げるため、静かな場所などを個別に用意すればよいか。',
    migrationDeltaJa:
      '感覚特性や集中力を本人の固定属性にせず、音・光・移動・割込み、作業種類、時間帯、品質、回復、利用による孤立を組み合わせて確かめる。設備提供だけで終わらず、共通アクセスと本人が選ぶ限定試行を分ける。',
    titleJa: '環境刺激と仕事品質を、場所・時間・参加でほどく',
    openingFragmentJa:
      '仕事は分かるのに、午後になると電話音、人の出入り、急な声かけが重なり、確認作業のミスと疲れが増えます。',
    primaryPositionId: 'person_current_worker',
    phaseId: 'ongoing_work',
    risk: 'standard',
    partialPerspectiveJa:
      '本人の感覚経験は重要だが、診断名又は感覚過敏を確定しない。刺激の種類、作業との接触、時間、回復、情報欠落、品質・安全、場所変更による参加機会はまだ分からない。',
    knowledgeLayers: [
      layer(
        'respondent_data',
        ['person_nanbyo', 'person_employment'],
        '本人側の疲労・集中・環境・時間・仕事の接触を、集中力という単一尺度へ圧縮せず保持する。',
      ),
      layer(
        'supporter_data',
        ['supporter_toku18', 'supporter_nanbyo'],
        '環境調整と本人の説明支援を、固定メニューではなく条件識別の候補として使う。',
      ),
      layer(
        'external_evidence',
        [
          'document_japanese_domestic',
          'document_overseas',
          'document_translated_cross_jurisdiction',
        ],
        '共通アクセスと環境選択肢を背景として使い、個人適合又は効果を確定しない。',
      ),
      layer(
        'implementation_actor_conditions',
        ['workplace_company', 'historical_abc_b', 'bounded_outcome_revision'],
        '設備・場所・工程の決裁、品質・安全、本人選択、チーム参加、負担と結果更新を分ける。',
      ),
    ],
    hypotheses: [
      {
        hypothesisId: 'M15-H1',
        kind: 'primary',
        statementJa:
          '特定の刺激と集中作業が重なることで、作業理解とは別に品質と回復が悪化している。',
        wouldReviseJa: '刺激と作業の接触を変えても品質・疲労・翌日の回復が変わらない。',
      },
      {
        hypothesisId: 'M15-H2',
        kind: 'alternative',
        statementJa:
          '環境刺激より、割込み後の再開地点、期限、完了条件が残らず手戻りを増やしている。',
        wouldReviseJa: '再開手順と完了条件を明確にしても、特定環境でのみ困難が再現する。',
      },
      {
        hypothesisId: 'M15-H3',
        kind: 'counter',
        statementJa:
          '静かな別室は仕事品質を守っても、連携・学習・所属を狭め、本人が望む参加を損なう可能性がある。',
        wouldReviseJa: '本人が限定利用を望み、必要な連携と機会を保てる。',
      },
    ],
    discriminatingQuestionJa:
      'どの刺激が、どの作業・時間帯で品質又は回復を変え、環境を変えたとき何の参加機会が失われますか。',
    branches: [
      {
        branchId: 'M15-B1',
        conditionJa: '刺激と特定作業の接触が再現する。',
        nextMoveJa:
          '本人が選ぶ一作業・一時間帯だけ環境を変え、品質、疲労、参加、翌日への影響を確認する。',
        guideUnitId: 'GUIDE-02',
        readinessSystemId: 'WDG2-05',
      },
      {
        branchId: 'M15-B2',
        conditionJa: '割込み後の情報欠落と再開困難が中心である。',
        nextMoveJa: '場所を固定する前に、保存点、再開手順、完了条件を共通工程として試す。',
        guideUnitId: 'GUIDE-05',
        readinessSystemId: 'WDG2-03',
      },
      {
        branchId: 'M15-B3',
        conditionJa: '環境変更が本人を隔離し、情報・評価・学習機会を減らす。',
        nextMoveJa:
          '利用を止め、本人が必要な参加場面と共有範囲を選び直し、共通アクセス側を再設計する。',
        guideUnitId: 'GUIDE-01',
        readinessSystemId: 'WDG2-02',
      },
    ],
    personControlJa:
      '本人は使う環境、時間、作業、説明表現、利用しない選択、途中撤回を決められる。診断名の開示を設備利用の条件にしない。',
    authorityBoundaryJa:
      '本人が参加と情報を、職場が設備・工程・品質・安全を決める。医療・支援側の見解は候補であり、職務適性又は配置を確定しない。',
    stopConditionsJa:
      '利用が本人の特定・孤立・評価低下を生む、安全条件が不明、健康悪化、本人が望まない継続観察があれば試行を止める。',
    outcomeRevisionJa:
      '利用有無でなく、品質、疲労、回復、情報到達、参加、本人・同僚負担、不利益、無変化・悪化・混合で仮説を更新する。',
    claimCeiling: 'product_development_hypothesis',
  }),
  brief({
    briefId: 'CC2-MIG-16',
    gapId: 'MIGRATION-trial-to-employment',
    portfolioRole: 'current_portfolio_migration',
    legacyEntries: [
      {
        caseId: 'trial-to-employment',
        labelJa: '実習ではできたのに続かない',
        disposition: 'carry_forward_canonical',
      },
    ],
    currentQuestionJa: '実習ではできたのに、なぜ採用後に同じようにできないのか。',
    migrationDeltaJa:
      '実習結果を本人能力の証明又は反証にせず、作業量、指示粒度、確認先、支援頻度、評価場面、雇用後の役割を成功条件として記録し、本人が選ぶ情報だけを次の局面へ引き継ぐ。',
    titleJa: '実習の成功条件を、採用後の仕事へ引き継ぐ',
    openingFragmentJa:
      '実習中は安定していたのに、採用後は仕事量と指示方法が変わり、「前はできたのに」と言われています。',
    primaryPositionId: 'person_jobseeker',
    phaseId: 'transition_ojt',
    risk: 'standard',
    partialPerspectiveJa:
      '実習と採用後の成績は部分観察であり、能力・適性を確定しない。作業構成、支援、評価責任、契約上の役割、本人の希望、成功条件の持続可能性はまだ分からない。',
    knowledgeLayers: [
      layer(
        'respondent_data',
        ['person_employment'],
        '実習・採用・配置での本人の仕事接触、参加、説明負担を、就職成立だけへ圧縮せず保持する。',
      ),
      layer(
        'supporter_data',
        ['supporter_toku18'],
        '実習時の支援と移管を、支援者依存の再現ではなく条件継承の候補として使う。',
      ),
      layer(
        'external_evidence',
        ['document_japanese_domestic', 'document_overseas'],
        '移行・職務・教育設計の選択肢を背景として使い、採用適性又は定着効果を確定しない。',
      ),
      layer(
        'implementation_actor_conditions',
        ['workplace_company', 'historical_abc_a', 'historical_abc_b', 'bounded_outcome_revision'],
        '実習担当、採用担当、配属先、OJT、本人、支援者の条件引継ぎと結果更新を分ける。',
      ),
    ],
    hypotheses: [
      {
        hypothesisId: 'M16-H1',
        kind: 'primary',
        statementJa:
          '実習中の作業量・指示・確認先・支援頻度が成功条件として残らず、採用後に一括して失われた。',
        wouldReviseJa: '条件を同程度に再現しても、仕事品質と参加が戻らない。',
      },
      {
        hypothesisId: 'M16-H2',
        kind: 'alternative',
        statementJa:
          '採用後は役割・品質・判断範囲が実習と異なるのに、同じ仕事として評価されている。',
        wouldReviseJa: '役割差と評価差を明示しても、つまずきの位置が変わらない。',
      },
      {
        hypothesisId: 'M16-H3',
        kind: 'counter',
        statementJa:
          '実習条件の再現を本人は望まず、別の役割、支援、就労経路又は保留を選び直す方が妥当である。',
        wouldReviseJa: '本人が採用後の仕事を望み、引き継ぎたい具体条件を選ぶ。',
      },
    ],
    discriminatingQuestionJa:
      '実習から採用後へ変わった条件を一つずつ比べると、本人が引き継ぎたい成功条件と、職場が新たに求める役割は何ですか。',
    branches: [
      {
        branchId: 'M16-B1',
        conditionJa: '成功条件が記録・継承されていない。',
        nextMoveJa:
          '本人が選ぶ範囲で、作業量、指示、確認先、支援頻度、評価を条件引継ぎシートへ戻す。',
        guideUnitId: 'GUIDE-05',
        readinessSystemId: 'WDG2-06',
      },
      {
        branchId: 'M16-B2',
        conditionJa: '採用後の役割・判断・品質が実習と実質的に異なる。',
        nextMoveJa: '新しい仕事を定型・例外・判断へ分け、練習と本番評価、OJT担当時間を再設計する。',
        guideUnitId: 'GUIDE-02',
        readinessSystemId: 'WDG2-03',
      },
      {
        branchId: 'M16-B3',
        conditionJa: '本人が条件再現又は現在の経路を望まない。',
        nextMoveJa:
          '採用維持を唯一の成功にせず、役割変更、別支援、保留、別経路を本人が比較できる状態へ戻す。',
        guideUnitId: 'GUIDE-01',
        readinessSystemId: 'WDG2-09',
      },
    ],
    personControlJa:
      '本人は引き継ぐ条件・情報・同席者、現在の役割を続けるか、別経路へ戻るかを選べる。実習成功を同意なき採用後義務にしない。',
    authorityBoundaryJa:
      '採用・配置・品質は職場権限者、情報と選択は本人、支援者は条件翻訳と移管を担う。実習評価だけで適性又は雇用継続を確定しない。',
    stopConditionsJa:
      '無償又は長期の選別、本人同意のない情報継承、訓練失敗の即時雇用判断、安全条件不明、戻る選択の剥奪では移行を止める。',
    outcomeRevisionJa:
      '採用成立だけでなく、条件維持、仕事品質、健康・生活、再説明、本人・OJT・支援者負担、無変化・悪化・再選択を分けて見直す。',
    claimCeiling: 'product_development_hypothesis',
  }),
  brief({
    briefId: 'CC2-MIG-17',
    gapId: 'MIGRATION-worker-employer-conflict',
    portfolioRole: 'current_portfolio_migration',
    legacyEntries: [
      {
        caseId: 'worker-employer-conflict',
        labelJa: '本人希望と職場都合がぶつかる',
        disposition: 'carry_forward_canonical',
      },
    ],
    currentQuestionJa: '本人の在宅希望と企業の出社要請のどちらを優先すべきか。',
    migrationDeltaJa:
      '支援者が双方の主張を仲裁して結論を所有せず、本人の目的、企業が出社で満たしたい機能、通勤・環境・教育・連携・評価を分解する。試行可能な組合せと、契約・報復・安全など通常調整で扱えない高損失境界を分ける。',
    titleJa: '本人希望と職場制約を、権限のある選択肢へ分解する',
    openingFragmentJa:
      '本人は在宅を望み、企業は教育と連携のため出社を求め、支援者だけが答えを決めるよう求められています。',
    primaryPositionId: 'employment_supporter',
    phaseId: 'ongoing_work',
    risk: 'high_loss',
    partialPerspectiveJa:
      '本人希望と企業運用はどちらも部分視点であり、正当性又は妥協点を先に決めない。目的、必須業務、変更権限、契約、情報境界、報復懸念、代替案と負担はまだ分からない。',
    knowledgeLayers: [
      layer(
        'respondent_data',
        ['person_nanbyo', 'person_employment'],
        '本人の通勤・健康・参加・働き方の希望を、協調性又は就労意欲へ圧縮せず保持する。',
      ),
      layer(
        'supporter_data',
        ['supporter_toku18', 'supporter_nanbyo'],
        '双方の翻訳と選択肢形成を、支援者による代理決定にならない候補として使う。',
      ),
      layer(
        'external_evidence',
        ['document_japanese_domestic', 'document_overseas'],
        '勤務形態・参加・支援の選択肢を背景として使い、現在法又は個人への権利判断を確定しない。',
      ),
      layer(
        'implementation_actor_conditions',
        ['workplace_company', 'historical_abc_b', 'historical_abc_c', 'bounded_outcome_revision'],
        '本人、企業決裁者、現場、支援者の選択・権限・試行・負担・高損失停止を分ける。',
      ),
    ],
    hypotheses: [
      {
        hypothesisId: 'M17-H1',
        kind: 'primary',
        statementJa:
          '在宅と出社の主張の下にある通勤回復、教育、連携、集中作業が分解されず、二択になっている。',
        wouldReviseJa: '目的と仕事を分けても、両立する権限内の組合せがない。',
      },
      {
        hypothesisId: 'M17-H2',
        kind: 'alternative',
        statementJa:
          '選択肢はあるが、契約・評価・チーム運用を更新する決裁者が対話に参加せず、支援者へ責任が移っている。',
        wouldReviseJa: '決裁者が参加し条件を更新しても、本人の目的と職場要件が接続しない。',
      },
      {
        hypothesisId: 'M17-H3',
        kind: 'counter',
        statementJa:
          '報復、差別、契約上の高損失又は安全懸念があり、通常の共同試行より独立した専門判断経路を先にすべきである。',
        wouldReviseJa: '高損失懸念がなく、本人が可逆的な仕事条件の比較を望む。',
      },
    ],
    discriminatingQuestionJa:
      '本人と企業が守りたいものを、通勤・教育・連携・集中・評価へ分けると、誰の権限で何を小さく試せて、何は試行してはいけませんか。',
    branches: [
      {
        branchId: 'M17-B1',
        conditionJa: '目的別に仕事を分けると可逆的な組合せがある。',
        nextMoveJa:
          '本人が望む範囲で、出社目的、在宅作業、通勤後の回復、確認日を限定した組合せを決裁者が承認する。',
        guideUnitId: 'GUIDE-04',
        readinessSystemId: 'WDG2-06',
      },
      {
        branchId: 'M17-B2',
        conditionJa: '決裁者不在又は支援者が業務・契約判断を背負っている。',
        nextMoveJa:
          '支援者は結論を保留し、決定事項、決裁者、本人の選択、未解決、高損失経路を同じ表へ戻す。',
        guideUnitId: 'GUIDE-05',
        readinessSystemId: 'WDG2-01',
      },
      {
        branchId: 'M17-B3',
        conditionJa: '報復・差別・契約・安全上の高損失懸念がある。',
        nextMoveJa:
          '通常の妥協試行を止め、本人が選ぶ独立相談へ限定してつなぎ、仕事改善と権利・安全判断を分ける。',
        guideUnitId: 'GUIDE-01',
        readinessSystemId: 'WDG2-01',
      },
    ],
    personControlJa:
      '本人は望む働き方、共有理由、試す条件、支援者の役割、保留・拒否・独立相談を選べる。支援利用を企業案への同意にしない。',
    authorityBoundaryJa:
      '本人が目標と情報を、企業の権限者が契約・勤務・評価を、支援者が翻訳と選択肢形成を担う。支援者又はAIは紛争・法的結論を決めない。',
    stopConditionsJa:
      '報復、差別、退職強要、同意なき情報共有、一方的契約変更、重大な健康・安全懸念、支援者への代理決定強要では通常試行を止める。',
    outcomeRevisionJa:
      '合意成立だけでなく、本人の選択、実装・未実装、仕事・健康・参加、契約・評価、不利益、各者負担、撤回・再選択を分けて人間が見直す。',
    claimCeiling: 'product_development_hypothesis',
  }),
  brief({
    briefId: 'CC2-MIG-18',
    gapId: 'MIGRATION-policy-implementation-gap',
    portfolioRole: 'current_portfolio_migration',
    legacyEntries: [
      {
        caseId: 'policy-implementation-gap',
        labelJa: '制度説明が現場に届かない',
        disposition: 'deep_rebuild',
      },
    ],
    currentQuestionJa: '制度をより分かりやすく説明すれば、企業や支援現場は動くのか。',
    migrationDeltaJa:
      '制度理解を成果にせず、施策が変えたい判断、現場で確認する仕事条件、決裁・実装者、必要資源、未使用理由、仕事・本人・負担の結果へつなぐ。件数又は満足度から効果を推定せず、制度設計と現場実装のどちらを直すかを識別する。',
    titleJa: '制度の言葉を、現場の判断・実装・見直しへつなぐ',
    openingFragmentJa:
      '施策資料と説明会は整っていますが、企業相談は手続きで止まり、現場管理者が何を変えるか残りません。',
    primaryPositionId: 'administration_training',
    phaseId: 'system_design',
    risk: 'standard',
    partialPerspectiveJa:
      '参加数や相談件数は利用の一部であり、理解・使用・実装・結果又は効果を確定しない。施策目的、対象判断、権限、資源、現場負担、制度外の障壁はまだ分からない。',
    knowledgeLayers: [
      layer(
        'respondent_data',
        ['person_nanbyo', 'person_employment'],
        '制度利用者・非利用者の仕事・健康・参加の多様性を、施策対象者像へ圧縮せず保持する。',
      ),
      layer(
        'supporter_data',
        ['supporter_toku18', 'supporter_nanbyo'],
        '制度と職場条件の翻訳、未使用、実装障壁を支援実践の部分視点として使う。',
      ),
      layer(
        'external_evidence',
        ['document_japanese_domestic', 'document_overseas'],
        '制度・サービス・実装の比較材料を背景として使い、現在法、移植可能性又は効果を確定しない。',
      ),
      layer(
        'implementation_actor_conditions',
        [
          'workplace_company',
          'historical_abc_c',
          'workshop_analyst_lens_1',
          'bounded_outcome_revision',
        ],
        '行政、研修、企業決裁、現場実装、本人、支援者の使用・未使用・負担・結果更新を分ける。',
      ),
    ],
    hypotheses: [
      {
        hypothesisId: 'M18-H1',
        kind: 'primary',
        statementJa:
          '施策目的が、現場で識別する相談場面と仕事条件へ翻訳されず、手続き知識で止まっている。',
        wouldReviseJa: '判断課題と現場道具が明確でも、使用・実装が進まない。',
      },
      {
        hypothesisId: 'M18-H2',
        kind: 'alternative',
        statementJa:
          '現場は理解しているが、時間、要員、決裁、相談先がなく、未使用が理解不足として誤読されている。',
        wouldReviseJa: '資源と権限を置いても、現場が制度目的を仕事条件へ変換できない。',
      },
      {
        hypothesisId: 'M18-H3',
        kind: 'counter',
        statementJa:
          '現場改善ではなく制度の対象・要件・申請負担自体が障壁で、教材改善では解けない。',
        wouldReviseJa: '制度条件は利用可能で、現場の判断・実装連鎖だけが欠けている。',
      },
    ],
    discriminatingQuestionJa:
      'この施策は誰のどの判断を変え、その人が明日確認する仕事条件と、使えなかったとき制度側へ返す理由は何ですか。',
    branches: [
      {
        branchId: 'M18-B1',
        conditionJa: '施策目的と現場の判断課題が接続していない。',
        nextMoveJa:
          '一つの人工相談で、制度目的、確認する仕事条件、渡す決裁者、実装期限を中間教材にする。',
        guideUnitId: 'GUIDE-05',
        readinessSystemId: 'WDG2-07',
      },
      {
        branchId: 'M18-B2',
        conditionJa: '理解はあるが権限・要員・時間がない。',
        nextMoveJa:
          '追加説明を保留し、実装担当、減らす仕事、資源、未使用理由の返却先を制度・組織側で決める。',
        guideUnitId: 'GUIDE-04',
        readinessSystemId: 'WDG2-01',
      },
      {
        branchId: 'M18-B3',
        conditionJa: '制度要件又は利用負担自体が現場利用を阻む。',
        nextMoveJa:
          '利用件数を個人努力へ帰属せず、未使用・中断理由と負担を制度改訂候補として人間のレビューへ戻す。',
        guideUnitId: 'GUIDE-03',
        readinessSystemId: 'WDG2-10',
      },
    ],
    personControlJa:
      '本人又は現場は制度利用、非利用、匿名の意見、追跡拒否を選べる。個人情報提供を制度改善参加の条件にしない。',
    authorityBoundaryJa:
      '行政が施策、組織権限者が資源、現場が実装、本人が参加と情報を決める。研修者・支援者・AIは制度解釈、効果又は個人適合を最終決定しない。',
    stopConditionsJa:
      '現在法の断定、同意なき事例利用、利用件数からの効果主張、権限外実装、個人監視、報告負担増加では実装・追跡を止める。',
    outcomeRevisionJa:
      '受講・理解・使用・未使用・実装を分け、仕事・本人・組織負担、不変・悪化・中断、制度側の変更を人間がレビューする。',
    claimCeiling: 'product_development_hypothesis',
  }),
  brief({
    briefId: 'CC2-MIG-19',
    gapId: 'MIGRATION-resource-network',
    portfolioRole: 'current_portfolio_migration',
    legacyEntries: [
      {
        caseId: 'resource-network',
        labelJa: '地域資源がつながらない',
        disposition: 'deep_rebuild',
      },
    ],
    currentQuestionJa: '地域の相談窓口や連携会議を増やせば、支援は職場まで届くのか。',
    migrationDeltaJa:
      '資源数や情報共有量を連携とみなさず、本人・企業それぞれの入口、同意、翻訳責任、決定者、実装者、返却先、重複説明を一本の経路として設計する。つながない選択と、危機・報復時の独立経路を保持する。',
    titleJa: '地域資源を、本人統制のある翻訳・実装経路へ変える',
    openingFragmentJa:
      '本人は医療・生活側、企業は雇用側へ相談していますが、同じ仕事場面へ戻す責任者がおらず、説明だけが繰り返されます。',
    primaryPositionId: 'administration_training',
    phaseId: 'system_design',
    risk: 'high_loss',
    partialPerspectiveJa:
      '窓口数、会議数、紹介数は部分観察であり、連携の質又は本人利益を確定しない。本人の目的・同意、非連携選択、翻訳者、決裁者、危機、情報拡散、各機関負担はまだ分からない。',
    knowledgeLayers: [
      layer(
        'respondent_data',
        ['person_nanbyo', 'person_employment'],
        '本人から見た相談・非相談、説明負担、健康・生活・仕事の接触を、支援利用件数へ圧縮せず保持する。',
      ),
      layer(
        'supporter_data',
        ['supporter_toku18', 'supporter_nanbyo'],
        '機関連携と切断、翻訳役、支援者負担を、紹介先の多さではない候補として使う。',
      ),
      layer(
        'external_evidence',
        ['document_japanese_domestic', 'document_overseas'],
        '地域・分野横断連携の選択肢を背景として使い、制度の現行性又は移植可能性を確定しない。',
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
        '本人、企業、医療・生活・就労支援、行政の入口・同意・翻訳・決裁・実装・返却を分ける。',
      ),
    ],
    hypotheses: [
      {
        hypothesisId: 'M19-H1',
        kind: 'primary',
        statementJa:
          '各機関は相談を受けているが、限定情報を具体的仕事条件へ翻訳し、職場決裁へ渡す所有者がいない。',
        wouldReviseJa: '翻訳責任者と決裁経路を置いても、本人・企業の必要な判断が進まない。',
      },
      {
        hypothesisId: 'M19-H2',
        kind: 'alternative',
        statementJa:
          '連携不足より、重複聴取・再共有・会議参加の負担が本人と支援者へ集中し、経路から離脱している。',
        wouldReviseJa: '説明と会議を減らし本人統制を強めても、接続が進まない。',
      },
      {
        hypothesisId: 'M19-H3',
        kind: 'counter',
        statementJa:
          '本人は機関連携を望まず、一般の職場改善又は各領域内の支援を別々に進める方が妥当である。',
        wouldReviseJa: '本人が目的・受領者・範囲を限定した接続を望む。',
      },
    ],
    discriminatingQuestionJa:
      '本人が今進めたい一つの判断は何で、誰がどの限定情報を仕事条件へ翻訳し、誰が決め、何を本人へ返しますか。',
    branches: [
      {
        branchId: 'M19-B1',
        conditionJa: '本人が限定連携を望み、翻訳・決裁・返却責任が空いている。',
        nextMoveJa:
          '一つの仕事場面だけで、入口、翻訳者、決裁者、実装者、確認日、本人への返却を一本化する。',
        guideUnitId: 'GUIDE-05',
        readinessSystemId: 'WDG2-07',
      },
      {
        branchId: 'M19-B2',
        conditionJa: '重複説明・再共有・会議が本人又は支援者の負担になっている。',
        nextMoveJa:
          '本人確認済みの最小共有を再利用し、参加者と会議を減らし、訂正・撤回・再共有拒否を経路に入れる。',
        guideUnitId: 'GUIDE-01',
        readinessSystemId: 'WDG2-02',
      },
      {
        branchId: 'M19-B3',
        conditionJa: '本人が連携を望まない、又は危機・報復・高損失懸念がある。',
        nextMoveJa:
          '通常連携を止め、非連携の一般改善又は本人が選ぶ独立経路へ限定し、情報を広げない。',
        guideUnitId: 'GUIDE-04',
        readinessSystemId: 'WDG2-01',
      },
    ],
    personControlJa:
      '本人は相談入口、目的、受領者、共有範囲、連携しない選択、訂正・撤回、会議不参加、返却方法を選べる。',
    authorityBoundaryJa:
      '各機関は役割内の判断だけを担い、職場権限者が仕事実装、本人が情報と目標を決める。連携会議又はAIは診断・就業可否・雇用判断を統合決定しない。',
    stopConditionsJa:
      '同意なき共有、目的外利用、重複聴取、危機の通常処理、支援利用を協力義務にする、責任者不在の会議継続、本人不在の雇用判断では停止する。',
    outcomeRevisionJa:
      '紹介・会議数でなく、到達時間、実装・未実装、説明・情報負担、仕事・健康・生活、不利益、離脱、無変化・悪化で経路仮説を更新する。',
    claimCeiling: 'product_development_hypothesis',
  }),
  brief({
    briefId: 'CC2-MIG-20',
    gapId: 'MIGRATION-placement-fit',
    portfolioRole: 'current_portfolio_migration',
    legacyEntries: [
      {
        caseId: 'placement-fit',
        labelJa: '配置先が合わない',
        disposition: 'deep_rebuild',
      },
    ],
    currentQuestionJa: 'この人に向いている職種又は配置先をどう見つければよいか。',
    migrationDeltaJa:
      '職種名と本人特性の対応表を作らず、具体的タスク、割込み、時間、対人・感覚負荷、判断、品質、評価、変更可能点を比較する。本人の目標と情報統制を先にし、実習は適性判定ではなく条件仮説を識別する可逆的観察として扱う。',
    titleJa: '職種適性を、具体的な仕事条件と変更可能性へ開く',
    openingFragmentJa:
      '「事務が向く」と言われましたが、候補職場は電話と来客の割込みが多く、入力中心の仕事とは条件が違います。',
    primaryPositionId: 'employment_supporter',
    phaseId: 'recruitment',
    risk: 'high_loss',
    partialPerspectiveJa:
      '過去の得意不得意、診断、職種名、実習成績は部分観察であり、適性を確定しない。本人の目標、具体的職務、変更可能性、評価、契約、安全、別経路はまだ分からない。',
    knowledgeLayers: [
      layer(
        'respondent_data',
        ['person_employment'],
        '本人の仕事経験、希望、働きやすい条件、評価経験を、職種ラベル又は能力一覧へ圧縮せず保持する。',
      ),
      layer(
        'supporter_data',
        ['supporter_toku18', 'supporter_nanbyo'],
        '職務分析、実習、選択支援を、支援者による適職判定にならない候補として使う。',
      ),
      layer(
        'external_evidence',
        ['document_japanese_domestic', 'document_overseas'],
        '職業探索と仕事設計の選択肢を背景として使い、個人適合・効果・現在の制度利用可否を確定しない。',
      ),
      layer(
        'implementation_actor_conditions',
        ['workplace_company', 'historical_abc_a', 'historical_abc_b', 'bounded_outcome_revision'],
        '本人、紹介・支援、採用、現場、評価者の条件提示・選択・試行・判断・結果更新を分ける。',
      ),
    ],
    hypotheses: [
      {
        hypothesisId: 'M20-H1',
        kind: 'primary',
        statementJa:
          '職種名が粗く、電話・割込み・締切・判断・環境・評価の比率が候補間で比較されていない。',
        wouldReviseJa: '仕事条件を分解しても候補間の判断差が生まれない。',
      },
      {
        hypothesisId: 'M20-H2',
        kind: 'alternative',
        statementJa:
          '現在の職務要求より、採用・配属後に変更できる条件と支援移管が示されず、過度に固定的な適合判断になっている。',
        wouldReviseJa: '変更可能性と移管条件が明確でも、本人が望む選択肢が成立しない。',
      },
      {
        hypothesisId: 'M20-H3',
        kind: 'counter',
        statementJa: '安全、契約又は不利益の境界が不明で、試行を適性検査として進めるべきでない。',
        wouldReviseJa: '高損失境界が整理され、本人が限定した条件比較を望む。',
      },
    ],
    discriminatingQuestionJa:
      '候補職場の一日をタスク・割込み・時間・判断・評価へ分けると、本人が望む条件と、職場が変更できる条件はどこで重なりますか。',
    branches: [
      {
        branchId: 'M20-B1',
        conditionJa: '職種名しかなく具体的仕事条件が比較できない。',
        nextMoveJa:
          '候補をタスク、割込み、時間、対人・感覚、判断、品質へ分け、本人が重要な三条件だけ比較する。',
        guideUnitId: 'GUIDE-05',
        readinessSystemId: 'WDG2-03',
      },
      {
        branchId: 'M20-B2',
        conditionJa: '条件仮説を可逆的に確かめる機会と引継ぎが必要である。',
        nextMoveJa:
          '本人同意の人工説明又は限定実習で一条件だけ確かめ、成功・不成功を能力でなく条件として次局面へ戻す。',
        guideUnitId: 'GUIDE-04',
        readinessSystemId: 'WDG2-06',
      },
      {
        branchId: 'M20-B3',
        conditionJa: '本人が現在候補を望まない、又は高損失境界が未整理である。',
        nextMoveJa: '適合判定を保留し、別候補、情報追加、独立相談、応募しない選択を本人へ戻す。',
        guideUnitId: 'GUIDE-01',
        readinessSystemId: 'WDG2-09',
      },
    ],
    personControlJa:
      '本人は重視する条件、伝える情報、実習・応募・保留・拒否、支援者の関与、別候補への再選択を決められる。',
    authorityBoundaryJa:
      '本人が目標と応募を、企業が職務・採用・配置を、支援者が条件比較を担う。支援者・診断・AIは適職又は採否を最終決定しない。',
    stopConditionsJa:
      '診断別適職化、同意なき情報共有、無償の長期選別、安全条件不明、実習失敗の即時排除、本人が望まない応募継続では停止する。',
    outcomeRevisionJa:
      '採用だけでなく、条件理解、選択、仕事品質、健康・生活、説明負担、職場変更、撤回・再選択、無変化・悪化を分けて仮説を更新する。',
    claimCeiling: 'product_development_hypothesis',
  }),
  brief({
    briefId: 'CC2-MIG-21',
    gapId: 'MIGRATION-small-company-support',
    portfolioRole: 'current_portfolio_migration',
    legacyEntries: [
      {
        caseId: 'small-company-support',
        labelJa: '中小企業が支援を使えない',
        disposition: 'deep_rebuild',
      },
    ],
    currentQuestionJa: '中小企業には、どの支援制度や資料を案内すればよいか。',
    migrationDeltaJa:
      '制度一覧を渡す支援から、忙しい職場が今週できる一つの確認、単一入口、必要時間、外部の共有資源、減らす仕事、次の決裁へ変える。企業規模を能力不足とみなさず、利用負担と実装余力を支援設計側の条件として扱う。',
    titleJa: '小規模職場の実行余力から、支援の入口を設計する',
    openingFragmentJa:
      '制度資料は届いていますが、管理職が面談時間を取れず、支援を使う前の「最初の15分」で止まっています。',
    primaryPositionId: 'administration_training',
    phaseId: 'system_design',
    risk: 'standard',
    partialPerspectiveJa:
      '企業規模、制度利用、担当者の多忙は部分観察であり、支援能力を確定しない。緊急性、権限、要員、申請負担、外部資源、本人の希望、減らせる仕事はまだ分からない。',
    knowledgeLayers: [
      layer(
        'respondent_data',
        ['person_employment'],
        '本人から見た相談到達、職場の反応、待ち時間を、企業規模だけへ圧縮せず保持する。',
      ),
      layer(
        'supporter_data',
        ['supporter_toku18', 'supporter_nanbyo'],
        '企業支援の入口、翻訳、伴走負担を、制度案内量ではない部分視点として使う。',
      ),
      layer(
        'external_evidence',
        ['document_japanese_domestic', 'document_overseas'],
        '小規模組織向け支援と共有資源の選択肢を背景として使い、利用可能性又は効果を確定しない。',
      ),
      layer(
        'implementation_actor_conditions',
        [
          'workplace_company',
          'historical_abc_c',
          'workshop_analyst_lens_1',
          'bounded_outcome_revision',
        ],
        '企業決裁、現場時間、外部支援、本人参加、申請・実装負担、結果更新を分ける。',
      ),
    ],
    hypotheses: [
      {
        hypothesisId: 'M21-H1',
        kind: 'primary',
        statementJa:
          '支援の入口が資料探索、複数窓口、長い面談を前提にし、現場の最初の行動へ翻訳されていない。',
        wouldReviseJa: '単一入口と短い確認を用意しても利用・実装が進まない。',
      },
      {
        hypothesisId: 'M21-H2',
        kind: 'alternative',
        statementJa:
          '入口は分かるが、代替要員・調整時間・専門機能がなく、支援利用自体が新たな過重負担になる。',
        wouldReviseJa: '共有資源と業務削減を置いても、必要な判断が進まない。',
      },
      {
        hypothesisId: 'M21-H3',
        kind: 'counter',
        statementJa:
          '簡易化してよい問題ではなく、安全・報復・雇用又は専門判断の高損失経路を先に要する。',
        wouldReviseJa: '高損失懸念がなく、組織内の小さな確認から始められる。',
      },
    ],
    discriminatingQuestionJa:
      '今週15分で確認できる一つの仕事条件は何で、その次の判断を誰が持ち、足りない時間・人員をどこから補いますか。',
    branches: [
      {
        branchId: 'M21-B1',
        conditionJa: '制度情報はあるが、最初の確認と相談先が多すぎる。',
        nextMoveJa:
          '単一入口と一つの仕事条件チェックだけを渡し、次に必要な決裁へ支援側が案内する。',
        guideUnitId: 'GUIDE-05',
        readinessSystemId: 'WDG2-01',
      },
      {
        branchId: 'M21-B2',
        conditionJa: '実装時間・代替要員・専門機能がない。',
        nextMoveJa:
          '共有できる外部機能、正式な調整時間、減らす仕事を決め、制度利用の事務負担も資源として計上する。',
        guideUnitId: 'GUIDE-02',
        readinessSystemId: 'WDG2-08',
      },
      {
        branchId: 'M21-B3',
        conditionJa: '高損失境界又は専門判断が必要である。',
        nextMoveJa:
          '簡易チェックを止め、本人が選ぶ独立経路へつなぎ、現場に最終判断を背負わせない。',
        guideUnitId: 'GUIDE-04',
        readinessSystemId: 'WDG2-07',
      },
    ],
    personControlJa:
      '本人は相談、共有範囲、外部支援の参加、保留・拒否を選べる。企業の余力不足を理由に本人へ説明・調整責任を移さない。',
    authorityBoundaryJa:
      '企業権限者が仕事変更、支援側が入口と専門機能、行政が制度・資源、本人が参加と情報を決める。資料又はAIは最終判断をしない。',
    stopConditionsJa:
      '高損失懸念の簡易処理、本人への事務負担転嫁、無償の管理職・同僚負担、現在制度の断定、同意なき外部接続では停止する。',
    outcomeRevisionJa:
      '資料配布数でなく、到達時間、実装・未実装、仕事・本人・管理者負担、外部資源、無変化・悪化・中断を分けて入口仮説を見直す。',
    claimCeiling: 'product_development_hypothesis',
  }),
  brief({
    briefId: 'CC2-MIG-22',
    gapId: 'MIGRATION-mental-health-diversity-gap',
    portfolioRole: 'current_portfolio_migration',
    legacyEntries: [
      {
        caseId: 'mental-health-diversity-gap',
        labelJa: 'メンタルヘルス研修と分断する',
        disposition: 'deep_rebuild',
      },
    ],
    currentQuestionJa: 'メンタルヘルス、障害者雇用、ダイバーシティの研修は統合すべきか。',
    migrationDeltaJa:
      '対象者カテゴリーを混ぜず、仕事量、時間、情報、相談、評価、役割という共通仕事システムを共有する一方、本人同意、制度、健康・安全、支援資源の異なる経路を明示する。研修統合を正解にせず、現場判断の統合と専門境界の保持を両立させる。',
    titleJa: 'テーマ別研修を、共通仕事システムと異なる専門経路へ組み直す',
    openingFragmentJa:
      '同じ管理職が仕事量、相談、開示、評価を調整していますが、研修はテーマ別で、共通運用と異なる境界が見えません。',
    primaryPositionId: 'administration_training',
    phaseId: 'system_design',
    risk: 'standard',
    partialPerspectiveJa:
      '研修テーマと相談カテゴリーは部分的な分類であり、人又は対応を同質化しない。共通する仕事条件、異なる同意・制度・危機・専門経路、受講者の権限と実装余力はまだ分からない。',
    knowledgeLayers: [
      layer(
        'respondent_data',
        ['person_nanbyo', 'person_employment'],
        '健康・障害・生活・仕事・参加の多様な接触を、単一のダイバーシティ対象像へ圧縮せず保持する。',
      ),
      layer(
        'supporter_data',
        ['supporter_toku18', 'supporter_nanbyo'],
        '共通の仕事条件と異なる専門支援を、カテゴリー別正解集にならない候補として使う。',
      ),
      layer(
        'external_evidence',
        [
          'document_japanese_domestic',
          'document_overseas',
          'document_translated_cross_jurisdiction',
        ],
        '研修・組織設計・情報統制の選択肢を背景として使い、現在法、個人適合又は標準効果を確定しない。',
      ),
      layer(
        'implementation_actor_conditions',
        [
          'workplace_company',
          'historical_abc_c',
          'workshop_analyst_lens_1',
          'bounded_outcome_revision',
        ],
        '主催者、管理職、人事、専門職、本人の共通運用・異なる権限・使用・負担・結果更新を分ける。',
      ),
    ],
    hypotheses: [
      {
        hypothesisId: 'M22-H1',
        kind: 'primary',
        statementJa:
          'テーマ別研修が、同じ管理職が扱う仕事量・相談・情報・評価を別運用にし、現場の判断負担を増やしている。',
        wouldReviseJa: '共通仕事システムを置いても、現場判断と負担が変わらない。',
      },
      {
        hypothesisId: 'M22-H2',
        kind: 'alternative',
        statementJa:
          '共通化が進みすぎ、本人同意、制度、危機、専門支援の違いが一般的な職場改善へ吸収されている。',
        wouldReviseJa: '異なる境界と経路を明示しても、必要な専門判断が失われる。',
      },
      {
        hypothesisId: 'M22-H3',
        kind: 'counter',
        statementJa:
          '研修再編より、権限・人員・相談経路の欠如が中心で、組織基盤の決裁を先にすべきである。',
        wouldReviseJa: '基盤はあるが、受講者が共通場面と異なる境界を識別できない。',
      },
    ],
    discriminatingQuestionJa:
      '一つの職場場面で共通に確認する仕事条件と、本人同意・制度・危機・専門支援として分けて渡す判断は何ですか。',
    branches: [
      {
        branchId: 'M22-B1',
        conditionJa: '同じ現場判断がテーマ別に分断されている。',
        nextMoveJa:
          '人工事例一つで仕事量、時間、情報、相談、評価、役割を共通軸にし、明日使う一問を作る。',
        guideUnitId: 'GUIDE-05',
        readinessSystemId: 'WDG2-03',
      },
      {
        branchId: 'M22-B2',
        conditionJa: '共通化が本人同意・制度・危機・専門経路の違いを消す。',
        nextMoveJa:
          '共通仕事システムから情報統制と高損失経路を分け、受講者の権限外判断を明示する。',
        guideUnitId: 'GUIDE-01',
        readinessSystemId: 'WDG2-02',
      },
      {
        branchId: 'M22-B3',
        conditionJa: '知識より権限・要員・相談経路がない。',
        nextMoveJa:
          '研修追加を保留し、決裁者、相談入口、実装時間、専門経路を組織準備性として先に整える。',
        guideUnitId: 'GUIDE-04',
        readinessSystemId: 'WDG2-01',
      },
    ],
    personControlJa:
      '本人はテーマ分類に回収されず、情報、相談経路、参加、保留・拒否を選べる。実ケースを研修に使う場合は目的・匿名化・撤回を本人が決める。',
    authorityBoundaryJa:
      '主催者が研修、組織権限者が仕事基盤、専門職が役割内判断、本人が情報と選択を担う。研修・AIは診断、危機、個人適合、効果を確定しない。',
    stopConditionsJa:
      '対象者の同質化、診断別固定対応、同意なき実ケース利用、危機の一般研修処理、現在法又は効果の断定、権限外実装では停止する。',
    outcomeRevisionJa:
      '満足度でなく、共通問いの使用・未使用、専門経路への適切な切分け、仕事実装、本人・管理者負担、不変・悪化・中断を分けて見直す。',
    claimCeiling: 'product_development_hypothesis',
  }),
];

export const NBL_CONSULTATION_CASE_V2_FINAL_MIGRATION_ALIASES: MigrationAlias[] = [
  {
    targetBriefId: 'CC2-MIG-11',
    legacyEntry: {
      caseId: 'change-info',
      labelJa: '急な予定変更が続く',
      disposition: 'merge_as_entry_alias',
    },
    currentQuestionJa: '急な予定変更が苦手な人には、どのような配慮を用意すればよいか。',
    migrationDeltaJa:
      '変更耐性を本人へ求める前に、変更点、理由、期限、完了条件、確認先、元の仕事と評価を更新する責任を職場へ戻す。既存の優先順位・変更管理事例と次の意思決定が同じため、相談表現を可視入口として統合する。',
    mergeRefutationJa:
      '中心が緊急・安全上の変更、勤務・契約変更、感覚・移動上の独立障壁、又は変更に伴う報復・雇用不利益である場合は専用の高損失経路へ分け直す。',
  },
  {
    targetBriefId: 'CC2-MIG-11',
    legacyEntry: {
      caseId: 'chat-tone-misread',
      labelJa: 'チャットの意図が読めない',
      disposition: 'merge_as_entry_alias',
    },
    currentQuestionJa: 'チャットが苦手な人には、口頭で説明すればよいか。',
    migrationDeltaJa:
      '媒体又は読解力の問題へ直行せず、依頼者が期限、優先度、完成形、変更理由、確認先を決めて残す仕事へ変える。既存の優先順位・変更管理事例と権限・期限・評価の更新判断が同じため、媒体別の可視入口として統合する。',
    mergeRefutationJa:
      '中心が読み上げ・視覚・聴覚など独立した情報アクセス、ハラスメント、私的通信監視、又は本人が選ぶ表現方法の情報統制である場合は共通アクセス又は高損失経路へ分け直す。',
  },
  {
    targetBriefId: 'CC2-PROD-05',
    legacyEntry: {
      caseId: 'job-carving-value',
      labelJa: '職務切り出しが雑用になる',
      disposition: 'merge_as_entry_alias',
    },
    currentQuestionJa: 'できる仕事だけを切り出せば、安定して働き続けられるか。',
    migrationDeltaJa:
      '作業可能性だけで職務を固定せず、チームへの価値、本人の役割、評価、学習、所得、機会、再選択を分ける。既存の役割・評価・成長機会事例が同じ雇用の質の判断を含むため、企業側の職務設計入口として統合する。',
    mergeRefutationJa:
      '中心が採用前の職務創出、最低限の安全・品質、報酬・契約の高損失争点、又は本人が望まない職務変更である場合は採用・安全・独立判断経路へ分け直す。',
  },
];
