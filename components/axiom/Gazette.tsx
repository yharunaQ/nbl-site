import NextLink from 'next/link';
import { useEffect } from 'react';
import PageSeo from '@/components/PageSeo';
import {
  dispatches,
  byFigure,
  creditTitle,
  creditStories,
  type Dispatch,
} from '@/lib/content/employmentDispatches';
import { featureStories, newspaperSections } from '@/lib/content/selectedEdition';
import { type NblVirtualNewsArticle } from '@/lib/content/nblVirtualNews';
import { virtualNewsRealityPath } from '@/lib/content/nblVirtualNewsRealitySignals';
import EarlierEditionNotice from './EarlierEditionNotice';
import GazetteFigure from './GazetteFigure';
import s from './Gazette.module.css';

const pathFor = (slug: string) => '/toolkit-studio/virtual-news/' + slug;
// Previously saved links pointed to fragments within the newspaper.
function useOldBookletLink(fragment: string, slug?: string) {
  useEffect(() => {
    const resolve = () => {
      if (window.location.hash === fragment)
        window.location.replace('/virtual-news/reporting' + (slug ? '/' + slug : ''));
    };
    resolve();
    window.addEventListener('hashchange', resolve);
    return () => window.removeEventListener('hashchange', resolve);
  }, [fragment, slug]);
}

function Scene({ item, eager = false }: { item: Dispatch; eager?: boolean }) {
  return (
    <div className={s.photo}>
      <img
        loading={eager ? 'eager' : 'lazy'}
        width="1440"
        height="960"
        src={item.photo}
        alt={item.caption}
      />
      <span>架空の場面・AI生成</span>
    </div>
  );
}
function Teaser({ slug, priority }: { slug: string; priority: boolean }) {
  const item = dispatches[slug];
  const lead = slug === featureStories[0];
  return (
    <article data-virtual-news-story className={s.story}>
      <NextLink href={pathFor(slug)} prefetch={false}>
        {!lead && <Scene item={item} eager={priority} />}
        <div className={s.text}>
          <div className={s.beat}>{item.desk}</div>
          <h3>
            {item.title.split('　').map((v) => (
              <span key={v}>{v}</span>
            ))}
          </h3>
          {lead && <Scene item={item} eager />}
          <p>{item.subtitle}</p>
        </div>
      </NextLink>
    </article>
  );
}

function CreditFeature() {
  return (
    <section className={s.credit} id="credit" aria-labelledby="credit-heading" tabIndex={-1}>
      <div className={s.column}>
        <strong>紙面を横断する五つの話</strong>
        <h2 id="credit-heading">
          {creditTitle.split('、').map((line, i) => (
            <span key={line}>{i === 0 ? line + '、' : line}</span>
          ))}
        </h2>
        <p>
          頼まれた会議に三度出て、自分の見積書は一日遅れた。封入の持ち場を離れて、会社に新しい注文を持ち帰った。二人とも、持ち場を離れない方が、いい成績をもらえたのだろうか。
        </p>
        <p>
          隣の人や、お客さんのところに残った仕事の跡を、本人の成績表と並べてみた。最後に、椅子を十脚頼まれた人の仕事に、あなたなら何点を付けますか。
        </p>
        <NextLink href="/articles-social-questions#game-theory">
          障害者雇用のゲーム理論へ →
        </NextLink>
      </div>
      <ol>
        {creditStories.map(([figure, action, result], i) => (
          <li key={figure}>
            <NextLink href={pathFor(byFigure[figure])} prefetch={false}>
              <span aria-hidden="true">0{i + 1}</span>
              <span>
                <b>{action}。</b>
                <span>{result}</span>
              </span>
              <span aria-hidden="true">→</span>
            </NextLink>
          </li>
        ))}
      </ol>
    </section>
  );
}

function RelatedStory({ item }: { item: Dispatch }) {
  const index = creditStories.findIndex(([figure]) => item.figure === figure);
  if (index < 0) return null;
  const next = creditStories[index + 1];
  return (
    <nav className={s.thread} aria-label="横断特集">
      <a href="/virtual-news#credit">
        <span>
          横断特集　{index + 1} / {creditStories.length}
        </span>
        <span>{creditTitle}</span>
      </a>
      <p>{creditStories[index][3]}</p>
      {next ? (
        <NextLink href={pathFor(byFigure[next[0]])}>
          次の話　{next[1]}。{next[2]}&nbsp;→
        </NextLink>
      ) : (
        <>
          <p className={s.closing}>
            店の話を丁寧に聞くほど入力の点が下がるとしたら、次の電話でも、そのひと手間をかける人は何人いるだろう。
          </p>
          <NextLink href="/articles-social-questions#game-theory">
            この問いをゲーム理論で考える →
          </NextLink>
        </>
      )}
    </nav>
  );
}

