import { type KeyboardEvent, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { NBL_CONSULTATION_CASE_V2_READER_PRODUCTION } from '@/lib/fchma/core/nblConsultationCaseV2ReaderProduction';
import styles from './ConsultationCaseV2ReaderProduction.module.css';

type ViewId = 'overview' | 'cases' | 'guides' | 'slice' | 'learning' | 'review';

type ConsultationCaseV2ReaderProductionProps = {
  embedded?: boolean;
  surface?: 'reader' | 'internal_review';
  initialView?: ViewId;
};

const hypothesisLabels = {
  primary: '可能性 A',
  alternative: '可能性 B',
  counter: '逆の可能性',
} as const;

const productLabels = {
  consultation_case: '相談事例',
  work_design_guide: '仕事設計ガイド',
  toolkit: 'ツールキット',
  virtual_news: 'バーチャル・ニュース',
} as const;

const depthLabels = {
  D0: 'まず30〜90秒',
  D1: '次の問いまで',
  D2: '実務で使う',
  D3: '根拠と限界まで',
} as const;

export default function ConsultationCaseV2ReaderProduction({
  embedded = false,
  surface = 'reader',
  initialView,
}: ConsultationCaseV2ReaderProductionProps) {
  const model = NBL_CONSULTATION_CASE_V2_READER_PRODUCTION;
  const isInternalReview = surface === 'internal_review';
  const [view, setView] = useState<ViewId>(
    initialView ?? (isInternalReview ? 'review' : 'overview'),
  );
  const [selectedCaseId, setSelectedCaseId] = useState(model.cases[0].caseId);
  const [selectedGuideId, setSelectedGuideId] = useState(model.guides[0].systemId);
  const [caseQuery, setCaseQuery] = useState('');
  const [caseReader, setCaseReader] = useState('all');
  const [casePhase, setCasePhase] = useState('all');
  const caseReaders = useMemo(
    () => [...new Set(model.cases.map((item) => item.readerJa))],
    [model.cases],
  );
  const casePhases = useMemo(
    () => [...new Set(model.cases.map((item) => item.phaseJa))],
    [model.cases],
  );
  const visibleCases = useMemo(() => {
    const normalizedQuery = caseQuery.normalize('NFKC').toLowerCase().trim();

    return model.cases.filter((item) => {
      if (caseReader !== 'all' && item.readerJa !== caseReader) return false;
      if (casePhase !== 'all' && item.phaseJa !== casePhase) return false;
      if (!normalizedQuery) return true;

      return [
        item.titleJa,
        item.openingJa,
        item.readerJa,
        item.phaseJa,
        ...item.legacyEntries.map((entry) => entry.labelJa),
      ]
        .join(' ')
        .normalize('NFKC')
        .toLowerCase()
        .includes(normalizedQuery);
    });
  }, [casePhase, caseQuery, caseReader, model.cases]);
  const selectedCase = useMemo(
    () =>
      visibleCases.find((item) => item.caseId === selectedCaseId) ??
      visibleCases[0] ??
      model.cases[0],
    [model.cases, selectedCaseId, visibleCases],
  );
  const selectedGuide = useMemo(
    () => model.guides.find((item) => item.systemId === selectedGuideId) ?? model.guides[0],
    [model.guides, selectedGuideId],
  );
  const guideLayerEntries = Object.entries(model.guideReaderLayers) as Array<
    [
      keyof typeof model.guideReaderLayers,
      (typeof model.guideReaderLayers)[keyof typeof model.guideReaderLayers],
    ]
  >;
  const migratedCases = model.cases.filter((item) => item.legacyEntries.length > 0);
  const migratedLegacyEntryCount = migratedCases.reduce(
    (count, item) => count + item.legacyEntries.length,
    0,
  );
  const visibleAliasEntryCount = migratedCases
    .flatMap((item) => item.legacyEntries)
    .filter((item) => item.disposition === 'merge_as_entry_alias').length;
  const caseReviewDecisions = model.integratedReviewDecisions.filter(
    (item) => item.product === 'consultation_case_v2',
  );
  const guideReviewDecisions = model.integratedReviewDecisions.filter(
    (item) => item.product === 'work_design_guide_v2',
  );
  const availableViews: ViewId[] = isInternalReview
    ? ['cases', 'guides', 'learning', 'review']
    : ['overview', 'cases', 'guides', 'slice'];

  useEffect(() => {
    if (isInternalReview) return;

    const openAnchoredView = () => {
      if (window.location.hash === '#product-job-slice') setView('slice');
    };

    openAnchoredView();
    window.addEventListener('hashchange', openAnchoredView);
    return () => window.removeEventListener('hashchange', openAnchoredView);
  }, [isInternalReview]);

  const handleViewTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, tabView: ViewId) => {
    const currentIndex = availableViews.indexOf(tabView);
    let nextIndex = currentIndex;

    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % availableViews.length;
    else if (event.key === 'ArrowLeft')
      nextIndex = (currentIndex - 1 + availableViews.length) % availableViews.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = availableViews.length - 1;
    else return;

    event.preventDefault();
    const nextView = availableViews[nextIndex];
    setView(nextView);
    document.getElementById(`view-tab-${nextView}`)?.focus();
  };

  const openGuide = (systemId: string) => {
    setSelectedGuideId(systemId);
    setView('guides');
  };

  const openCase = (caseId: string) => {
    setCaseQuery('');
    setCaseReader('all');
    setCasePhase('all');
    setSelectedCaseId(caseId);
    setView('cases');
  };

  const migrationRouteLabel = (route: (typeof model.cases)[number]['migrationRoute']) => {
    if (route === 'new_canonical') return '現行版から再設計';
    if (route === 'existing_canonical_alias') return '現行入口を引き継ぐ事例';
    return '新しい相談事例';
  };

  const legacyDispositionLabel = (
    disposition: (typeof model.cases)[number]['legacyEntries'][number]['disposition'],
  ) => {
    if (disposition === 'carry_forward_canonical') return '引き継いだ入口';
    if (disposition === 'deep_rebuild') return '深く再設計した入口';
    return '同じ判断へ案内する入口';
  };

  const Root = embedded ? 'section' : 'main';

  return (
    <Root className={styles.root} data-embedded={embedded ? 'true' : undefined}>
      {!embedded ? (
        <header className={styles.hero}>
          <div className={styles.topline}>
            <span>
              {isInternalReview
                ? 'Falcon Lab · accepted Founder review'
                : 'Next Being Lab · Axiom Development preview'}
            </span>
            <Link href="/internal/consultation-case-v2-product-codesign">
              {isInternalReview ? '制作・監査画面へ戻る' : '制作・監査画面へ'}
            </Link>
          </div>
          <p className={styles.kicker}>
            {isInternalReview
              ? 'SIX-DECISION REVIEW · FOUNDER PROCEEDED'
              : 'CONSULTATION CASE 2.0 · PUBLIC-CANDIDATE PREVIEW'}
          </p>
          <h1>相談事例2.0 × 仕事設計ガイド2.0</h1>
          <p className={styles.lead}>{model.readerPromiseJa}</p>
          <div className={styles.boundary}>{model.productBoundaryJa}</div>
        </header>
      ) : null}

      <nav
        className={styles.viewTabs}
        aria-label="相談事例2.0の表示を選ぶ"
        data-items="4"
        role="tablist"
      >
        {!isInternalReview ? (
          <button
            aria-controls="view-panel-overview"
            aria-selected={view === 'overview'}
            id="view-tab-overview"
            onKeyDown={(event) => handleViewTabKeyDown(event, 'overview')}
            onClick={() => setView('overview')}
            role="tab"
            tabIndex={view === 'overview' ? 0 : -1}
            type="button"
          >
            <span>00</span>
            <strong>はじめに</strong>
            <small>二つの入口を選ぶ</small>
          </button>
        ) : null}
        <button
          aria-controls="view-panel-cases"
          aria-selected={view === 'cases'}
          id="view-tab-cases"
          onClick={() => setView('cases')}
          onKeyDown={(event) => handleViewTabKeyDown(event, 'cases')}
          role="tab"
          tabIndex={view === 'cases' ? 0 : -1}
          type="button"
        >
          <span>01</span>
          <strong>相談から探す</strong>
          <small>{model.cases.length}の相談事例</small>
        </button>
        <button
          aria-controls="view-panel-guides"
          aria-selected={view === 'guides'}
          id="view-tab-guides"
          onClick={() => setView('guides')}
          onKeyDown={(event) => handleViewTabKeyDown(event, 'guides')}
          role="tab"
          tabIndex={view === 'guides' ? 0 : -1}
          type="button"
        >
          <span>02</span>
          <strong>準備から整える</strong>
          <small>仕事設計ガイド</small>
        </button>
        {!isInternalReview ? (
          <button
            aria-controls="product-job-slice"
            aria-selected={view === 'slice'}
            id="view-tab-slice"
            onClick={() => setView('slice')}
            onKeyDown={(event) => handleViewTabKeyDown(event, 'slice')}
            role="tab"
            tabIndex={view === 'slice' ? 0 : -1}
            type="button"
          >
            <span>03</span>
            <strong>4つの実装</strong>
            <small>一つの専門コアから</small>
          </button>
        ) : null}
        {isInternalReview ? (
          <button
            aria-controls="view-panel-learning"
            aria-selected={view === 'learning'}
            id="view-tab-learning"
            onClick={() => setView('learning')}
            onKeyDown={(event) => handleViewTabKeyDown(event, 'learning')}
            role="tab"
            tabIndex={view === 'learning' ? 0 : -1}
            type="button"
          >
            <span>03</span>
            <strong>体系学習候補</strong>
            <small>一テーマだけ</small>
          </button>
        ) : null}
        {isInternalReview ? (
          <button
            aria-controls="view-panel-review"
            aria-selected={view === 'review'}
            id="view-tab-review"
            onClick={() => setView('review')}
            onKeyDown={(event) => handleViewTabKeyDown(event, 'review')}
            role="tab"
            tabIndex={view === 'review' ? 0 : -1}
            type="button"
          >
            <span>04</span>
            <strong>承認済み6判断</strong>
            <small>Founder review</small>
          </button>
        ) : null}
      </nav>

      <div className={styles.readerActions}>
        <button onClick={() => window.print()} type="button">
          現在の表示を印刷
        </button>
        <span>選択中の事例またはガイドと、開いている詳細を印刷します。</span>
      </div>

      {view === 'overview' ? (
        <section
          aria-labelledby="view-tab-overview"
          className={styles.readerOverview}
          id="view-panel-overview"
          role="tabpanel"
        >
          <header>
            <span>CHOOSE WHERE TO START</span>
            <h2>いまの相談からでも、相談が起きる前の準備からでも。</h2>
            <p>
              病名や本人の「準備性」だけに答えを求めず、相談の言葉と、職場・支援側で整える仕組みを行き来して考えます。
            </p>
          </header>
          <div className={styles.readerEntranceGrid}>
            <button onClick={() => setView('cases')} type="button">
              <small>入口 1 · すでに困りごとがある</small>
              <strong>いまの相談から探す</strong>
              <p>
                相談する立場、仕事の局面、復職・通勤・評価などの言葉から近い事例を探し、決めつけずに次の一問と異なる次手を確認します。
              </p>
              <span>{model.cases.length}の架空の開発事例を見る</span>
            </button>
            <button onClick={() => setView('guides')} type="button">
              <small>入口 2 · 相談が起きる前から整える</small>
              <strong>職場・支援側の準備から整える</strong>
              <p>
                相談受付、情報の扱い、仕事の設計、連携、負担、公平な機会、振り返りを、担当・運用・成果物のある仕組みとして点検します。
              </p>
              <span>10の準備システムを見る</span>
            </button>
          </div>
          <section className={styles.readerBridge}>
            <div>
              <span>CASE ↔ WORK DESIGN</span>
              <h3>個別事例と基本インフラを、片方だけで終わらせない。</h3>
            </div>
            <p>
              各相談事例から、先に点検する準備システムへ移れます。各準備システムからも、どの相談でどう起動するかを確かめられます。ガイドは組織を採点せず、次に整える一つを選ぶために使います。
            </p>
          </section>
          <aside className={styles.readerUseBoundary}>
            <strong>この段階でできること／できないこと</strong>
            <p>
              相談の見方と職場・支援側の準備を検討する開発候補です。実在する個人への回答、診断、法的判断、配慮や雇用の最終判断、効果が確認された方法の提示には使えません。現行公開版もまだ置き換えません。
            </p>
            <details className={styles.evidenceBoundary}>
              <summary>根拠の読み方と、最新性の限界</summary>
              <p>{model.evidenceBoundaryJa}</p>
              <p>{model.currentnessBoundaryJa}</p>
            </details>
          </aside>
        </section>
      ) : null}

      {view === 'cases' ? (
        <section
          aria-labelledby="view-tab-cases"
          className={styles.workspace}
          id="view-panel-cases"
          role="tabpanel"
        >
          <aside className={styles.caseRail} aria-label="相談事例を選ぶ">
            <div className={styles.caseRailIntro}>
              <span>{model.cases.length} CONSULTATION CASES</span>
              <p>{model.portfolioStatusJa}</p>
            </div>
            <div className={styles.caseFilters}>
              <label>
                <span>相談語から探す</span>
                <input
                  onChange={(event) => setCaseQuery(event.target.value)}
                  placeholder="例：復職、通勤、評価"
                  type="search"
                  value={caseQuery}
                />
              </label>
              <label>
                <span>相談する立場</span>
                <select onChange={(event) => setCaseReader(event.target.value)} value={caseReader}>
                  <option value="all">すべて</option>
                  {caseReaders.map((reader) => (
                    <option key={reader} value={reader}>
                      {reader}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span>仕事の局面</span>
                <select onChange={(event) => setCasePhase(event.target.value)} value={casePhase}>
                  <option value="all">すべて</option>
                  {casePhases.map((phase) => (
                    <option key={phase} value={phase}>
                      {phase}
                    </option>
                  ))}
                </select>
              </label>
              <small aria-live="polite">{visibleCases.length}件を表示</small>
            </div>
            {visibleCases.map((item) => (
              <button
                aria-pressed={item.caseId === selectedCase.caseId}
                data-risk={item.risk}
                key={item.caseId}
                onClick={() => setSelectedCaseId(item.caseId)}
                type="button"
              >
                <small>
                  {String(model.cases.indexOf(item) + 1).padStart(2, '0')} ·{' '}
                  {migrationRouteLabel(item.migrationRoute)} · {item.readerJa}
                </small>
                <strong>{item.titleJa}</strong>
                <span>{item.phaseJa}</span>
              </button>
            ))}
            {visibleCases.length === 0 ? (
              <div className={styles.caseEmpty}>
                <strong>該当する事例がありません。</strong>
                <button
                  onClick={() => {
                    setCaseQuery('');
                    setCaseReader('all');
                    setCasePhase('all');
                  }}
                  type="button"
                >
                  条件をクリア
                </button>
              </div>
            ) : null}
          </aside>

          {visibleCases.length > 0 ? (
            <article className={styles.casePage} key={selectedCase.caseId}>
              <header className={styles.caseHeader}>
                <div>
                  <span>
                    {migrationRouteLabel(selectedCase.migrationRoute)} · {selectedCase.readerJa} ·{' '}
                    {selectedCase.phaseJa}
                  </span>
                  <h2>{selectedCase.titleJa}</h2>
                </div>
                {selectedCase.risk === 'high_loss' ? <b>先に止める境界あり</b> : null}
              </header>

              <section className={styles.opening}>
                <span>こんな相談です</span>
                <blockquote>「{selectedCase.openingJa}」</blockquote>
              </section>

              <section className={styles.notConclude}>
                <span>この言葉だけでは決めない</span>
                <p>{selectedCase.doNotConcludeJa}</p>
              </section>

              {selectedCase.legacyEntries.length > 0 ? (
                <section className={styles.migrationDelta}>
                  <div className={styles.sectionHeading}>
                    <span>CURRENT → 2.0</span>
                    <h3>現行入口を失わず、次の判断を変える。</h3>
                  </div>
                  <div>
                    <article>
                      <span>現行版が置いていた問い</span>
                      <p>{selectedCase.currentQuestionJa}</p>
                    </article>
                    <article>
                      <span>2.0で変えたこと</span>
                      <p>{selectedCase.migrationDeltaJa}</p>
                    </article>
                    {selectedCase.migrationRoute === 'new_canonical'
                      ? selectedCase.aliasResolutions.map((alias) => (
                          <article key={alias.legacyEntry.caseId}>
                            <span>追加統合入口：{alias.legacyEntry.labelJa}</span>
                            <p>{alias.migrationDeltaJa}</p>
                            <small>分け直す条件：{alias.mergeRefutationJa}</small>
                          </article>
                        ))
                      : null}
                  </div>
                  <footer>
                    <strong>残す相談入口</strong>
                    {selectedCase.legacyEntries.map((entry) => (
                      <small key={entry.caseId}>
                        {entry.labelJa} · {legacyDispositionLabel(entry.disposition)}
                      </small>
                    ))}
                    {selectedCase.mergeRefutationJa ? (
                      <p>統合を取り消す条件：{selectedCase.mergeRefutationJa}</p>
                    ) : null}
                  </footer>
                </section>
              ) : null}

              <section className={styles.infrastructureLinks}>
                <div className={styles.sectionHeading}>
                  <span>この相談を、本人の準備性だけの問題にしない</span>
                  <h3>先に点検する職場・支援側の準備システム</h3>
                </div>
                <div>
                  {selectedCase.infrastructureSystemIds.map((systemId) => {
                    const system = model.guides.find((item) => item.systemId === systemId);
                    if (!system) return null;
                    return (
                      <button key={systemId} onClick={() => openGuide(systemId)} type="button">
                        <small>{model.guideReaderLayers[system.layerId].labelJa}</small>
                        <strong>{system.readerTitleJa}</strong>
                      </button>
                    );
                  })}
                </div>
              </section>

              <section className={styles.possibilities}>
                <div className={styles.sectionHeading}>
                  <span>1 · 見方をひろげる</span>
                  <h3>少なくとも三つの可能性を残す。</h3>
                </div>
                <div className={styles.possibilityGrid}>
                  {selectedCase.possibilities.map((item) => (
                    <article data-kind={item.kind} key={item.hypothesisId}>
                      <span>{hypothesisLabels[item.kind]}</span>
                      <p>{item.statementJa}</p>
                      <small>こうなら見直す：{item.wouldReviseJa}</small>
                    </article>
                  ))}
                </div>
              </section>

              <section className={styles.question}>
                <span>2 · 次の判断を変える一問</span>
                <h3>{selectedCase.turningQuestionJa}</h3>
                <p>全部を聞くのではなく、この答えで次の手が分かれる一点から確かめます。</p>
              </section>

              <section className={styles.branchSection}>
                <div className={styles.sectionHeading}>
                  <span>3 · 答えによって次の手を分ける</span>
                  <h3>似て見える相談でも、同じ対応にはしない。</h3>
                </div>
                <div className={styles.branchGrid}>
                  {selectedCase.branches.map((branch, index) => (
                    <article key={branch.branchId}>
                      <span>分岐 {index + 1}</span>
                      <h4>{branch.conditionJa}</h4>
                      <p>{branch.nextMoveJa}</p>
                      <button onClick={() => openGuide(branch.guideSystemId)} type="button">
                        {branch.guideTitleJa}を見る
                      </button>
                    </article>
                  ))}
                </div>
              </section>

              <section className={styles.governance}>
                <div className={styles.sectionHeading}>
                  <span>4 · 実装する前と、結果が返った後</span>
                  <h3>選択・権限・停止・見直しを、提案の外へ追い出さない。</h3>
                </div>
                <div className={styles.governanceGrid}>
                  <article>
                    <span>本人が選べること</span>
                    <p>{selectedCase.personControlJa}</p>
                  </article>
                  <article>
                    <span>誰が何を決めるか</span>
                    <p>{selectedCase.authorityBoundaryJa}</p>
                  </article>
                  <article data-kind="stop">
                    <span>ここでは小さな試行を止める</span>
                    <p>{selectedCase.stopConditionsJa}</p>
                  </article>
                  <article data-kind="revise">
                    <span>結果で見立てを変える</span>
                    <p>{selectedCase.outcomeRevisionJa}</p>
                  </article>
                </div>
              </section>

              <details className={styles.evidenceBoundary}>
                <summary>この事例の根拠と更新範囲</summary>
                <p>{model.evidenceBoundaryJa}</p>
                <div>
                  {selectedCase.knowledgeBasis.map((item) => (
                    <article key={item.layerId}>
                      <span>{item.statusJa}</span>
                      <strong>{item.labelJa}</strong>
                      <p>{item.useJa}</p>
                    </article>
                  ))}
                </div>
                <small>
                  {selectedCase.sourceLensCount}の異なる情報レンズを参照。
                  {model.currentnessBoundaryJa}
                </small>
              </details>
            </article>
          ) : null}
        </section>
      ) : null}

      {view === 'guides' ? (
        <section
          aria-labelledby="view-tab-guides"
          className={styles.guideWorkspace}
          id="view-panel-guides"
          role="tabpanel"
        >
          <div className={styles.guideIntro}>
            <span>WORK DESIGN GUIDE 2.0</span>
            <h2>{model.guide.promiseJa}</h2>
            <p>{model.guide.scopeJa}</p>
            <aside className={styles.guideTaxonomy}>
              <strong>現在地から、次の改善へ</strong>
              <p>{model.guideReaderPurposeJa}</p>
              <ol className={styles.guideUseLoop}>
                {model.guideUseLoopJa.map((item, index) => (
                  <li key={item}>
                    <b>{index + 1}</b>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
              <p>{model.guideReaderClassificationJa}</p>
            </aside>
            <aside>
              <strong>現行ガイドからの改訂方針</strong>
              <p>{model.guide.currentGuideAuditJa}</p>
            </aside>
            <details className={styles.guideTechnicalRule}>
              <summary>専門構造と分類ルールを確認する</summary>
              <p>{model.guide.classificationAxisJa}</p>
              <p>{model.guide.crossCuttingRuleJa}</p>
            </details>
          </div>
          <div className={styles.guideLayerGroups} aria-label="設計ガイドを選ぶ">
            {guideLayerEntries.map(([layerId, readerLayer]) => (
              <section key={layerId}>
                <header>
                  <small>{readerLayer.number}</small>
                  <div>
                    <span className={styles.guideLayerVerb}>{readerLayer.actionJa}</span>
                    <strong>{readerLayer.labelJa}</strong>
                    <p>{readerLayer.questionJa}</p>
                    <small className={styles.guideExpertTerm}>
                      専門構造：{model.guideLayers[layerId].verbJa}／
                      {model.guideLayers[layerId].labelJa}
                    </small>
                  </div>
                </header>
                <div className={styles.guideTabs}>
                  {model.guides
                    .filter((guide) => guide.layerId === layerId)
                    .map((guide) => (
                      <button
                        aria-pressed={guide.systemId === selectedGuide.systemId}
                        key={guide.systemId}
                        onClick={() => setSelectedGuideId(guide.systemId)}
                        type="button"
                      >
                        <small>点検の一問</small>
                        <strong>{guide.readerTitleJa}</strong>
                        <span>{guide.readinessQuestionJa}</span>
                      </button>
                    ))}
                </div>
              </section>
            ))}
          </div>
          <article className={styles.guidePage} key={selectedGuide.systemId}>
            <header>
              <span>{model.guideReaderLayers[selectedGuide.layerId].labelJa}</span>
              <h2>{selectedGuide.readerTitleJa}</h2>
              <small className={styles.guideTechnicalName}>
                専門構造上の名称：{selectedGuide.titleJa}
              </small>
              <p>{selectedGuide.purposeJa}</p>
              <blockquote>{selectedGuide.readinessQuestionJa}</blockquote>
            </header>
            <div className={styles.guideCore}>
              <section className={styles.beforeCase}>
                <span>個別相談の前に整える</span>
                <ol>
                  {selectedGuide.installBeforeCaseJa.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </section>
              <section className={styles.operations}>
                <span>担当・運用・成果物</span>
                <dl>
                  <div>
                    <dt>担当</dt>
                    <dd>{selectedGuide.ownersJa.join(' ／ ')}</dd>
                  </div>
                  <div>
                    <dt>運用周期</dt>
                    <dd>{selectedGuide.operatingCadenceJa}</dd>
                  </div>
                  <div>
                    <dt>残すもの</dt>
                    <dd>{selectedGuide.artifactsJa.join(' ／ ')}</dd>
                  </div>
                </dl>
              </section>
              <section className={styles.readinessScale}>
                <span>準備性を、本人ではなくシステムに問う</span>
                <div>
                  <article data-level="absent">
                    <b>{model.guideMaturityLabelsJa.absent}</b>
                    <p>{selectedGuide.readinessLevelsJa.absent}</p>
                  </article>
                  <article data-level="fragile">
                    <b>{model.guideMaturityLabelsJa.fragile}</b>
                    <p>{selectedGuide.readinessLevelsJa.fragile}</p>
                  </article>
                  <article data-level="operating">
                    <b>{model.guideMaturityLabelsJa.operating}</b>
                    <p>{selectedGuide.readinessLevelsJa.operating}</p>
                  </article>
                </div>
              </section>
              <section>
                <span>事例が来たら起動する</span>
                <ul>
                  {selectedGuide.caseActivationJa.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
              <section data-kind="move">
                <span>個別化のために確かめる</span>
                <ul>
                  {selectedGuide.individualizationQuestionsJa.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
              <section data-kind="stop">
                <span>負担・公正の点検</span>
                <ul>
                  {selectedGuide.burdenAndEquityChecksJa.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <strong>停止・エスカレーション</strong>
                <p>{selectedGuide.stopAndEscalationJa}</p>
              </section>
              <section data-kind="revise">
                <span>実装後に戻す</span>
                <p>{selectedGuide.outcomeReviewJa}</p>
              </section>
              <section className={styles.currentGuideDelta}>
                <span>現行27フレームとの関係</span>
                <p>{selectedGuide.currentGuideDeltaJa}</p>
                {selectedGuide.currentGuideFrameIds.length ? (
                  <div>
                    {selectedGuide.currentGuideFrameIds.map((frameId) => {
                      const frame = model.guide.currentFrames.find(
                        (item) => item.frameId === frameId,
                      );
                      return (
                        <small key={frameId}>
                          {frameId} {frame?.titleJa}
                        </small>
                      );
                    })}
                  </div>
                ) : (
                  <small>現行27フレームの外にあったため新設</small>
                )}
              </section>
              <details className={styles.evidenceBoundary}>
                <summary>この仕組みの根拠と更新範囲</summary>
                <p>{model.evidenceBoundaryJa}</p>
                <small>
                  {selectedGuide.sourceLensRefs.length}の異なる情報レンズを参照。
                  {model.currentnessBoundaryJa}
                </small>
              </details>
            </div>
            <footer>
              <strong>この準備システムを起動する初期事例</strong>
              {selectedGuide.linkedCaseBriefIds.map((briefId, index) => {
                const linkedCase = model.cases.find((item) => item.sourceBriefId === briefId);
                if (!linkedCase) return null;
                return (
                  <button
                    key={briefId}
                    onClick={() => {
                      openCase(linkedCase.caseId);
                    }}
                    type="button"
                  >
                    {selectedGuide.caseTitlesJa[index]}
                  </button>
                );
              })}
              <small>{model.guide.claimCeilingJa}</small>
            </footer>
          </article>

          <section className={styles.protocolNote}>
            <span>CASE-LEVEL QUALITY CONTROLS</span>
            <h3>旧5単位はガイド本体ではなく、事例を扱うときの横断品質管理へ。</h3>
            <p>
              {model.caseProtocols.map((item) => item.titleJa).join(' ／ ')}
              。これらは各準備システムに埋め込み、抽象理念だけで完了させません。
            </p>
          </section>
        </section>
      ) : null}

      {!isInternalReview && view === 'slice' ? (
        <section
          aria-labelledby="view-tab-slice"
          className={styles.productJobSlice}
          id="product-job-slice"
          role="tabpanel"
        >
          <header>
            <span>一つの専門知識 · 四つの使い方</span>
            <h2>{model.productJobSlice.titleJa}</h2>
            <p>{model.productJobSlice.socialProblemJa}</p>
            <aside>
              <strong>四つをつなぐ共通の見方</strong>
              <p>{model.productJobSlice.canonicalMeaningJa}</p>
            </aside>
          </header>

          <section className={styles.currentFloor}>
            <div>
              <span>現行サイトから守ること</span>
              <h3>現行サイトを、開発の出発点ではなく下限にする。</h3>
            </div>
            <p>{model.productJobSlice.regressionGuard.decisionJa}</p>
            <ul>
              {model.productJobSlice.regressionGuard.failureConditionsJa.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <div className={styles.productProjectionGrid}>
            {model.productJobSlice.projections.map((projection, index) => (
              <article data-product={projection.productId} key={projection.productId}>
                <header>
                  <b>{String(index + 1).padStart(2, '0')}</b>
                  <div>
                    <span>{projection.output.eyebrowJa}</span>
                    <h3>{projection.labelJa}</h3>
                  </div>
                </header>
                <p className={styles.productJob}>{projection.productJobJa}</p>
                <section className={styles.projectionOutput}>
                  <strong>{projection.output.titleJa}</strong>
                  <p>{projection.output.leadJa}</p>
                  <ul>
                    {projection.output.contentBlocksJa.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <small>使う場面：{projection.output.useJa}</small>
                </section>
                <div className={styles.baselineAdvance}>
                  <section>
                    <span>現行から必ず残す</span>
                    <ul>
                      {projection.currentBaseline.map((item) => (
                        <li key={item.capabilityId}>{item.descriptionJa}</li>
                      ))}
                    </ul>
                  </section>
                  <section>
                    <span>2.0で加える</span>
                    <ul>
                      {projection.addedCapabilities.map((item) => (
                        <li key={item.capabilityId}>{item.descriptionJa}</li>
                      ))}
                    </ul>
                  </section>
                </div>
                <dl className={styles.jobContractSummary}>
                  <div>
                    <dt>認識をどう変えるか</dt>
                    <dd>{projection.contract.recognitionShiftJa}</dd>
                  </div>
                  <div>
                    <dt>読後の最小行動</dt>
                    <dd>{projection.contract.nextActionJa}</dd>
                  </div>
                  <div>
                    <dt>働いたと分かる兆候</dt>
                    <dd>{projection.contract.observableUseSignalJa}</dd>
                  </div>
                </dl>
                <footer>
                  <span>概要 → 根拠</span>
                  <p>{projection.contract.depthPromiseJa}</p>
                  <small>{projection.claimCeilingJa}</small>
                  <div>
                    {projection.output.handoffProductIds.map((productId) => (
                      <em key={productId}>{productLabels[productId]}へ戻る</em>
                    ))}
                  </div>
                </footer>
              </article>
            ))}
          </div>

          <section className={styles.depthPath}>
            <div>
              <span>PROGRESSIVE DISCLOSURE</span>
              <h3>内容を薄めず、読む深さだけを変える。</h3>
            </div>
            {model.productJobSlice.projections[0].depthContracts.map((depthItem) => (
              <article key={depthItem.depthId}>
                <b>{depthLabels[depthItem.depthId]}</b>
                <p>{depthItem.readerPromiseJa}</p>
              </article>
            ))}
          </section>

          <nav className={styles.sliceActions} aria-label="縦断テーマの各製品を開く">
            <button onClick={() => openCase('coworker-burden-redesign')} type="button">
              相談事例を開く
            </button>
            <button
              onClick={() => {
                setSelectedGuideId('WDG2-03');
                setView('guides');
              }}
              type="button"
            >
              仕事設計ガイドを開く
            </button>
            <Link href="/toolkit-studio">現行ツールキットを確認</Link>
            <Link href="/toolkit-studio/virtual-news/team-fairness-work-allocation-redesign">
              現行の架空記事を読む
            </Link>
            <Link href="/articles-social-questions">NBLレポートで背景を深める</Link>
          </nav>
        </section>
      ) : null}

      {isInternalReview && view === 'learning' ? (
        <section
          aria-labelledby="view-tab-learning"
          className={styles.learningPilot}
          id="view-panel-learning"
          role="tabpanel"
        >
          <header>
            <span>SYSTEMATIC LEARNING PILOT · INTERNAL CANDIDATE</span>
            <h2>{model.learningPilot.titleJa}</h2>
            <p>{model.learningPilot.subtitleJa}</p>
            <dl>
              <div>
                <dt>学習時間</dt>
                <dd>約{model.learningPilot.estimatedMinutes}分</dd>
              </div>
              <div>
                <dt>対象</dt>
                <dd>{model.learningPilot.audienceJa}</dd>
              </div>
              <div>
                <dt>位置づけ</dt>
                <dd>内部学習候補。第三の公開入口ではありません。</dd>
              </div>
            </dl>
          </header>

          <section className={styles.learningObjectives}>
            <div>
              <span>LEARNING OBJECTIVES</span>
              <h3>暗記ではなく、判断を変える仮説生成を学ぶ。</h3>
            </div>
            {model.learningPilot.learningObjectives.map((objective) => (
              <article key={objective.objectiveId}>
                <b>{objective.objectiveId.replace('LO-', '')}</b>
                <p>{objective.textJa}</p>
              </article>
            ))}
          </section>

          <section className={styles.prerequisitePanel}>
            <span>BEFORE YOU START</span>
            <h3>前提は三つ。病名別の正解表は使わない。</h3>
            <ul>
              {model.learningPilot.prerequisiteConceptsJa.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className={styles.learningFlow}>
            <header>
              <span>ONE REASONING LOOP</span>
              <h3>相談語から結果の見直しまで、一本の経路にする。</h3>
            </header>
            <div>
              {model.learningPilot.conceptMap.nodes.map((node, index) => (
                <article key={node.nodeId}>
                  <b>{String(index + 1).padStart(2, '0')}</b>
                  <strong>{node.labelJa}</strong>
                  {model.learningPilot.conceptMap.edges[index] ? (
                    <small>{model.learningPilot.conceptMap.edges[index][2]}</small>
                  ) : null}
                </article>
              ))}
            </div>
          </section>

          <nav className={styles.learningProductLinks} aria-label="同じテーマの四つの実装へ戻る">
            {model.learningPilot.linkedProducts.map((product) => (
              <Link href={product.href} key={product.productId}>
                <strong>{product.labelJa}</strong>
                <span>{product.useJa}</span>
              </Link>
            ))}
          </nav>

          <section className={styles.learningCases}>
            <header>
              <span>THREE ARTIFICIAL CASES</span>
              <h3>同じ「仕事が移った」でも、次手は同じではない。</h3>
            </header>
            {model.learningPilot.trainingCases.map((item, index) => (
              <article key={item.caseId}>
                <header>
                  <b>{String(index + 1).padStart(2, '0')}</b>
                  <div>
                    <span>架空の学習事例</span>
                    <h4>{item.titleJa}</h4>
                  </div>
                </header>
                <p>{item.situationJa}</p>
                <section>
                  <strong>固定する事実</strong>
                  <ul>
                    {item.fixedFactsJa.map((fact) => (
                      <li key={fact}>{fact}</li>
                    ))}
                  </ul>
                </section>
                <aside>
                  <strong>閉じやすい記述</strong>
                  <p>{item.temptingClosureJa}</p>
                </aside>
                <div className={styles.learningCaseGrid}>
                  <section>
                    <strong>競合する可能性</strong>
                    <ol>
                      {item.pluralReadingsJa.map((reading) => (
                        <li key={reading}>{reading}</li>
                      ))}
                    </ol>
                  </section>
                  <section>
                    <strong>答えで次手が変わる一問</strong>
                    <p>{item.discriminatingQuestionJa}</p>
                    <strong>答えで分かれる次手</strong>
                    <ul>
                      {item.decisionRoutesJa.map((route) => (
                        <li key={route}>{route}</li>
                      ))}
                    </ul>
                  </section>
                </div>
                <footer>
                  <p>
                    <strong>権限：</strong>
                    {item.authorityBoundaryJa}
                  </p>
                  <p>
                    <strong>停止：</strong>
                    {item.stopConditionJa}
                  </p>
                  <p>
                    <strong>見直し：</strong>
                    {item.revisionPromptJa}
                  </p>
                </footer>
              </article>
            ))}
          </section>

          <section className={styles.counterexampleGrid}>
            <header>
              <span>COUNTEREXAMPLES</span>
              <h3>「つやのある誤答」を、仕事設計の問いへ戻す。</h3>
            </header>
            {model.learningPilot.counterexamples.map((item) => (
              <article key={item.counterexampleId}>
                <span>{item.counterexampleId}</span>
                <strong>早い閉じ方</strong>
                <p>{item.badMoveJa}</p>
                <strong>なぜ危険か</strong>
                <p>{item.whyItFailsJa}</p>
                <strong>戻す一問</strong>
                <p>{item.betterQuestionJa}</p>
              </article>
            ))}
          </section>

          <section className={styles.learningExercises}>
            <header>
              <span>PRACTICE</span>
              <h3>説明を聞いて終わらず、三つの作業で使う。</h3>
            </header>
            {model.learningPilot.exercises.map((exercise, index) => (
              <article key={exercise.exerciseId}>
                <b>{String(index + 1).padStart(2, '0')}</b>
                <div>
                  <h4>{exercise.titleJa}</h4>
                  <p>{exercise.taskJa}</p>
                  <details>
                    <summary>解説を確認する</summary>
                    <p>{exercise.explanationJa}</p>
                  </details>
                </div>
              </article>
            ))}
          </section>

          <section className={styles.unseenAssessment}>
            <span>UNSEEN ARTIFICIAL CASE</span>
            <h3>{model.learningPilot.unseenAssessment.titleJa}</h3>
            <p>{model.learningPilot.unseenAssessment.situationJa}</p>
            <blockquote>{model.learningPilot.unseenAssessment.taskJa}</blockquote>
            <p className={styles.assessmentBoundary} id="assessment-response-boundary">
              {model.learningPilot.unseenAssessment.responseBoundaryJa}
            </p>
            <form
              aria-describedby="assessment-response-boundary"
              aria-label="未見の架空ケースへの回答欄"
              className={styles.assessmentWorksheet}
              onSubmit={(event) => event.preventDefault()}
            >
              {model.learningPilot.unseenAssessment.responseSections.map((item, index) => (
                <label htmlFor={`assessment-${item.competencyId}`} key={item.competencyId}>
                  <b>{String(index + 1).padStart(2, '0')}</b>
                  <strong>{item.labelJa}</strong>
                  <span>{item.promptJa}</span>
                  <textarea
                    autoComplete="off"
                    id={`assessment-${item.competencyId}`}
                    name={item.competencyId}
                    rows={5}
                  />
                </label>
              ))}
            </form>
            <details className={styles.assessmentRubric}>
              <summary>回答後に採点基準を開く</summary>
              <p>{model.learningPilot.unseenAssessment.rubricDisclosureJa}</p>
              <div>
                {model.learningPilot.unseenAssessment.rubric.map((item) => (
                  <article key={item.competencyId}>
                    <strong>{item.competencyId.replace(/_/g, ' ')}</strong>
                    <p>{item.passJa}</p>
                  </article>
                ))}
              </div>
            </details>
          </section>

          <section className={styles.learningBoundary}>
            <div>
              <span>SOURCE STATUS & LIMITS</span>
              <h3>何を学べ、何はまだ言えないか。</h3>
              <p>{model.learningPilot.sourceStatus.statusJa}</p>
              <p>{model.learningPilot.sourceStatus.partialityJa}</p>
              <p>{model.learningPilot.sourceStatus.currentnessJa}</p>
              <strong>{model.learningPilot.claimCeilingJa}</strong>
            </div>
            <div>
              <span>INSTRUCTOR NOTES</span>
              <h3>学習者を別の早期閉鎖へ導かない。</h3>
              <ul>
                {model.learningPilot.instructorNotesJa.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>
        </section>
      ) : null}

      {isInternalReview && view === 'review' ? (
        <section
          aria-labelledby="view-tab-review"
          className={styles.review}
          id="view-panel-review"
          role="tabpanel"
        >
          <header>
            <span>FOUNDER INTEGRATED REVIEW</span>
            <h2>二つのプロダクトを前へ進める、承認済みの六つの判断。</h2>
            <p>{model.integratedReviewQuestionJa}</p>
            <aside className={styles.reviewInstructions}>
              <strong>Founder判断 · 2026-08-18</strong>
              <p>
                6件とも進める。これはプロダクト開発の意味判断であり、公開承認、効果検証、専門家認証、知識昇格ではありません。
              </p>
            </aside>
          </header>

          <div className={styles.caseReviewHeading}>
            <span>CONSULTATION CASE 2.0</span>
            <h2>相談事例は、三つの高損失・横断判断で確認する。</h2>
          </div>

          <div className={styles.substanceReviewGrid}>
            {caseReviewDecisions.map((decision, index) => (
              <article className={styles.substanceReviewCard} key={decision.reviewId}>
                <header>
                  <b>{String(index + 1).padStart(2, '0')}</b>
                  <div>
                    <span>CONSULTATION CASE 2.0</span>
                    <h3>{decision.labelJa}</h3>
                  </div>
                </header>
                <div className={styles.reviewDelta}>
                  <section data-kind="baseline">
                    <strong>現行版で残る問題</strong>
                    <p>{decision.baselineGapJa}</p>
                  </section>
                  <section data-kind="v2">
                    <strong>2.0で変えた判断</strong>
                    <p>{decision.v2DecisionJa}</p>
                  </section>
                </div>
                <section className={styles.founderCheck}>
                  <strong>Founderが見る一点</strong>
                  <p>{decision.founderCheckJa}</p>
                </section>
                <p className={styles.notMet}>この条件なら未達：{decision.notMetJa}</p>
                <footer className={styles.reviewEvidenceLinks}>
                  <span>代表事例</span>
                  {decision.caseBriefIds.map((briefId) => {
                    const reviewCase = model.cases.find((item) => item.sourceBriefId === briefId);
                    if (!reviewCase) return null;
                    return (
                      <button
                        key={briefId}
                        onClick={() => openCase(reviewCase.caseId)}
                        type="button"
                      >
                        {reviewCase.titleJa}
                      </button>
                    );
                  })}
                </footer>
              </article>
            ))}
          </div>

          <section className={styles.guideReviewGroup}>
            <div className={styles.caseReviewHeading}>
              <span>WORK DESIGN GUIDE 2.0</span>
              <h2>設計ガイドは、三つの代表判断で確認する。</h2>
            </div>
            <div className={styles.substanceReviewGrid}>
              {guideReviewDecisions.map((decision, index) => (
                <article className={styles.substanceReviewCard} key={decision.reviewId}>
                  <header>
                    <b>{String(index + 4).padStart(2, '0')}</b>
                    <div>
                      <span>WORK DESIGN GUIDE 2.0</span>
                      <h3>{decision.labelJa}</h3>
                    </div>
                  </header>
                  <div className={styles.reviewDelta}>
                    <section data-kind="baseline">
                      <strong>現行版で残る問題</strong>
                      <p>{decision.baselineGapJa}</p>
                    </section>
                    <section data-kind="v2">
                      <strong>2.0で変えた判断</strong>
                      <p>{decision.v2DecisionJa}</p>
                    </section>
                  </div>
                  <section className={styles.founderCheck}>
                    <strong>Founderが見る一点</strong>
                    <p>{decision.founderCheckJa}</p>
                  </section>
                  <p className={styles.notMet}>この条件なら未達：{decision.notMetJa}</p>
                  <footer className={styles.reviewEvidenceLinks}>
                    <span>代表システム</span>
                    {decision.guideSystemIds.map((systemId) => {
                      const guide = model.guides.find((item) => item.systemId === systemId);
                      if (!guide) return null;
                      return (
                        <button
                          key={systemId}
                          onClick={() => {
                            setSelectedGuideId(systemId);
                            setView('guides');
                          }}
                          type="button"
                        >
                          {guide.readerTitleJa}
                        </button>
                      );
                    })}
                  </footer>
                </article>
              ))}
            </div>
          </section>

          <details className={styles.migrationReview}>
            <summary>
              <span>CURRENT 30 MIGRATION · DETAIL</span>
              <strong>
                現行{migratedLegacyEntryCount}入口を、{migratedCases.length}
                の2.0事例で引き継いだ詳細を見る
              </strong>
              <small>
                うち{visibleAliasEntryCount}入口は、重複ページを増やさず同じ判断経路へ案内
              </small>
            </summary>
            <div>
              {migratedCases.map((item) => (
                <article key={item.caseId}>
                  <small>{item.legacyEntries.map((entry) => entry.labelJa).join(' ／ ')}</small>
                  <h3>{item.titleJa}</h3>
                  <p>{item.migrationDeltaJa}</p>
                  <button onClick={() => openCase(item.caseId)} type="button">
                    再設計後の事例を見る
                  </button>
                </article>
              ))}
            </div>
          </details>

          <div className={styles.deltaSplit}>
            <article data-kind="domain">
              <span>領域専門性として判定する</span>
              {model.contributionLedger
                .filter((item) => item.layer === 'domain_expertise')
                .map((item) => (
                  <div key={item.contributionId}>
                    <h3>{item.productChangeJa}</h3>
                    <p>{item.coreContributionJa}</p>
                    <small>{item.metricJa}</small>
                  </div>
                ))}
            </article>
            <article data-kind="ux">
              <span>UX / IAとして別に判定する</span>
              {model.contributionLedger
                .filter((item) => item.layer === 'ux_ia' || item.layer === 'product_translation')
                .map((item) => (
                  <div key={item.contributionId}>
                    <h3>{item.productChangeJa}</h3>
                    <p>{item.coreContributionJa}</p>
                    <small>{item.metricJa}</small>
                  </div>
                ))}
            </article>
          </div>

          <div className={styles.reviewDecision}>
            <span>FOUNDER DISPOSITION</span>
            <div>
              <article>
                <strong>6件とも進める</strong>
                <p>
                  現行版と異なる実務判断が六つとも確認され、次の可逆なAxiom
                  Development公開候補制作へ進めた。
                </p>
              </article>
            </div>
            <p className={styles.reviewReplyCue}>
              Axiom
              Publicへの反映、実ケース利用、効果検証、知識昇格、runtimeは、この判断に含まれません。
            </p>
          </div>
        </section>
      ) : null}
    </Root>
  );
}
