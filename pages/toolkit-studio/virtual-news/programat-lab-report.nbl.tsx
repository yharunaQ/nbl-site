import { citizensInviteEmployersArticle } from '@/lib/content/nblVirtualNewsCitizensInviteEmployers';
import NextLink from 'next/link';
import PageSeo from '@/components/PageSeo';
import styles from '@/components/axiom/VirtualNewsReport.module.css';
import { programAtReport, virtualNewsRealityPath } from '@/lib/content/nblVirtualNewsRealitySignals';

export default function ProgramAtLabReport() {
  return (
    <>
      <PageSeo
        title={`${programAtReport.title} | 研究室の紙上取材 | Next Being Lab`}
        description={programAtReport.dek}
        path={programAtReport.path}
        type="article"
      />
      <main className={styles.paper}>
        <article aria-labelledby="programat-report-title" className={styles.report}>
          <header className={styles.header}>
            <nav aria-label="記事の掲載面" className={styles.masthead}>
              <NextLink href={virtualNewsRealityPath}>NBLバーチャル・ニュース　現実の取り組み</NextLink>
            </nav>
            <p className={styles.meta}>
              公開資料による紙上取材<span>2026年12月11日</span>
            </p>
            <h1 id="programat-report-title">{programAtReport.title}</h1>
            <p className={styles.subhead}>ミシガン大学 Human-AI Lab の ProgramAT</p>
          </header>
          <p className={styles.lead}>
            郵便をまとめて仕分けたい。封筒を一通ずつ撮って内容を聞く方法はあったが、
            ミシガン大学などの研究に加わった一人が欲しかったのは、山になった郵便から
            開けたいものを選べる道具だった。AIと試作してみると、本人が伝えた「どの郵便を開けたいか」の基準が、
            一通ごとの判定に渡っていなかった。本人はコードをたどって、抜けていた箇所を見つけた。
          </p>
          <div className={styles.body}>
            <section>
              <h2>説明を増やすより、知りたいことを絞る</h2>
              <p>
                ProgramATは、カメラに映るもののうち何をどう伝えてほしいかを、使う人が言葉で指定できる研究用の仕組みだ。
                AIがコードをつくり、使う人は試した結果から指示を変える。音声や合図音、振動など、結果の受け取り方も指定できる。
              </p>
              <p>
                別の参加者は、はじめ動画で何が起きているかを説明させようとした。
                試しながら対象を話し手の手ぶりに絞り、手首や手のひら、腕の位置も伝えるよう調整した。
                この道具で知りたかったのは、動画全体のあらすじより、話をするときに人がどんな手ぶりを使うかだった。
                研究では、チェスで駒の動きがルールに合っているか確認する試作も生まれた。
              </p>
            </section>
            <section>
              <h2>蝶番は見つけた。扉が開く向きは外した</h2>
              <p>
                2026年10月にASSETSで発表された研究では、デジタル技術に慣れた視覚障害のある5人が共同設計に加わった。
                約2か月の研究で37の試作品が記録された。参加者は論文の共著者でもあり、初期の参加者は試作品をつくる仕組み自体の改善にも関わった。
              </p>
              <p>
                扉を探す道具は、蝶番が見えているかを捉えられても、そこから扉が開く方向を安定して答えられなかった。
                ある参加者が試した点字の読み取りでは、実際の点字にない訳文が出た。
                使う人が必要な道具の形を決められることと、その道具に判断を任せられることには、距離がある。
              </p>
              <p>
                11月のUISTでは研究チームが、コンセントを探す、手元のトランプを読む、学会の展示を案内するという3例を示した。
                こちらは学会デモの記録で、日常で繰り返し使った結果を調べた10月の研究とは、資料の役割が異なる。
              </p>
            </section>
            <section>
              <h2>職場に持ち込んだとき、誰が続きを引き受けるか</h2>
              <p>
                NBLは、ここから先を架空のニュースに描いた。家具の卸会社で、弱視の社員が注文と在庫を並べて読める画面を試作する。会社は画面の保守を引き受け、得意先を任せる人の選び方まで変える。
                ProgramATの記録で確認できるのは、使う人が欲しい機能を決め、動く試作品を調整できたところまでだ。
                顧客の情報を安全に扱う、誤りを確かめる、作った人が休んでも別の方法で仕事を続けるといった運用は、職場で別に整える必要がある。
              </p>
              <p>
                次の取材で知りたいのは、試作品を見た会社が何を引き受け、本人の選択肢が実際にどう変わったかだ。
                会社が動作確認と保守に時間を割いたか。本人は新しい担当を選べたか。道具を作ることも使うことも望まない人には、どんな道が残ったか。
                それが分かれば、試作品から仕事の選択へ進んだと判断できる。
              </p>
            </section>
          </div>
          <footer className={styles.footer}>
            <section aria-labelledby="programat-sources">
              <h2 id="programat-sources">取材に使った公開資料</h2>
              <ul>
                {programAtReport.sources.map((source) => (
                  <li key={source.href}>
                    <a href={source.href}>{source.label}</a>
                    <p>{source.description}</p>
                  </li>
                ))}
              </ul>
            </section>
            <nav aria-labelledby="programat-related">
              <h2 id="programat-related">あわせて読む</h2>
              <ul>
                <li>
                  <NextLink href="/toolkit-studio/virtual-news/employee-designed-ai-work-screens">
                    架空記事「注文は十脚、在庫は八脚」　受注入力から得意先の窓口へ
                  </NextLink>
                </li>
                <li>
                  <NextLink href={`${virtualNewsRealityPath}#programat-personal-tools-2026`}>
                    研究と架空記事を照らし合わせる
                  </NextLink>
                </li>
                <li><NextLink href={citizensInviteEmployersArticle.path}>架空記事「朝七時に夕飯を」　仕事を提案する人と企業</NextLink></li>
                <li>
                  <NextLink href={virtualNewsRealityPath}>
                    現実の取り組み一覧
                  </NextLink>
                </li>
              </ul>
            </nav>
          </footer>
        </article>
      </main>
    </>
  );
}
