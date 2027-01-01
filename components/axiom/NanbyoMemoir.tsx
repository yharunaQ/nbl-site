import { ArrowRight, Download } from 'lucide-react';
import s from './NanbyoMemoir.module.css';

const base = '/editions/nanbyo/';
const cover = base + 'index.html';
const title = '難病と雇用率、ここからが本番だ';
const picture = <img src={base + '08.jpg'} width="1536" height="1024" loading="lazy" alt="藍色の紙で贈り物を包む手元。" />;
const arrow = <ArrowRight size={17} aria-hidden="true" />;

export function MemoirLink() {
  return (
    <aside className={s.teaser} aria-label="研究者の手記">
      <a href={cover}>
        {picture}
        <span><small>春名由一郎の手記　全15回</small><strong>難病と雇用率、<span>ここからが本番だ</span></strong></span>
        {arrow}
      </a>
    </aside>
  );
}

export function MemoirFeature() {
  return (
    <section id="nanbyo" aria-labelledby="nanbyo-title" className={s.feature}>
      <a href={cover} className={s.cover} aria-label={title + '　序から読む'}>{picture}</a>
      <div>
        <p className={s.label}>研究者の手記　<span>春名由一郎　全15回</span></p>
        <h2 id="nanbyo-title"><a href={cover}>難病と雇用率、<span>ここからが本番だ</span></a></h2>
        <p>通院の日は遅番にした。治療が続き、仕事も順調だ。そんな人に「仕事で困っていますか」と聞いたら、どんな答えが返ってくるだろう。</p>
        <p>難病対策委員会での一言から、十三年後の雇用率の計算式へ。研究と支援の三十年を、当時の記録から読み直す。</p>
        <nav className={s.choices} aria-label="難病と雇用率の読み方">
          <a href={cover}>序から読む {arrow}</a>
          <a href={cover + '#episodes'}>挿絵で選ぶ</a>
          <a href={cover + '#paths'}>問いで選ぶ</a>
          <a href={base + 'booklet.pdf'} download={title + '.pdf'}>
            <Download size={16} aria-hidden="true" />冊子をダウンロード<span>（PDF・19ページ・約12MB）</span>
          </a>
        </nav>
      </div>
    </section>
  );
}
