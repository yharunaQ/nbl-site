import { rareDiseaseOpinionId } from '@/lib/content/nblRareDiseaseAssessmentOpinion';
import StrategyLab from './StrategyLab';
import Link from 'next/link';
import PageSeo from '@/components/PageSeo';
import { reportEdition, reportUrl } from '@/lib/content/reportEdition';
import { AxiomNextSiteHeader, AxiomNextSiteFooter } from './AxiomNextSiteChrome';
import { AxiomNextSiteLinksProvider } from './AxiomNextSiteLinks';
import s from './SelectedEdition.module.css';

const base = '/articles-social-questions';
const experiments = reportEdition.filter((item) => item.label.startsWith('例題'));
const essays = reportEdition.filter((item) => !experiments.includes(item));

function storyLink(item: (typeof reportEdition)[number], n: number) {
  return (
    <Link className={s.row} key={item.id} href={reportUrl(item.id)}>
      <span>0{n + 1}</span>
      <strong>{item.title}</strong>
      <small>
        {item.label}　／　{item.summary} →
      </small>
    </Link>
  );
}

function Conclusion() {
  return (
    <section id="game-conclusion" tabIndex={-1} aria-labelledby="conclusion-title">
      <div className={s.callout}>
        <p className={s.kicker}>特集の結論</p>
        <h3 id="conclusion-title">先に約束するのは、誰か</h3>
        <p className={s.intro}>
          採用が決まるまで支援を待ち、支援が決まるまで採用を待つ。この行き詰まりを解くために、NBLが提案するのは、自治体が支援機関に先に約束することです。「採用が見送りになっても、初日のために空けた時間の費用は引き受けます」
        </p>
      </div>
      <p>なぜ、まだ一件の採用もないうちにお金を使うのか。三つの思考実験を振り返ってみましょう。</p>
      <p>
        <strong>注文は、選べる商品で変わる。</strong>
        「週二便」と答えた三軒のうち、二軒は前日の在庫確認で足りました。配達員の発見が、在庫を確かめて知らせる仕事に値段をつけるきっかけになります。逆に、有料の便を頼めない店の切実さは、注文票から消えます。
      </p>
      <p>
        <strong>相談は、返事の見込みで変わる。</strong>
        「どうせ間に合わない」と社員が黙る。会社は静かな窓口の人員を減らす。双方が相手の出方を正しく読んでいるからこそ、誰も先に動かない状態が続きます。
      </p>
      <p>
        <strong>支援の約束は、費用の分け方で変わる。</strong>
        同じ支援員を同じ朝に二つの町が必要とするとき、応援を頼んだ町だけが費用を負うなら、お互いに相手が頼むのを待ちたくなります。応援費をあらかじめ分け合えば、先に動いた町だけが損をする理由はなくなります。
      </p>
      <p className={s.speech}>
        <strong>制度は、自分が測ろうとする需要を、自分で変えてしまう。</strong>{' '}
        採用実績のない地域に支援を置かないと決めれば、支援がないために成立しなかった採用は、来年の予算を決める表にも載りません。
      </p>
      <h3>同じ予算で、選べる仕事は増えるか</h3>
      <p>
        空いている時間があっても、誰も先に引き受けられない地域なら、増える余地があります。例えば自治体が待機費を予算に組み、支援機関は初日に来られる人と仮予約の期限を伝える。企業は仕事内容と賃金を示し、期限内に採否を返す。本人はほかの応募を続けられ、辞退しても費用を請求されません。
      </p>
      <p>
        一方、火曜の朝に二人が支援を望み、訪問できる人が一人なら、約束の順序を変えても一人分足りません。例題の仮の試算では、初年度の追加公費は、希望の時刻がずれて一人で回れれば1,140万円。同時刻にもう一人を手配すれば1,230万円で、予算枠を30万円超えます。安い方に合わせて本人に通院を諦めさせては、選択肢を増やしたことになりません。
      </p>
      <h3>この仮説を、どう確かめるか</h3>
      <p>
        求人事情と支援の人員が近い地域で、仮予約を導入した時期の違いを手掛かりに、最初の相談から返事までの日数と、支援が間に合わず諦めた応募を比べます。待機費を含む総額と、ほかの人の待ち時間も追います。
      </p>
      <p>
        返事が早まっても辞退が減らなければ、仕事や賃金が希望に合っていたかを、本人が話したい範囲で聞き直す。隣町で待つ人が増えたら、人手を移しただけかもしれません。確かめたいのは、あの日二つの返事を待っていた人が、
        <strong>働きたいと思った仕事を、間に合ううちに選べたか</strong>です。
      </p>
      <Link href="/materials/policy#section-3">
        総合政策提言で、採用前に約束できる制度を比較する →
      </Link>
    </section>
  );
}

