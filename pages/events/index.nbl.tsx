import { selectedEdition } from '@/lib/content/selectedEdition';
import PageSeo from '@/components/PageSeo';
import SiteNav from '@/components/SiteNav';
import { ArrowRight, CalendarDays, Music, PanelsTopLeft } from 'lucide-react';

const events = [
  {
    label: '音楽フェス 第2弾　／　クリスマス 2026',
    title: 'シンギュラリティ前夜',
    body: 'ピアノが鳴ったら、客席も歌い出す。七つのステージから今夜の一曲を。歌詞だけでも楽しめます。',
    href: '/editions/winter/venue/index.html',
    image: '/editions/music-art/01.jpg',
    icon: Music,
  },
  {
    label: 'NBLバーチャルフォーラム　第1弾',
    title: '働ける条件を設計する',
    body: selectedEdition ? '求人にない職務を交渉する。意思伝達装置で決定に加わる。六つの会場、22の研究・実践発表を自由に巡れます。' : '仕事の分け方、勤務時間、評価が変わると、何ができるようになるのか。22の発表を、講演・図解・動画から選べます。',
    href: '/events/work-condition-forum#forum-top',
    image: '/images/work-condition-forum-virtual-city-hero-v1.webp',
    icon: PanelsTopLeft,
  },
  {
    label: 'NBLバーチャルフォーラム　第2弾',
    title: '障害者雇用と福祉の改革で、働く選択は広がるか',
    body: selectedEdition ? '職業リハビリテーション、福祉、経営、政策の立場から、働く人と討議する五つの分科会。全体討議から六項の共同宣言へ。' : '難病の個別認定からA型の仕事、小さな企業の雇用義務まで。五つの議場で、制度の改革が働く人と職場に何を変えるかを問い、AI時代の社会参加を考えます。',
    href: '/events/work-choice-forum',
    image: '/images/work-choice-forum-press/opening.webp',
    credit: 'AI生成の登壇風景',
    icon: PanelsTopLeft,
  },
  {
    label: '音楽フェス 第1弾',
    title: 'WORK UPDATE FEST 2026',
    body: '朝の体調、初出勤の道のり、次の仕事への願い。6ステージとアンコールを巡る春の30曲。',
    href: '/resources/songs',
    image: '/fest/2026gw/stage-07.jpg',
    icon: Music,
  },
];

export default function EventsIndexPage() {
  return (
    <>
      <PageSeo
        title="イベント | Next Being Lab"
        description="春と冬の音楽フェス、架空の研究・実践発表会と共同宣言をめぐるバーチャルフォーラム。"
        path="/events"
      />
      <SiteNav />
      <main className="min-h-screen bg-[#f7f3ea] text-slate-950">
        <section className="border-b border-slate-200 bg-[#293b78] py-16 text-white">
          <div className="mx-auto max-w-6xl px-5">
            <p className="inline-flex items-center gap-2 text-sm font-semibold tracking-[0.14em] text-cyan-100">
              <CalendarDays size={18} aria-hidden="true" />
              {selectedEdition ? <a href="/readings" className="py-2 underline underline-offset-4">読み物と作品</a> : 'EVENTS'}
            </p>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-tight tracking-normal md:text-6xl">
              フォーラムと音楽祭
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-8 text-white/76 md:text-lg md:leading-9">
              架空の登壇者が語り合うフォーラムと、歌から働く人の経験にふれる音楽祭。関心のある会場からどうぞ。
            </p>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-5 px-5 py-12 md:grid-cols-2">
          {events.slice().sort((a, b) => Number(b.icon === Music) - Number(a.icon === Music)).map((event) => {
            const Icon = event.icon;
            return (
              <a
                key={event.title}
                href={event.href}
                className="group overflow-hidden border border-slate-300 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-cyan-600 hover:shadow-lg"
              >
                <div className="relative h-64 bg-slate-200">
                  <img
                    src={event.image}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-slate-950/18" />
                  {event.credit && <small className="absolute bottom-2 right-2 bg-slate-950/80 px-2 py-1 text-xs text-white">{event.credit}</small>}
                  <span className="absolute left-4 top-4 inline-flex items-center gap-2 border border-white/40 bg-slate-950/62 px-3 py-2 text-xs font-semibold tracking-[0.14em] text-white">
                    <Icon size={16} aria-hidden="true" />
                    {event.label}
                  </span>
                </div>
                <div className="p-5">
                  <h2 className="text-2xl font-semibold leading-snug tracking-normal text-slate-950">
                    {event.title}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-slate-700">{event.body}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-800 group-hover:text-cyan-950">
                    {event.icon === Music ? '曲を選ぶ' : 'プログラムを見る'}
                    <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </div>
              </a>
            );
          })}
        </section>
      </main>
    </>
  );
}
