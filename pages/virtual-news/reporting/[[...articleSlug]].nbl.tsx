import { useState } from 'react';
import type { GetStaticPaths, GetStaticProps } from 'next';
import NextLink from 'next/link';
import PageSeo from '@/components/PageSeo';
import {
  dispatches,
  byFigure,
  reportingBeats,
  creditTitle,
} from '@/lib/content/employmentDispatches';
import { selectedEdition, featureStories, evidenceNotes } from '@/lib/content/selectedEdition';
import {
  nblVirtualNewsRealitySignals,
  virtualNewsRealityPath,
} from '@/lib/content/nblVirtualNewsRealitySignals';
import s from '@/components/axiom/Gazette.module.css';

const pathFor = (slug: string) => '/toolkit-studio/virtual-news/' + slug;
const reportingPath = '/virtual-news/reporting';
type Props = { slug: string | null };
export const getStaticPaths: GetStaticPaths = () => ({
  paths: selectedEdition
    ? [reportingPath, ...featureStories.map((slug) => reportingPath + '/' + slug)]
    : [],
  fallback: false,
});
export const getStaticProps: GetStaticProps<Props> = ({ params }) => {
  const parts = params?.articleSlug ?? [];
  if (
    !selectedEdition ||
    !Array.isArray(parts) ||
    parts.length > 1 ||
    (parts.length && !featureStories.includes(parts[0]))
  )
    return { notFound: true };
  return { props: { slug: parts[0] ?? null } };
};
export default function ReportingBooklet({ slug }: Props) {
  return (
    <>
      <PageSeo
        title={(slug ? dispatches[slug].question + '｜' : '') + '取材の種｜Next Being Lab'}
        description="報道関係者向けの別冊。架空のニュースを手がかりにした取材案と現実の資料です。"
        path={slug ? reportingPath + '/' + slug : reportingPath}
      />
      <main className={s.page}>
        <div className={s.wrap}>
          {slug ? (
            <Reporting key={slug} slug={slug} />
          ) : (
            <section className={s.index} id="desk" tabIndex={-1} aria-label="取材の種">
              <div className={s.band}>
                <h1>取材の種</h1>
                <a href="/virtual-news">架空の新聞へ →</a>
              </div>
              <p>
                記者・番組制作者の方へ。この町でも起きているだろうか。最初に誰に聞き、何を見に行くか。架空の記事から生まれた、未取材の13の問いです。
              </p>
              <a className={s.deskLink} href="/virtual-news#credit">
                特集　{creditTitle} →
              </a>
              {reportingBeats.map(({ title, topics }) => (
                <section className={s.beatGroup} key={title}>
                  <h2>{title}</h2>
                  {topics.map((topic) => {
                    const slug = byFigure[topic];
                    return (
                      <a className={s.row} href={reportingPath + '/' + slug} key={slug}>
                        <span>{dispatches[slug].desk}</span>
                        <strong>{dispatches[slug].question}</strong>
                        <span aria-hidden="true">→</span>
                      </a>
                    );
                  })}
                </section>
              ))}
            </section>
          )}
        </div>
      </main>
    </>
  );
}
function Reporting({ slug }: { slug: string }) {
  const item = dispatches[slug];
  const [status, setStatus] = useState('');
  const real = nblVirtualNewsRealitySignals.filter(
    (r) => r.relatedArticleSlug === slug && evidenceNotes.includes(r.id),
  );
  const rows = [
    ['最初の一問', item.who],
    ['見たい一場面', item.scene],
    ['確かめ方', item.records],
    ['別の見方', item.check],
  ];
  async function copyNote() {
    const note = [
      'NBL バーチャル・ニュース｜架空記事からの取材案（未取材）',
      '架空記事　' + item.title,
      item.question,
      ...rows.map(([k, v]) => k + '　' + v),
      '現実の手がかり（架空記事の人物や出来事を示すものではありません）',
      ...item.sources.map((source) => source.join('　')),
      ...real.map((r) =>
        [r.headline, r.gap, window.location.origin + virtualNewsRealityPath + '#' + r.id].join(
          '　',
        ),
      ),
      'NBLで読む　' + item.link[0] + '　' + window.location.origin + item.link[1],
      window.location.origin + reportingPath + '/' + slug,
    ]
      .filter(Boolean)
      .join('\n');
    try {
      await navigator.clipboard.writeText(note);
      setStatus('取材案をコピーしました。');
    } catch {
      setStatus('この環境ではコピーできません。必要な文章を選択してコピーしてください。');
    }
  }
  return (
    <article className={s.notes} id="reporting-note" tabIndex={-1} aria-labelledby="note-title">
      <div className={s.noteHead}>
        <a href={reportingPath}>← 取材の種</a>
        <span>取材案・未取材</span>
      </div>
      <a className={s.origin} href={pathFor(slug)}>
        架空記事　{item.title} →
      </a>
      <h1 id="note-title">{item.question}</h1>
      <dl>
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <div className={s.sources}>
        <strong>現実の手がかり</strong>
        {item.sources.map(([label, url, scope]) => (
          <div key={url}>
            <a href={url}>{label} ↗</a>
            <p>{scope}</p>
          </div>
        ))}
        {real.map((r) => (
          <NextLink key={r.id} href={virtualNewsRealityPath + '#' + r.id}>
            別冊　{r.headline} →
          </NextLink>
        ))}
        <NextLink href={item.link[1]}>NBLで読む　{item.link[0]} →</NextLink>
      </div>
      <div className={s.tools}>
        <button type="button" onClick={copyNote}>
          取材案をコピー
        </button>
        <a href={reportingPath}>ほかの取材案へ</a>
      </div>
      <p role="status" className={s.status}>
        {status}
      </p>
    </article>
  );
}
