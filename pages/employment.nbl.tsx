import { RelatedReading } from '@/components/axiom/WhoseWork';
import { ArrowDown, ArrowRight, Search } from 'lucide-react';
import { ReaderGuide } from '@/components/axiom/ReaderGuide';
import { AxiomNextSiteLink as Link } from '@/components/axiom/AxiomNextSiteLinks';
import PracticeTools from '@/components/axiom/PracticeTools';
import { nextSiteFlagships } from '@/components/axiom/workForkRoutes';
import s from '@/components/axiom/EmploymentHome.module.css';

const reading = [
  {
    id: 'situations',
    title: '仕事と暮らしの相談',
    items: [
      [
        '応募の前に',
        '見学の相談をしたい。何を頼めばいい？',
        nextSiteFlagships[0].relatedHref,
        'choices-and-replies',
      ],
      ['整備工場の求人', '三社を紹介した。選べる仕事は増えた？', '/employment-intro'],
      ['難病と仕事', '通院のことを職場にどう伝えるか', '/employment-rare-disease#workplace'],
      ['悪魔の辞典', '就労支援で使う言葉を問い直す', '/employment-dictionary'],
    ],
  },
  {
    id: 'systems',
    title: '制度と費用のしくみ',
    items: [
      ['支援の三つの層', '職場でできる工夫と、公費で支えること', '/employment-support-layers'],
      ['政策提案', '金曜の応募に間に合う支援を地域でどう確保するか', '/policy-meeting'],
      ['法律を読む', '働く機会を広げるために、法律のどこを変えるか', '/employment-basics'],
      ['12月の分科会', '障害者雇用の意見書案とNBLの提案', '/december-brief'],
    ],
  },
] as const;

const books = [
  {
    title: '働けるかどうかは、何で決まる？',
    label: '就労支援入門　Primer',
    href: '/employment-primer',
    cover: 'nbl-primer-cover.jpg',
    pages: 24,
    copy: '「電話応対あり」。求人票を前に足を止めた菜月と、青果店の物語です。',
  },
  {
    title: '障害・病気と働くこと',
    label: '図解テキスト',
    href: '/materials/guide',
    cover: 'guide/cover.webp',
    pages: 64,
    copy: '職場の16場面をマンガで読み、障害や病気によって異なる支援ニーズを24項目から調べられます。',
  },
];

export default function Employment() {
  return (
    <ReaderGuide
      section="employment"
      navigation={
        <nav aria-label="就労支援の入口" className={s.nav}>
          <a href="#learn">
            入門とテキスト
            <ArrowDown size={15} aria-hidden="true" />
          </a>
          <Link href="/search#topics">
            <Search size={16} aria-hidden="true" />
            九つの場面から探す
          </Link>
        </nav>
      }
    >
      <div className={s.home}>
        <section id="practice" aria-labelledby="practice-library">
          <h2 id="practice-library" className="sr-only">
            今の仕事や働き方を相談する三つの道具
          </h2>
          <PracticeTools />
        </section>
        <section className={s.learn} id="learn" aria-labelledby="learn-heading">
          <h2 id="learn-heading">就労支援を学ぶ</h2>
          <div className={s.books}>
            {books.map((book) => (
              <Link href={book.href} key={book.href}>
                <img src={'/editions/2026-12-22/' + book.cover} alt="" width={98} height={139} />
                <div>
                  <span>
                    {book.label}　全{book.pages}頁
                  </span>
                  <h3>
                    {book.title} <ArrowRight size={18} aria-hidden="true" />
                  </h3>
                  <p>{book.copy}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
        <RelatedReading source="employment" />
        <div className={s.articles}>
          {reading.map((group) => (
            <section key={group.id} id={group.id} aria-labelledby={group.id + '-heading'}>
              <h2 id={group.id + '-heading'}>{group.title}</h2>
              <ul>
                {group.items.map(([topic, text, href, id]) => (
                  <li key={href} id={id}>
                    <Link href={href}>
                      <span>{topic}</span>
                      <strong>{text}</strong>
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <nav className={s.more} id="meetings" aria-label="会議や研修を準備する">
          <Link href="/practice-workbook">
            会議用ワークブックに記入する
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link href="/materials#meetings">
            会議や研修の教材を選ぶ
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </ReaderGuide>
  );
}
