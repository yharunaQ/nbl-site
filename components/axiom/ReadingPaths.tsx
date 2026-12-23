import { useEffect } from 'react';
import { pathGroups, readingPaths, relatedScene } from './readingPathData';
import { AxiomNextSiteLink as Link } from './AxiomNextSiteLinks';
import styles from './ReadingPaths.module.css';

export function SceneLink({ entry }: { entry: string }) {
  const scene = relatedScene(entry);
  return scene ? <Link href={'/search#topic-' + scene.id}>読み比べる　{scene.title} →</Link> : null;
}

export default function ReadingPaths() {
  useEffect(() => {
    function follow() {
      const target = document.getElementById(location.hash.slice(1));
      if (!target?.closest('[data-paths]')) return;
      if (target instanceof HTMLDetailsElement) {
        target.open = true;
        target.querySelector('summary')?.focus({ preventScroll: true });
      }
      target.scrollIntoView?.({ block: 'start' });
    }
    follow();
    window.addEventListener('hashchange', follow);
    return () => window.removeEventListener('hashchange', follow);
  }, []);
  return (
    <section className={styles.paths} data-paths id="topics" aria-labelledby="topics-title">
      <h2 id="topics-title">場面から探す</h2>
      <div className={styles.columns}>
        {pathGroups.map((group, i) => (
          <section id={'topics-' + group.id} key={group.id} aria-labelledby={'heading-' + group.id}>
            <h3 id={'heading-' + group.id}>
              <span aria-hidden="true">0{i + 1}</span>
              {group.title}
            </h3>
            <p>{group.subtitle}</p>
            {readingPaths
              .filter((row) => row.group === group.id)
              .map((row) => (
                <details key={row.id} data-section="" id={'topic-' + row.id}>
                  <summary>{row.title}</summary>
                  <p>{row.contrast}</p>
                  <ul>
                    {row.links.map(([kind, label, href]) => {
                      const Item = href.startsWith('/editions/') ? 'a' : Link;
                      return (
                        <li key={href}>
                          <Item href={href}>
                            <span>{kind}</span>
                            {label}
                          </Item>
                        </li>
                      );
                    })}
                  </ul>
                </details>
              ))}
          </section>
        ))}
      </div>
      <nav aria-label="一覧から探す">
        <Link href="/case-readings#case-browser">相談事例</Link>
        <Link href="/work-design-views-guide">仕事設計ガイド</Link>
        <Link href="/support-organization-checklist">支援者・機関チェックリスト</Link>
        <Link href="/materials#choose">資料集</Link>
        <Link href="/readings">読み物と作品</Link>
      </nav>
    </section>
  );
}
