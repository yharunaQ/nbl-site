import type { ReactNode } from 'react';
import Link from 'next/link';
import PageSeo from '@/components/PageSeo';
import { AxiomNextSiteHeader, AxiomNextSiteFooter } from './AxiomNextSiteChrome';
import { AxiomNextSiteLinksProvider } from './AxiomNextSiteLinks';
import styles from './EmploymentBasics.module.css';

export function EmploymentSection({ id, label, title, children, sources }: {
  id: string; label: string; title: string; children: ReactNode; sources: ReactNode;
}) {
  return (
    <section className={styles.chapter} id={id} aria-labelledby={id + '-heading'}>
      <div className={styles.margin}><span>{label}</span><a href="#contents">目次へ ↑</a></div>
      <div className={styles.copy}>
        <h2 id={id + '-heading'}>{title}</h2>
        {children}
        <div className={styles.refs}>{sources}</div>
      </div>
    </section>
  );
}

export default function EmploymentBasicsLayout({ edition = 'basics', title, description, children }: {
  edition?: 'basics' | 'dictionary' | 'amendments' | 'rare-disease' | 'support-layers'; title: string; description: string; children: ReactNode;
}) {
  const path = '/employment-' + edition;
  return (
    <AxiomNextSiteLinksProvider mode="isolated_root">
      <PageSeo title={title + '｜障害者雇用・就労支援の基本｜Next Being Lab'} description={description} path={path} />
      <AxiomNextSiteHeader currentPath={path} />
      <main className={styles.page} id="top">
        <header className={styles.opening}>
          <nav aria-label="障害者雇用・就労支援の基本">
            <Link href="/employment#systems">支援と制度の入口</Link>
            <Link href="/employment-support-layers" aria-current={edition === 'support-layers' ? 'page' : undefined}>支援の3層</Link>
            <Link href="/employment-basics" aria-current={path === '/employment-basics' ? 'page' : undefined}>法律を読む</Link>
            <Link href="/employment-amendments" aria-current={edition === 'amendments' ? 'page' : undefined}>新旧対照表</Link>
            <Link href="/employment-rare-disease" aria-current={edition === 'rare-disease' ? 'page' : undefined}>難病と仕事</Link>
            <Link href="/employment-dictionary" aria-current={edition === 'dictionary' ? 'page' : undefined}>悪魔の辞典</Link>
          </nav>
          <h1>{title.split('、').map((part, index) => (
            index === 0 ? part : <span key={index}>、<span className={styles.phrase}>{part}</span></span>
          ))}</h1>
          <p>{description}</p>
        </header>
        {children}
        <nav className={styles.end} aria-label="続けて読む">
          <Link href="/december-brief">12月の特集　分科会の意見書案とNBLの提案を読む</Link>
          <Link href="/policy-meeting">自治体の委託会議で使う政策案</Link>
          <Link href="/employment">相談や職場で使う道具へ</Link>
          <a href="#top">冒頭へ戻る ↑</a>
        </nav>
      </main>
      <AxiomNextSiteFooter />
    </AxiomNextSiteLinksProvider>
  );
}
