import type { ReactNode } from 'react';
import PageSeo from '@/components/PageSeo';
import { MATERIALS_TITLE } from '@/lib/materials/catalog';
import styles from './Materials.module.css';
import { AxiomNextSiteHeader, AxiomNextSiteFooter } from '../axiom/AxiomNextSiteChrome';
import { AxiomNextSiteLinksProvider } from '../axiom/AxiomNextSiteLinks';
import { useNextSiteCandidate } from '../axiom/AxiomNextSiteCandidateContext';
export default function MaterialsShell({
  title,
  description,
  path,
  children,
}: {
  title: string;
  description: string;
  path: string;
  children: ReactNode;
}) {
  const ContentRoot = useNextSiteCandidate() ? 'main' : 'div';
  return (
    <AxiomNextSiteLinksProvider mode="isolated_root">
    <div className={styles.site}>
      <PageSeo title={`${title} | NBL資料集`} description={description} path={path} />
      <a className={styles.skip} href="#materials-main">
        本文へ進む
      </a>
      <AxiomNextSiteHeader currentPath={path} />
      <ContentRoot id="materials-main">{children}</ContentRoot>
      <AxiomNextSiteFooter editionNote={MATERIALS_TITLE} />
    </div>
    </AxiomNextSiteLinksProvider>
  );
}
