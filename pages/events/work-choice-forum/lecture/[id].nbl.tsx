import { selectedEdition } from '@/lib/content/selectedEdition';
import type { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from 'next';
import Link from 'next/link';
import PageSeo from '@/components/PageSeo';
import SiteNav from '@/components/SiteNav';
import { ForumSlide, SceneFigure, hasSlide, sceneForLecture, sceneImage } from '@/components/workChoiceForum/ForumVisuals';
import { forum } from '@/lib/workChoiceForum';
import { secondForumReadings, textbookReading } from '@/lib/materials/textbookReadings';
import { getSeminar, seminarList } from '@/lib/workChoiceForumSeminars';
import type { Seminar } from '@/lib/workChoiceForumSeminars/types';
import styles from '../../work-choice-forum.module.css';

type LectureProps = {
  seminar: Seminar;
  speaker: { name: string; role: string };
  session: { id: string; title: string };
  isKeynote: boolean;
  next: { id: string; title: string } | null;
  response: { fragment: string; proposal: { id: string; title: string } } | null;
  sources: (typeof forum.sources)[number][];
};

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: seminarList.map((seminar) => ({ params: { id: seminar.id } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<LectureProps> = async ({ params }) => {
  const id = params?.id;
  if (typeof id !== 'string') return { notFound: true };
  const isKeynote = id === forum.keynote.id;
  const session = isKeynote
    ? forum.sessions[0]
    : forum.sessions.find((item) => item.talks.some((talk) => talk.id === id));
  const speaker = isKeynote ? forum.keynote : session?.talks.find((talk) => talk.id === id);
  if (!session || !speaker) return { notFound: true };
  const seminar = getSeminar(id);
  const readingOrder = [forum.keynote, ...forum.sessions.flatMap((item) => item.talks)];
  const next = readingOrder[readingOrder.findIndex((item) => item.id === id) + 1];
  const comment = forum.plenary.comments.find((item) => item.lecture === id);
  const article = forum.declaration.articles.find((item) => item.id === comment?.article);
  if (!isKeynote && (!comment || !article)) throw new Error(`Missing plenary comment or proposal for ${id}`);
  const response = article ? { fragment: `voice-${id}`, proposal: { id: article.id, title: article.title } } : null;
  return {
    props: {
      seminar,
      speaker: { name: speaker.name, role: speaker.role },
      session: { id: session.id, title: session.title },
      isKeynote,
      next: next ? { id: next.id, title: next.title } : null,
      response,
      sources: forum.sources.filter((source) => seminar.sourceIds.includes(source.id)),
    },
  };
};

export default function ForumLecturePage({
  seminar,
  speaker,
  session,
  sources,
  isKeynote,
  response,
  next,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  const forumPath = '/events/work-choice-forum';
  const pair = seminar.id==='orders-a-worker'?['orders-a-director','片山さんが一律の減便案を取り下げる']:['orders-a-worker','伊東さんが三軒に聞いて、残したい便を選び直す'];
  const scene = sceneForLecture(seminar.id);
  const reading = secondForumReadings[seminar.id];
  const study = reading && textbookReading(reading);
  return (
    <>
      <PageSeo
        title={`${seminar.title} | NBLバーチャルフォーラム`}
        description={seminar.abstract}
        path={`${forumPath}/lecture/${seminar.id}`}
        imagePath={scene ? sceneImage(scene) : hasSlide(seminar.id) ? `/images/work-choice-forum-press/slide-${seminar.id}.png` : sceneImage('plenary')}
      />
      {!selectedEdition && <SiteNav />}
      <main id="seminar-content" data-room={isKeynote ? 'opening' : session.id} className={styles.forum}>
        <header className={`${styles.hero} ${styles.lectureHero}`}>
          <div className={styles.lectureInner}>
            <Link href={`${forumPath}#programme`} className={styles.back}>
              ← フォーラムのプログラム
            </Link>
            <p className={styles.eyebrow}>NBLバーチャルフォーラム　第2弾 · {isKeynote ? '基調講演' : session.title}</p>
            <h1>{seminar.title}</h1>
            <p className={styles.subtitle}>{speaker.name}</p>
            <p className={styles.presenterRole}>{speaker.role}</p>
            <p className={styles.fiction}>
              11月の資料からNBLが描いた架空の講演です。<br />
              <Link className={styles.back} href="/december-brief">12月22日会議用の意見書案を読む</Link>　<Link className={styles.back} href="/employment-basics">制度の基本に戻る</Link>
            </p>
          </div>
        </header>
        <article className={styles.lectureBody}>
          {!selectedEdition && <p className={styles.lectureAbstract}>{seminar.abstract}</p>}
          {scene && <SceneFigure scene={scene} />}
          {!selectedEdition && <nav className={styles.lectureContents} aria-label="講演の目次">
            <ol>
              {seminar.sections.map((section, index) => (
                <li key={section.title}>
                  <a href={`#lecture-section-${index + 1}`}>{section.title}</a>
                </li>
              ))}
            </ol>
            {hasSlide(seminar.id) && <a href="#lecture-slide">{isKeynote ? '基調講演の概念図' : 'この発表のスライド'}を見る ↓</a>}
          </nav>}
          {seminar.sections.map((section, index) => (
            <section key={section.title} id={`lecture-section-${index + 1}`} className={styles.lectureSection}>
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex} className={styles.prose}>
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
          <section className={styles.takeaway} aria-labelledby="takeaway-title">
            <h2 id="takeaway-title">討議に向けて</h2>
            <p>{seminar.question}</p>
          </section>
          <ForumSlide lecture={seminar.id} detail />
          <figure id="lecture-exhibit" className={styles.exhibit}>
            <div className={styles.exhibitTable}>
              <table>
                <caption>{seminar.exhibit.title}</caption>
                <thead>
                  <tr>
                    {seminar.exhibit.columns.map((column) => (
                      <th key={column} scope="col">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {seminar.exhibit.rows.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                      {row.map((cell, cellIndex) =>
                        cellIndex === 0 ? (
                          <th key={cellIndex} scope="row">
                            {cell}
                          </th>
                        ) : (
                          <td key={cellIndex}>{cell}</td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <figcaption>{seminar.exhibit.note}</figcaption>
          </figure>
          {selectedEdition ? <nav className={styles.lectureNext} aria-label="講演から討議へ">
           <h2>{seminar.id.startsWith('orders-a-')?'もう一人の言い分':'討議に戻る'}</h2>
           {seminar.id.startsWith('orders-a-') && <Link href={forumPath+'/lecture/'+pair[0]}>{pair[1]} →</Link>}
           {!isKeynote && <Link href={forumPath+'#'+session.id+'-discussion'}>分科会の討議を読む →</Link>}
           {response && <Link href={forumPath+'#'+response.proposal.id}>この発言を受けた宣言案　{response.proposal.title} →</Link>}
           <Link href={forumPath+'#'+(seminar.id==='orders-1'?'plenary-application':'plenary')}>全体討議から共同宣言へ →</Link>
           {study && <Link href={study.href} prefetch={false}>{study.label}</Link>}
          </nav> : <nav className={styles.lectureNext} aria-label="講演のあとの議論">
            <h2>{isKeynote ? 'この問いを議場へ' : '発表の先を読む'}</h2>
            {study && <Link href={study.href} prefetch={false}>{study.label}</Link>}
            {next ? (
              <Link href={`${forumPath}/lecture/${next.id}`}>次の講演「{next.title}」へ →</Link>
            ) : (
              <Link href={`${forumPath}#plenary`}>全体討議へ進む →</Link>
            )}
            {isKeynote ? (
              <>
                <Link href={`${forumPath}#programme`}>五つの分科会の議題と講演 →</Link>
                <a href={`${forumPath}#plenary`}>全体討議へ →</a>
              </>
            ) : (
              <>
                <a href={`${forumPath}#${session.id}-discussion`}>分科会「{session.title}」の討議 →</a>
                {response && <>
                  <a href={`${forumPath}#${response.fragment}`}>全体討議を受けた{speaker.name}の短評 →</a>
                  <a href={`${forumPath}#${response.proposal.id}`}>共同宣言「{response.proposal.title}」へ →</a>
                </>}
              </>
            )}
          </nav>}
          <details id="lecture-sources" className={`${styles.lectureSources} ${styles.disclosure}`}>
            <summary>講演の背景を調べる</summary>
            {sources.map((source) => (
              <article key={source.id}>
                <p className={styles.eyebrow}>
                  {source.group} · {source.date}
                </p>
                <h3>
                  <a href={source.url}>{source.title} ↗</a>
                </h3>
                <p className={styles.status}>{source.status}</p>
                <p className={styles.prose}>{source.text}</p>
              </article>
            ))}
          </details>
        </article>
      </main>
    </>
  );
}
