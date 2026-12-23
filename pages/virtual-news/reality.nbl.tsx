import {selectedEdition,evidenceNotes,featureStories} from '@/lib/content/selectedEdition';
import { useEffect } from 'react';
import NextLink from 'next/link';
import Router from 'next/router';
import PageSeo from '@/components/PageSeo';
import styles from '@/components/axiom/VirtualNewsFront.module.css';
import VirtualNewsRealityComparison from '@/components/axiom/VirtualNewsRealityComparison';
import { getNblVirtualNewsArticleBySlug } from '@/lib/content/nblVirtualNews';
import {
  nblVirtualNewsRealitySignals,
  programAtReport,
  virtualNewsRealityPath,
  virtualNewsRealitySection,
  type NblVirtualNewsRealitySignal,
} from '@/lib/content/nblVirtualNewsRealitySignals';

const title = '職場や地域で実現した場面と、研究・制度の記録';
const description = selectedEdition ? '希望の職種から始める就職支援、職場の情報保障、配慮の後にも残る費用。架空の紙面と現実の距離を測ります。実際の事業や研究で確かめられることを、出典とともに読みます。' : '本人が望む仕事を探した職場。発注の条件を変えた地域。過去の架空記事に描いた場面に重なる取り組みを、公開資料とともにたどります。';
const notes=nblVirtualNewsRealitySignals.filter(item=>!selectedEdition || evidenceNotes.includes(item.id));
const implemented = notes.filter(
  (signal) => signal.evidenceStage === 'implemented' || signal.evidenceStage === 'full_match',
);
const otherEvidence = notes.filter((signal) => !implemented.includes(signal));

function EvidenceCard({ signal, heading: Heading }: { signal: NblVirtualNewsRealitySignal; heading: 'h3' | 'h4' }) {
  const article = getNblVirtualNewsArticleBySlug(signal.relatedArticleSlug);
  return (
    <article className={styles.evidence} data-virtual-news-reality-signal id={signal.id}>
      <p className={styles.dateline}>{signal.sourceStatusLabel}</p>
      <Heading>{signal.headline}</Heading>
      <p className={styles.date}>{signal.dateLabel}</p>
      <details>
        <summary>記録と出典を読む<span className="sr-only">　{signal.headline}</span></summary>
        <VirtualNewsRealityComparison signal={signal} />
        {article && (!selectedEdition || featureStories.includes(article.slug)) && (
          <p className={styles.related}>
            <NextLink href={article.path}>対応する架空記事　{article.title}</NextLink>
          </p>
        )}
      </details>
    </article>
  );
}

export default function VirtualNewsRealityPage() {
  useEffect(() => {
    const openLinkedExample = () => {
      const target = document.getElementById(window.location.hash.slice(1));
      if (!target?.matches('[data-virtual-news-reality-signal]')) return;
      const detail = target.querySelector('details');
      if (!detail) return;
      detail.open = true;
      target.scrollIntoView?.({ block: 'start' });
    };
    openLinkedExample();
    window.addEventListener('hashchange', openLinkedExample);
    Router.events.on('hashChangeComplete', openLinkedExample);
    return () => {
      window.removeEventListener('hashchange', openLinkedExample);
      Router.events.off('hashChangeComplete', openLinkedExample);
    };
  }, []);

  return (
    <>
      <PageSeo title={`${title} | Next Being Lab`} description={description} path={virtualNewsRealityPath} />
      <main className={styles.reality} id={virtualNewsRealitySection}>
        <div className={styles.wrap}>
          <header>
            <nav className={styles.mast} aria-label="ニュースの掲載面">
              <p><NextLink href="/virtual-news">NBLバーチャル・ニュース</NextLink></p>
              <span>現実の取り組み</span>
            </nav>
            <p className={`${styles.eyebrow} mt-6`}>公開資料に基づく記録</p>
            <h1 className="mt-2 mb-3 text-3xl font-bold leading-snug md:text-5xl">{title}</h1>
            <p className={styles.intro}>{description}</p>
          </header>

          <section aria-labelledby="virtual-news-implemented">
            <h2 className={styles.band} id="virtual-news-implemented">職場や地域で実現した場面 <small>{implemented.length}件</small></h2>
            <h3 className={styles.subband}>{selectedEdition?'工場の受付を遠隔で':'架空記事の日付より後に確認できた動き'}</h3>
            <div className={styles.grid}>
              {implemented.filter((signal) => selectedEdition ? signal.id === "oryhime-factory-reception-2026" : signal.afterArticleDate).map((signal) => (
                <EvidenceCard key={signal.id} signal={signal} heading="h4" />
              ))}
            </div>
            <h3 className={styles.subband}>{selectedEdition?'希望する仕事、発注、情報の届き方':'すでに行われていた実践'}</h3>
            <div className={styles.grid}>
              {implemented.filter((signal) => selectedEdition ? signal.id !== "oryhime-factory-reception-2026" : !signal.afterArticleDate).map((signal) => (
                <EvidenceCard key={signal.id} signal={signal} heading="h4" />
              ))}
            </div>
          </section>

          <section aria-labelledby="virtual-news-related-evidence">
            <h2 className={styles.band} id="virtual-news-related-evidence">研究と関連する取り組み <small>{otherEvidence.length}件</small></h2>
            <p className={styles.intro}>試作できたことと、職場で使い続けられることの間には、どんな条件が残るでしょう。</p>
            <div className={styles.grid}>
              {otherEvidence.map((signal) => <EvidenceCard key={signal.id} signal={signal} heading="h3" />)}
            </div>
          </section>

          <aside className={styles.report} aria-labelledby="documented-lab-heading">
            <p className={styles.eyebrow}>実在の研究室　／　公開資料による紙上取材</p>
            <h2 id="documented-lab-heading"><NextLink href={programAtReport.path}>{programAtReport.title}</NextLink></h2>
            <p>{programAtReport.dek}</p>
          </aside>
          <p className={styles.related}><NextLink href="/virtual-news#virtual-news-library">架空記事の一覧へ戻る</NextLink></p>
        </div>
      </main>
    </>
  );
}
