import AxiomArchiveFollowup, { archiveFollowups } from '@/components/axiom/AxiomArchiveFollowup';
import type { GetStaticPaths, GetStaticProps } from 'next';
import Link from 'next/link';
import { ArrowLeft, Play, Pause } from 'lucide-react';
import PageSeo from '@/components/PageSeo';
import { useNextSiteCandidate } from '@/components/axiom/AxiomNextSiteCandidateContext';
import { AxiomNextSiteLink } from '@/components/axiom/AxiomNextSiteLinks';
import { readingLyrics } from '@/lib/songLyrics';
import LyricsBlock from '@/components/songs/LyricsBlock';
import RelatedSongsRail from '@/components/songs/RelatedSongsRail';
import ShareBar from '@/components/songs/ShareBar';
import FavStar from '@/components/songs/FavStar';
import ReactionCounter from '@/components/songs/ReactionCounter';
import SongJsonLd from '@/components/songs/SongJsonLd';
import { resolveNextNblCarryoverResourceLink } from '@/lib/axiom/nextNblPublicCandidateCarryoverLinks';
import { getAllSongs, getPublicSongs, getSongBySlug } from '@/lib/songs';
import { usePlayer } from '@/components/songs/PlayerProvider';
import { SITE_URL } from '@/lib/siteMetadata';
import type { Song } from '@/lib/types/songs';

interface Props {
  song: Song;
  relatedSongs: Song[];
  campaignSongs: Song[];
}

function PlayButton({ song, campaignSongs }: { song: Song; campaignSongs: Song[] }) {
  const { play, toggle, currentSong, isPlaying } = usePlayer();
  const isThisSong = currentSong?.slug === song.slug;

  const handleClick = () => {
    if (isThisSong) {
      toggle();
    } else {
      play(song, campaignSongs);
    }
  };

  return (
    <button
      onClick={handleClick}
      className="inline-flex items-center gap-3 rounded-full bg-slate-900 px-8 py-4 text-base font-semibold text-white shadow-lg transition hover:bg-slate-700"
    >
      {isThisSong && isPlaying ? <Pause size={20} /> : <Play size={20} />}
      {isThisSong && isPlaying ? '一時停止' : '再生'}
    </button>
  );
}

const CAMPAIGN_COLORS: Record<string, string> = {
  'reasonable-accommodation': 'emerald',
  'inclusive-employment': 'sky',
  'disability-awareness': 'violet',
  'care-work-employment-bridge': 'teal',
};

const CAMPAIGN_BADGE: Record<string, string> = {
  'reasonable-accommodation': 'border-emerald-200 bg-emerald-50 text-emerald-800',
  'inclusive-employment': 'border-sky-200 bg-sky-50 text-sky-800',
  'disability-awareness': 'border-violet-200 bg-violet-50 text-violet-800',
  'care-work-employment-bridge': 'border-teal-200 bg-teal-50 text-teal-800',
};

