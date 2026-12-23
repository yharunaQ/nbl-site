import {selectedEdition} from '@/lib/content/selectedEdition';
import PolicyDecisionEdition from './PolicyDecisionEdition';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Printer, Search } from 'lucide-react';
import MaterialsShell from './MaterialsShell';
import styles from './Materials.module.css';
import { materialCatalog, researchAreas, type ReadingEntry } from '@/lib/materials/catalog';
import MaterialCompleteReader from './MaterialCompleteReader';
import { supportsCompleteBook } from '@/lib/materials/complete';
import { editionPdf, researchPages, isBookSlug, type BookPlate, type BookSection } from '@/lib/materials/editions';
import CurrentBookReader, { ArchiveEditionNotice } from './CurrentBookReader';
import { useNextSiteCandidate } from '@/components/axiom/AxiomNextSiteCandidateContext';
import { organizationChecks } from '@/components/axiom/organizationChecklistContent';
type Props = { slug: string; contents: (Omit<ReadingEntry, 'html'> & { searchText?: string })[]; entry: ReadingEntry | null; completeEntries?: ReadingEntry[]; currentSections?: BookSection[]; bookPlates?: BookPlate[] };
// Stay on the same search when returning from a paper. No reader input is stored on disk.
let lastAbstractList: {key:string; query:string; area:string} | undefined;
const normalizeTerms = (value:string) => value.normalize('NFKC').toLocaleLowerCase('ja').replace(/障がい|障碍/g,'障害');
export default function MaterialReader({ slug, contents, entry, completeEntries, currentSections, bookPlates }: Props) {
  const candidate = useNextSiteCandidate();
  const m = materialCatalog.find((m) => m.slug === slug)!;
  const [query, setQuery] = useState('');
  const [area, setArea] = useState('all');
  useEffect(() => {
    const saved = slug === 'research' && !entry && lastAbstractList?.key === history.state?.key
      ? lastAbstractList : undefined;
    setQuery(saved?.query ?? '');
    setArea(saved?.area ?? 'all');
  }, [slug,entry?.id]);
  if (selectedEdition && slug==='policy') {
    if(!entry)return <PolicyDecisionEdition/>;
    return <MaterialsShell title={entry.title} description="研究抄録と旧版の引用箇所を照合するための抜粋" path={'/materials/policy/'+entry.id}>
      <article className="mx-auto max-w-3xl px-5 py-10">
      <Link className="text-teal-900 underline" href="/materials/policy">← 2026年12月の総合政策提言へ</Link>
      <p className="my-5">引用資料　／　2026年11月12日版から、研究抄録と実践テキストが参照する箇所を抜粋。制度や試算は当時の記述です。</p>
      <h1 className="mb-6 text-2xl font-bold">{entry.title}</h1>
      <div className={styles.prose} dangerouslySetInnerHTML={{__html:entry.html}}/>
      </article></MaterialsShell>;
  }
  if (currentSections && isBookSlug(slug)) return <CurrentBookReader slug={slug} sections={currentSections} plates={bookPlates} />;
  if (completeEntries) return <MaterialCompleteReader slug={slug} entries={completeEntries} contents={contents.length ? contents : completeEntries} />;
  const isBook = supportsCompleteBook(slug);
  const overviewHref = `/materials/${slug}${isBook ? '/archive' : ''}`;
  const hasCompanion = isBook && contents.some(item => item.id === 'technical');
  const companionLabel = slug === 'policy' ? '技術別冊' : '実践詳論';
  const queryWords = normalizeTerms(query).trim().split(/\s+/).filter(Boolean);
  const filtered =
    slug !== 'research'
      ? contents
      : contents.filter(
          (e) =>
            (area === 'all' || e.area === area) &&
            queryWords.every((word) => normalizeTerms(`${e.id} ${e.title} ${e.subtitle} ${e.searchText ?? ''}`).includes(word)),
        );
  const index = entry ? contents.findIndex((e) => e.id === entry.id) : -1;
  const sectionLinks = entry
    ? [...entry.html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map((m) => ({
        id: m[1],
        title: m[2],
      }))
    : [];
  const sectionNavigation = (
    <nav className={styles.sectionContents} aria-label="本文内の目次">
      <h2>この本文の目次</h2>
      <ol>
        {sectionLinks.map((s) => (
          <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>
        ))}
      </ol>
    </nav>
  );
  const contentsLinks = slug !== 'research' && (
    <ol>
      {contents.map((e) => (
        <li key={e.id}>
          <Link href={hrefFor(e.id)} aria-current={e.id === entry?.id ? 'page' : undefined}>
            {e.title}
          </Link>
        </li>
      ))}
    </ol>
  );
  function hrefFor(id: string) {
    return `/materials/${slug}/${id}`;
  }
  const adjacent = entry ? [contents[index - 1], contents[index + 1]] : [];
  const href = (id: string) => `/materials/${slug}/${id}`;
  const practiceHref = candidate && entry
    ? slug === 'work-design' && /^WDG2-(?:0[1-9]|10)$/.test(entry.id)
      ? `/work-design-views-guide?system=${entry.id}#guide-detail`
      : slug === 'support' && organizationChecks.some((check) => check.id === entry.id)
        ? `/support-organization-checklist?theme=${entry.id}&view=organization#support-workbench`
        : null
    : null;
  const entryList = (items: typeof filtered) => (
            <ol className={styles.contentsList}>
              {items.map((e, i) => (
                <li key={e.id}>
                  <Link href={href(e.id)} prefetch={false} onClick={() => {
                    if (slug === 'research' && window.history.state?.key)
                      lastAbstractList = {key: window.history.state.key,query,area};
                  }}>
                    <span className={styles.entryNumber}>
                      {slug === 'research'
                        ? e.id === 'reading-guide' ? '横断解説' : e.id.replace('NBL-RK-', '')
                        : String(i + 1).padStart(2, '0')}
                    </span>
                    <span>
                      <strong>{e.title}</strong>
                      {e.subtitle && <small>{e.subtitle}</small>}
                      {e.area && e.id !== 'reading-guide' && (
                        <em>
                          {researchAreas[e.area]} ／ 原論証 v{e.version}
                        </em>
                      )}
                    </span>
                    <ArrowRight size={19} />
                  </Link>
                </li>
              ))}
            </ol>
  );
  return (
    <MaterialsShell
      title={`${entry ? `${entry.title} — ${m.title}` : m.title}${isBook ? entry?.id === 'technical' ? '（補足資料）' : '（11月12日閲覧版）' : ''}`}
      description={entry?.subtitle || m.description}
      path={entry ? href(entry.id) : overviewHref}
    >
      <div className={styles.readerTop}>
        <nav aria-label="現在の場所">
          <Link href="/materials">資料集</Link>
          <span>/</span>
          {entry ? (
            <>
              <Link href={overviewHref}>{m.title}{isBook ? '（旧版）' : ''}</Link>
              <span>/</span>
              <span>本文</span>
            </>
          ) : (
            <span>{m.title}</span>
          )}
        </nav>
        {!isBook && <p>{m.edition}</p>}
      </div>
      {!entry ? (
        <>
          {isBook && <ArchiveEditionNotice slug={slug} />}
          <section className={styles.bookHero}>
            <div>
              {m.kind !== m.title && <p className={styles.eyebrow}>{m.kind}</p>}
              <h1>{m.title}</h1>
              <p className={styles.bookLead}>{m.description}</p>
              {slug !== 'research' && <p className={styles.audience}>{m.audience}</p>}
            </div>
            <div className={styles.bookStart}>
              {slug !== 'research' && <span>{m.count}</span>}
              {slug === 'research' ? (
                <div className={styles.researchLinks}>
                  <a className={styles.textLink} href={editionPdf('research')}>原抄録集196頁・140件から選んだ18件の概要版（PDF・{researchPages}ページ）</a>
                  <Link className={styles.textLink} href={href('reading-guide')}>複数分野をつなぐ横断解説を読む</Link>
                </div>
              ) : (
                <>
                  <h2>ここから読む</h2>
                  <p>{m.start}</p>
                  <Link className={styles.primary} href={href(m.example)}>
                    {slug === 'policy' ? '政策判断の要点から読む' : slug === 'textbook' ? '第1章を読む' : '代表例を読む'} <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                </>
              )}
            </div>
          </section>
          {isBook && <nav className={styles.bookReadingOptions} aria-label="本の読み方を選ぶ">
            {slug === 'textbook' && <Link href={href('reading-guide')}>困りごとから読む・一つの相談を追って学ぶ →</Link>}
            <Link href={href('all')}>{hasCompanion ? '本編全文を続けて読む・印刷する →' : '全冊を続けて読む・印刷する →'}</Link>
            {hasCompanion && <Link href={href('technical')}>{companionLabel}を読む →</Link>}
          </nav>}
          {slug === 'research' ? (
            <details className={styles.bookIndex}>
              <summary>数字を引用する前に</summary>
              <p>{m.scope}</p>
              <Link href={href('reading-guide') + '#december-comparison'}>会社の雇用が二人増えたら、地域の雇用も二人増えたか</Link>
              <Link href={href('reading-guide') + '#overlapping-evidence'}>二つの抄録の数字を足せるか</Link>
              <Link href={href('reading-guide') + '#before-the-count'}>相談が半分になった。担当も半分でよいか</Link>
            </details>
          ) : (
            <aside className={styles.readerScope}>
              <strong>この資料でできること</strong>
              <p>{m.decision}</p>
              <p>{m.scope}</p>
            </aside>
          )}
          <section className={styles.contents} id="contents">
            <div className={styles.sectionHead}>
              <h2>{slug === 'research' ? '問いから探す' : '目次・全体像'}</h2>
              <p>
                {slug === 'research'
                  ? '140件の本文と横断解説を検索できます。氏名や勤務先は入力しないでください。'
                  : '各章・テーマには本文があります。途中からも読めます。'}
              </p>
            </div>
            {slug === 'research' && (
              <div className={styles.filters}>
                <label className={styles.search}>
                  <Search size={18} />
                  <span className={styles.srOnly}>抄録の題名と本文を検索</span>
                  <input
                    value={query}
                    autoComplete="off" onChange={(e) => { lastAbstractList = undefined; setQuery(e.target.value); }}
                    type="search"
                    placeholder="例：納付金 配分（空白で絞り込み）"
                  />
                </label>
                <label>
                  分野
                  <select value={area} onChange={(e) => { lastAbstractList = undefined; setArea(e.target.value); }}>
                    <option value="all">すべての分野</option>
                    {Object.entries(researchAreas).map(([key, label]) => (
                      <option key={key} value={key}>
                        {label}
                      </option>
                    ))}
                  </select>
                </label>
                <p role="status" aria-live="polite">
                  {filtered.filter(e => e.id !== 'reading-guide').length} / {contents.filter(e => e.id !== 'reading-guide').length}抄録
                  {contents.some(e => e.id === 'reading-guide') && ` ＋ 横断解説${filtered.some(e => e.id === 'reading-guide') ? '1' : '0'} / 1件`}
                </p>
              </div>
            )}
            {slug === 'research' && !queryWords.length && area === 'all' ? (
              Object.entries(researchAreas).map(([id,label]) => {
                const entries = filtered.filter(e => e.area === id && e.id !== 'reading-guide');
                return entries.length > 0 && (
                  <details key={id} className={styles.bookIndex} data-section="">
                    <summary>{label}（{entries.length}件）</summary>
                    {entryList(entries)}
                  </details>
                );
              })
            ) : entryList(filtered)}
            {filtered.length === 0 && (
              <p className={styles.empty}>
                該当する題名・論点がありません。短い言葉に変えるか、分野の選択を広げてください。検索にないことは、知見がないことを意味しません。
              </p>
            )}
          </section>
        </>
      ) : (
        <div className={styles.readingLayout}>
          <aside className={styles.side}>
            {contentsLinks && <>
            <nav className={styles.desktopContents} aria-label="資料の目次">
              <h2>この資料の目次</h2>
              {contentsLinks}
            </nav>
            <details className={styles.mobileContents}>
              <summary>この資料の目次（{contents.length}項目）</summary>
              {contentsLinks}
            </details>
            </>}
            <Link href={slug === 'research' ? overviewHref + '#contents' : overviewHref} className={styles.back}>
              <ArrowLeft size={16} aria-hidden="true" /> {slug === 'research' ? '抄録一覧・検索へ' : '全体像・代表例へ'}
            </Link>
          </aside>
          <article className={styles.readingArticle}>
            <header className={styles.articleHead}>
              <p className={styles.eyebrow}>
                {m.label}
                {slug === 'research' ? entry.id === 'reading-guide' ? ' ／ 横断解説' : ` / ${entry.id} / 論証 v${entry.version}` : ''}
              </p>
              <h1>{entry.title}</h1>
              {isBook && <ArchiveEditionNotice slug={slug} companion={entry.id === 'technical' || entry.editionPart === 'technical'} />}
              {entry.subtitle && (slug !== 'research' || !entry.html.includes(entry.subtitle)) && (
                <p className={styles.articleLead}>{entry.subtitle}</p>
              )}
              <p className={styles.meta}>{slug === 'research' ? m.edition : <>{m.readerEdition} ／ {m.readerUpdated}　・　{m.edition}</>}</p>
              <button type="button" onClick={() => window.print()} className={styles.print}>
                <Printer size={16} /> この本文を印刷・PDF保存
              </button>
              {isBook && <nav className={styles.bookReadingOptions} aria-label="全冊と読書案内">
                <Link href={href('all')}>{hasCompanion ? '本編全文を続けて読む・印刷する →' : '全冊を続けて読む・印刷する →'}</Link>
                {hasCompanion && entry.id !== 'technical' && <Link href={href('technical')}>{companionLabel}を読む →</Link>}
                {slug === 'textbook' && entry.id !== 'reading-guide' && <Link href={href('reading-guide')}>本書の読み方 →</Link>}
              </nav>}
            </header>
            {slug === 'research' ? (
              <>
              <p className={styles.readerStatus}>数値を引用する際は、分母と比較条件を原資料でお確かめください。各数値に対応する調査名・実施主体・年と公開書誌の照合は完了していません。</p>
              <details className={styles.readerContext}>
                <summary>{entry.id === 'reading-guide' ? '収録範囲・版の説明と、横断解説の目次' : '収録範囲・版の説明と、この抄録の目次'}</summary>
                <aside className={styles.scopeSmall}>{m.scope}</aside>
                {sectionNavigation}
              </details>
              </>
            ) : isBook ? (
              <>
                <p className={styles.readerStatus}>{slug === 'policy'
                  ? '制度・給付・負担率はNBLの提案です。数量例は仮定に基づきます。'
                  : '学習用の教材です。架空例と出典に基づく記述を区別して読んでください。'}</p>
                <details className={styles.readerContext}>
                  <summary>この本文の目次・資料の利用範囲</summary>
                  <aside className={styles.scopeSmall}>{m.scope}</aside>
                  {sectionNavigation}
                </details>
              </>
            ) : (
              <>
                <aside className={styles.scopeSmall}>{m.scope}</aside>
                {sectionNavigation}
              </>
            )}
            <div className={styles.prose} dangerouslySetInnerHTML={{ __html: entry.html }} />
            {slug === 'research' && entry.id === 'NBL-RK-0029' && (
              <aside className={styles.appliedNote} aria-labelledby="test-job-demand-title">
                <h2 id="test-job-demand-title">どんな返事なら、新しい職務を作る案を変えるか</h2>
                <p>架空例。既存求人にない照合の仕事を提案する前に、現場の責任者へ「誰がその成果を使い、どれだけの量が続き、誰が採用と賃金を決められるか」を聞きます。照合の需要があっても、本人が希望する役割と合わなければ見送ります。本人の希望と必要な支援を満たす求人が見つかれば、新しい職務を作る案をいったん保留して、その求人を比べられます。</p>
                <p>需要と本人の希望がそろうときは、照合の工程と品質、教える条件、採用の判断を誰がいつ返すかを書き出します。</p>
                <Link href="/work-design-views-guide?system=WDG2-03#guide-detail">仕事設計ガイドで、新しい職務の条件を確かめる</Link>
              </aside>
            )}
            {slug === 'research' && entry.id === 'NBL-RK-0001' && (
              <aside className={styles.appliedNote} aria-labelledby="test-shorter-shift-title">
                <h2 id="test-shorter-shift-title">「短く働く」案は、何が分かると変わるか</h2>
                <p>架空例。終業時刻を早めても仕事量と締切が同じで、本人が急いで仕上げていたと分かったら、勤務時間だけを変える案を見直します。本人が残したい仕事を確認し、現場の責任者と量・締切・引継ぎを組み直して、当日と翌日の負担を確かめます。この抄録の群間差から、調整後の改善幅は見積もれません。</p>
                <Link href="/case-readings?case=health-time-and-morning-variation#case-detail">相談事例で、時間・仕事量・指示のどこを先に確かめるか比べる</Link>
              </aside>
            )}
            {practiceHref && <nav className={styles.bookReadingOptions} aria-label="実務ツールで続ける">
              <Link href={practiceHref}>同じテーマを実務ツールで使う →</Link>

            </nav>}
            <nav className={styles.adjacent} aria-label="前後の本文">
              {adjacent.map((e, i) =>
                e ? (
                  <Link key={e.id} href={href(e.id)}>
                    <span>{i === 0 ? '← 前へ' : '次へ →'}</span>
                    <strong>{e.title}</strong>
                  </Link>
                ) : (
                  <span key={i} />
                ),
              )}
            </nav>
          </article>
        </div>
      )}
    </MaterialsShell>
  );
}
export type { Props as MaterialReaderProps };
