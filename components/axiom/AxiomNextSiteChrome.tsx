import { selectedEdition } from '@/lib/content/selectedEdition';
import { ArrowRight, Search } from 'lucide-react';
import Head from 'next/head';
import type { MouseEvent } from 'react';
import { AxiomNextSiteLink as Link } from './AxiomNextSiteLinks';
import { homeGuides } from './workForkRoutes';
import styles from './AxiomNextSiteChrome.module.css';

const base = '/preview/axiom-next-nbl-v2';
const logo = <img src="/images/nbl-domino-44-full.svg" alt="NBL — Next Being Lab" width={309} height={116} />;
const navigation = [
  { label: '読み物と作品', short: '作品', href: '/readings' },
  { label: '実践テキスト・政策・研究', short: '資料集', href: '/materials' },
];

function skipNavigation(event: MouseEvent<HTMLAnchorElement>) {
  const header = event.currentTarget.closest('header');
  const main = Array.from(document.querySelectorAll<HTMLElement>('main, [role="main"]'))
    .find(element => header && (header.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING));
  if (!main) return;
  event.preventDefault();
  if (!main.hasAttribute('tabindex')) main.tabIndex = -1;
  main.focus({ preventScroll: true });
  main.scrollIntoView({ block: 'start' });
}

export function AxiomNextSiteHeader({ currentPath = '/' }: { currentPath?: string }) {
  return (
    <>
      <header className={styles.header} data-nbl-identity="domino-44">
        <a className={styles.skip} href="#after-nbl-navigation" onClick={skipNavigation}>本文へ</a>
        <Head>
          <link rel="icon" type="image/svg+xml" href="/images/nbl-domino-44-small.svg" key="nbl-next-identity-icon" />
          <meta name="theme-color" content="#f8f4ea" key="nbl-next-identity-theme" />
        </Head>
        <div className={styles.headerInner}>
          <Link className={styles.brand} href={base} aria-current={currentPath === '/' ? 'page' : undefined}>
            {logo}
          </Link>
          <nav className={styles.navigation} aria-label="NBLサイトの案内">
            {navigation.map(({ label, short, href }) => (
              <Link key={href} href={href} aria-label={label} aria-current={currentPath === href ? 'page' : undefined}>
                <span className={styles.fullLabel}>{label}</span><span className={styles.shortLabel}>{short}</span>
              </Link>
            ))}
          </nav>
          <Link className={styles.search} href={base + '/search'}><Search size={18} aria-hidden="true" />検索</Link>
          <nav className={styles.guides} aria-label="関心別の入口">
            {Object.values(homeGuides).map(({ href, title }) => (
              <Link key={href} href={href} aria-current={currentPath === href ? 'page' : undefined}>{title}<ArrowRight size={15} aria-hidden="true" /></Link>
            ))}
          </nav>
        </div>
      </header>
      <span id="after-nbl-navigation" tabIndex={-1} className={styles.afterHeader} />
    </>
  );
}

export function AxiomNextSiteFooter({ editionNote }: { editionNote?: string }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div><Link className={styles.footerBrand} href={base}><img src="/images/nbl-domino-44-reverse.svg" alt="NBL — Next Being Lab" width={309} height={98} /></Link>
          <p>必要な支援を使いながら、望む仕事と暮らしを選べる社会へ。</p>
        </div>
        <nav aria-label="研究所と運営の案内">
          <div>
            <Link href={base + '/theory-method-trust'}>研究所の目的と方法</Link>
            <Link href="/questions">NBLが社会に問うこと</Link>
            <Link href={base + '/search#topics'}>場面から探す</Link>
          </div>
          <div>
            <Link href={base + '/projects'}>組織での利用・NBLとの協働</Link>
            <Link href={base + '/about-boundary'}>運営者・お問い合わせ</Link>
            {selectedEdition && <Link href={base + '/about-boundary#media-terms'}>音楽・画像の利用</Link>}
            <Link href={base + '/public-collaboration'}>資料の訂正・別案</Link>
          </div>
        </nav>
        {editionNote && <small>{editionNote}</small>}
      </div>
    </footer>
  );
}