export default function ReportSelection({ articleId }: { articleId?: string }) {
  const article = reportEdition.find((a) => a.id === articleId);
  const exampleIndex = article ? experiments.indexOf(article) : -1;
  const isExample = exampleIndex >= 0;
  const next = isExample ? experiments[exampleIndex + 1] : undefined;
  const intro =
    '「支援が決まれば採用します」「採用が決まれば支援します」。どちらにも予算があり、本人も働きたい。それでも仕事は始まらない。誰が、何を、先に約束すれば動き出すのでしょう。';
  return (
    <AxiomNextSiteLinksProvider mode="isolated_root">
      <PageSeo
        title={article ? article.title + '｜NBLレポート' : 'NBLレポート｜Next Being Lab'}
        description={article?.summary ?? intro}
        path={article ? reportUrl(article.id).split('#')[0] : base}
        noIndex
      />
      <AxiomNextSiteHeader currentPath={base} />
      <main className={s.page}>
        <div className={s.inner}>
          {article ? (
            <article id="full-article-reader">
              <Link href={base + (isExample ? '#game-theory' : '')}>
                ← {isExample ? '特集　障害者雇用のゲーム理論' : 'NBLレポート'}
              </Link>
              <p className={s.kicker}>{article.label}　／　2026年12月</p>
              <h1>{article.title}</h1>
              <p className={s.intro}>{article.summary}</p>
              <StrategyLab key={article.id} id={article.id} />
              {article.parts.map(([heading, paras]) => (
                <section key={heading}>
                  <h2>{heading}</h2>
                  {paras.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </section>
              ))}
              <section className={s.callout}>
                <h2>根拠と読み方</h2>
                <p className={s.meta}>
                  {article.label === '政策オピニオン'
                    ? '制度の記述は会議用の案まで。在職者への拡大と検証方法はNBLの提案です。'
                    : '職場と人物は架空です。下の資料から着想した仮説です。調査で因果関係や均衡を実証したものではありません。'}
                </p>
                <div className={s.links}>
                  {article.sources.map(([title, href]) => (
                    <a key={href} href={href}>
                      {title}
                    </a>
                  ))}
                </div>
              </section>
              {isExample && (
                <nav className={s.tail} aria-label="特集の続き">
                  {next && <Link href={reportUrl(next.id)}>次の例題へ　{next.title} →</Link>}
                  <Link href={base + '#game-conclusion'}>
                    特集の結論を読む　先に約束するのは、誰か →
                  </Link>
                </nav>
              )}
              <nav className={s.tail} aria-label="関連する読み物">
                {article.id === rareDiseaseOpinionId && (
                  <a href="/editions/nanbyo/08.html">手記 第8回　薬が効く。配慮が効く。何が違う？ →</a>
                )}
                <Link href={article.onward[1]}>{article.onward[0]} →</Link>
                <Link href={base}>ほかのレポートを読む</Link>
              </nav>
            </article>
          ) : (
            <section id="article-catalog-search">
              <Link href="/readings">← 読み物と作品</Link>
              <h1>NBLレポート</h1>
              <article id="game-theory" style={{ scrollMarginTop: '7rem' }}>
                <p className={s.kicker}>研究のフロンティア　／　2026年12月</p>
                <h2>特集　障害者雇用のゲーム理論</h2>
                <p className={s.intro}>{intro}</p>
                {articleId && (
                  <p role="status">
                    お探しの記事は今回の特集には収録していません。下の特集と論考からお選びください。
                  </p>
                )}
                <h3>採用する側と支援する側の「待つ理由」</h3>
                <p>
                  企業が一社で先に約束すれば、初日に指導の人手が足りないかもしれない。支援機関だけが勤務を押さえれば、採用が見送られたときの人件費を負う。本人にとっても、二つの返事を待つ間に別の応募を断るのは大きな賭けです。
                </p>
                <p>
                  相手の出方によって自分にとって有利な行動が変わる。その関係を調べるのがゲーム理論です。ここでは、支援をどれだけ増やすかに加えて、
                  <strong>
                    同じ予算でも、情報の伝わり方や約束の順序を変えると、選べる仕事が増えるか
                  </strong>
                  を問います。
                </p>
                <h3>三つの思考実験</h3>
                <p className={s.meta}>
                  条件を切り替えて、誰の選択が変わるかを比べてください。いずれも架空の場面です。　
                  <a href="#game-conclusion">結論へ ↓</a>
                </p>
                {experiments.map(storyLink)}
                <Conclusion />
              </article>
              <h2>論考　政策と職場を読む</h2>
              <p>
                働き続けた記録、会社が整えた設備、工場の改善。成功に見える出来事から、誰が次の仕事を選べるかを考えます。
              </p>
              {essays.map(storyLink)}
              <nav className={s.tail}>
                <Link href="/december-brief">12月の意見書案とNBLの提案を読む →</Link>
              </nav>
            </section>
          )}
        </div>
      </main>
      <AxiomNextSiteFooter />
    </AxiomNextSiteLinksProvider>
  );
}
