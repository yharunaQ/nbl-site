import {GazetteFront} from './Gazette';
import {selectedEdition} from '@/lib/content/selectedEdition';
import { useEffect } from 'react';
import Router from 'next/router';
import styles from './VirtualNewsFront.module.css';
import NextLink from 'next/link';
import { useNextSiteCandidate } from './AxiomNextSiteCandidateContext';
import {
  ArrowRight,
  FileSearch,
  Layers3,
} from 'lucide-react';
import { citizensInviteEmployersArticle } from '@/lib/content/nblVirtualNewsCitizensInviteEmployers';
import { getNblVirtualNewsArticleBySlug } from '@/lib/content/nblVirtualNews';
import { nblVirtualNewsRealitySignals, virtualNewsRealityPath, virtualNewsRealitySection } from '@/lib/content/nblVirtualNewsRealitySignals';

const navItems = [
  { href: '/', label: 'トップ' },
  { href: '/virtual-news', label: 'バーチャルニュース' },
  { href: '/work-design-views-guide', label: '設計ガイド' },
  { href: '/case-readings', label: '相談事例' },
  { href: '/articles-social-questions', label: 'NBLレポート' },
  { href: '/toolkit-studio', label: 'ツールキット' },
  { href: '/work-condition-window', label: '障害種類から見る' },
  { href: '/theory-method-trust', label: 'NBLの専門性' },
  { href: '/projects', label: 'プロジェクト' },
  { href: '/about-boundary', label: 'サイト情報' },
] as const;

const primaryNavItems = navItems.filter((item) =>
  [
    '/',
    '/virtual-news',
    '/work-design-views-guide',
    '/case-readings',
    '/articles-social-questions',
    '/toolkit-studio',
  ].includes(item.href),
);

const feature = [
  {slug:citizensInviteEmployersArticle.slug, desk:'社会', dek:'市民が仕事内容を書き、企業が賃金と勤務を示して応募する。契約を見送った人にも、生活配当と予算を決める一票が届いた。'},
  {slug:'print-shop-route-check', desk:'経済', dek:'案内状をAIで作れるようになった得意先が、印刷会社に新しく頼んだのは、駅から会場までの下見だった。'},
  {slug:'employee-designed-ai-work-screens', desk:'職場', dek:'指定ソフトを速く操作できる人だけが、顧客を担当できる。その応募条件を変えたのは、弱視の社員が試作した画面だった。'},
] as const;

const desks = [
  {name:'採用とキャリア', slugs:[
    'updating-low-expectation-jobs','neurodiversity-craft-specialist-hiring','hiring-work-condition-entry',
    'rework-return-to-work-redesign','disability-employment-work-design-implementation','work-environment-first-disability-employment',
  ]},
  {name:'職場の支え方', slugs:[
    'team-fairness-work-allocation-redesign','information-access-meeting-emergency-standard','medical-information-work-condition-translation',
    'reasonable-accommodation-system-design','accommodation-dialogue-work-design','ai-era-work-condition-operating-system',
  ]},
  {name:'地域の支援と制度', slugs:[
    'japanese-ips-integrated-employment-support','type-a-inclusive-business-support-municipality-model','no-handbook-rare-disease-work-difficulty',
    'regional-employment-continuity-council','shared-sme-work-access-center','employment-burden-assessment-subsidy-special-zone','public-awareness-employment-campaign',
  ]},
] as const;

function useLegacyRealityLinks() {
  useEffect(() => {
    const follow = () => {
      const id = window.location.hash.slice(1);
      if (id === virtualNewsRealitySection || nblVirtualNewsRealitySignals.some(signal => signal.id === id)) {
        window.location.replace(virtualNewsRealityPath + (id === virtualNewsRealitySection ? '' : '#' + id));
      }
    };
    follow();
    window.addEventListener('hashchange', follow);
    Router.events.on('hashChangeComplete', follow);
    return () => {
      window.removeEventListener('hashchange', follow);
      Router.events.off('hashChangeComplete', follow);
    };
  }, []);
}

