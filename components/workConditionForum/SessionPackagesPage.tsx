import { forumReadings } from '@/lib/content/forumReadings';
import { selectedEdition } from '@/lib/content/selectedEdition';
import type { ReactNode } from 'react';
import PageSeo from '@/components/PageSeo';
import { NEXT_NBL_CARRYOVER_LINKS } from '@/lib/axiom/nextNblPublicCandidateCarryoverLinks';
import {
  groupedWorkConditionForumPresentations,
  workConditionForumGroups,
  workConditionForumManifest,
} from '@/lib/falconLab/workConditionForum';
import { CalendarDays, MapPin } from 'lucide-react';

const forumHeroImage = '/images/work-condition-forum-virtual-city-hero-v1.webp';

type WorkConditionForumSessionPackagesPageProps = {
  seoPath?: string;
  noIndex?: boolean;
  presentationHrefBase?: string;
  footerStatus?: string;
  siteHomeHref?: string;
  reportHref?: string;
  toolkitHref?: string;
  followup?: ReactNode;
};

export default function WorkConditionForumSessionPackagesPage({
  seoPath = '/preview/work-condition-forum-session-packages',
  noIndex = true,
  presentationHrefBase = '/preview/work-condition-forum-text',
  footerStatus = 'このフォーラムは制作中の独立プレビューです。',
  siteHomeHref = NEXT_NBL_CARRYOVER_LINKS.home,
  reportHref = NEXT_NBL_CARRYOVER_LINKS.report,
  toolkitHref = NEXT_NBL_CARRYOVER_LINKS.toolkit,
  followup,
}: WorkConditionForumSessionPackagesPageProps = {}) {
  const edited = selectedEdition && !noIndex;
  const presentationHref = (id: string) => `${presentationHrefBase}/${encodeURIComponent(id)}`;

  return (
    <>
      <PageSeo
        title="働ける条件を設計する｜NBL仕事条件デザイン・バーチャルフォーラム"
        description="働ける条件を設計する。NBL仕事条件デザイン・バーチャルフォーラムの6セッション、22発表を読むためのメインページです。"
        path={seoPath}
        imagePath={forumHeroImage}
        imageAlt="水辺の架空都市にある会議場へ参加者が向かうバーチャルフォーラムの風景"
        noIndex={noIndex}
      />
      <main className="min-h-screen w-full max-w-[100vw] overflow-x-hidden bg-[#f7f2e8] text-slate-950 [overflow-wrap:anywhere]">
        <section id="forum-top" className="relative min-h-[720px] scroll-mt-0 overflow-hidden bg-slate-950 text-white sm:min-h-[760px]">
          <img
            src={forumHeroImage}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-950/65" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-slate-950/90 to-transparent" />

          <div className="relative mx-auto flex min-h-[720px] max-w-7xl flex-col px-4 py-5 sm:min-h-[760px] sm:px-5 md:px-8 lg:px-10">
            {!noIndex ? <nav className="flex flex-wrap gap-4 border-b border-white/40 pb-4 text-sm font-semibold" aria-label="会場の案内">
              <a href="#sessions">分野から選ぶ</a><a href="#program">発表一覧</a><a href="/events/work-choice-forum">第2弾の会場へ →</a>
            </nav> : <header className="flex flex-col gap-3 border-b border-white/24 pb-4 text-sm sm:flex-row sm:items-center sm:justify-between">
              <a href="#forum-top" className="w-fit font-semibold tracking-normal text-white">
                NBL Work Condition Design Virtual Forum
              </a>
              <nav
                className="flex flex-wrap items-center gap-3 text-white/80"
                aria-label="フォーラムとNBLサイトのナビゲーション"
              >

                <a href={siteHomeHref} className="hover:text-white">
                  NBLトップ
                </a>
                <a href={reportHref} className="hover:text-white">
                  NBLレポート
                </a>
                <a href={toolkitHref} className="hover:text-white">
                  ツールキット
                </a>
                <span className="hidden h-4 w-px bg-white/24 sm:inline-block" aria-hidden="true" />
                <a href="#sessions" className="hover:text-white">
                  分野
                </a>
                <a href="#program" className="hover:text-white">
                  発表一覧
                </a>
              </nav>
            </header>}

            <div className="grid flex-1 gap-8 py-10 lg:grid-cols-[1fr_360px] lg:items-end">
              <div className="min-w-0 self-end">
                <p className="inline-flex items-center gap-2 border border-white/30 bg-slate-950/30 px-3 py-2 text-xs font-semibold tracking-[0.14em] text-white/90 backdrop-blur-sm">
                  <CalendarDays size={16} aria-hidden="true" />
                  {noIndex ? 'VIRTUAL FORUM 2026' : 'NBLバーチャルフォーラム　第1弾'}
                </p>
                <h1 className="mt-5 max-w-5xl text-5xl font-semibold leading-[1.02] tracking-normal sm:text-6xl md:text-7xl lg:text-8xl">
                  <span className="block">働ける条件を</span>
                  <span className="block">設計する</span>
                </h1>
                <p className="mt-5 max-w-3xl text-base leading-8 text-white sm:text-lg sm:leading-9">
                  職を探す人が、求人票を書く側に回ったら。声を出さずに話す人が、会議の進行を任されたら。海外の就労支援の発想を日本の職場に持ち込む、架空の研究・実践発表会です。
                </p>
              </div>
              <div className="self-end border border-white/25 bg-slate-950/70 p-5">
                <p className="flex items-center gap-2 text-sm font-semibold text-cyan-100">
                  <MapPin size={16} aria-hidden="true" /> どの発表から読みますか
                </p>
                <nav className="mt-3 grid divide-y divide-white/30 text-white" aria-label="三つの発表から選ぶ">
                  <a className="py-3 underline underline-offset-4" href={presentationHref('VF-03')}>求人を探すか、仕事を交渉するか</a>
                  <a className="py-3 underline underline-offset-4" href={presentationHref('VF-15')}>意思伝達装置で、会議を動かせるか</a>
                  <a className="py-3 underline underline-offset-4" href={presentationHref('VF-22')}>定着率の陰で、誰の希望が消えたか</a>
                </nav>
                <a className="mt-3 block font-semibold text-cyan-100" href="#program">{workConditionForumGroups.length}分野・全{workConditionForumManifest.count}発表を読む ↓</a>
              </div>
            </div>
          </div>
        </section>

        <section id="sessions" className="border-b border-slate-200 bg-white py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-5 md:px-8 lg:px-10">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm font-semibold tracking-[0.14em] text-cyan-900">SESSIONS</p>
                <h2 className="mt-2 text-3xl font-semibold leading-tight tracking-normal md:text-5xl">
                  6つのセッション
                </h2>
              </div>
              <p className="max-w-2xl text-sm leading-7 text-slate-600">
                登壇者・発表はNBLの創作です。会場を行き来して、一つの発表の結論を別の発表から問い直せます。
              </p>
            </div>

            <nav
              className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-3"
              aria-label="フォーラムセッション"
            >
              {workConditionForumGroups.map((group) => (
                <a
                  key={group.id}
                  href={`#${group.id}`}
                  className={`border p-3 transition hover:-translate-y-0.5 hover:shadow-md ${group.accentClass}`}
                >
                  <span className="text-xs font-semibold tracking-[0.14em]">
                    Session {group.number} / {group.range}
                  </span>
                  <span className="mt-1 block text-lg font-semibold leading-snug tracking-normal">
                    {group.label}
                  </span>

                </a>
              ))}
            </nav>
          </div>
        </section>

        <section id="program" className="mx-auto max-w-7xl px-4 py-14 sm:px-5 md:px-8 lg:px-10">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold tracking-[0.14em] text-cyan-900">PROGRAM</p>
              <h2 className="mt-2 text-3xl font-semibold leading-tight tracking-normal md:text-5xl">
                発表一覧
              </h2>
            </div>
            <p className="max-w-2xl text-sm leading-7 text-slate-600">
              発表名から、本文・図解・動画を開けます。
            </p>
          </div>

          <div className="mt-10 space-y-14">
            {groupedWorkConditionForumPresentations.map((group) => (
              <section key={group.id} id={group.id} className="scroll-mt-8">
                <div className="flex flex-col gap-2 border-t border-slate-300 pt-5 md:flex-row md:items-end md:justify-between">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.14em] text-cyan-900">
                      Session {group.number} / {group.range}
                    </p>
                    <h3 className="mt-1 text-3xl font-semibold tracking-normal">{group.label}</h3>
                  </div>
                  <p className="max-w-2xl text-sm leading-7 text-slate-600">{group.lead}</p>
                </div>

                <div className="mt-3 grid">
                  {group.presentations.map((presentation) => (
                    <a
                      key={presentation.id}
                      data-testid="presentation-row"
                      href={presentationHref(presentation.id)}
                      aria-label={edited ? undefined : `${presentation.id} ${presentation.title}の本文ページを読む`}
                      className="grid grid-cols-[4rem_1fr] items-start gap-4 border-b border-slate-200 py-4 text-left hover:bg-slate-50 sm:grid-cols-[9rem_1fr]"
                    >
                      <div className="flex items-center gap-3 text-sm text-slate-700">
                        <img src={presentation.presenterImagePath} loading="lazy" decoding="async"
                          className="h-12 w-16 rounded object-cover sm:h-20 sm:w-32" alt="" />
                      </div>
                      <div>
                        <p className="text-sm text-cyan-900">{presentation.id}　{edited ? presentation.title : presentation.presenter}</p>
                        <h4 className="text-lg font-semibold leading-snug text-slate-950 underline decoration-slate-300 underline-offset-4">{edited ? forumReadings[presentation.id].question : presentation.title}</h4>
                        <p className="mt-1 text-sm leading-6 text-slate-700">{edited ? forumReadings[presentation.id].lead : presentation.summary}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </section>

        {followup && <div className="px-4 sm:px-5">{followup}</div>}

        <footer className="border-t border-slate-300 bg-slate-950 py-8 text-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 text-sm leading-7 text-white/70 sm:px-5 md:flex-row md:items-center md:justify-between md:px-8 lg:px-10">
            <p>{footerStatus}</p>
            <p>個別の法的・医学的・雇用上の判断を示すものではありません。</p>
          </div>
        </footer>
      </main>
    </>
  );
}
