import type { ReactNode } from 'react';
import { useRouter } from 'next/router';
import { useNextSiteCandidate } from './AxiomNextSiteCandidateContext';
import { AxiomNextSiteLinksProvider } from './AxiomNextSiteLinks';
import { AxiomNextSiteHeader, AxiomNextSiteFooter } from './AxiomNextSiteChrome';

export function usesCarryoverShell(pathname: string) {
  return pathname === '/virtual-news' || pathname === '/virtual-news/reality' || pathname.startsWith('/toolkit-studio/virtual-news/') ||
    pathname === '/events' || (pathname.startsWith('/events/') && pathname !== '/events/work-choice-forum') ||
    pathname === '/resources/songs' || pathname.startsWith('/resources/songs/') || pathname.startsWith('/projects/');
}

export default function AxiomNextSiteCarryoverShell({ children }: { children: ReactNode }) {
  const candidate = useNextSiteCandidate();
  const { pathname } = useRouter();
  if (!candidate || !usesCarryoverShell(pathname)) return <>{children}</>;
  return (
    <AxiomNextSiteLinksProvider mode="isolated_root">
      <AxiomNextSiteHeader currentPath={pathname} />
      {children}
      <AxiomNextSiteFooter />
    </AxiomNextSiteLinksProvider>
  );
}
