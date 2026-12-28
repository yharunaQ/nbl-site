import { ArrowRight } from 'lucide-react';
import s from './WhoseWork.module.css';

const base = '/editions/whose-work';
const issue = base + '/index.html';
const series = base + '/work/index.html';
const picture = base + '/future/index.html';
const themes = base + '/work/themes.html';
const question = '働きたい仕事は、誰が決める？';
const book = '「仕事ができる」って、何だろう';
const art = '赤い椅子と、二つの未来';
const ink = base + '/img/5.webp';
const sky = base + '/img/future.webp';
const arrow = <ArrowRight size={18} aria-hidden="true" />;

export function CoverIssue() {
  return (
    <aside className={s.ribbon} aria-label="年末年始の特集">
      <div>
        <a href={issue} className={s.cover}>
          <small>年末年始の特集</small><strong>{question}{arrow}</strong>
        </a>
        <a className={s.tease} href={series}>
          <img src={base + '/img/5-small.webp'} width="120" height="80" alt="" />
          <span><small>連載　全５回</small><strong>{book}</strong></span>
        </a>
        <a className={s.tease} href={picture}>
          <img src={base + '/img/future-small.webp'} width="120" height="85" alt="" />
          <span><small>絵でたどる未来</small><strong>{art}</strong></span>
        </a>
      </div>
    </aside>
  );
}

export function PairedReadings({ feature = false }: { feature?: boolean }) {
  const StoryTitle = feature ? 'h2' : 'h3';
  return (
    <section className={feature ? s.feature : s.issue} id="whose-work" aria-labelledby="whose-title">
      <div className={s.head}>
        <div>
          <span>年末年始の特集</span>
          {feature ? <h1 id="whose-title">{question}</h1> :
            <h2 id="whose-title"><a href={issue}>{question}{arrow}</a></h2>}
        </div>
        {feature ? (
          <nav aria-label="特集の目次" className={s.jump}>
            <a href="#work-series">連載</a>
            <a href="#future-picture">絵物語</a>
          </nav>
        ) : <p>いまの職場をめぐる五つの話と、<br />未来の街を描いた一枚の絵。</p>}
      </div>
      {feature && <p className={s.intro}>やりたい仕事を選べるか。<span>まだない仕事を、誰かとつくれるか。</span></p>}
      <div className={s.spread}>
        <article id="work-series">
          <a href={series} className={s.story}>
            <img src={ink} width="1536" height="1024" alt="温室と印刷会社へ向かう道で、仲間が手を振り合う。" />
            <span>障害者雇用と就労支援の30年　｜　全５回</span>
            <StoryTitle>{book}</StoryTitle>
          </a>
          <p>仲間と一緒に温室で働くか、駅前の印刷会社で働くか。仕事を覚えるまで手伝ってくれる人がいるのは、温室だけだとしたら。</p>
          <div className={s.actions}>
            <a href={base + '/work/all.html'}>全５回を読む {arrow}</a>
            <a href={themes}>テーマ別目次と出典</a>
          </div>
        </article>
        <article id="future-picture">
          <a href={picture} className={s.story}>
            <img src={sky} width="1491" height="1055" alt="一脚の赤い椅子をめぐり、二つの未来の街が上下に広がる。" />
            <span>Next Being　｜　2026年から2053年へ</span>
            <StoryTitle>{art}</StoryTitle>
          </a>
          <p>AIが私にぴったりの赤い椅子を作ってくれた。街の未来を決める会議にも、私の席はあるだろうか。</p>
          <div className={s.actions}>
            <a href={picture}>絵の中の未来へ {arrow}</a>
            <a href={picture + '#y2036'}>2036年の劇場へ</a>
          </div>
        </article>
      </div>
    </section>
  );
}

const related = {
  employment: { src: ink, label: '連載　全５回', title: book, caption: '働く難しさから支援者のやりがいまで、５つのテーマから読む', href: themes },
  friday: { src: sky, label: '金曜の午後３時、その先へ', title: art, caption: '２時間の使い道から分かれた二つの街を、2053年までたどる', href: picture },
  theatre: { src: sky, label: '絵物語　2036年の劇場', title: '友人と、隣に座りたい。', caption: '二人が仕事を提案し、企業が応募する。「赤い椅子と、二つの未来」へ', href: picture + '#y2036' },
};

export function RelatedReading({ source }: {source: keyof typeof related}) {
  const entry = related[source];
  return (
    <aside className={s.related}>
      <a href={entry.href}>
        <img src={entry.src.replace('.webp', '-small.webp')} alt="" width="180" height="120" loading="lazy" />
        <div><span>{entry.label}</span><strong>{entry.title}</strong><p>{entry.caption}</p></div>
        {arrow}
      </a>
    </aside>
  );
}
