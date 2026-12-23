import {GazetteArticle} from '@/components/axiom/Gazette';
import {selectedEdition, featureStories} from '@/lib/content/selectedEdition';
import AxiomArchiveFollowup, { archiveArticleFollowup } from '@/components/axiom/AxiomArchiveFollowup';
import type { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from 'next';
import NextLink from 'next/link';
import styles from '@/components/axiom/VirtualNewsReport.module.css';
import PageSeo from '@/components/PageSeo';
import VirtualNewsRealityComparison from '@/components/axiom/VirtualNewsRealityComparison';
import { nblVirtualNewsRealitySignals, virtualNewsRealityPath } from '@/lib/content/nblVirtualNewsRealitySignals';
import { useNextSiteCandidate } from '@/components/axiom/AxiomNextSiteCandidateContext';
import { newsReadings, textbookReading } from '@/lib/materials/textbookReadings';
import { useNextSiteHref } from '@/components/axiom/AxiomNextSiteLinks';
import {
  getNblVirtualNewsArticleBySlug,
  nblVirtualNewsArticles,
  type NblVirtualNewsArticle,
} from '@/lib/content/nblVirtualNews';

type NblVirtualNewsArticlePageProps = {
  article: NblVirtualNewsArticle;
};

function getFiguresAfterSection(article: NblVirtualNewsArticle, sectionIndex: number) {
  return article.images.filter((image, imageIndex) => {
    if (image.afterSection !== undefined) {
      return image.afterSection === sectionIndex;
    }

    return imageIndex === sectionIndex;
  });
}

// The selected article is fully edited in employmentDispatches, including its figures.
function featureEdition(article:NblVirtualNewsArticle):NblVirtualNewsArticle {
  return {...article,keyPoints:[],systemPillars:[],procedureSteps:[],burdenShiftCards:[],discussionQuestions:[],relatedLinks:[]};
}

export const getStaticPaths: GetStaticPaths = () => ({
  paths: nblVirtualNewsArticles.filter(a=>!selectedEdition||featureStories.includes(a.slug)).map((article) => ({
    params: { articleSlug: article.slug },
  })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<NblVirtualNewsArticlePageProps> = ({ params }) => {
  const articleSlug = String(params?.articleSlug ?? '');
  const article = getNblVirtualNewsArticleBySlug(articleSlug);

  if (!article || (selectedEdition && !featureStories.includes(articleSlug))) {
    return { notFound: true };
  }

  if (selectedEdition) {
    return { props: { article: featureEdition(article) } };
  }
  return { props: { article } };
};

export function NblVirtualNewsArticlePage({ article }: NblVirtualNewsArticlePageProps) {
  const candidate = useNextSiteCandidate();
  const reading = newsReadings[article.slug];
  const study = candidate && reading ? textbookReading(reading) : null;
  const resolveHref = useNextSiteHref();
  if(selectedEdition)return <GazetteArticle article={article}/>;
  const realitySignals = nblVirtualNewsRealitySignals.filter((signal) => signal.relatedArticleSlug === article.slug);
  return (
    <>
      <PageSeo
        title={`${article.title} | 架空ニュース | Next Being Lab`}
        description={article.dek}
        path={article.path}
        imagePath={article.heroImage?.src}
        imageAlt={article.heroImage?.alt}
        type="article"
      />

      <main className={styles.paper}>
        <article aria-labelledby="virtual-news-title" className={styles.report}>
          <header className={styles.header}>
            <nav aria-label="記事の掲載面" className={styles.masthead}>
              {!candidate && <NextLink href="/">Next Being Lab</NextLink>}
              <NextLink href="/virtual-news">{article.seriesLabel}</NextLink>
            </nav>
            <p className={styles.meta}>{article.issueLabel}<span>{article.publishedAt}</span></p>
            <h1 id="virtual-news-title">{article.title}</h1>
            <p className={styles.subhead}>{article.subtitle}</p>
          </header>

          <p className={styles.lead}>{article.dek}</p>
          <div className={styles.body}>
            {article.heroImage && <figure className={styles.photo}>
              <img src={article.heroImage.src} alt={article.heroImage.alt} />
              <figcaption>{article.heroImage.caption}</figcaption>
            </figure>}
            {article.articleSections.map((section, sectionIndex) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.comparison && (
                  <table className={styles.comparison}>
                    <caption>{section.comparison.caption}</caption>
                    <thead><tr>{section.comparison.columns.map((column) => (
                      <th scope="col" key={column}>{column}</th>
                    ))}</tr></thead>
                    <tbody>{section.comparison.rows.map(([label, ...values]) => (
                      <tr key={label}>
                        <th scope="row">{label}</th>
                        {values.map((value, index) => <td key={index}>{value}</td>)}
                      </tr>
                    ))}</tbody>
                  </table>
                )}
                {getFiguresAfterSection(article, sectionIndex).map((image) => (
                  <figure className={styles.illustration} style={{ maxWidth: image.maxWidth }} key={image.src}>
                    <img src={image.src} alt={image.alt} loading="lazy" />
                    <figcaption>{image.caption}</figcaption>
                  </figure>
                ))}
              </section>
            ))}
          </div>
          <footer className={styles.footer}>
            <p className={styles.notice}>{article.notice}</p>
            {candidate && article.slug === 'work-environment-first-disability-employment' && (
              <section>
                <h2>もし、開示が減ったら</h2>
                <p>病名を伝えずに交代を頼めるようになった職場でも、話すと仕事を外されそうな職場でも、開示は減り得ます。I社の物語を別の職場で考えるなら、伝えたい範囲を選べたか、必要な変更が届いたかを確かめます。開示を増やすことを職場の目標にすると、黙っていたい人の選択を狭めます。</p>
              </section>
            )}
            {candidate && article.slug === 'disability-employment-work-design-implementation' && (
              <section>
                <h2>人数を数えることで開く扉</h2>
                <p>G社に入った人がどんな仕事を選べたか。募集の段階で、どんな人に応募の道が開いたか。前者が改善しても、採用の門を狭めたままかもしれません。応募をためらった側から同じ会社を見ると、求人の出し方も問い直せます。</p>
              </section>
            )}
            {!selectedEdition && realitySignals.length > 0 && (
              <section aria-labelledby="reality-comparisons">
                <h2 id="reality-comparisons">現実ではどこまで進んだか</h2>
                {realitySignals.map((signal) => (
                  <div className="my-4 rounded-lg border border-teal-200 bg-white p-4" key={signal.id}>
                    <p className="text-sm font-semibold text-teal-900">{signal.dateLabel} · {signal.sourceStatusLabel}</p>
                    <h3>{signal.headline}</h3>
                    <VirtualNewsRealityComparison signal={signal} inStory={candidate} />
                    <p className="mt-3">
                      <NextLink href={`${virtualNewsRealityPath}#${signal.id}`}>{candidate ? '実例の出典の読み方と、次に確かめること' : '現実の取り組み一覧で読む'}</NextLink>
                    </p>
                    {signal.report && (
                      <p className="mt-2">
                        <NextLink href={signal.report.path}>{signal.report.title}</NextLink>
                      </p>
                    )}
                  </div>
                ))}
              </section>
            )}
            {article.sourceLinks.length > 0 && (
              <section aria-label="参照資料">
                <h2>参照資料</h2>
                <ul>{article.sourceLinks.map((source) => (
                  <li key={source.href}><a href={source.href} target="_blank" rel="noreferrer">{source.label}</a><p>{source.description}</p></li>
                ))}</ul>
              </section>
            )}
            {!selectedEdition && <><nav aria-label="あわせて読む">
              <h2>あわせて読む</h2>
              <ul>
                {study && <li><NextLink href={study.href} prefetch={false}>{study.label}</NextLink></li>}
                {article.relatedLinks.map((link) => (
                <li key={link.href}><NextLink href={resolveHref(link.href)}>{link.label}</NextLink><p>{link.description}</p></li>
              ))}</ul>
            </nav>
            <details className={styles.supplement}>
              <summary>この記事を職場・研修で使う</summary>
              <h3>{article.quickReadTitle}</h3>
              <ul>{article.keyPoints.map((point) => <li key={point}>{point}</li>)}</ul>
              <h3>仕事を支える体制</h3>
              <dl>{article.systemPillars.map((item) => <div key={item.title}><dt>{item.title}</dt><dd>{item.body}</dd></div>)}</dl>
              <h3>試すときの手順</h3>
              <ol>{article.procedureSteps.map((item) => <li key={item.title}><strong>{item.title}</strong><p>{item.body}</p></li>)}</ol>
              <h3>誰の負担が変わるか</h3>
              <dl>{article.burdenShiftCards.map((item) => <div key={item.title}><dt>{item.title}</dt><dd>{item.body}</dd></div>)}</dl>
              <h3>話し合いの問い</h3>
              <ul>{article.discussionQuestions.map((question) => <li key={question}>{question}</li>)}</ul>
              <p>{article.boundary}</p>
              <NextLink href={resolveHref('/work-design-views-guide')}>仕事設計ガイド</NextLink>
              <AxiomArchiveFollowup
                heading="読んだ話を現場で確かめる"
                links={[archiveArticleFollowup(article.slug)]}
                proposal="この記事の前提への異論や別案を提案する"
              />
            </details></>}
            <NextLink href="/virtual-news#virtual-news-library">架空記事の一覧へ</NextLink>
          </footer>
        </article>
      </main>
    </>
  );
}

export default function ToolkitVirtualNewsArticlePage({
  article,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  return <NblVirtualNewsArticlePage article={article} />;
}