export default function SongPage({ song, relatedSongs, campaignSongs }: Props) {
  const ogImageUrl = `${SITE_URL}/api/og?type=song&slug=${song.slug}`;
  const candidate = useNextSiteCandidate();
  const showFirstDayComic = candidate && song.slug === 'mienai-nimotsu-no-hero';

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#fffef8_0%,#f8fafc_50%,#ecfeff_100%)] pb-28 text-slate-900">
      <PageSeo
        title={`『${song.title}』— ${song.catchphrase} | Next Being Lab`}
        description={song.shortConceptNote.slice(0, 120)}
        path={`/resources/songs/${song.slug}`}
        imagePath={`/api/og?type=song&slug=${song.slug}`}
        imageAlt={`${song.title} — ${song.catchphrase}`}
        type="article"
      />
      <SongJsonLd song={song} />

      <main className="mx-auto max-w-3xl px-6 py-10">
        <nav aria-label="音楽と作品" className="flex flex-wrap justify-between gap-3 text-sm font-semibold text-teal-900">
        <Link
          href="/resources/songs"
          className="inline-flex items-center gap-2 min-h-11 underline underline-offset-4"
        >
          <ArrowLeft size={15} />
          WORK UPDATE FEST　全30曲へ
        </Link>

        {candidate && <Link href="/readings#discovery" className="inline-flex min-h-11 items-center underline underline-offset-4">読み物と作品</Link>}
        </nav>
        {/* Hero */}
        <div className="mt-6">
          {song.heroVisual ? (
            <div className="relative isolate flex min-h-64 items-end overflow-hidden rounded-xl bg-slate-950 sm:min-h-80">
              <img
                src={`/${song.heroVisual}`}
                alt=""
                className="absolute inset-0 -z-20 h-full w-full object-cover"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950 via-slate-950/65 to-transparent" />
              <div className="p-5 sm:p-7">
                <span
                  className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${CAMPAIGN_BADGE[song.campaignSlug] ?? 'border-slate-200 bg-slate-50 text-slate-700'}`}
                >
                  {song.campaignTitle.normalize('NFC').replace(/キャンペーン$/, '')}
                </span>
                <h1 className="mt-3 text-3xl font-black text-white sm:text-4xl">{song.title}</h1>
                <p className="mt-2 text-base text-slate-200">{song.catchphrase}</p>
              </div>
            </div>
          ) : (
            <div className="rounded-[2rem] bg-slate-100 p-8">
              <span
                className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${CAMPAIGN_BADGE[song.campaignSlug] ?? 'border-slate-200 bg-slate-50 text-slate-700'}`}
              >
                {song.campaignTitle.normalize('NFC').replace(/キャンペーン$/, '')}
              </span>
              <h1 className="mt-4 text-3xl font-black text-slate-900 sm:text-4xl">{song.title}</h1>
              <p className="mt-2 text-lg text-slate-600">{song.catchphrase}</p>
            </div>
          )}
        </div>

        {/* Primary CTA + meta */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <PlayButton song={song} campaignSongs={campaignSongs} />
          <a className="inline-flex min-h-11 items-center px-1 font-semibold text-slate-800 underline underline-offset-4" href="#lyrics">歌詞を読む</a>
          <FavStar slug={song.slug} size={22} />
          <ReactionCounter slug={song.slug} />
          {song.duration && (
            <span className="text-sm text-slate-400">{song.duration}</span>
          )}
        </div>

        {/* Concept note */}
        <div className="mt-8 rounded-[1.6rem] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/60">
          <h2 className="text-lg font-black text-slate-900">この曲について</h2>
          <p className="mt-3 text-sm leading-8 text-slate-700">{song.shortConceptNote}</p>
          {/* The song's scene supplies its own invitation to listen. */}
        </div>

        {/* Lyrics */}
        <div className="mt-4 scroll-mt-20" id="lyrics">
          <LyricsBlock key={song.slug} lyrics={readingLyrics(song.lyrics)} title={song.title} />
        </div>

        {song.slug === 'mae-ni-susumenai-mama-de' && (
          <section id="next-role" aria-labelledby="next-role-title" className="mt-8 border-l-2 border-[var(--nbl-copper)] bg-[#f8f4ea] px-5 py-4">
            <h2 id="next-role-title" className="text-lg font-semibold">「ここでいいよ」と言われたあと、次の役割を選べるか</h2>
            <p className="mt-2 text-sm leading-7 text-slate-700">同僚に操作を教えていた時間が、入力件数を減らしていたら。次の面談で、教える仕事も引き受けたいかを本人に聞く。希望するなら、教える時間を勤務に組み込み、どう評価するかを上司と決めます。</p>
            <ul className="mt-2 grid gap-2 text-sm font-semibold text-teal-900">
              <li><Link className="inline-block py-2 underline underline-offset-4" href="/case-readings?case=role-evaluation-growth#case-detail">今の役割を続けるか、別の仕事を試すかを考える</Link></li>
              <li><Link className="inline-block py-2 underline underline-offset-4" href="/work-design-views-guide?system=WDG2-09#guide-detail">職場で、評価を次の役割につなぐ条件を考える</Link></li>
            </ul>
          </section>
        )}

        {/* Companion boundary note */}
        {song.companionBoundaryNote && (
          <div className="mt-4 rounded-[1.4rem] border border-amber-200 bg-amber-50/70 px-5 py-4 text-sm leading-7 text-slate-700">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">
              ご注意
            </p>
            <p className="mt-2">{song.companionBoundaryNote}</p>
          </div>
        )}

        {showFirstDayComic && (
          <section aria-labelledby="related-comic-title" className="mt-6 border-y border-teal-200 py-5">
            <h2 id="related-comic-title" className="text-lg font-semibold">歌に出てくる、頭の中のトイレマップ</h2>
            <p className="mt-1 text-sm leading-7 text-slate-700">新しい職場で、トイレの場所を初日に確かめたい人の場面を、四コマで読めます。</p>
            <AxiomNextSiteLink href="/preview/axiom-next-nbl-v2/toolkit-studio?image=ibd-02#toolkit-selected-infographic-library" className="inline-flex min-h-11 items-center font-semibold text-teal-900 underline underline-offset-4">
              四コマ「初出勤とトイレマップ」を読む
            </AxiomNextSiteLink>
          </section>
        )}

        {/* Related */}
        {(relatedSongs.length > 0 || song.relatedResourcePaths.length > 0) && (
          <div className="mt-8 space-y-5">
            {relatedSongs.length > 0 && <RelatedSongsRail songs={relatedSongs} />}
            {song.relatedCampaignSlugs.length > 0 && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  関連キャンペーン
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {song.relatedCampaignSlugs.map((slug) => (
                    <Link
                      key={slug}
                      href={`/resources/songs/campaigns/${slug}`}
                      className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:text-slate-900"
                    >
                      キャンペーンを見る
                    </Link>
                  ))}
                </div>
              </div>
            )}
            {song.relatedResourcePaths.length > 0 && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  この曲に関連する資料
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {song.relatedResourcePaths.map((p) => {
                    const link = resolveNextNblCarryoverResourceLink(p);

                    return (
                      <Link
                        key={p}
                        href={link.href}
                        className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:text-slate-900"
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Share */}
        <div className="mt-8">
          <ShareBar
            slug={song.slug}
            title={song.title}
            catchphrase={song.catchphrase}
            shareCopyX={song.shareCopyX}
            shareCopyLine={song.shareCopyLine}
          />
        </div>

        {/* Download */}
        {song.audioPublic && (
          <p className="mt-6 text-center text-sm leading-7 text-slate-700">
            <a
              href={`/${song.audioPublic}`}
              download
              className="underline underline-offset-2 hover:text-slate-600"
            >
              mp3 をダウンロード
            </a>
            {' '}（CC-BY-NC / Next Being Lab）
            {candidate && <><br />音楽制作　春名由一郎（Suno Pro使用）<br />
              <Link className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4" href="/about-boundary#media-terms">MP3・歌詞・画像の利用について</Link>
            </>}
          </p>
        )}
        {song.slug === 'mae-ni-susumenai-mama-de' && (
          <nav aria-label="この曲のあとに" className="mt-8 grid gap-3 border-t border-slate-300 py-5">
            <Link className="font-semibold underline" href="/resources/songs/career-wo-tomenai">もう一曲　「キャリアを止めない」</Link>
            <Link className="font-semibold underline" href="/edition-ict">物語を読む　入力担当。けれど、操作を教わっているのは誰？</Link>
          </nav>
        )}
        {song.slug === 'mienai-nimotsu-no-hero' && (
          <AxiomArchiveFollowup
            heading="曲に出てくる「見えない荷物」から、初日の準備へ"
            links={[archiveFollowups.comic, archiveFollowups.start]}
          />
        )}
      </main>
    </div>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const songs = await getPublicSongs();
  return {
    paths: songs.map((s) => ({ params: { slug: s.slug } })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const slug = params?.slug as string;
  const [song, allSongs] = await Promise.all([getSongBySlug(slug), getAllSongs()]);

  if (!song || song.status !== 'public') return { notFound: true };

  const relatedSongs = song.relatedSongSlugs
    .map((s) => allSongs.find((a) => a.slug === s))
    .filter((s): s is Song => s !== undefined && s.status === 'public');

  const campaignSongs = allSongs.filter(
    (s) => s.campaignSlug === song.campaignSlug && s.status === 'public',
  );

  return { props: { song, relatedSongs, campaignSongs } };
};
