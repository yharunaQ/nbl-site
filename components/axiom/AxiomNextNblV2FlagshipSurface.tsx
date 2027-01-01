import WorkDesignScale from './WorkDesignScale';
import {businessUses, routes as designRoutes, type Route as DesignRoute} from './workDesignRoutes';
import EarlierEditionNotice from './EarlierEditionNotice';
import AxiomEmploymentWorkPlan from './AxiomEmploymentWorkPlan';
import {selectedEdition,evidenceNotes} from '@/lib/content/selectedEdition';
import WorkDesignSheet, {sheets} from './WorkDesignSheet';
import ReadingPaths, { SceneLink } from './ReadingPaths';
import pathStyles from './ReadingPaths.module.css';
import { readingPaths } from './readingPathData';
import type { SearchWork } from '@/lib/content/siteSearchWorks';
import { programAtReport, nblVirtualNewsRealitySignals, virtualNewsRealityPath } from '@/lib/content/nblVirtualNewsRealitySignals';
import {
  AxiomNextSiteLink as Link,
  useNextSiteHref,
  useNextSiteLinkMode,
  useNextSitePublished,
} from './AxiomNextSiteLinks';
import Router from 'next/router';
import { useEffect, useMemo, useState, type MouseEvent } from 'react';
import {
  ArrowRight,
  ClipboardCheck,
  Clock3,
  Handshake,
  LockKeyhole,
  MessageCircleQuestion,
  MessagesSquare,
  MonitorSpeaker,
  Printer,
  Route,
  Search,
  Sprout,
  UsersRound,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { NBL_CONSULTATION_CASE_V2_READER_PRODUCTION } from '@/lib/fchma/core/nblConsultationCaseV2ReaderProduction';
import { NBL_WORK_DESIGN_GUIDE_V2_CURRENT_FRAMES } from '@/lib/fchma/core/nblWorkDesignGuideV2';
import styles from './AxiomNextNblV2FlagshipSurface.module.css';
import { AxiomNextSiteHeader, AxiomNextSiteFooter } from './AxiomNextSiteChrome';
import { materialCatalog } from '@/lib/materials/catalog';
import AxiomWorkTimeGuide from './AxiomWorkTimeGuide';
import ResearchKnowledgeApplication from './ResearchKnowledgeApplication';
import AxiomWorkInterruptionCaseGuide from './AxiomWorkInterruptionCaseGuide';
import AxiomWorkAccessGuide from './AxiomWorkAccessGuide';
import AxiomWorkSystemGuide from './AxiomWorkSystemGuide';
import WorkplaceDesignPackage from './WorkplaceDesignPackage';
import { designDependencies, workplaceDesignPatterns } from './workplaceDesignPatterns';
import guideLayout from './WorkDesignGuideLayout.module.css';
import { WorkDesignDiagram, WorkDesignReadingStep, WorkDesignTopicReader } from './WorkDesignReadingStep';
import { workDesignCoreTopics } from './workDesignCoreTopics';
import { workSystemPracticalExamples } from './workSystemPracticalExamples';
import { workGuideReaderCopy } from './workGuideReaderCopy';
import { employmentWorkPlanHref, employmentWorkPlanCaseIds } from './employmentWorkPlan';
import {
  workDesignEntry,
  workDesignEntryPoints,
  workDesignReadingOrder,
} from './workDesignEntryPoints';
import { organizationChecks, supportToolHref } from './organizationChecklistContent';
import { workbookHref } from './practiceWorkbook';
import SupportPracticeConnection, { supportGuideConnections } from './SupportPracticeConnection';
import { searchFeatures } from './searchFeatures';
import { readerTopics, normalizeSearchText, nearbyReading, searchKey, searchMatchRank } from './readerSearch';
import ConsultationOptions from './consultationOptions';
import ConsultationReply from './ConsultationReply';
import { replyFor } from './consultationReplies';
import FlagshipDecisionNote, { OwnDecisionNote, OwnDecisionNoteLink, ownDecisionNoteHref } from './FlagshipDecisionNote';
import ProofreadingFlagshipExample, { proofreadingExampleHref } from './ProofreadingFlagshipExample';
import { employmentTasks } from './employmentTasks';
import WorkForkHome from './WorkForkHome';
import { attendanceEntryId, attendanceStory } from './attendanceConsultation';
import { ownConsultationReplyHref, useConsultationReturn, withConsultationOrigin } from './consultationReturn';
import { firstDayAssistance, homeGuides, nextSiteHome, workForkEditions } from './workForkRoutes';
import {
  consultationCaseEntry,
  consultationEntrySearchText,
  matchesConsultationEntry,
} from './consultationCaseEntryViews';

type FlagshipSurface = 'home' | 'case-readings' | 'work-design-views-guide' | 'search';

type AxiomNextNblV2FlagshipSurfaceProps = {
  surface: FlagshipSurface;
  initialGuideSystemId?: string;
  works?: SearchWork[];
};

const base = '/preview/axiom-next-nbl-v2';
const disclosureResearchHref = '/materials/research/NBL-RK-0007';
const entryThemes = workDesignEntryPoints.filter((theme) => 'entryExample' in theme);

const topicIcons: Record<(typeof workDesignReadingOrder)[number], LucideIcon> = {
  'WDG2-01': MessagesSquare,
  'WDG2-02': LockKeyhole,
  'WDG2-03': Workflow,
  'WDG2-04': Clock3,
  'WDG2-05': MonitorSpeaker,
  'WDG2-06': Route,
  'WDG2-07': Handshake,
  'WDG2-08': UsersRound,
  'WDG2-09': Sprout,
  'WDG2-10': ClipboardCheck,
};

function WorkDesignTopicIcon({ systemId }: { systemId: string }) {
  const topic = workDesignEntry(systemId);
  if (!topic) return null;
  const Icon = topicIcons[topic.systemId];
  return <Icon className={guideLayout.topicIcon} strokeWidth={1.75} aria-hidden="true" focusable="false" />;
}

function guideCompanions(systemId: string) {
  if (systemId === 'WDG2-04') {
    return {
      toolkitHref: `${base}/toolkit-studio#toolkit-use-package-health-time`,
      toolkitLabel: '時間・仕事量を話す素材へ',
      reportHref: `${base}/articles-social-questions?article=health-time-work-condition#full-article-reader`,
      reportLabel: '「疲れやすい」で止めない読み方へ',
    };
  }
  return {
    toolkitHref: `${base}/toolkit-studio`,
    toolkitLabel: 'チームで使える素材へ',
    reportHref: `${base}/articles-social-questions`,
    reportLabel: '背景をNBLレポートで読む',
  };
}

const guideSystemVisuals: Record<string, { src: string; alt: string; caption: string }> = {
  'WDG2-01': {
    src: '/images/axiom-work-design-guide/support-continuity-items-board-v1.png',
    alt: '相談と支援を、担当、役割境界、職場で動く仕事条件へつなぐ具体項目の図解',
    caption: '相談を一人の調整力に預けず、誰へ届き、何を仕事条件へ戻すかを見る。',
  },
  'WDG2-02': {
    src: '/images/axiom-work-design-guide/disclosure-evaluation-items-board-v1.png',
    alt: '目的を限定した情報共有、同意範囲、評価や過剰管理のリスクを示す図解',
    caption: '話す量ではなく、目的、共有先、同意範囲、評価との境界を見る。',
  },
  'WDG2-03': {
    src: '/images/axiom-work-design-guide/procedure-switching-items-board-v1.png',
    alt: '指示、手順、切替、確認、ミスからの戻り方を仕事の仕組みとして示す図解',
    caption: '本人の注意力だけでなく、開始、切替、確認、戻り方を仕事手順として見る。',
  },
  'WDG2-04': {
    src: '/images/axiom-work-design-guide/health-time-items-board-v1.png',
    alt: '体調変動、回復、通勤、仕事量、収入や評価を健康時間の設計項目として示す図解',
    caption: '体調の波を、勤務、移動、回復、仕事密度、評価の時間設計として見る。',
  },
  'WDG2-05': {
    src: '/images/axiom-work-design-guide/worksite-contact-items-board-v1.png',
    alt: '作業、道具、設備、動線、安全、人員、顧客接点を職場アクセスとして示す図解',
    caption: '情報、動線、道具、安全、人員を、仕事に参加する接点として見る。',
  },
  'WDG2-06': {
    src: '/images/axiom-work-design-guide/pre-entry-transition-items-board-v1.png',
    alt: '応募前の条件、仕事体験、訓練、採用後への引継ぎを示す図解',
    caption: '就職前の仕事像と体験を、採用後にも残る条件へつなぐ。',
  },
  'WDG2-07': {
    src: '/images/axiom-work-design-guide/support-continuity-items-board-v1.png',
    alt: '医療、生活、支援の言葉を職場で実行できる仕事条件へ翻訳する図解',
    caption: '仕事の分析、教え方、助言の活用を、現場の担当と一緒に考える。',
  },
  'WDG2-08': {
    src: '/images/nbl-virtual-news/team-fairness-work-allocation-redesign-hero-v1.png',
    alt: 'チームが仕事量と担当を可視化し、支援負担を配分し直す職場の場面',
    caption: '誰かの無償の穴埋めで支援を成立させず、仕事量、要員、時間、費用を配分する。',
  },
  'WDG2-09': {
    src: '/images/axiom-work-design-guide/growth-quality-items-board-v1.png',
    alt: '就職後の役割、評価、処遇、収入、学習、キャリア、選び直しを示す図解',
    caption: '働き続けるだけでなく、役割、評価、収入、学び、選び直しまで見る。',
  },
  'WDG2-10': {
    src: '/images/axiom-article-image2-infographics/sustainable-employment-outcomes-v1.png',
    alt: '定着期間だけでなく、本人便益、役割成長、支援継続、組織学習、無理のなさを確かめる図解',
    caption: '継続だけを成功にせず、本人、仕事、支援、組織の変化を分けて見直す。',
  },
};

function SiteHeader({ surface }: { surface: FlagshipSurface }) {
  return <AxiomNextSiteHeader currentPath={surface === 'home' ? '/' : `/${surface}`} />;
}

function SiteFooter() {
  return <AxiomNextSiteFooter />;
}

function focusFlagshipTarget(targetId: string, headingId = targetId) {
  window.requestAnimationFrame(() => {
    document.getElementById(headingId)?.focus({ preventScroll: true });
    document.getElementById(targetId)?.scrollIntoView?.({ block: 'start' });
  });
}

function CaseSurface() {
  const isolated = useNextSiteLinkMode() === 'isolated_root';
  const nextSiteHref = useNextSiteHref();
  const model = NBL_CONSULTATION_CASE_V2_READER_PRODUCTION;
  const [query, setQuery] = useState('');
  const [reader, setReader] = useState('all');
  const [showAllCases, setShowAllCases] = useState(false);
  const [selectedId, setSelectedId] = useState(model.cases[0].caseId);
  const [readingCase, setReadingCase] = useState(false);
  const readers = useMemo(
    () => [...new Set(model.cases.map((item) => item.readerJa))],
    [model.cases],
  );
  const visibleCases = useMemo(() => {
    const normalized = normalizeSearchText(query).trim();
    const terms = normalized.split(/\s+/);
    return model.cases.filter((item) => {
      if (reader !== 'all' && item.readerJa !== reader) return false;
      if (!normalized) return true;
      const text = normalizeSearchText(consultationEntrySearchText(item, normalized));
      return terms.every((term) => text.includes(term));
    }).sort((a, b) => {
      const priority = (id: string) => Number(readerTopics['case-' + id]?.map(normalizeSearchText).includes(normalized) ?? false);
      return priority(b.caseId) - priority(a.caseId);
    });
  }, [model.cases, query, reader]);
  const selectedBase =
    visibleCases.find((item) => matchesConsultationEntry(item, selectedId)) ??
    visibleCases[0] ??
    model.cases[0];
  const selected = consultationCaseEntry(selectedBase, selectedId, normalizeSearchText(query));
  const firstDisclosure = selected.caseId === 'recruitment-information-choice';
  const listedCases = showAllCases ? visibleCases : visibleCases.slice(0, 6);
  if (readingCase && visibleCases.length && !listedCases.includes(selectedBase)) listedCases.push(selectedBase);
  const remainingCount = visibleCases.length - listedCases.length;
  // Related infrastructure is a many-to-many inventory, not a ranked next action.
  // Keep the conditional guide choices already explained in this consultation.
  const nextGuides = [...new Set(selected.branches.map((branch) => branch.guideSystemId))]
    .map((systemId) => model.guides.find((guide) => guide.systemId === systemId))
    .filter((guide): guide is (typeof model.guides)[number] => Boolean(guide));
  const companions = guideCompanions(nextGuides.length === 1 ? nextGuides[0].systemId : '');
  const response = replyFor(selected.entryId);
  const supportThemes = organizationChecks.filter((check) => check.id === response?.theme);
  const alternatives = nearbyReading(query);
  const otherWriter = !['求職者・実習者', '就労中の本人', '休職・復職者', '働きたい本人'].includes(selected.readerJa);

  useEffect(() => setShowAllCases(false), [query, reader]);

  useEffect(() => {
    const selectLinkedCase = () => {
      const anchor = window.location.hash.replace(/^#/, '');
      const interruptionEntry = anchor === 'case-interruption';
      const linkedCase = model.cases.some((item) => matchesConsultationEntry(item, anchor));
      const requested = interruptionEntry
        ? 'health-time-and-morning-variation'
        : linkedCase ? anchor : new URLSearchParams(window.location.search).get('case');
      if (!requested || !model.cases.some((item) => matchesConsultationEntry(item, requested)))
        return;
      setQuery('');
      setReader('all');
      setReadingCase(true);
      setSelectedId(requested);
      if (!interruptionEntry && !linkedCase && anchor !== 'case-detail') return;
      focusFlagshipTarget(
        interruptionEntry ? 'case-interruption' : 'case-detail',
        interruptionEntry ? 'case-interruption-title' : 'case-detail-title',
      );
    };
    const followCaseDetailRoute = () => {
      if (window.location.hash === '#case-detail') selectLinkedCase();
    };
    selectLinkedCase();
    window.addEventListener('hashchange', selectLinkedCase);
    Router.events?.on('routeChangeComplete', followCaseDetailRoute);
    return () => {
      window.removeEventListener('hashchange', selectLinkedCase);
      Router.events?.off('routeChangeComplete', followCaseDetailRoute);
    };
  }, [model.cases]);

  // The list can grow by one row when the requested case is outside the first six.
  // Land on the article after React has committed that row.
  useEffect(() => {
    if (readingCase && location.hash === '#case-detail') {
      focusFlagshipTarget('case-detail', 'case-detail-title');
    }
  }, [readingCase, selectedId]);

  function browseCases() {
    setShowAllCases(false);
    if (!readingCase) return;
    setReadingCase(false);
    const url = new URL(window.location.href);
    url.searchParams.delete('case');
    url.hash = '';
    window.history.replaceState(window.history.state, '', url);
  }

  const selectCase = (caseId: string) => {
    setReadingCase(true);
    setSelectedId(caseId);
    const url = new URL(window.location.href);
    url.searchParams.delete('case');
    void Router.replace(`${url.pathname}${url.search}#${caseId}`, undefined, {
      shallow: true, scroll: false,
    });
    focusFlagshipTarget('case-detail', 'case-detail-title');
  };

  const selectRelatedCase = (event: MouseEvent<HTMLAnchorElement>, caseId: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    // A search can change the displayed entry without changing the URL. A link
    // back to that same hash must still clear the filter and select the entry.
    event.preventDefault();
    setQuery('');
    setReader('all');
    selectCase(caseId);
  };

  const noteHref = `?case=${encodeURIComponent(selected.entryId)}#decision-note`;
  function openDecisionNote(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    void Router.replace(`${window.location.pathname}${noteHref}`, undefined, {
      shallow: true, scroll: false,
    });
    focusFlagshipTarget('decision-note');
  }

  return (
    <>
      <section className={`${styles.productHero} ${styles.caseHero}`}>
        <div>
          <h1>相談事例</h1>
          <p>
            {isolated ? <><a className="underline" href="/case-readings">← 三つの会話を読み比べる</a>　30の架空の相談を、立場や言葉から探せます。<Link className="underline" href="/ask-for-work">自分の頼みたいことを一通にする →</Link></> : '続けたい仕事、変えたい条件、まだ決めたくないこと。相手に見せたい欄だけをメモにできます。'}
          </p>
          <div className={styles.guideHeroActions}>
            <OwnDecisionNoteLink kind="case" className={styles.primaryAction} />
            <a href="#case-browser" className={styles.outlineAction}>
              相談事例を探す <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#consultation-options" className={styles.outlineAction}>相談先を探す</a>
          </div>
        </div>
        <figure>
          <img
            alt="相談の一言から複数の可能性、確認する問い、仕事設計へ進む循環図"
            src="/images/next-nbl-consultation-assessment-loop-hero-v1.png"
          />
        </figure>
      </section>

      <OwnDecisionNote kind="case">
        <Link href={ownConsultationReplyHref(`${base}/work-design-views-guide`)}>職場が返せる仕事や勤務の案を考える →</Link>
        <Link href={ownConsultationReplyHref(supportToolHref())}>支援機関が引き受けられる条件を考える →</Link>
      </OwnDecisionNote>

      <section className={styles.caseWorkspace} data-browsing={!readingCase && visibleCases.length > 0 || undefined} id="case-browser" aria-labelledby="case-browser-title" tabIndex={-1}>
        <aside className={styles.caseBrowser} aria-label="相談事例を探す">
          <div className={styles.browserHeading}>
            <h2 id="case-browser-title" tabIndex={-1}>どの言葉が近いですか</h2>
          </div>
          <label className={styles.searchBox}>
            <Search size={18} aria-hidden="true" />
            <span className="sr-only">相談事例を検索</span>
            <input
              onChange={(event) => { setQuery(event.target.value); browseCases(); }}
              placeholder="例：復職、同僚、通院、評価"
              type="search"
              value={query}
            />
          </label>
          <details className={styles.readerFilters}>
            <summary>{reader === 'all' ? '相談する人で絞る' : `相談する人：${reader}`}</summary>
            <div className={styles.filterChips} role="group" aria-label="相談する人で絞り込む">
              <button aria-pressed={reader === 'all'} onClick={() => { setReader('all'); browseCases(); }} type="button">
                すべて
              </button>
              {readers.map((item) => (
                <button
                  aria-pressed={reader === item}
                  key={item}
                  onClick={() => { setReader(item); browseCases(); }}
                  type="button"
                >
                  {item}
                </button>
              ))}
            </div>
          </details>
          <p className={styles.resultCount} role="status">{visibleCases.length}件</p>
          {query.trim() && (alternatives.length > 0 || !visibleCases.length) && <nav className={styles.nearby} aria-label="ほかの探し方">
            {alternatives.map(([href, label]) => href.startsWith('#') ?
              <a href={href} key={href}>{label} ↑</a> : <Link key={href} href={href}>{label} →</Link>)}
            {!visibleCases.length && <Link href={base + '/search'}>記事・資料・作品を探す（入力は引き継ぎません）→</Link>}
          </nav>}
          <div className={styles.caseList} id="case-list">
            {listedCases.map((baseItem) => {
              const item = consultationCaseEntry(baseItem, selectedId, normalizeSearchText(query));
              return (
                <button
                  aria-pressed={readingCase && selected.caseId === item.caseId}
                  key={item.caseId}
                  id={`case-choice-${item.caseId}`}
                  onClick={() => selectCase(item.entryId)}
                  type="button"
                >
                  <span>
                    {item.readerJa} · {item.phaseJa}
                  </span>
                  <strong>「{item.openingJa}」</strong>
                </button>
              );
            })}
          </div>
          {remainingCount > 0 && (
            <button
              className={styles.showAllCases}
              type="button"
              aria-controls="case-list"
              onClick={() => {
                const firstRemaining = visibleCases.find((item) => !listedCases.includes(item));
                setShowAllCases(true);
                window.requestAnimationFrame(() => {
                  document.getElementById(`case-choice-${firstRemaining?.caseId}`)?.focus();
                });
              }}
            >
              残りの相談を表示（{remainingCount}件）
            </button>
          )}
        </aside>

        {visibleCases.length === 0 ? (
          <section className={styles.noSearchResults}>
            <h2>この条件に合う事例は、見つかりませんでした。</h2>
            <p>
              ここでは相談事例の件数を表示しています。近い事例がなくても、相談できないという意味ではありません。「通院」「情報共有」など仕事の場面で探すか、一覧の条件を外せます。
            </p>
            <p><OwnDecisionNoteLink kind="case" /></p>
            <button
              className={styles.secondaryAction}
              type="button"
              onClick={() => {
                setQuery('');
                setReader('all');
              }}
            >
              絞り込みを解除する
            </button>
          </section>
        ) : (
          <article hidden={!readingCase} className={styles.caseReading} aria-labelledby="case-detail-title" id="case-detail">
            <a
              className={styles.returnToCases}
              href="#case-browser"
              onClick={(event) => {
                if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                focusFlagshipTarget('case-browser', 'case-browser-title');
              }}
            >
              相談の一覧に戻る ↑
            </a>
            <div className={styles.detailTopline}>
              <div className={styles.caseMeta}>
                <span>{selected.readerJa}</span>
                <span>{selected.phaseJa}</span>
              </div>
              <button className={styles.printButton} onClick={() => window.print()} type="button">
                <Printer size={15} /> この事例を印刷
              </button>
            </div>
            <p className={styles.kicker}>架空の相談事例</p>
            <h2 id="case-detail-title" tabIndex={-1}>
              「{selected.openingJa}」
            </h2>
            {selected.entryId === attendanceEntryId && (
              <section className={styles.personChoice} aria-label="職場と支援機関の返事、その後の選択">
                <h3>火曜の見学を先に決めた理由</h3>
                <p><strong>職場</strong>「{attendanceStory.workplaceReply}」</p>
                <p><strong>支援機関</strong>「{attendanceStory.supportReply}」</p>
                <p><strong>本人</strong>「{attendanceStory.choice}」</p>
              </section>
            )}
            <div className={styles.notConclusion}>
              <strong>この言葉だけでは決めない</strong>
              <p>{selected.doNotConcludeJa}</p>
            </div>

            <section className={styles.turningQuestion}>
              <MessageCircleQuestion size={26} />
              <div>
                <span>相談で最初に確かめたいこと</span>
                <h3>{selected.turningQuestionJa}</h3>
              </div>
            </section>

            <div className={styles.personChoice}>
              <strong>本人が選ぶこと</strong>
              <p>{selected.personControlJa}</p>
            </div>

            <section className={styles.branchSection}>
              <h3>答えが違えば、次にすることも変える</h3>
              <div>
                {selected.branches.map((branch, index) => (
                  <article key={`${branch.conditionJa}-${index}`}>
                    <span>仮の条件　{branch.conditionJa}</span>
                    <p>{branch.nextMoveJa}</p>
                    <Link
                      data-case-guide-link
                      href={withConsultationOrigin(`${base}/work-design-views-guide?system=${branch.guideSystemId}#guide-detail`, { id: selected.entryId, branchId: branch.branchId })}
                    >
                      職場の返事を考える <ArrowRight size={15} />
                    </Link>
                    {response && <Link data-case-support-link
                      href={withConsultationOrigin(supportToolHref(response.theme), { id: selected.entryId, branchId: branch.branchId })}>
                      支援側の返事を考える <ArrowRight size={15} />
                    </Link>}
                  </article>
                ))}
              </div>
            </section>

            <a className={styles.detailAction} href={noteHref} onClick={openDecisionNote}>
              立場を選んで、希望や返事を書く ↓
            </a>

            <section
              className={styles.caseImplementation}
              aria-labelledby="case-implementation-title"
            >
              <h3 id="case-implementation-title">試す前に決めること・試したあとに確かめること</h3>
              <dl>
                <div>
                  <dt>誰が決めるか</dt>
                  <dd>{selected.authorityBoundaryJa}</dd>
                </div>
                <div>
                  <dt>止める条件</dt>
                  <dd>{selected.stopConditionsJa}</dd>
                </div>
                <div>
                  <dt>結果からの見直し</dt>
                  <dd>{selected.outcomeRevisionJa}</dd>
                </div>
              </dl>
              <p className={styles.hypothesisNote}>実際に試せたかを確かめてから、変化や新たな負担を見ます。</p>
            </section>

            <details data-section="" className={styles.optionalComparison}>
              <summary>この相談から、希望や返事をメモする</summary>
            <section id="decision-note" className={styles.decisionAnchor} tabIndex={-1} aria-label="相談から自分の判断を残す">
              <FlagshipDecisionNote
                kind="case" startAsOther={otherWriter} contextId={selected.entryId} contextTitle={selected.titleJa}
                question={selected.turningQuestionJa} sourceHref={`?case=${encodeURIComponent(selected.entryId)}#case-detail`}
                publicContext={[
                  `架空の相談「${selected.openingJa}」`,
                  ...(selected.entryId === attendanceEntryId ? [
                    `職場「${attendanceStory.workplaceReply}」`,
                    `支援機関「${attendanceStory.supportReply}」`,
                    `本人「${attendanceStory.choice}」`,
                  ] : []),
                  selected.doNotConcludeJa,
                  selected.personControlJa,
                  ...selected.branches.map((branch) => `もし${branch.conditionJa}　${branch.nextMoveJa}`),
                  `いったん止める条件　${selected.stopConditionsJa}`,
                ]}
                references={[
                  { label: `NBL相談事例「${selected.titleJa}」`, href: nextSiteHref(`${base}/case-readings?case=${encodeURIComponent(selected.entryId)}#case-detail`) },
                  firstDisclosure
                    ? { label: '共有相手と職場の返答を分ける本人調査の抄録', href: disclosureResearchHref }
                    : { label: '研究の根拠と反例のたどり方', href: '/materials/research/reading-guide' },
                ]}
              />
              <p>移動先にメモの内容は渡りません。</p>
              <nav className={styles.nextProductActions} aria-label="相談の別案を実施条件へつなぐ">
                {nextGuides.map((guide) => (
                  <Link key={guide.systemId} href={withConsultationOrigin(`${base}/work-design-views-guide?system=${guide.systemId}#guide-detail`, selected.entryId)}>
                    {workDesignEntry(guide.systemId)?.ask ?? guide.readerTitleJa}
                  </Link>
                ))}
                {supportThemes.length ? supportThemes.map((theme) => (
                  <Link key={theme.id} href={withConsultationOrigin(supportToolHref(theme.id), selected.entryId)}>
                    支援機関に確かめる　{theme.short} →
                  </Link>
                )) : (
                  <Link href={withConsultationOrigin(supportToolHref() + '#support-overview', selected.entryId)}>
                    支援機関に確かめるテーマを選ぶ →
                  </Link>
                )}
              </nav>
            </section>
            </details>

            <details className={styles.optionalComparison}>
              <summary>対応を分ける理由と、ほかに考えられる背景</summary>
              <p className={styles.hypothesisNote}>
                確かめる前の仮説です。状況に合わなければ見直します。
              </p>
              <div className={styles.possibilityGrid}>
                {selected.possibilities.map((possibility, index) => (
                  <article key={`${possibility.kind}-${index}`}>
                    <span>
                      {possibility.kind === 'counter'
                        ? '逆の可能性'
                        : `可能性 ${index + 1}`}
                    </span>
                    <p>{possibility.statementJa}</p>
                    <p><strong>見直す手がかり</strong>　{possibility.wouldReviseJa}</p>
                  </article>
                ))}
              </div>
            </details>

            {firstDisclosure && (
              <details className={styles.optionalComparison}>
                <summary>希望を伝えたあと、誰が仕事の条件を変えられるか</summary>
                <p>すでに希望を伝えた場合は、伝え方を練習する前に、誰が受け取り、誰が勤務や工程の変更を決められるかを確かめます。まだ伝えるか迷っている場合は、誰に何が届き、何に使われるかを先に聞くことができます。</p>
                <a href={disclosureResearchHref}>本人調査から考える、共有・返答・実際の変更</a>
              </details>
            )}

            {selected.sourceBriefId === 'CC2-MIG-01' &&
              (selected.entryId === 'commute-fatigue' ? (
                <p>
                  <Link
                    href={`${base}/case-readings?case=health-time-and-morning-variation#case-detail`}
                    onClick={(event) =>
                      selectRelatedCase(event, 'health-time-and-morning-variation')
                    }
                  >
                    仕事中の体調の波や、休憩・中断について考える →
                  </Link>
                </p>
              ) : (
                <>
                  <p>
                    <Link
                      href={`${base}/case-readings?case=commute-fatigue#case-detail`}
                      onClick={(event) => selectRelatedCase(event, 'commute-fatigue')}
                    >
                      通勤の相談へ：交通手段と、一日の負担を分けて考える →
                    </Link>
                  </p>
                  <AxiomWorkInterruptionCaseGuide />
                </>
              ))}

            {organizationChecks
              .filter((check) => matchesConsultationEntry(selected, check.case))
              .map((check) => (
                <SupportPracticeConnection key={check.id} theme={check.id} fromCase={selected.entryId} />
              ))}

            {['CC2-PROD-08', 'CC2-PROD-05'].includes(selected.sourceBriefId) && (
              <details className={styles.optionalComparison} key={selected.sourceBriefId}>
                <summary>別の条件で、対応を比べる（任意）</summary>
                <ResearchKnowledgeApplication mode="handover"
                  initialExampleId={selected.sourceBriefId === 'CC2-PROD-08' ? 'decline' : 'person-valued-roles'} />
              </details>
            )}

            <details className={styles.optionalComparison}>
              <summary>会議や研修でこの事例を使う</summary>
            <nav className={styles.nextProductActions} aria-label="相談を会議用様式へつなぐ">
              <Link href={workbookHref('book1')}>判断を変える一枚に記入する →</Link>
              <Link href={workbookHref('book3')}>結果と再判断へ →</Link>
            </nav>

            <nav aria-label="この事例から次に進む" className={styles.nextProductActions}>
              {matchesConsultationEntry(selected, 'role-evaluation-growth') && (
                <>
                  <Link href={`${base}/edition-inspection#scene`}>創刊号の検品場面で、別の役割を考える <ArrowRight size={15} aria-hidden="true" /></Link>
                  <Link href="/resources/songs/mae-ni-susumenai-mama-de#next-role">「ここでいいよ」と言われた人の歌「前に進めないままで」 <ArrowRight size={15} aria-hidden="true" /></Link>
                </>
              )}
              {selected.sourceBriefId === 'CC2-MIG-03' && (
                <Link href="/materials/textbook#chapter-3">
                  働きにくさを見立てる手がかりを、第3章で読む <ArrowRight size={15} />
                </Link>
              )}
              {employmentWorkPlanCaseIds.some((id) => matchesConsultationEntry(selected, id)) && (
                <Link href={withConsultationOrigin(employmentWorkPlanHref, selected.entryId)}>
                  仕事づくりの例：会社の課題と本人の貢献を結ぶ <ArrowRight size={15} />
                </Link>
              )}
              <Link href={companions.toolkitHref}>{companions.toolkitLabel}</Link>
              <Link href={companions.reportHref}>{companions.reportLabel}</Link>
            </nav>
            </details>
            <SceneLink entry={selected.entryId} />
          </article>
        )}
      </section>
      <ConsultationOptions />
      <ProofreadingFlagshipExample kind="case" nextAction={
        <Link href={`${base}/case-readings?case=attendance-before-applying#case-detail`}
          onClick={(event) => selectRelatedCase(event, 'attendance-before-applying')}>
          応募前に勤務や介助が未定の相談で、ほかの返事を比べる
        </Link>
      } />
    </>
  );
}

function GuideSurface({ initialSystemId }: { initialSystemId?: string }) {
  const nextSiteHref = useNextSiteHref();
  const nextSiteLinkMode = useNextSiteLinkMode();
  const returnTo = useConsultationReturn();
  const [addition,setAddition]=useState<{id:string;row:DesignRoute}>();
  const concise = nextSiteLinkMode === 'isolated_root';
  const model = NBL_CONSULTATION_CASE_V2_READER_PRODUCTION;
  const [topicsOpen, setTopicsOpen] = useState(false);
  const [showDesign, setShowDesign] = useState(
    Boolean(initialSystemId && workDesignEntry(initialSystemId)),
  );
  const [hasVisitedDesign, setHasVisitedDesign] = useState(showDesign);
  const [fragment, setFragment] = useState('');
  const [savedTopic, setSavedTopic] = useState('');
  const [selectedId, setSelectedId] = useState(
    model.guides.find((guide) => guide.systemId === initialSystemId)?.systemId ?? 'WDG2-04',
  );
  const selected = workGuideReaderCopy(
    model.guides.find((guide) => guide.systemId === selectedId) ?? model.guides[0],
  );
  const relatedCases = selected.linkedCaseBriefIds
    .map((id) => model.cases.find((item) => item.sourceBriefId === id))
    .filter((item): item is (typeof model.cases)[number] => Boolean(item));
  const concreteConditions = selected.currentGuideFrameIds
    .map((frameId) => NBL_WORK_DESIGN_GUIDE_V2_CURRENT_FRAMES.find((frame) => frame.frameId === frameId))
    .filter((frame): frame is (typeof NBL_WORK_DESIGN_GUIDE_V2_CURRENT_FRAMES)[number] => Boolean(frame));
  const selectedVisual = guideSystemVisuals[selected.systemId];
  const readingGuides = workDesignReadingOrder.map(
    (id) => workGuideReaderCopy(model.guides.find((guide) => guide.systemId === id)!),
  );
  const selectedEntry = workDesignEntry(selected.systemId);
  const knowledge = workDesignCoreTopics[selected.systemId];
  const supportTheme = organizationChecks.find((check) => check.id === (returnTo?.reply.theme ?? selectedEntry?.supportTheme));

  const pattern = workplaceDesignPatterns[selected.systemId];
  const readingIndex = readingGuides.findIndex((guide) => guide.systemId === selected.systemId);

  function readSavedTopic() {
    try {
      const raw = window.localStorage.getItem('nbl-workplace-design-package-v1');
      const saved = raw ? JSON.parse(raw) : null;
      setSavedTopic(
        saved?.version === 1 && Array.isArray(saved.topics) && Array.isArray(saved.values)
          ? (saved.topics.find((id: unknown) => typeof id === 'string' && workDesignEntry(id)) ?? 'WDG2-04')
          : '',
      );
    } catch {
      setSavedTopic('');
    }
  }

  useEffect(() => {
    const syncLocation = (href: string) => {
      const url = new URL(href, window.location.origin);
      const id = url.searchParams.get('system');
      const hash = url.hash.slice(1);
      const validId = id && workDesignEntry(id) ? id : undefined;
      if (id && !validId) return;
      if (validId) setSelectedId(validId);
      const open = Boolean(
        validId || (hash && !['guide-browser', 'guide-all-topics', 'own-decision-note','previous-edition'].includes(hash)),
      );
      setShowDesign(open);
      if (open) setHasVisitedDesign(true);
      if (hash === 'guide-all-topics') setTopicsOpen(true);
      setFragment(hash);
      readSavedTopic();
    };
    const followBrowser = () => syncLocation(window.location.href);
    if (window.location.search || window.location.hash || !initialSystemId) followBrowser();
    else readSavedTopic();
    window.addEventListener('hashchange', followBrowser);
    window.addEventListener('popstate', followBrowser);
    Router.events?.on('routeChangeComplete', syncLocation);
    return () => {
      window.removeEventListener('hashchange', followBrowser);
      window.removeEventListener('popstate', followBrowser);
      Router.events?.off('routeChangeComplete', syncLocation);
    };
  }, [initialSystemId]);

  // A citation or a consultation may point directly into a chapter or a saved form.
  useEffect(() => {
    if (!fragment) return;
    const target = document.getElementById(fragment);
    if (!target) return;
    for (let node: HTMLElement | null = target; node; node = node.parentElement) {
      if (node instanceof HTMLDetailsElement) node.open = true;
    }
    const frame = window.requestAnimationFrame(() => target.scrollIntoView?.({ block: 'start' }));
    return () => window.cancelAnimationFrame(frame);
  }, [fragment, selectedId, showDesign]);

  function themeHref(id: string, anchor = 'guide-detail') {
    return withConsultationOrigin(`?system=${id}#${anchor}`, returnTo);
  }
  function openTheme(event: MouseEvent<HTMLAnchorElement>, id: string, anchor = 'guide-detail') {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setSelectedId(id);
    setHasVisitedDesign(true);
    setShowDesign(true);
    setFragment(anchor);
    void Router.push(window.location.pathname + themeHref(id, anchor), undefined, {
      shallow: true,
      scroll: false,
    });
    focusFlagshipTarget(anchor, anchor === 'guide-detail' ? 'guide-detail-title' : anchor);
  }
  function showDirectory(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const target = withConsultationOrigin(window.location.pathname + '#guide-browser', returnTo);
    setShowDesign(false);
    setFragment('guide-browser');
    readSavedTopic();
    void Router.push(target, undefined, { shallow: true, scroll: false });
    focusFlagshipTarget('guide-browser', 'guide-browser-title');
  }

  const relatedDecisions = (
    <WorkDesignReadingStep part="together" systemId={selected.systemId}>
      {designDependencies(selected.systemId).map((item) => (
        <p key={item.id} className={guideLayout.connection}>
          {item.reason}{' '}
          <a href={themeHref(item.id)} onClick={(e) => openTheme(e, item.id)}>
            {workDesignEntry(item.id)?.heading} →
          </a>
        </p>
      ))}
    </WorkDesignReadingStep>
  );

  return (
    <div className={guideLayout.guide}>
      {concise && <EarlierEditionNotice>閲覧資料を仕事設計ガイドにまとめました。職場で試す案と見直し方を、テーマごとに一枚に印刷できます。</EarlierEditionNotice>}
      <div className={guideLayout.index} hidden={showDesign}>
        <header className={guideLayout.cover}>
          <div>
            <h1>仕事設計ガイド</h1>
            <p className={guideLayout.promise}>
              {concise?<>人の持ち味を、<br/>事業の力に。</>:<>残したい仕事から、<br/>分担を考える。</>}
            </p>
            <p className={guideLayout.intro}>
              {concise?'誰かが休むと止まる仕事。採用では見逃していた腕前。仕事の組み方を少し変えると、今いる人も、新しく働く人も力を出せる場面が増えます。':'たとえば、通院で早く帰る日も、得意先の担当は続けたい。どの仕事を移し、どの判断を本人に残すか。職場で相談する案をつくれます。'}
            </p>
          </div>
          <img
            src="/images/next-nbl-work-design/workplace-options-v1.webp"
            width="1100"
            height="620"
            alt="相談する人、静かな席で作業する人。同じ職場で働き方を選ぶ場面。"
          />
        </header>
        {concise && <><a className={guideLayout.back} href="#guide-browser">10の設計図から選ぶ ↓</a><WorkDesignScale/></>}
        <nav id="guide-browser" className={guideLayout.start} aria-labelledby="guide-browser-title">
          <h2 id="guide-browser-title" tabIndex={-1}>
            {concise?'仕事に生かしたい工夫を一つ選ぶ':'職場で変えたいことは？'}
          </h2>
          {concise ? <div id="guide-all-topics" className={guideLayout.network}>
{[['仕事を組む','03','04'],['環境を整える','05','08'],['本人と決める','01','02'],['支援をつなぐ','06','07'],['先をひらく','09','10']].map(([label,...ids])=><div key={label}><h3>{label}</h3>{ids.map(n=>{const id='WDG2-'+n;return <a key={id} href={themeHref(id)} onClick={e=>openTheme(e,id)}><WorkDesignTopicIcon systemId={id}/><strong>{workDesignEntry(id)?.heading}</strong><span>{businessUses[id]}</span></a>})}</div>)}</div> : <><div className={guideLayout.doors}>
            {entryThemes.map(({ systemId: id, heading, entryExample }) => (
              <a key={id} href={themeHref(id)} onClick={(event) => openTheme(event, id)}>
                <WorkDesignTopicIcon systemId={id} />
                <strong>{heading}</strong>
                <span>{entryExample}</span>
                <ArrowRight className={guideLayout.doorArrow} aria-hidden="true" size={18} />
              </a>
            ))}
          </div>
          <details
            className={guideLayout.contents}
            id="guide-all-topics"
            open={topicsOpen}
            onToggle={(e) => setTopicsOpen(e.currentTarget.open)}
          >
            <summary id="guide-all-topics-title">全10テーマから探す</summary>
            <ul>
              {readingGuides.map((guide) => (
                <li key={guide.systemId}>
                  <a href={themeHref(guide.systemId)} onClick={(e) => openTheme(e, guide.systemId)}>
                    <WorkDesignTopicIcon systemId={guide.systemId} />
                    <span>{guide.readerTitleJa}<small aria-hidden="true">{workDesignEntry(guide.systemId)?.problem}</small></span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </details></>}
          <div className={guideLayout.personal}>
            {savedTopic && (
              <a
                href={themeHref(savedTopic, 'workplace-design-package')}
                onClick={(e) => openTheme(e, savedTopic, 'workplace-design-package')}
              >
                保存した設計案を開く
              </a>
            )}
            <OwnDecisionNoteLink kind="work" />
          </div>
        </nav>
      </div>
      <OwnDecisionNote kind="work">
        {(consultationReply) => consultationReply ? (
          <Link href={ownConsultationReplyHref(supportToolHref())}>支援機関からの返事も考える →</Link>
        ) : <>
          <Link href={`${base}/case-readings${ownDecisionNoteHref}`}>本人が希望や別案を整理する →</Link>
          <Link href={supportToolHref() + ownDecisionNoteHref}>支援の担当・時間・費用の案を書く →</Link>
        </>}
      </OwnDecisionNote>
      {hasVisitedDesign && (
        <div hidden={!showDesign} className={guideLayout.selected}>
          <article id="guide-detail" className={guideLayout.sheet} aria-labelledby="guide-detail-title">
            <a
              className={guideLayout.back}
              href={withConsultationOrigin(
                nextSiteHref(base + '/work-design-views-guide') + '#guide-browser',
                returnTo,
              )}
              onClick={showDirectory}
            >
              ← 仕事設計ガイドのテーマ一覧
            </a>
            <h1 id="guide-detail-title" tabIndex={-1}>
              <WorkDesignTopicIcon systemId={selected.systemId} />
              <span>{selected.readerTitleJa}</span>
            </h1>
            {returnTo && <ConsultationReply reading={returnTo} side="work" theme={selected.systemId} />}
            {concise ? <><WorkDesignSheet id={selected.systemId} choose={row=>setAddition({id:selected.systemId,row})} href={themeHref} follow={openTheme}/>
              {fragment==='employment-work-plan' && <AxiomEmploymentWorkPlan download={<a href="#workplace-design-package">会議用の案を書いて保存する →</a>}/>}</> : <>
            <p className={guideLayout.scope}><strong>{selectedEntry?.ask}</strong> {knowledge.lead}</p>
            <WorkDesignTopicReader key={selected.systemId} systemId={selected.systemId} topic={knowledge} />
            <div key={selected.systemId + '-handbook'} id="guide-handbook" className={guideLayout.handbook} tabIndex={-1}>
              <WorkDesignDiagram systemId={selected.systemId} />
              <h2 className={guideLayout.lensesHeading}>設計例を四つの視点から読む</h2>
              {selected.systemId === 'WDG2-04' ? (
                <AxiomWorkTimeGuide
                  visual={selectedVisual}
                  relatedDecisions={relatedDecisions}
                  frameTitles={concreteConditions.map((frame) => frame.titleJa)}
                  relatedCases={relatedCases}
                />
              ) : selected.systemId === 'WDG2-05' ? (
                <AxiomWorkAccessGuide
                  compareEquipmentConditions
                  visual={selectedVisual}
                  relatedDecisions={relatedDecisions}
                  frameTitles={concreteConditions.map((frame) => frame.titleJa)}
                  relatedCases={relatedCases}
                />
              ) : (
                <AxiomWorkSystemGuide
                  guide={selected}
                  compareJobConditions
                  entry={workDesignEntry(selected.systemId)!}
                  visual={selectedVisual}
                  relatedDecisions={relatedDecisions}
                  frameTitles={concreteConditions.map((frame) => frame.titleJa)}
                  relatedCases={relatedCases}
                />
              )}
            </div>
            <div className={guideLayout.printBrief}>
              <h2>{pattern.title}</h2>
              <dl>
                <dt>職場で整えること</dt><dd>{pattern.change}</dd>
                <dt>本人に返すこと</dt><dd>{selectedEntry?.reply}</dd>
                <dt>本人が選べること</dt><dd>{pattern.choice}</dd>
                <dt>一緒に決めること</dt><dd>{designDependencies(selected.systemId).map(item => item.reason).join(' ')}</dd>
                <dt>試した後の見直し</dt><dd>{pattern.review}</dd>
                <dt>打合せの記録</dt><dd>試せたこと・まだ試せない理由　＿＿＿＿＿＿＿＿＿＿＿＿＿＿</dd>
                <dd>次に確認する担当　＿＿＿＿＿＿　本人と見直す日　＿＿＿＿＿＿</dd>
              </dl>
            </div>

            </>}
            <nav className={styles.readingNavigation} aria-label="ガイドを順に読む">
              <p>
                目次の {readingIndex + 1} / {readingGuides.length}
              </p>
              <div>
                {[readingIndex - 1, readingIndex + 1]
                  .filter((index) => readingGuides[index])
                  .map((index) => {
                    const guide = readingGuides[index];
                    return (
                      <a
                        key={guide.systemId}
                        href={themeHref(guide.systemId)}
                        onClick={(e) => openTheme(e, guide.systemId)}
                      >
                        {index < readingIndex ? '← 前へ' : '次へ'}　{guide.readerTitleJa}
                      </a>
                    );
                  })}
              </div>
            </nav>
            <button className={guideLayout.print} type="button" onClick={() => window.print()}>
              <Printer size={15} aria-hidden="true" /> {concise?'設計図と記入欄を印刷':'設計例の要点を印刷'}
            </button>
          </article>
          {returnTo && <a className={guideLayout.editLink} href="#decision-note">元の相談に返す案を書く</a>}
          <WorkplaceDesignPackage initialTopic={selected.systemId} addition={addition} />
          <div className={guideLayout.library}>
            {concise && supportGuideConnections[selected.systemId] && <SupportPracticeConnection theme={supportGuideConnections[selected.systemId]} fromCase={returnTo}/>}
            {concise && ['WDG2-03','WDG2-06'].includes(selected.systemId) && <nav aria-label="仕事づくりの例と出典" className={styles.nextProductActions}>
              <Link href={withConsultationOrigin(employmentWorkPlanHref, returnTo)}>採用・復職の仕事づくりを考える</Link>
              {selected.systemId==='WDG2-03' && <><Link href="/case-readings?case=ojt-as-teaching-work-system#case-detail">教える仕事の分担を相談事例で読む</Link>
              <a href="/references/work-design-guide-jeed-2026.html">JEED 2026参照用の保存版（2026年9月10日）</a></>}
            </nav>}
            {(!concise || returnTo || fragment === 'decision-note') && <details data-section="" key={selected.systemId + '-handoff'}>
              <summary>本人への返事と、支援機関への相談</summary>
              <section
                id="decision-note"
                className={styles.decisionAnchor}
                tabIndex={-1}
                aria-label="仕事の変更案を残す"
              >
                <FlagshipDecisionNote
                  originatingReading={returnTo === undefined ? null : (returnTo?.key ?? '')}
                  kind="work"
                  replyHint={returnTo?.reply.work ?? workDesignEntry(selected.systemId)?.reply}
                  contextId={selected.systemId}
                  contextTitle={selected.readerTitleJa}
                  question={returnTo ? [returnTo.reference, returnTo.reply.work].join('\n') : selected.readinessQuestionJa}
                  sourceHref="#guide-detail"
                  publicContext={[
                    ...(returnTo ? [returnTo.entry.outcomeRevisionJa, '以下はテーマの共通例です。事例の事実とは分けます。'] : []),
                    workSystemPracticalExamples[selected.systemId]?.readerPurpose ?? selected.purposeJa,
                    ...selected.individualizationQuestionsJa,
                    ...selected.burdenAndEquityChecksJa,
                    selected.stopAndEscalationJa,
                  ]}
                  references={[
                    ...(returnTo ? [{ label: '元の相談事例', href: nextSiteHref(returnTo.href.replace('#decision-note', '#case-detail')) }] : []),
                    {
                      label: `NBL仕事設計ガイド「${selected.readerTitleJa}」`,
                      href: nextSiteHref(
                        `${base}/work-design-views-guide?system=${selected.systemId}#guide-detail`,
                      ),
                    },
                    {
                      label: 'JEED資料の参照箇所を収めた保存版（2026-09-10）',
                      href: nextSiteHref(`${base}/references/work-design-guide-jeed-2026.html`),
                    },
                  ]}
                />
                <p>
                  外部の人や費用が必要なら、引き受けられる範囲と期限を支援機関に確かめます。
                </p>
                <nav
                  className={styles.nextProductActions}
                  aria-label="仕事の変更案を本人と支援機関へつなぐ"
                >
                  {returnTo ? (
                    <Link href={returnTo.href}>元の相談メモに戻る　{returnTo.title}</Link>
                  ) : nextSiteLinkMode === 'isolated_root' ? (
                    <Link href="/ask-for-work">相談相手に何を頼むか、本人が文面を選ぶ</Link>
                  ) : (
                    relatedCases
                      .map((item) => (
                        <Link
                          key={item.caseId}
                          href={`${base}/case-readings?case=${item.caseId}#case-detail`}
                        >
                          本人の希望と別案を確かめる　{item.titleJa}
                        </Link>
                      ))
                  )}
                  <Link
                    href={withConsultationOrigin(
                      supportTheme
                        ? supportToolHref(supportTheme.id)
                        : supportToolHref() + '#support-overview',
                      returnTo,
                    )}
                  >
                    {supportTheme
                      ? `支援機関の体制を確かめる　${supportTheme.short}`
                      : '支援機関に確かめるテーマを選ぶ'}
                  </Link>
                </nav>
              </section>
              {!concise && supportGuideConnections[selected.systemId] && (
                <SupportPracticeConnection
                  theme={supportGuideConnections[selected.systemId]}
                  fromCase={returnTo}
                />
              )}
            </details>}
            {concise && fragment.startsWith('proofreading-') && <ProofreadingFlagshipExample kind="work" nextAction={<Link href={withConsultationOrigin(employmentWorkPlanHref,returnTo)}>任せる工程と教える時間を決める</Link>}/>}
            {!concise && <details key={selected.systemId + '-resources'}>
              <summary>会議用の資料・出典・保存版</summary>
              <nav aria-label="このテーマで使える資料" className={styles.nextProductActions}>
                <SceneLink entry={selected.systemId} />
                {selected.systemId === 'WDG2-09' && (
                  <>
                    <Link href={`${base}/edition-inspection#meeting`}>
                      検品で見つけた貢献を、会議で考える <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                    <Link href="/resources/songs/mae-ni-susumenai-mama-de#next-role">
                      評価されても役割が変わらない人の歌「前に進めないままで」{' '}
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </>
                )}
                <Link href={workbookHref('book2')}>実施と受渡しの会議用様式へ →</Link>
                <Link href={workbookHref('book3')}>結果と再判断へ →</Link>
                <Link href={`${base}/case-readings`}>
                  相談の一言から確かめる <ArrowRight size={15} />
                </Link>
                <Link href={guideCompanions(selected.systemId).toolkitHref}>
                  {guideCompanions(selected.systemId).toolkitLabel}
                </Link>
                <Link href={guideCompanions(selected.systemId).reportHref}>
                  {guideCompanions(selected.systemId).reportLabel}
                </Link>
              </nav>
              <p className={styles.legacyGuideLink}>
                <Link href={withConsultationOrigin(employmentWorkPlanHref, returnTo)}>
                  採用・復職の仕事づくりを考える
                </Link>
                <br />
                <Link href={`${base}/case-readings?case=no-consultation-low-signal#case-detail`}>
                  相談が少ない職場の事例を読む
                </Link>
                <br />
                <a href={nextSiteHref(`${base}/references/work-design-guide-jeed-2026.html`)}>
                  JEED 2026参照用の保存版（2026年9月10日）
                </a>
                <>
                  <br /><Link href="/work-design-views-guide">現行公開版「未来の仕事・社会参加設計ガイド」を別版として見る</Link>
                </>
              </p>
              <ProofreadingFlagshipExample
                kind="work"
                nextAction={
                  <Link href={withConsultationOrigin(employmentWorkPlanHref, returnTo)}>
                    職場の仕事づくり計画に、任せる工程と教える時間を書く
                  </Link>
                }
              />
            </details>}
          </div>
        </div>
      )}
    </div>
  );
}

type NextSiteSearchResult = {
  id: string;
  kind: (typeof searchFeatures)[number]['kind'] | '場面から探す' | '相談事例' | '仕事設計' | '支援の実践・体制' | 'サイト' | '公開資料による取材' | '現実との照合' | '相談先' | '相談メモ' | '無料教材・15分' | '無料教材・25分' | '用語集' | '研究抄録' | '冬の音楽フェス' | SearchWork['kind'];
  title: string;
  summary: string;
  href: string;
  searchable: string;
  topics?: string[];
};

const noWorks: SearchWork[] = [];
const batch = 8;
// One in-memory return point for Back. Never put typed text in a URL,
// storage, history.state, a request or an analytics event.
let lastSearch: {key:string; query:string; filter:string; limit:number} | undefined;
const resultLabels: Record<string, string> = {
  'employment-guide': '図解テキスト', 'employment-primer': '入門書',
  'material-textbook': '実践テキスト', 'material-research': '研究資料', 'material-policy': 'NBLの提言',
  'no-certificate-choice': '難病と仕事', 'disclosure-choice': '職場との相談', 'task-ask': '依頼文をつくる',
  'task-work': '分担を試す', 'task-support': '勤務を確かめる', 'december-brief-feature': '国の案を読む',
  'employment-support-layers': '支援の仕組み', 'employment-basics': '制度の解説', 'employment-rare-disease': '難病と仕事',
  'virtual-news': '架空の新聞', 'bookshop-feature': '短編', 'reports': '特集と論考',
  'work-choice-forum': '討議と共同宣言', 'work-condition-forum': '研究・実践発表会',
  'employment-dictionary': '風刺と解説', 'support-practice-tool': '実務の道具',
};
function resultLabel(item:NextSiteSearchResult) {
  if (item.kind === '音楽') return item.href.startsWith('/editions/') ? '冬のフェス' : '春のフェス';
  if (item.kind === '辞典') return '悪魔の辞典';
  if (item.kind === '総合政策案') return 'NBLの政策提言';
  if (item.kind === '創作講演・第1弾') return '創作発表・第1弾';
  if (item.kind === '図解テキスト' && item.id.startsWith('guide-p')) return '図解テキスト　' + item.id.slice(7) + '頁';
  if (item.id === 'abstract-reading-guide') return '抄録の読み方';
  if (item.kind === '研究抄録' && item.id.startsWith('abstract-NBL-RK-')) return '研究抄録　' + Number(item.id.slice(-4));
  return resultLabels[item.id] ?? (item.kind === 'サイト' ? '案内' : item.kind);
}

function SearchSurface({ works = noWorks }: { works?: SearchWork[] }) {
  const model = NBL_CONSULTATION_CASE_V2_READER_PRODUCTION;
  const published = useNextSitePublished();
  const linkMode = useNextSiteLinkMode();
  const showReviewEditions = published || linkMode === 'isolated_root' && process.env.NBL_LOCAL_REVIEW_EDITIONS === 'true';
  const [query, setQuery] = useState('');
  const resolveHref = useNextSiteHref();
  const [filter, setFilter] = useState('すべて');
  const [limit, setLimit] = useState(batch);
  useEffect(() => {
    function restore() {
      if (!location.pathname.endsWith('/search')) return;
      const scene = location.hash.startsWith('#topic');
      const saved = !scene && lastSearch?.key === history.state?.key ? lastSearch : undefined;
      setFilter(saved?.filter ?? 'すべて');
      setLimit(saved?.limit ?? batch);
      setQuery(scene ? '' : saved?.query ?? new URLSearchParams(location.search).get('q') ?? '');
    }
    restore();
    window.addEventListener('popstate', restore);
    window.addEventListener('hashchange', restore);
    return () => {
      window.removeEventListener('popstate', restore);
      window.removeEventListener('hashchange', restore);
    };
  }, []);

  const results = useMemo<NextSiteSearchResult[]>(() => {
    const siteEntries: NextSiteSearchResult[] = [
      ...(selectedEdition ? searchFeatures : []),
      ...Object.values(homeGuides).map(({ id, href, title, lead }): NextSiteSearchResult => ({
        id: 'guide-' + id, title, summary: lead, href, kind: 'サイト', searchable: title,
      })),
      {
        id: 'employment-primer', kind: 'サイト', title: '就労支援入門　NBL Primer',
        summary: '働けるかどうかは、何で決まる？　青果店の求人票になかった仕事が生まれるまでと、働き始めてから。',
        href: '/employment-primer', searchable: '初めて 入門書 基本 全体像 プライマー 教科書 みかん 菜月 絵本 雇用率 合理的配慮 ジョブコーチ 電話応対',
      },
      ...Object.entries(employmentTasks).map(([id,task]):NextSiteSearchResult => ({
        id:'task-'+id, kind:'サイト', title:task.title, summary:task.summary, href:task.href,
        searchable: task.audience+' '+({ask:'連絡 保留 相談文',work:'早退 分担 勤務時間',support:'訪問 代行 予算 当番'}[id] ?? ''),
      })),
      {
        id: 'employment-intro', kind: 'サイト', title: '整備工場の求人　三社を紹介した。選べる仕事は増えた？',
        summary: '相談に持ってきた整備工場の求人票。電話応対必須の一行を読み直す。',
        href: '/employment-intro', searchable: '就労支援入門 はじめて 学ぶ 教科書 一般求人 修理予約',
      },
      {
        id: 'policy-meeting', kind: 'サイト', title: '政策提案　木曜に返事をしたのに、金曜の応募を逃した。',
        summary: '自治体の委託契約に入れる一項と、必要な人員、費用を会議で考える。',
        href: '/policy-meeting', searchable: '議案 政策提案 総合政策案 応募締切 予算 面接 自治体 委託',
      },
      {
        id: 'consultation-catalog', kind: '相談事例', title: '相談事例',
        summary: '相談の言葉から事例を読み比べ、本人が望む仕事や、選び直すために知りたい条件を持ち帰れます。',
        href: base + '/case-readings', searchable: '相談集 事例集 働き方 希望 相談支援',
      },
      {
        id: 'work-design-guide', kind: '仕事設計', title: '仕事設計ガイド',
        summary: '教え方や分担を普段から変えるか、必要なときに手配するか。10の設計図から、今の職場で試せる工夫を選びます。',
        href: base + '/work-design-views-guide', searchable: '企業 実務 職務設計 職場設計 合理的配慮 包摂経営 分担 副作用 評価 人事 ガイド',
      },
      {
        id: 'employment-basics', kind: 'サイト', title: '障害者雇用・就労支援の基本　法律のどこを変えるか',
        summary: '障害者基本法、障害者総合支援法、障害者雇用促進法を読み、今できることと改正が必要な条文を引く早見表。',
        href: '/employment-basics', searchable: '合理的配慮 就労定着支援 重度訪問介護 難病 手帳 雇用率 通勤', topics: ['法改正', '障害者基本法', '障害者雇用促進法', '障害者総合支援法'],
      },
      {
        id: 'employment-support-layers', kind: 'サイト', title: '支援の3層　障害者雇用は、なぜ重く見えるのか',
        summary: '在職中の人が配慮を求めにくい理由と、初めて採用する企業の不安。職場の調整、専門支援、継続する支援の費用を誰が担うか。',
        href: '/employment-support-layers', searchable: '３層 三層 スティグマ 掘り起こし 中途障害者 内部障害 発達障害 雇用負担 雇用率ビジネス 障害者扱い', topics: ['支援の3層', '支援の三層', '自己申告', '障害者雇用ビジネス'],
      },
      {
        id: 'employment-rare-disease', kind: 'サイト', title: '難病と仕事　採用された。通院のことは言い出せない。',
        summary: '手帳のない難病の人が一般求人で採用された後も、安心して配慮を求められるか。調査と職場の応答、失業中の人に限る個別認定案を読む。',
        href: '/employment-rare-disease', searchable: '障害者手帳 障害者求人 採用のメリット 治療と仕事の両立支援 雇用率 病名 開示 在職者 相談 差別禁止 合理的配慮', topics: ['難病と仕事', '一般求人', '通院', '両立支援'],
      },
      {
        id: 'employment-amendments', kind: 'サイト', title: '障害者雇用・就労支援の新旧対照表',
        summary: '「その能力に応じて」「有為な職業人として自立」をどう改めるか。現行条文とNBLの改正条文案、提案の理由を読む。',
        href: '/employment-amendments', searchable: '基本法第18条 雇用促進法第4条 第5条 パターナリズム 就労定着支援 実雇用率', topics: ['新旧対照表', '改正条文案'],
      },
      {
        id: 'employment-dictionary', kind: 'サイト', title: '障害者雇用・就労支援の悪魔の辞典',
        summary: '「自己決定」「自立」「職業準備性」などの言葉を風刺と本来の意味、NBLの提案で読み比べる一覧表。',
        href: '/employment-dictionary', searchable: '辞書 誤用 用語集 就労困難性 職業リハビリテーション 適職 職場定着 障害者手帳', topics: ['悪魔の辞典', '用語集'],
      },
      {
        id: 'editorial-questions', kind: 'サイト', title: 'NBLが社会に問うこと',
        summary: '選べなかった仕事の記録、支援の人手と財源、AIが生む時間と富の使い道。三つの問いと、NBLがそれを選んだ理由を読めます。',
        href: '/questions', searchable: 'このサイトを生んだ問い 仕事と暮らしの問い、NBLの今の答え 質問 第一原理 AI 支援モデル パラダイムシフト', topics: ['問い'],
      },
      {
        id: 'readings', kind: 'サイト', title: '読み物と作品',
        summary: '物語、音楽・マンガ、フォーラム、ニュースやレポートを選べます。',
        href: '/readings', searchable: '文化 小説 創作 芸術 特集', topics: ['作品'],
      },
      {
        id: 'events', kind: 'サイト', title: 'フォーラムと音楽祭',
        summary: '二つの創作フォーラムと音楽祭の会場案内。',
        href: '/events', searchable: '大会 イベント バーチャルフォーラム', topics: ['フォーラム'],
      },
      {
        id: 'work-choice-forum', kind: 'サイト', title: '創作フォーラム第2弾　障害者雇用と福祉の改革で、働く選択は広がるか',
        summary: '雇用と福祉、現場と政策、経営と就労支援の対立を、五つの分科会から共同宣言へ。',
        href: '/events/work-choice-forum', searchable: 'バーチャルフォーラム 第二弾 共同宣言 仕事の質 研修 所得保障 キャリア 送迎 就労継続支援A型 B型 工賃 異議 介助',
      },
      {
        id: 'work-condition-forum', kind: 'サイト', title: '創作フォーラム第1弾　働ける条件を設計する',
        summary: '職務創出、援助付き就業、意思伝達支援。六つの会場に22の研究・実践発表。',
        href: '/events/work-condition-forum', searchable: 'バーチャルフォーラム 第一弾 研究会 シンポジウム',
      },
      {
        id: 'teaching-sample', kind: 'サイト', title: '管理職の演習　教える係を断ったら',
        summary: '同僚を教えてきた人が入力の仕事に集中したいとき、評価と来週の分担を書き分けます。',
        href: '/teaching-sample', searchable: '教材 研修 人事 教える係 引き継ぎ 評価 勤務表',
      },
      {
        id: 'practice-workbook', kind: 'サイト', title: '会議用ワークブック',
        summary: '会議で扱う問いを選び、判断とその理由を手元の一枚に残します。',
        href: base + '/practice-workbook', searchable: '会議用 ワークシート 記録 保存',
      },
      {
        id: 'collaboration', kind: 'サイト', title: '資料の訂正・別案',
        summary: '資料への疑問や異論を手元で下書きし、編集部への伝え方を選べます。',
        href: base + '/public-collaboration', searchable: '訂正 異議 改善提案 GitHub 連絡',
      },
      {
        id: firstDayAssistance.slug,
        kind: 'サイト',
        title: firstDayAssistance.title,
        summary: firstDayAssistance.summary,
        href: firstDayAssistance.href,
        searchable: firstDayAssistance.searchable,
      },
      {
        id: 'proofreading-before-job-opening',
        kind: '相談事例',
        title: '校正の仕事をしたい。求人は、まだない。',
        summary: '出版社と支援機関の返事を聞いて、本人がどんな校正の仕事を望み、何を今は保留するかを考える架空例です。',
        href: `${base}/case-readings${proofreadingExampleHref}`,
        searchable: '校正 出版社 編集 原稿 照合 求人前 架空例 本人の希望 介助',
      },
      {
        id: 'employment-guide', kind: 'サイト', title: '図解テキスト　障害・病気と働くこと',
        summary: '障害や病気による支援ニーズ24項目、職場のマンガと実務の13章。全64頁。',
        href: '/materials/guide',
        searchable: '就労支援 教科書 障害別 支援ニーズ 図解 学ぶ 研修 事例 マンガ イラスト',
      },
      {
        id: 'materials',
        kind: 'サイト',
        title: 'NBL資料集',
        summary: '就労支援の図解テキストと実践編、総合政策案、研究抄録集の本文・目次を開けます。',
        href: '/materials',
        searchable: '資料集 研究資料 教科書 政策案 財源 抄録集 学習',
      },
      ...materialCatalog.filter((item) => ['textbook', 'policy', 'research'].includes(item.slug)).map((item): NextSiteSearchResult => ({
        id: `material-${item.slug}`,
        kind: 'サイト',
        title: item.slug === 'research' ? item.title : `${item.slug === 'textbook' ? '実践テキスト' : '総合政策提言'}　${item.title}`,
        summary: item.slug === 'policy' ? '支援の決定が応募に間に合わない。誰が先に人を確保し、費用を払うか。国と地方の役割を結ぶNBLの提言です。'
          : item.slug === 'research' ? '原抄録140件を検索できます。まず6分野18件を読むための概要版と、数字の読み方を考える横断解説も。'
          : '「運ぶのはお願いしたい。仕入れは私が決めたい」。一つの店の物語から支援の判断を練習する別冊。',
        href: `/materials/${item.slug}`,
        topics: item.slug === 'policy' ? ['政策', '制度', '財源'] : item.slug === 'research' ? ['研究', '抄録'] : ['実践テキスト'],
        searchable: `${item.label} ${item.description} ${item.count} ${item.slug === 'research' ? '抄録 論文 反証 根拠 研究' : item.slug === 'textbook' ? '教科書 働く条件をつくり直す 実践テキスト チャート 未来が相談に来たよ 教材 研修 学習 教える 章' : '政策 制度 財源 人員 予算 所得 移行'}`,
      })),
      ...Object.entries(workForkEditions).map(([slug, edition]): NextSiteSearchResult => ({
        id: slug,
        kind: 'サイト',
        title: edition.title,
        summary: edition.summary,
        href: `${base}/${slug}`,
        searchable: edition.searchable,
      })),
      ...(showReviewEditions ? [{
        id: 'regional-national-proposals',
        kind: 'サイト' as const,
        title: '国・地方への共同提言案',
        summary: '国の予算・立法と、地方の協定・勤務・本人への返答を検討する資料。',
        href: '/materials#november-editions',
        searchable: '国 地方 自治体 共同提言 予算 政策',
      }] : []),
      {
        id: 'support-practice-tool',
        kind: 'サイト',
        title: '支援者・機関チェックリスト',
        topics: ['支援実践・体制改善ツール', '機関の体制', '支援機関'],
        summary:
          '支援者が行うことと、方針・担当・勤務時間・連携を並べ、支援を届けるために変えられる条件を探します。',
        href: supportToolHref(),
        searchable:
          '支援機関 支援者 チェックリスト 管理者 地域連携 援助付き就業 職業準備性 NIVR JEED 134 147 167 180',
      },
      {
        id: 'employment-work-plan',
        kind: '仕事設計',
        title: '会社の課題と本人の貢献から、仕事をつくる',
        summary:
          '会社に必要な仕事と本人の希望から、仕事の組合せ・教え方・専門支援・評価をつなぎます。',
        href: employmentWorkPlanHref,
        searchable:
          '障害者雇用 難病 就労支援 企業 人事 現場 本業 経営 仕事づくり 職務 採用 復職 役割 育成 評価 OJT 支援機関 メモ 白紙',
      },
      {
        id: 'home',
        kind: 'サイト',
        title: nextSiteHome.title.split('｜')[0],
        summary: nextSiteHome.summary,
        href: base,
        searchable: 'トップ 入口 相談 職場 仕事設計 人の多様性',
      },
      {
        id: 'virtual-news',
        kind: 'サイト',
        title: 'バーチャルニュース',
        summary: '働き方や制度が変わった日を、架空の新聞記事で描きます。',
        href: '/virtual-news',
        searchable: '未来 社会 企業 地域 制度 ニュース 課題',
      },
      {
        id: 'news-reality', kind: 'サイト', title: '未来のニュースはどこまで実現した？',
        summary: '架空記事と現実の出来事を照合し、実現した部分、まだ確かめられないことを読み分けます。',
        href: virtualNewsRealityPath, searchable: '実現 現実 照合 実装 追跡 実在 研究 ラボ ニュース',
      },
      {
        id: 'programat-research', kind: '公開資料による取材', title: programAtReport.title,
        summary: 'ミシガン大学のProgramATを公開資料で取材。研究参加者がAIと試作したものと、職場で使うまでに残る条件を読みます。',
        href: programAtReport.path, searchable: 'ミシガン大学 ProgramAT 研究 現実 紙上取材 視覚障害 ラボ 実現 AI カメラ 試作',
      },
      ...nblVirtualNewsRealitySignals.filter(signal=>!selectedEdition || evidenceNotes.includes(signal.id)).map((signal): NextSiteSearchResult => ({
        id: signal.id, kind: '現実との照合', title: signal.headline,
        summary: signal.match, href: `${virtualNewsRealityPath}#${signal.id}`,
        searchable: [signal.dateLabel, signal.sourceStatusLabel, signal.gap, ...signal.sources.map(source => source.label)].join(' '),
      })),
      {
        id: 'reports',
        kind: 'サイト',
        title: 'NBLレポート',
        summary: selectedEdition ? '約束の順序や情報の伝わり方が仕事を変える。ゲーム理論の特集と、制度や仕事をめぐる論考。' : '現場の違和感を、社会の問いと仕事条件の構造へ深めます。',
        href: `${base}/articles-social-questions`,
        searchable: '記事 レポート 社会 問い 背景 政策',
      },
      {
        id: 'toolkit',
        kind: 'サイト',
        title: '図解・マンガ・研修素材',
        summary: 'トイレまでの道、体調の波、仕事の分担。相談や研修で一緒に見ながら話せる一枚を選べます。',
        href: `${base}/toolkit-studio`,
        searchable: '図解 4コマ 音楽 会議 研修 素材 アプリ',
      },
      {
        id: 'music',
        kind: 'サイト',
        title: '春の音楽フェス　働き方アップデート・フェス', topics: ['音楽', '歌', '音楽祭'],
        summary: '歌詞と音から、仕事・支援・暮らしを話し合うきっかけを選べます。',
        href: '/resources/songs',
        searchable: '音楽 歌 歌詞 曲 ソング 聴く フェス WORK UPDATE FEST 2026',
      },
      {
        id: 'song-mae-ni-susumenai-mama-de',
        kind: 'サイト',
        title: '前に進めないままで',
        summary: '歌を聴き、歌詞を読む。',
        href: '/resources/songs/mae-ni-susumenai-mama-de',
        searchable: '音楽 歌詞 前に進めないままで',
      },
      {
        id: 'condition-window',
        kind: 'サイト',
        title: '障害の種類と働く場面',
        summary: '朝礼の資料、作業中の合図、通勤の時間。働きにくさがどの場面で変わるか、九つの入口から考えます。',
        href: `${base}/work-condition-window`,
        searchable: '障害 疾病 難病 がん 精神 発達 身体 健康 仕事条件',
      },
      {
        id: 'projects',
        kind: 'サイト',
        title: 'プロジェクト',
        summary: '研究会、地域連携、人材育成を通じて、知識を共同実装へつなげます。',
        href: `${base}/projects`,
        searchable: 'プロジェクト 協働 相談 共同実装 地域 研究 人材育成',
      },
      {
        id: 'method',
        kind: 'サイト',
        title: linkMode === 'isolated_root' ? '二つの未来を考える　2036年の思考実験' : 'NBLの専門性：複雑な現実を、AIと探究する',
        summary: linkMode === 'isolated_root'
          ? 'AIが働くほど、私たちは自由になれるか。障害者雇用に見える分かれ道と、NBLの三つの道具。'
          : '仕事・健康・生活の関係を読み合わせ、確かめられる仮説へ。研究の蓄積を受け継ぐ方法と、まだ検証が必要なことを説明します。',
        href: `${base}/theory-method-trust`,
        searchable: '専門性 科学 研究 方法 根拠 AI ICF IPS 仮説 人間 権限 超知能 私の居場所は誰が決める 援助付き就業',
      },
      {
        id: 'boundary',
        kind: 'サイト',
        title: '運営者・お問い合わせ',
        summary: 'Next Being Labの運営責任者、資料の利用条件と、編集部への連絡方法を確認できます。',
        href: `${base}/about-boundary`,
        searchable: '運営者 運営責任者 研究所 編集部 連絡 問い合わせ お問い合わせ 著作権 資料利用',
      },
    ];

    siteEntries.push(
      { id: 'media-terms', kind: 'サイト', title: '音楽・画像の制作と利用', summary: '春のMP3の利用条件、冬の楽曲、歌詞や画像の転載、研修や動画で使うときの相談先。', href: base + '/about-boundary#media-terms', searchable: '楽曲利用 音源 曲を使う 写真 イラスト 二次利用 再配布 ライセンス CC-BY-NC 著作権 クレジット Suno 生成AI BGM' },
      { id: 'winter-attendance', kind: '相談事例', title: '応募の前に、帰りの介助を相談したい', summary: '一度の見学で頼めることと、就職後も毎週頼めること。職場と支援機関の返事を比べます。', href: base + '/case-readings?case=attendance-before-applying#case-detail', searchable: '帰りの介助 仕事の見学 在宅 撮影 木曜日' },
      { id: 'first-consultation', kind: '相談先', title: 'どこに相談しよう。仕事探しと、今の職場の困りごと', summary: '職場に伝える前のメモ、上司への切り出し方、地域のハローワークや職場の外の労働相談窓口へ。', href: base + '/case-readings#consultation-options', searchable: '相談したい 職場の外 困っている 転職 どこに相談すれば' },
      { id: 'my-note', kind: '相談メモ', title: '希望と迷いを手元に書き留める', summary: '今は決めたくないことも書けます。本人と周囲の人が別々に、相手に渡す欄を選べます。', href: base + '/case-readings#own-decision-note', searchable: '希望 辞める 続ける 保留 自分で書く' },
      { id: 'meeting-script', kind: '無料教材・15分', title: '同僚に教えた時間を、どう評価する？', summary: '職場で読み合わせる台本と配布用紙。利用条件を確かめて使えます。', href: '/edition-ict#meeting', searchable: '研修資料 教材 授業 評価 教える時間' },
      { id: 'first-day-script', kind: '無料教材・25分', title: '初日に必要な介助を、応募する前に確かめる', summary: '本人・職場・支援側が答えられることを分けて話し合うための進行案。', href: '/learning/first-day-meeting.html', searchable: '無料 介助 研修 進行案 教材' },
      { id: 'supported-employment', kind: '用語集', title: '援助付き就業とは', summary: '支援を利用しながら、実際の職場で仕事を学ぶ。支援に関する用語を確認できます。', href: '/employment-dictionary#support', searchable: '支援つき雇用 援助つき就業' },
      { id: 'participation-minor', kind: '研究抄録', title: '本人の参加と、保護や契約の判断を分ける', summary: '子どもと成人で異なる点を含め、本人の言葉をどう扱うかを考えます。', href: '/materials/research/NBL-RK-0095', searchable: '子ども 子供 保護者 意思決定支援' },
      { id: 'winter-lyrics', kind: '音楽', title: '冬の音楽フェス　歌詞を見ながら、一緒に歌う', summary: '好きな曲を選び「一緒に歌おう」を押すと、音楽に合わせて歌詞が進みます。', href: '/editions/winter/venue/index.html', searchable: '一緒に歌いたい 歌う カラオケ' },
      { id: 'bookshop-feature', kind: 'サイト', title: '5冊仕入れて、5冊売れた。', summary: '売り切れた後、空っぽの棚を何人が見に来たか。仕入れの相談に戻りたい書店員の物語。', href: '/bookshop', searchable: '仕入れ 水曜 書店 火曜 本屋' },
      { id: 'december-brief-feature', kind: 'サイト', title: '障害者雇用分科会の意見書案　仕事を選べる人は増えるか', summary: '2026年12月22日に向けて示された案をNBLが解説。雇用率、在職者、A型と発注、算定特例を読む。', href: '/december-brief', searchable: '12月22日 意見書案 移行費 継続費' },
      { id: 'no-certificate-choice', kind: 'サイト', title: '手帳がないときの応募と職場の相談', summary: '一般求人への応募、今の職場の調整、雇用率に数える条件を分けて読む。', href: '/employment-rare-disease', searchable: '手帳なし 手帳がない 手帳のない 障害者雇用率 企業に応募 求人に応募' },
      { id: 'disclosure-choice', kind: 'サイト', title: '病名を伝えるか、自分で選ぶ', summary: '病名の開示と、仕事で必要な調整の相談を分けて考える。', href: '/employment-support-layers#request', searchable: '職場に言えない 通院したい 仕事を続けたい 病名を言いたくない 病名を伝えたくない 言いたくない 知られたくない 開示 自己申告' },
      { id: 'keep-current-role', kind: 'サイト', title: '今の仕事を続けたい。次の係を断ったら？', summary: '今までの貢献と給料、次からの担当を上司と考える15分の読み合わせ。', href: '/edition-ict#meeting', searchable: '断りたい 仕事を続けたい 給料 賃金 賃上げ 評価 読み合わせ' },
      { id: 'assistance-cost', kind: 'サイト', title: '職場で介助を続ける費用を考える', summary: '職場介助者の配置への助成と、引継ぎ後も必要な支援。対象の条件を資料で確かめる。', href: '/employment-support-layers#comparison', searchable: '助成金 職場介助者 ジョブコーチ' },
      { id: 'evening-assistant', kind: 'サイト', title: '介助者の勤務と費用が決まらないとき', summary: '介助が必要な日に間に合うよう、誰が費用を立て替え、時間を確保するか。', href: '/materials/policy#trace-missing-support', searchable: '立替 介助者 有給 人手不足' },
      { id: 'decline-work-choice', kind: 'サイト', title: '仕事を引き受けるか、断るか', summary: '本人の希望を起点に、保留や見送りも含めて相談する。', href: base + '/case-readings', searchable: '仕事を選ぶ 仕事を断る 断りたい 働きたくない 保留 見送る' },
      { id: 'voice-choice', kind: 'サイト', title: '時間と富の使い道を、誰が決めるか', summary: '暮らしを支える所得と、社会の決定に加わる一票を考える。', href: '/theory-method-trust#nbl-future', searchable: '発言権 働かない 選ばない 所得 参加 一票' },
    );

    const caseEntries: NextSiteSearchResult[] = model.cases.map((baseItem) => {
      const item = consultationCaseEntry(baseItem, '', normalizeSearchText(query));
      return {
        id: `case-${item.caseId}`,
        kind: '相談事例',
        title: `「${item.openingJa}」`,
        summary: item.turningQuestionJa,
        href: `${base}/case-readings?case=${item.entryId}#case-detail`,
        searchable: consultationEntrySearchText(baseItem, normalizeSearchText(query)),
      };
    });

    const guideEntries: NextSiteSearchResult[] = model.guides.map((item) => {
      const entry = workDesignEntry(item.systemId);
      const practical = workSystemPracticalExamples[item.systemId];
      const scenario = practical?.scenario;
      return {
        id: `guide-${item.systemId}`,
        kind: '仕事設計',
        title: entry?.heading ?? item.readerTitleJa,
        summary: selectedEdition ? designRoutes[item.systemId][0] : `${entry?.problem ?? ''}。${entry?.change ?? item.purposeJa}。`,
        href: `${base}/work-design-views-guide?system=${item.systemId}#guide-detail`,
        searchable: selectedEdition ? designRoutes[item.systemId][1].flat().join(" ")+" "+
          [entry?.cue,entry?.problem,entry?.ask,sheets[item.systemId].hinge,sheets[item.systemId].tryIt,sheets[item.systemId].review].join(' ') : [
          workDesignCoreTopics[item.systemId].lead,
          ...workDesignCoreTopics[item.systemId].distinctions.flatMap(({ label, text }) => [label, text]),
          entry?.cue,
          item.readerTitleJa,
          item.purposeJa,
          item.readinessQuestionJa,
          ...item.installBeforeCaseJa,
          ...item.individualizationQuestionsJa,
          ...item.burdenAndEquityChecksJa,
          practical?.readerPurpose,
          scenario?.title,
          scenario?.scene,
          scenario?.exampleTitle,
          scenario?.exampleIntro,
          scenario?.takeaway,
          ...(scenario?.cues?.flatMap((cue) => [cue.label, cue.value]) ?? []),
          ...(scenario?.comparison?.rows.flatMap((row) => [row.label, row.before, row.after]) ??
            []),
          ...(practical?.actionDetails.flatMap((action) => [
            action.readerTitle,
            action.explanation,
          ]) ?? []),
          ...(practical?.adaptationDetails?.map((detail) => detail.readerText) ?? []),
          practical?.memoTitle,
          ...(practical?.memoFields ?? []),
          ...item.currentGuideFrameIds.map(
            (frameId) =>
              NBL_WORK_DESIGN_GUIDE_V2_CURRENT_FRAMES.find((frame) => frame.frameId === frameId)
                ?.titleJa ?? '',
          ),
        ].join(' '),
      };
    });

    const supportKeywords: Record<string, string> = {
      choice: '本人 希望 意思決定 選び直し 家族',
      work: '職業準備性 訓練 実習 援助付き就業 就職活動 評価',
      employer: '求人開拓 企業訪問 職務開発 企業支援 仕事づくり 採用',
      adjustment: 'ジョブコーチ 合理的配慮 職場調整 支援計画 実装',
      continuity: '定着支援 就職後 離職 復職 キャリア 再就職',
      life: '医療 生活 福祉 医療連携 就労 両立',
      network: '地域連携 ネットワーク ケースマネジメント 紹介 受入れ 連絡役',
      learning: '研修 OJT 人材育成 振り返り 管理者 学習 支援者育成',
    };
    const supportEntries = organizationChecks.flatMap((item) =>
      (['practice', 'organization'] as const).map((view): NextSiteSearchResult => ({
        id: `support-${item.id}-${view}`,
        kind: '支援の実践・体制',
        title: `${item.short}（${view === 'practice' ? '支援の実践' : '機関の体制'}）`,
        summary: item[view].question,
        href: supportToolHref(item.id, view),
        searchable: `支援機関 支援者 チェックリスト ${item.title} ${item[view].observe} ${supportKeywords[item.id] ?? ''}`,
      })),
    );
    const paths = readingPaths.map((path): NextSiteSearchResult => ({
      id: 'topic-' + path.id, kind: '場面から探す', title: path.title,
      summary: path.contrast, href: base + '/search#topic-' + path.id,
      searchable: path.links.map(([, label]) => label).join(' '),
    }));
    const catalogIds = new Set(works.map(item => item.id));
    return [...caseEntries, ...guideEntries, ...supportEntries, ...siteEntries.filter(item => !catalogIds.has(item.id)), ...paths, ...works];
  }, [linkMode, model.cases, model.guides, query, showReviewEditions, works]);

  const normalized = searchKey(query);
  const terms = normalized.split(/\s+/);
  const ranked = normalized
    ? results.map(item => ({ item, rank: searchMatchRank(item, normalized, terms) }))
        .filter(match => match.rank >= 0)
        .sort((a, b) => b.rank - a.rank)
        .map(match => match.item)
    : [];

  // One destination can have several useful search phrases. Keep its best match.
  const destinations = new Set<string>();
  const unique = ranked.filter(item => {
    const link = resolveHref(item.href);
    if (destinations.has(link)) return false;
    destinations.add(link);
    return true;
  });
  const category = (item: NextSiteSearchResult) => {
    const href = resolveHref(item.href);
    if (href.startsWith('/materials') || ['/employment-primer','/policy-meeting','/december-brief','/employment-amendments'].includes(href)) return '実践テキスト・政策・研究';
    if (['相談事例', '仕事設計', '支援の実践・体制', '相談先', '相談メモ', '職場の演習'].includes(item.kind)
        || item.id.startsWith('task-') || item.id === 'support-practice-tool' || href.includes('practice-workbook')) return '相談・実務';
    if (['連載', '音楽', '架空ニュース', 'NBLレポート', '現実との照合', '公開資料による取材', '冬の音楽フェス','辞典'].includes(item.kind)
      || /^\/(events|readings|virtual-news|resources|toolkit-studio|bookshop|edition-|articles-social-questions|employment-dictionary)/.test(href)) return '作品・記事';
    return 'テーマ・案内';
  };
  const counts = new Map<string,number>();
  for (const item of unique) {
    const group = category(item);
    counts.set(group,(counts.get(group) ?? 0) + 1);
  }
  const groups = ['すべて', ...counts.keys()];
  const visible = filter === 'すべて' ? unique : unique.filter(item => category(item) === filter);
  const current = visible.slice(0, limit);

  const updateQuery = (value: string) => {
    lastSearch = undefined;
    setLimit(batch);
    setFilter('すべて');
    setQuery(value);
    if (window.location.search || window.location.hash) void Router.replace(window.location.pathname, undefined, { shallow: true, scroll: false });
  };
  const searchAgain = (value: string) => {
    updateQuery(value);
    document.getElementById('site-search-input')?.focus();
  };
  function rememberLink(event: MouseEvent) {
    const key = window.history.state?.key;
    if (key && normalized && event.target instanceof Element && event.target.closest('a'))
      lastSearch = {key, query, filter, limit};
  }

  return (
    <>
      <section className={pathStyles.find} role="search" aria-labelledby="site-search-title">
        <div>
          <h1 id="site-search-title">サイト内検索</h1>
          <label className={pathStyles.field}>
            <Search size={23} aria-hidden="true" />
            <input id="site-search-input" type="search" autoComplete="off" spellCheck={false}
              aria-label="NBLサイトを検索" aria-describedby="site-search-privacy"
              onChange={event => updateQuery(event.target.value)} value={query}
              placeholder="言葉や作品名　空白で絞り込み" />
            {query && <button type="button" onClick={() => searchAgain('')} aria-label="検索をクリア">消す</button>}
          </label>
          {!normalized && <div className={pathStyles.examples}>
            <span>検索例</span>
            {['通院 休み','ゲーム理論','春のフェス'].map(term => <button type="button" key={term} onClick={() => searchAgain(term)}>{term}</button>)}
          </div>}
          <p id="site-search-privacy">氏名や勤務先、個別の病状は入力しないでください。ここで入力した言葉は検索用のURLに追加しません。</p>
        </div>
      </section>

      {!normalized && <ReadingPaths />}
      <section className={pathStyles.results} aria-label="検索結果" onClickCapture={rememberLink}>
        <p role="status" aria-atomic="true">{normalized && (filter === 'すべて' ? '検索結果' : filter)}{normalized && '　' + visible.length + '件'}{visible.length > limit && '（' + current.length + '件を表示）'}</p>
        {groups.length > 2 && <div className={pathStyles.filters} role="group" aria-label="検索結果を絞り込む">
          {groups.map(group => <button type="button" key={group} aria-pressed={filter === group}
            onClick={() => {setFilter(group); setLimit(batch)}}>
            {group}　{group === 'すべて' ? unique.length : counts.get(group)}
          </button>)}
        </div>}
        {current.length ? (
          <>
            <ol className={pathStyles.hits}>
              {current.map((item, i) => {
                const href = resolveHref(item.href);
                const plain = /^\/(editions|learning)\//.test(href) || item.kind === '場面から探す';
                const ResultLink = plain ? 'a' : Link;
                return <li key={href}>
                  <ResultLink href={href} id={'hit-' + i} {...(plain ? {} : {prefetch: false})}>
                    <span>{resultLabel(item)}</span>
                    <div><strong>{item.title}</strong><p>{item.kind === '現実との照合' ? item.summary.split(/(?<=。)/)[0] : item.summary}</p></div>
                    <ArrowRight aria-hidden="true" size={18} />
                  </ResultLink>
                </li>;
              })}
            </ol>
            {visible.length > limit && <button className={pathStyles.more} type="button" onClick={() => {
              setLimit(limit + batch);
              requestAnimationFrame(() => document.getElementById('hit-' + limit)?.focus());
            }}>次の{Math.min(batch,visible.length-limit)}件を表示</button>}
            <button className={pathStyles.again} type="button" onClick={() => {
              const input = document.getElementById('site-search-input') as HTMLInputElement;
              input.focus(); input.select(); input.scrollIntoView({block:'center'});
            }}>検索欄に戻る ↑</button>
          </>
        ) : normalized && (
          <div className={pathStyles.empty}>
            <h2>一致する見出しや話題が見つかりません。</h2>
            {terms.length > 1 ? <div className={pathStyles.examples}>
              <span>一語で探す</span>
              {[...new Set(terms)].slice(0,5).map(term => <button key={term} type="button" onClick={() => searchAgain(term)}>{term}</button>)}
            </div> : <p>言葉を短くするか、空白で区切ってみてください。</p>}
            <button type="button" onClick={() => searchAgain('')}>九つの場面から探す</button>
            <Link href={base + '/case-readings#case-browser'}>相談事例を一覧で見る</Link>
            <Link href="/materials/guide#p4">障害・病気の24項目を見る</Link>
            <Link href="/materials/research#contents">研究抄録の本文を検索する</Link>
            <Link href="/materials">資料集を開く</Link>
            <Link href="/readings">読み物と作品を見る</Link>
          </div>
        )}
      </section>
    </>
  );
}


export default function AxiomNextNblV2FlagshipSurface({
  surface,
  initialGuideSystemId,
  works,
}: AxiomNextNblV2FlagshipSurfaceProps) {
  const ContentRoot = useNextSiteLinkMode() === 'isolated_root' ? 'main' : 'div';
  return (
    <div className={styles.root}>
      <SiteHeader surface={surface} />
      <ContentRoot className={styles.content}>
        {surface === 'home' ? <WorkForkHome /> : null}
        {surface === 'case-readings' ? <CaseSurface /> : null}
        {surface === 'work-design-views-guide' ? (
          <GuideSurface initialSystemId={initialGuideSystemId} />
        ) : null}
        {surface === 'search' ? <SearchSurface works={works} /> : null}
      </ContentRoot>
      <SiteFooter />
    </div>
  );
}