export default function AxiomVirtualNewsHubPage() {
  const candidate = useNextSiteCandidate();
  useLegacyRealityLinks();
  if(selectedEdition)return <GazetteFront />;
  return (
    <div className="nbl-public-preview axiom-public-candidate min-h-screen w-full max-w-[100vw] overflow-x-hidden break-words bg-[#fbfaf5] text-slate-950 [overflow-wrap:anywhere] [&_*]:min-w-0">
      {!candidate && <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#fbfaf5]/94 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3">
          <NextLink href="/" className="flex shrink-0 flex-col leading-tight">
            <span className="text-[11px] font-semibold tracking-[0.12em] text-teal-800">
              Next Being Lab
            </span>
            <span className="text-sm font-semibold text-slate-950">仕事条件で読む</span>
          </NextLink>
          <nav
            aria-label="NBL site navigation"
            className="hidden min-w-0 flex-1 items-center justify-center gap-1 lg:flex"
          >
            {primaryNavItems.map((item) => (
              <NextLink
                aria-current={item.href === '/virtual-news' ? 'page' : undefined}
                className={`whitespace-nowrap border-b-2 px-2.5 py-1.5 text-[13px] transition xl:px-3 xl:text-sm ${
                  item.href === '/virtual-news'
                    ? 'border-teal-800 text-slate-950'
                    : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-950'
                }`}
                href={item.href}
                key={item.href}
              >
                {item.label}
              </NextLink>
            ))}
          </nav>
          <form
            action="/search"
            className="hidden w-[min(23vw,270px)] min-w-[190px] shrink-0 items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 shadow-sm lg:flex"
          >
            <FileSearch className="shrink-0 text-teal-800" size={15} />
            <input
              aria-label="サイト内検索"
              className="w-full bg-transparent text-sm font-semibold text-slate-800 outline-none placeholder:text-slate-400"
              name="q"
              placeholder="サイト内検索"
              type="search"
            />
            <button
              className="shrink-0 rounded-full bg-teal-800 px-3 py-1 text-xs font-semibold text-white"
              type="submit"
            >
              検索
            </button>
          </form>
          <details className="group relative hidden lg:block">
            <summary className="flex cursor-pointer list-none items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-teal-500 hover:text-teal-950 [&::-webkit-details-marker]:hidden">
              <Layers3 size={15} />
              全ページ
            </summary>
            <div className="absolute right-0 z-50 mt-2 w-72 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
              <nav aria-label="NBL site all pages" className="grid p-2">
                {navItems.map((item) => (
                  <NextLink
                    aria-current={item.href === '/virtual-news' ? 'page' : undefined}
                    className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
                      item.href === '/virtual-news'
                        ? 'bg-teal-50 text-teal-950'
                        : 'text-slate-700 hover:bg-[#fbfaf5] hover:text-teal-950'
                    }`}
                    href={item.href}
                    key={item.href}
                  >
                    {item.label}
                  </NextLink>
                ))}
              </nav>
            </div>
          </details>
        </div>
        <nav
          aria-label="NBL site mobile navigation"
          className="flex max-w-full gap-2 overflow-x-auto border-t border-slate-200 px-5 py-2 lg:hidden [scrollbar-width:none]"
        >
          <NextLink
            className="shrink-0 whitespace-nowrap border-b-2 border-transparent px-2 py-1.5 text-[13px] font-semibold text-teal-800"
            href="/search"
          >
            検索
          </NextLink>
          {primaryNavItems.map((item) => (
            <NextLink
              aria-current={item.href === '/virtual-news' ? 'page' : undefined}
              className={`shrink-0 whitespace-nowrap border-b-2 px-2 py-1.5 text-[13px] ${
                item.href === '/virtual-news'
                  ? 'border-teal-800 text-slate-950'
                  : 'border-transparent text-slate-600'
              }`}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </NextLink>
          ))}
        </nav>
      </header>}

      <main className={styles.paper}>
        <div className={styles.wrap}>
          <header className={styles.nameplate}>
            <h1>NBLバーチャル・ニュース</h1>
            <div className={styles.editionIntro}><p>新入生に届いた自転車。廃止を免れた集荷便。その陰で、どんな人が、どう働けるようになったのか。就労支援の提案が実現した日の新聞です。記事はすべて創作です。</p><a href="#virtual-news-library">テーマから探す ↓</a></div>
          </header>

          <section aria-labelledby="feature-heading" id="virtual-news-priority-themes">
            <div className={styles.featureTitle}>
              <span>特集</span><h2 id="feature-heading">AIで仕事が変わるとき</h2>
            </div>
            <div className={styles.stories}>
              {feature.map(({slug,desk,dek}) => {
                const article = getNblVirtualNewsArticleBySlug(slug)!;
                return <article key={slug} className={styles.story} data-virtual-news-story>
                  <NextLink href={article.path} aria-labelledby={'headline-'+slug}>
                    {article.heroImage && <img src={article.heroImage.src} alt="" width="600" height="315" />}
                    <div className={styles.storyText}>
                      <p className={styles.byline}>{desk}</p>
                      <h3 id={'headline-'+slug}>{article.title}</h3>
                      <p className={styles.storyDek}>{dek}</p>
                    </div>
                  </NextLink>
                </article>;
              })}
            </div>
          </section>

          <aside className={styles.realLink} aria-label="現実の取り組み">
            <div><span>別冊　現場の記録</span><p>架空の新聞に描いた仕事は、どこまで実現している？　工場の遠隔受付や、案内のための現地調査を、実際の記録と比べます。</p></div>
            <NextLink href={virtualNewsRealityPath}>現場の実例と出典を読む <ArrowRight size={17} aria-hidden="true" /></NextLink>
          </aside>

          {!selectedEdition && <section className={styles.archive} id="virtual-news-library" aria-labelledby="archive-heading" tabIndex={-1}>
            <h2 id="archive-heading">テーマから読む</h2>
            <div className={styles.desks}>
              {desks.map(desk => <section key={desk.name} className={styles.desk}>
                <h3>{desk.name}</h3>
                <ul>{desk.slugs.map(slug => {
                  const article = getNblVirtualNewsArticleBySlug(slug)!;
                  return <li key={slug} data-virtual-news-story><NextLink href={article.path}>{article.title}</NextLink></li>;
                })}</ul>
              </section>)}
            </div>
          </section>}
        </div>
      </main>
    </div>
  );
}
