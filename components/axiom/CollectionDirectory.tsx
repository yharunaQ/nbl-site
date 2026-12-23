import { useEffect, type ReactNode } from 'react';
import styles from './CollectionDirectory.module.css';

// Keep named sections addressable from search, shared materials and the back button.
export function ToolkitDirectory() {
  useEffect(() => {
    function reveal() {
      const hash = window.location.hash.slice(1);
      if (!hash.startsWith('toolkit-')) return;
      const node = document.getElementById(hash);
      if (!node) return;
      let item: HTMLElement | null = node;
      while (item) {
        if (item instanceof HTMLDetailsElement) item.open = true;
        item = item.parentElement;
      }
      node.scrollIntoView?.({ block: 'start' });
    }
    reveal();
    window.addEventListener('hashchange', reveal);
    return () => window.removeEventListener('hashchange', reveal);
  }, []);

  return (
    <div id="toolkit-studio-modules" className={styles.directory}>
      <h1>図解・マンガ・研修素材</h1>
      <p>相談や会議で、一緒に見ながら話せる一枚を探せます。</p>
      <nav aria-label="素材の種類">
        <a id="toolkit-shelf-infographics" href="#toolkit-selected-infographic-library">図解</a>
        <a id="toolkit-shelf-scenes" href="#toolkit-infographic-ibd-scenes">IBDの4コマ</a>
        <a href="#toolkit-infographic-collagen-scenes">膠原病の4コマ</a>
        <a id="toolkit-shelf-web-apps" href="#toolkit-web-app-library">記録の道具</a>
        <a id="toolkit-shelf-workshop" href="#toolkit-use-packages">研修</a>
        <a href="#toolkit-shelf-music">歌・講演</a>
      </nav>
    </div>
  );
}

export function CollectionSection({ compact, label, id, children }: {
  compact: boolean; label: string; id?: string; children: ReactNode;
}) {
  return compact ? (
    <details className={styles.group} id={id}>
      <summary>{label}</summary>
      {children}
    </details>
  ) : <>{children}</>;
}
