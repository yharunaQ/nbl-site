// pages/_app.tsx
import { AxiomNextSiteCandidateProvider } from '@/components/axiom/AxiomNextSiteCandidateContext';
import AxiomNextSiteCarryoverShell, { usesCarryoverShell } from '@/components/axiom/AxiomNextSiteCarryoverShell';
import type { AppProps } from 'next/app';
import '@/styles/globals.css';
import { Noto_Sans_JP } from 'next/font/google';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { PlayerProvider } from '@/components/songs/PlayerProvider';
import MiniPlayer from '@/components/songs/MiniPlayer';

const noto = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['400','500','700'],
  display: 'swap'
});

function scrollToDocumentTop() {
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  document.documentElement.scrollTop = 0;
  document.documentElement.scrollLeft = 0;
  document.body.scrollTop = 0;
  document.body.scrollLeft = 0;
}

function findHashTarget(hash: string) {
  let decodedHash: string;
  try { decodedHash = decodeURIComponent(hash); } catch { return null; }

  return (
    document.getElementById(decodedHash) ??
    (document.getElementsByName(decodedHash)[0] as HTMLElement | undefined) ??
    null
  );
}

// A citation can point into a collapsed chapter or worksheet. Reveal its
// ancestors without opening unrelated examples or replacing a reader's draft.
function revealSection(hash: string) {
  const target = hash && findHashTarget(hash);
  if (!target) return null;
  for (let node: HTMLElement | null = target; node; node = node.parentElement) {
    if (node instanceof HTMLDetailsElement && node.matches('[data-section]')) node.open = true;
  }
  return target;
}

function applyRouteScroll(url: string) {
  const hashIndex = url.indexOf('#');
  const hash = hashIndex >= 0 ? url.slice(hashIndex + 1) : '';

  if (hash) {
    revealSection(hash)?.scrollIntoView({ block: 'start' });
    return;
  }

  scrollToDocumentTop();
}

function RouteScrollRestoration() {
  const router = useRouter();

  useEffect(() => {
    const events = router.events;

    if (!events?.on || !events?.off || typeof window === 'undefined') {
      return undefined;
    }

    const originalScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    let activeKey = window.history.state?.key;
    let returning = false;
    let returnKey: string | undefined;
    const storageKey = (key: string) => 'nbl:scroll:' + key;
    const save = () => {
      if (!activeKey) return;
      const body = document.body;
      const root = body.scrollTop > 0 || body.scrollLeft > 0 ? 'body' : 'window';
      try { sessionStorage.setItem(storageKey(activeKey), JSON.stringify({ root, x: root === 'body' ? body.scrollLeft : window.scrollX, y: root === 'body' ? body.scrollTop : window.scrollY })); } catch {}
    };
    const pop = (event: PopStateEvent) => { save(); returning = true; returnKey = event.state?.key; };
    const start = () => { if (!returning) save(); };
    const handleRouteChangeComplete = (url: string) => {
      let position: { root: string; x: number; y: number } | null = null;
      if (returning && returnKey) {
        try { position = JSON.parse(sessionStorage.getItem(storageKey(returnKey)) || 'null'); } catch {}
      }
      activeKey = window.history.state?.key;
      returning = false;
      const restore = () => {
        if (!position) { applyRouteScroll(url); return; }
        if (position.root === 'body') { document.body.scrollTop = position.y; document.body.scrollLeft = position.x; }
        else window.scrollTo(position.x, position.y);
      };
      restore();
      window.requestAnimationFrame(() => window.requestAnimationFrame(restore));
    };
    const showSection = () => revealSection(window.location.hash.slice(1));
    // Same-fragment links do not fire hashchange when the reader closed the section.
    const showLinkedSection = (event: MouseEvent) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      const link = event.target instanceof Element && event.target.closest('a');
      if (link && link.hash && link.origin === location.origin && link.pathname === location.pathname)
        revealSection(link.hash.slice(1));
    };
    showSection();
    document.addEventListener('click', showLinkedSection, true);
    window.addEventListener('hashchange', showSection);
    window.addEventListener('popstate', pop);
    window.addEventListener('pagehide', save);
    events.on('routeChangeStart', start);
    events.on('routeChangeComplete', handleRouteChangeComplete);
    events.on('hashChangeStart', start);
    events.on('hashChangeComplete', handleRouteChangeComplete);
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    if (navigation?.type === 'back_forward') {
      returning = true;
      returnKey = activeKey;
      handleRouteChangeComplete(window.location.pathname + window.location.search + window.location.hash);
    }

    return () => {
      events.off('routeChangeComplete', handleRouteChangeComplete);
      events.off('routeChangeStart', start);
      events.off('hashChangeStart', start);
      events.off('hashChangeComplete', handleRouteChangeComplete);
      document.removeEventListener('click', showLinkedSection, true);
      window.removeEventListener('hashchange', showSection);
      window.removeEventListener('popstate', pop);
      window.removeEventListener('pagehide', save);
      window.history.scrollRestoration = originalScrollRestoration;
    };
  }, [router.events]);

  return null;
}

export default function MyApp({ Component, pageProps }: AppProps) {
  const { pathname, asPath } = useRouter();
  useEffect(() => {
    if (location.origin !== 'https://nextbeinglab.org') return;
    if (document.getElementById('nbl-views')) {
      document.dispatchEvent(new Event('nbl:page'));
      return;
    }
    if (pathname.startsWith('/_') || pathname === '/404' || pathname === '/500') return;
    const script = document.createElement('script');
    script.id = 'nbl-views';
    script.referrerPolicy = 'no-referrer';
    script.src = '/nbl-views.js';
    document.head.appendChild(script);
  }, [pathname, asPath]);

  const ownsMain = usesCarryoverShell(pathname) || pathname.startsWith('/virtual-news/reporting') || pathname === '/questions' || pathname === '/teaching-sample' || ['/about-boundary','/theory-method-trust','/articles-social-questions','/toolkit-studio','/work-condition-window','/scene-entry'].includes(pathname) || pathname.startsWith('/materials') || pathname === '/events/work-choice-forum' || pathname.startsWith('/events/work-choice-forum/') ||
    ['/', '/bookshop', '/december-brief', '/projects', '/search', '/readings', '/editions/whose-work/index.html', '/employment', '/employment-intro', '/employment-primer', '/ask-for-work', '/plan-work', '/plan-support', '/policy-meeting', '/work-and-ai', '/employment-support-layers', '/employment-basics', '/employment-amendments', '/employment-rare-disease', '/employment-dictionary', '/case-readings', '/work-design-views-guide', '/public-collaboration', '/practice-workbook', '/support-organization-checklist', '/first-day-assistance', '/edition-ict', '/edition-inspection'].includes(pathname);
  const Content = ownsMain ? 'div' : 'main';
  return (
    <PlayerProvider>
      <AxiomNextSiteCandidateProvider><AxiomNextSiteCarryoverShell><Content className={noto.className}>
        <RouteScrollRestoration />
        <Component {...pageProps} />
        <MiniPlayer />
      </Content></AxiomNextSiteCarryoverShell></AxiomNextSiteCandidateProvider>
    </PlayerProvider>
  );
}
