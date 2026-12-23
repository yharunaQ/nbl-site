import type { ReactNode } from 'react';
import PageSeo from '@/components/PageSeo';
import { AxiomNextSiteHeader, AxiomNextSiteFooter } from './AxiomNextSiteChrome';
import { AxiomNextSiteLinksProvider } from './AxiomNextSiteLinks';
import { homeGuides } from './workForkRoutes';
import styles from './ReaderGuide.module.css';

export function ReaderGuide({
  section,
  children,
  navigation,
}: {
  section: keyof typeof homeGuides;
  children: ReactNode;
  navigation?: ReactNode;
}) {
  const { title, lead, href } = homeGuides[section];
  return (
    <AxiomNextSiteLinksProvider mode="isolated_root">
      <PageSeo title={title + '｜Next Being Lab'} description={lead} path={href} noIndex />
      <AxiomNextSiteHeader currentPath={href} />
      <main className={styles.page}>
        {navigation ? (
          <div className={styles.heading}>
            <h1>{title}</h1>
            {navigation}
          </div>
        ) : (
          <h1>{title}</h1>
        )}
        {children}
      </main>
      <AxiomNextSiteFooter />
    </AxiomNextSiteLinksProvider>
  );
}
