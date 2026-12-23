import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import PageSeo from '@/components/PageSeo';
import { AxiomNextSiteHeader, AxiomNextSiteFooter } from '@/components/axiom/AxiomNextSiteChrome';
import { AxiomNextSiteLinksProvider } from '@/components/axiom/AxiomNextSiteLinks';
import {
  editorialQuestions,
  questionsEdition,
  questionSheetPath,
  questionsTitle,
} from '@/lib/axiom/nblEditorialQuestions';
import styles from '@/components/axiom/EditorialQuestions.module.css';

const trails = [
  {
    title: '5冊仕入れて、5冊売れた。',
    href: '/bookshop',
    song: 19,
    track: 'わたしにも相談してよ',
    source: '/virtual-news/reality#oryhime-factory-reception-2026',
    label: '工場の遠隔受付の記録',
    test: '実際に分かることと、その人が次の役割を望んだか、処遇が変わったかを分けてください。',
  },
  {
    title: '二つの職場の勤務表',
    href: '/december-brief#forum',
    song: 9,
    track: '今年いちばん聴いた曲',
    source: '/materials/policy#shared-time',
    label: 'NBLの政策案　訪問支援の勤務と費用の試算',
    test: '予算がついても、今週同行できる人がいません。誰がいつまでにどんな選択肢を本人に返せますか。',
  },
  {
    title: '次の見積書は誰のため？',
    href: '/edition-inspection#estimate',
    song: 22,
    track: '未来が相談に来たよ',
    source: '/toolkit-studio/virtual-news/citizens-invite-employers',
    label: '三都市の架空ニュース',
    test: '記事とは逆に、市の追加予算を公募の拡大に使う案が勝ったら、帰りの介助を誰が確保しますか。企業の共同基金から出る生活配当と分けて考えてください。',
  },
];
function takeSources() {
  const origin = window.location.origin;
  const text = [
    'NBLが社会に問うこと　資料更新　2026年12月23日版',
    origin + '/questions',
    ...trails.map((t, i) =>
      [
        editorialQuestions[i].question,
        t.label + '　' + origin + t.source,
        t.test,
        t.title + '　' + origin + t.href,
        '一曲　' + t.track + '　' + origin + '/editions/winter/venue/index.html#t' + t.song,
      ].join('\n'),
    ),
    '資料の訂正や別案　' + origin + '/public-collaboration#proposal',
    'AIと読むときは、原典で確かめたこと、創作、提案を分け、確認できなかった点を残してください。個人の情報を入力する必要はありません。',
  ].join('\n\n');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
  link.download = 'NBL_三つの問いと資料_2026-12-23.txt';
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(link.href), 2000);
}

export default function Questions() {
  return (
    <AxiomNextSiteLinksProvider mode="isolated_root">
      <PageSeo
        title={questionsTitle + '｜Next Being Lab'}
        description="AIでできる仕事が増えたとき、私たちが選べる仕事も増えるか。雇用の質、支援の人手と財源、AIが生む富の使い道をめぐる三つの問い。"
        path="/questions"
      />
      <AxiomNextSiteHeader currentPath="/questions" />
      <main className={styles.page}>
        <header id="november-record" className={styles.intro}>
          <div>
            <p className={styles.date}>
              発表　<time dateTime="2026-12-13">{questionsEdition}</time>　／　資料と別の発表　
              <time dateTime="2026-12-23">12月23日</time>
            </p>
            <h1>{questionsTitle}</h1>
            <p className={styles.lead}>
              2036年、AIでできる仕事が増えたとき、私たちが選べる仕事も増えているだろうか。
            </p>
            <p>いまの障害者雇用から、三つの問いを選びました。</p>
          </div>
          <nav className={styles.entryPaths} aria-label="このページの見出し">
            {editorialQuestions.map((item) => (
              <a key={item.id} href={'#' + item.id}>
                {item.topic}
              </a>
            ))}
            <a href="#test-question">NBLの仕事と資料の保存</a>
          </nav>
        </header>
        <div className={styles.groups} id="try-question">
          {editorialQuestions.map((item, i) => (
            <section id={item.id} key={item.id} aria-labelledby={item.id + '-title'}>
              <div>
                <h2 id={item.id + '-title'}>{item.question}</h2>
                {item.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <nav className={styles.paths} aria-label={item.topic + 'を考える資料と作品'}>
                {item.links.map((link) => (
                  <Link key={link.href} href={link.href}>
                    {link.label}
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                ))}
                <Link href={trails[i].href}>
                  {trails[i].title}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <a href={'/editions/winter/venue/index.html#t' + trails[i].song}>
                  一曲聴く　{trails[i].track}
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </nav>
            </section>
          ))}
        </div>
        <section className={styles.close} aria-labelledby="test-question">
          <h2 id="test-question">
            <span>AIが問いもつくる時代に、</span>
            <span>NBLが引き受けること</span>
          </h2>
          <p>
            NBLは、働く人、企業、支援者の記録を照らし合わせ、なぜその仕事を選べなかったかを調べます。そこから、仕事の任せ方を見直す教材と、支援の人員や予算を組み直す政策案をつくります。
          </p>
          <Link href="/search#topics">仕事、支援、利益の分け方を九つの場面で考える</Link>
          <p>
            三つの問いを持ち帰れます。資料付きの版では、実際の記録、NBLの提案、架空の記事を一つずつ取り上げ、条件を変えた問いを添えました。
          </p>
          <a download="NBLが社会に問うこと_2026-12-13.txt" href={questionSheetPath}>
            三つの問いを保存する（テキスト）
          </a>
          <p>
            <button
              type="button"
              className="mt-4 font-semibold text-[#25467a] underline underline-offset-4"
              onClick={takeSources}
            >
              資料と、条件を変えた問いも一緒に保存する（テキスト）
            </button>
          </p>
          <h3>遠隔で働けた。その先は？</h3>
          <p>
            工場の受付を遠隔で担う試みが始まりました。その後、本人は望む役割を選べたか。賃金はどうなったか。取材記録には、そこまで書かれていません。新しい事実や現場からの異論を受けて、NBLは問いも提案も見直します。
          </p>
          <div className={styles.workLinks}>
            <Link href="/virtual-news/reality#oryhime-factory-reception-2026">
              工場の遠隔受付の記録
            </Link>
            <Link href="/public-collaboration#proposal">別の問いや経験を編集部へ</Link>
          </div>
          <p>
            地域で同じことをするなら、誰の勤務時間と、どの予算が必要でしょうか。会議用の教材を使って考えられます。
          </p>
          <Link href="/projects#project-inquiry">会議や研修に使える資料を見る</Link>
        </section>
      </main>
      <AxiomNextSiteFooter />
    </AxiomNextSiteLinksProvider>
  );
}
