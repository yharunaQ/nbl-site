import type { ReactNode } from 'react';
import PageSeo from '@/components/PageSeo';
import { AxiomNextSiteHeader, AxiomNextSiteFooter } from './AxiomNextSiteChrome';
import { AxiomNextSiteLinksProvider } from './AxiomNextSiteLinks';
import styles from './DecemberFeature.module.css';

export const concert = '/editions/winter/venue/index.html';

export function DecemberFeature({ path, title, description, children }: {
  path: string; title: string; description: string; children: ReactNode;
}) {
  return <AxiomNextSiteLinksProvider mode="isolated_root">
    <PageSeo title={title + '｜Next Being Lab'} description={description} path={path} />
    <AxiomNextSiteHeader currentPath={path} />
    <main className={styles.paper}>
      <article>{children}</article>
    </main>
    <AxiomNextSiteFooter />
  </AxiomNextSiteLinksProvider>;
}
