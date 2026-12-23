import { useState } from 'react';
import PageSeo from '@/components/PageSeo';
import { AxiomNextSiteLinksProvider } from '@/components/axiom/AxiomNextSiteLinks';
import { AxiomNextSiteHeader, AxiomNextSiteFooter } from '@/components/axiom/AxiomNextSiteChrome';
import book from '@/components/axiom/employmentPrimer.json';
import styles from '@/components/axiom/EmploymentPrimer.module.css';

const base = '/editions/2026-12-22';
const topics = [
  [2, '働く目的'],
  [3, '人と仕事の関係'],
  [7, '仕事をつくる'],
  [8, '配慮と成長'],
  [10, '権利と支援'],
  [12, '働き続けること'],
  [13, '地域と財源'],
] as const;

const outcomes = [
  [
    '本人が、希望していた別の職場を選んだ。',
    '本人が比べて選べたことを大切にします。新しい職場でも残したい支援があるか、本人の希望を聞けます。',
  ],
  [
    '職場の移転後、通勤の支援が退職日までに間に合わなかった。',
    '本人は続けたかったか。そうなら、いつから支援が要り、誰が手配できたかをたどります。移転前に在宅勤務も選べたか、職場に確かめる道もあります。',
  ],
  [
    '退職した記録しかない。',
    '理由は分かりません。本人が話したくないこともあります。記録だけで「望んだ転職」とも「支援の失敗」とも決められません。',
  ],
] as const;

export default function EmploymentPrimer() {
  const [choice, setChoice] = useState<number | null>(null);
  return (
    <AxiomNextSiteLinksProvider mode="isolated_root">
      <PageSeo
        path="/employment-primer"
        noIndex
        title={book.title.replace('\n', '') + '｜' + book.subtitle}
        description="「電話応対あり」。耳が聞こえにくい菜月の前に、求人票になかった仕事がどう生まれたのか。みかんの店を舞台にした大人のための入門書。"
      />
      <AxiomNextSiteHeader currentPath="/employment-primer" />
      <main className={styles.reader} id="primer">
        <article>
          <header className={styles.jacket}>
            <div>
              <p>
                {book.subtitle}
                <span>　／　NBL Primer</span>
              </p>
              <h1>{book.title}</h1>
              <p>「電話応対あり」。耳が聞こえにくい菜月は、青果店の求人を前に足を止めました。</p>
              <a href="#p2">ここで読み始める ↓</a>
            </div>
            <figure>
              <img
                src={base + '/primer/orchard.jpg'}
                alt="小さなみかんを手に載せた菜月。店の先には海が広がる。"
              />
            </figure>
          </header>
          <aside className={styles.downloads} aria-label="冊子を手元に">
            <a href={base + '/nbl-primer.pdf'}>絵本で読む　PDF・全24ページ</a>
            <a href={base + '/nbl-primer-print-a4.pdf'}>
              冊子を印刷する　<span>A4両面・短辺とじ・6枚</span>
            </a>
          </aside>
          <nav className={styles.contents} aria-label="入門書の目次">
            <a href="#p2">菜月と店の出会い</a>
            <a href="#p8">雇用率と合理的配慮</a>
            <a href="#p10">働き始めてから</a>
            <a href="#p20">ホテルなら？</a>
            <a href="#p23">相談先</a>
          </nav>
          <div className={styles.leaves}>
            {book.pages.map((page, i) => (
              <section
                id={'p' + (i + 2)}
                key={page.theme}
                className={page.quote ? styles.interlude : styles.leaf}
              >
                {page.art && (
                  <figure data-side={page.side} data-art={page.art}>
                    <img
                      alt={page.alt}
                      src={base + '/primer/' + page.art + '.jpg'}
                      loading={i < 2 ? 'eager' : 'lazy'}
                    />
                  </figure>
                )}
                <div className={styles.prose}>
                  <span className={styles.folio}>
                    {String(i + 2).padStart(2, '0')}　{page.theme}
                  </span>
                  <h2>{page.title}</h2>
                  {page.quote && <p className={styles.quote}>{page.quote}</p>}
                  {page.paragraphs.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                  {page.sources && (
                    <div className={styles.sources}>
                      {page.sources.map(([label, url]) => (
                        <a key={url} href={url}>
                          {label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            ))}
          </div>
          <footer className={styles.back}>
            <p>{book.back}</p>
            <small>
              Next Being Lab　2026年12月　／　文・挿絵にAIを使用
              <br />
              登場する人物と職場、出来事は架空です。
            </small>
          </footer>
        </article>
        <div className={styles.after}>
          <section className={styles.try}>
            <h2>同じ「半年で退職」でも。</h2>
            <p>
              半年で前の仕事を辞めた人がいます。次の一行が分かったら、何を確かめたいですか。架空の三通りを比べてみてください。
            </p>
            <div role="group" aria-label="退職の背景を選ぶ">
              {outcomes.map(([question], i) => (
                <button
                  type="button"
                  key={i}
                  aria-pressed={choice === i}
                  onClick={() => setChoice(i)}
                >
                  {question}
                </button>
              ))}
            </div>
            <div aria-live="polite">{choice !== null && <p>{outcomes[choice][1]}</p>}</div>
            <p>
              在籍期間に、もう一つ問いを添えます。「望む仕事と暮らしを選べるようになっただろうか」。
            </p>
          </section>
          <nav aria-label="関連する読み物">
            <h2>次は、支える人の側から</h2>
            <p>菜月が聞き取りにくかった注文は、ほかの職場ではどう伝えられるでしょう。カフェのやり取りをマンガで読めます。</p>
            <p><a href="/materials/guide#p12">図解テキスト　聴覚障害と、変わっていく指示 →</a></p>
            <p><a href="/materials/guide">全64頁　障害・病気と働くこと</a></p>
            <p><a href="/materials/textbook">実践編　人の得意を、仕事にする（18頁）</a></p>
            <div className={styles.chapters}>
              {topics.map(([chapter, topic]) => (
                <a key={chapter} href={'/materials/textbook#chapter-' + chapter}>
                  第{chapter}章　{topic}
                </a>
              ))}
            </div>
          </nav>
          <footer>
            <a href="/employment-intro">整備工場の求人で考える</a>
            <a href="/employment">仕事や支援の相談に使う</a>
            <a href="#primer">表紙に戻る ↑</a>
          </footer>
        </div>
      </main>
      <AxiomNextSiteFooter />
    </AxiomNextSiteLinksProvider>
  );
}
