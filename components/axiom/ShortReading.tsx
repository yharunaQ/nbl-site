import type { ReactNode } from 'react';
import PageSeo from '@/components/PageSeo';
import { AxiomNextSiteLinksProvider } from './AxiomNextSiteLinks';
import { AxiomNextSiteHeader, AxiomNextSiteFooter } from './AxiomNextSiteChrome';
import styles from './ShortReading.module.css';

type Props = { title: string; description: string; path: string; children: ReactNode };

export default function ShortReading({ title, description, path, children }: Props) {
  return (
    <AxiomNextSiteLinksProvider mode="isolated_root">
      <PageSeo title={title} description={description} path={path} noIndex />
      <div className={styles.chrome}>
        <AxiomNextSiteHeader currentPath={path} />
      </div>
      <main className={styles.page} data-policy={path === '/policy-meeting' || undefined}>
        <article>{children}</article>
      </main>
      <div className={styles.chrome}>
        <AxiomNextSiteFooter />
      </div>
    </AxiomNextSiteLinksProvider>
  );
}
