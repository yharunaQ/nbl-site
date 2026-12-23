import { useEffect, useState, type ReactNode } from 'react';
import Router from 'next/router';
import { AxiomNextSiteHeader, AxiomNextSiteFooter } from './AxiomNextSiteChrome';
import ConsultationStories from './ConsultationStories';
import TeamCheck from './TeamCheck';
import s from './PracticeEntry.module.css';

// Saved links may target the original reader, a draft, a theme or a reply.
// Keep the two distinct tools on their existing addresses.
export default function PracticeEntry({
  slug,
  children,
}: {
  slug: 'case-readings' | 'support-organization-checklist';
  children: ReactNode;
}) {
  const [library, showLibrary] = useState(false);
  useEffect(() => {
    function sync() {
      const params = new URLSearchParams(location.search);
      const keys =
        slug === 'case-readings' ? ['case'] : ['theme', 'view', 'fromCase', 'fromConsultation'];
      if (location.hash === '#after-nbl-navigation') return;
      showLibrary(!!location.hash || keys.some((key) => params.has(key)));
    }
    sync();
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    Router.events?.on('routeChangeComplete', sync);
    Router.events?.on('hashChangeComplete', sync);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
      Router.events?.off('routeChangeComplete', sync);
      Router.events?.off('hashChangeComplete', sync);
    };
  }, [slug]);
  useEffect(() => {
    if (!library || !location.hash) return;
    const target = document.getElementById(location.hash.slice(1));
    if (!target) return;
    for (let node: HTMLElement | null = target.parentElement; node; node = node.parentElement) {
      if (node instanceof HTMLDetailsElement) node.open = true;
    }
    const frame = requestAnimationFrame(() => target.scrollIntoView?.({ block: 'start' }));
    return () => cancelAnimationFrame(frame);
  }, [library, slug]);
  if (library) return <>{children}</>;
  return (
    <>
      <div className={s.screen}>
        <AxiomNextSiteHeader currentPath={'/' + slug} />
      </div>
      {slug === 'case-readings' ? <ConsultationStories /> : <TeamCheck />}
      <div className={s.screen}>
        <AxiomNextSiteFooter />
      </div>
    </>
  );
}
