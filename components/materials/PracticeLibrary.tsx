import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowDownToLine } from 'lucide-react';
import PracticeTools from '@/components/axiom/PracticeTools';
import { editionCover, editionPdf } from '@/lib/materials/editions';
import s from './PracticeLibrary.module.css';

const meetings = [
  [
    '会議用ワークブック',
    '4つの様式',
    '相談から実施後の振り返りまで。人員と費用は別の用紙で話し合えます。',
    '/practice-workbook',
  ],
  [
    '校正の仕事をしたい。求人は、まだない。',
    '事例演習',
    '本人は何を望み、出版社と支援機関は何を確かめて返事をするか。三者の立場で考えます。',
    '/case-readings#proofreading-example',
  ],
  [
    '応募前に、初日の介助を確かめる',
    '会議教材・25分',
    '応募の締切までに、企業と支援者から本人に何と返せるかを考えます。',
    '/learning/first-day-meeting.html',
  ],
  [
    '管理職の演習　教える係を断ったら',
    '研修の準備',
    '教えてきた仕事の評価と、来週の分担を別々に書いてみます。',
    '/teaching-sample#memo',
  ],
] as const;

const editions = [
  [
    'national',
    '国編',
    '働く選択が制度の境目で消えないために',
    '省庁間の協定でできることと、新たな予算や法改正を要することを分けて検討します。',
  ],
  [
    'local',
    '地方編',
    '応募・卒業・復職に間に合う地域の支援',
    '自治体と事業者が、返答の期限、担当者と代わりの人の勤務、引き継ぎの費用を検討します。',
  ],
] as const;

const readings = [
  ['総合政策提言', '国と地方に残る課題', '/materials/policy#section-7'],
  ['分科会の資料', '12月22日の障害者雇用分科会に向けた意見書案を読む', '/december-brief'],
  ['条文の比較', '現行の条文とNBLの改正提案', '/employment-amendments#quota'],
] as const;

export default function PracticeLibrary({ illustrated }: { illustrated: boolean }) {
  return (
    <div className={s.library}>
      <section id="practice-materials" aria-labelledby="practice-materials-heading">
        <h2 id="practice-materials-heading">実務で使う三つの道具</h2>
        <PracticeTools library />
      </section>
      <section id="meetings" aria-labelledby="meetings-heading">
        <h2 id="meetings-heading">会議と研修の準備</h2>
        <ul className={s.meetings}>
          {meetings.map(([title, type, detail, href]) => (
            <li key={href}>
              <Link href={href} prefetch={false}>
                <span>{type}</span>
                <strong>
                  {title}
                  <ArrowRight size={18} aria-hidden="true" />
                </strong>
                <p>{detail}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section id="november-editions" aria-labelledby="proposals-heading">
        <div className={s.heading}>
          <h2 id="proposals-heading">国・地方への共同提言案</h2>
          <span>NBL起草　2026年11月版</span>
        </div>
        <ul className={s.editions}>
          {editions.map(([slug, label, title, detail]) => (
            <li key={slug}>
              <a href={editionPdf(slug, illustrated)}>
                {illustrated && <Image src={editionCover(slug)} width={108} height={153} alt="" />}
                <div>
                  <span>
                    {label}　PDF・{illustrated ? 6 : 5}頁{' '}
                    <ArrowDownToLine size={15} aria-hidden="true" />
                  </span>
                  <strong>{title}</strong>
                  <p>{detail}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
        <nav aria-label="12月の政策資料" className={s.policy}>
          <h3>2026年12月の議論と照らす</h3>
          {readings.map(([type, title, href]) => (
            <Link key={href} href={href} prefetch={false}>
              <span>{type}</span>
              <strong>{title}</strong>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          ))}
        </nav>
      </section>
    </div>
  );
}