export function GazetteFront() {
  useOldBookletLink('#desk');
  return (
    <main className={s.page}>
      <div className={s.wrap} id="virtual-news-library">
        <EarlierEditionNotice>
          お探しの記事は今号に収録していません。こちらから新しい紙面をお読みいただけます。
        </EarlierEditionNotice>
        <header className={s.head}>
          <div className={s.strap}>
            <span>NEXT BEING LAB</span>
            <b>架空の新聞</b>
            <span>全4面　13記事</span>
          </div>
          <h1>
            <span>NBL</span>バーチャル・ニュース
          </h1>
          <p>
            <span>障害者雇用と就労支援が変わったら、</span>
            <span>一般紙の一面に何が載るだろう。</span>
            <strong>記事はすべて創作です。</strong>
          </p>
        </header>
        <nav className={s.nav} aria-label="紙面を選ぶ">
          {newspaperSections.map(({ id, title }) => (
            <a key={id} href={'#' + id}>
              {id === 'employment-press' ? 'まちの仕事' : id === 'system-press' ? '働く人' : title}
            </a>
          ))}
          <a href="#credit">横断特集</a>
          <NextLink href={virtualNewsRealityPath}>実例と出典</NextLink>
        </nav>
        <div>
          {newspaperSections.map(({ id, title, slugs }, i) => (
            <section
              key={id}
              id={id}
              className={s.section}
              aria-labelledby={i === 2 ? 'feature-heading' : id + '-title'}
            >
              <div className={i ? s.band : 'sr-only'}>
                <h2 id={i === 2 ? 'feature-heading' : id + '-title'}>{title}</h2>
                <span>第{i + 1}面</span>
              </div>
              <div className={[s.cover, s.town, s.spread, s.spread][i]}>
                {slugs.map((slug) => (
                  <Teaser key={slug} slug={slug} priority={!i} />
                ))}
              </div>
              {i === 0 && <CreditFeature />}
            </section>
          ))}
        </div>
        <footer className={s.end}>
          <p>写真風の画像はすべてAIが作った架空の場面です。</p>
          <a href="/virtual-news/reporting">別冊　報道関係者の方へ ↗</a>
          <a href="#virtual-news-library">紙面の先頭へ ↑</a>
        </footer>
      </div>
    </main>
  );
}

export function GazetteArticle({ article: a }: { article: NblVirtualNewsArticle }) {
  useOldBookletLink('#reporting-note', a.slug);
  const item = dispatches[a.slug];
  const section = newspaperSections.find((group) => group.slugs.includes(a.slug))!;
  const next = featureStories[(featureStories.indexOf(a.slug) + 1) % featureStories.length];
  return (
    <>
      <PageSeo
        title={'【架空ニュース】' + a.title + ' | Next Being Lab'}
        description={a.notice + item.subtitle}
        path={a.path}
        imagePath={item.photo}
        imageAlt={a.heroImage?.alt}
        type="article"
      />
      <main className={s.page}>
        <div className={s.wrap}>
          <nav className={s.banner} aria-label="記事の掲載面">
            <NextLink href="/virtual-news">NBL バーチャル・ニュース</NextLink>
            <NextLink href={'/virtual-news#' + section.id}>← {section.title}</NextLink>
          </nav>
          <article id="story" aria-labelledby="virtual-news-title">
            <header className={s.open}>
              <div>
                <div className={s.dateline}>
                  <strong>架空ニュース</strong>　{item.desk}　<span>{a.publishedAt}</span>
                </div>
                <h1 id="virtual-news-title">
                  {a.title.split('　').map((v) => (
                    <span key={v}>{v}</span>
                  ))}
                </h1>
                <p className={s.lead}>{a.dek}</p>
              </div>
              <figure>
                <Scene item={item} eager />
                <figcaption>{item.caption}</figcaption>
              </figure>
            </header>
            <p className={s.notice}>{a.notice} 画像は実際に撮影されたものではありません。</p>
            <div className={s.reading}>
              <div className={s.body}>
                {a.articleSections.map(({ heading, paragraphs, comparison }, i) => (
                  <section key={heading}>
                    <h2>{heading}</h2>
                    {paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                    {i + 1 === item.figureAfter && <GazetteFigure name={item.figure} />}
                    {comparison && (
                      <table className={s.table}>
                        <caption>{comparison.caption}</caption>
                        <thead>
                          <tr>
                            {comparison.columns.map((col) => (
                              <th key={col} scope="col">
                                {col}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {comparison.rows.map(([name, ...cols]) => (
                            <tr key={name}>
                              <th scope="row">{name}</th>
                              {cols.map((v) => (
                                <td key={v}>{v}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </section>
                ))}
                {item.sidebars && (
                  <aside className={s.extra} id="comparison" tabIndex={-1}>
                    <strong>別の職場から　／　架空の関連記事</strong>
                    {item.sidebars.map(([title, text]) => (
                      <section key={title}>
                        <h2>{title}</h2>
                        <p>{text}</p>
                      </section>
                    ))}
                  </aside>
                )}
                <RelatedStory item={item} />
              </div>
            </div>
            <footer className={s.next}>
              <NextLink href={pathFor(next)}>
                <span>次の架空記事　／　{dispatches[next].desk}</span>
                <strong>{dispatches[next].title} →</strong>
              </NextLink>
              <NextLink href="/virtual-news#virtual-news-library">紙面一覧へ</NextLink>
            </footer>
          </article>
        </div>
      </main>
    </>
  );
}
