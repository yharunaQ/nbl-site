import { selectedEdition } from '@/lib/content/selectedEdition';
import Link from 'next/link';
import { ArrowDown, ArrowRight, Boxes, BriefcaseBusiness, CalendarClock, DoorOpen, Route } from 'lucide-react';
import type { InferGetStaticPropsType } from 'next';
import PageSeo from '@/components/PageSeo';
import { AxiomNextSiteHeader, AxiomNextSiteFooter } from '@/components/axiom/AxiomNextSiteChrome';
import { AxiomNextSiteLinksProvider } from '@/components/axiom/AxiomNextSiteLinks';
import { forum } from '@/lib/workChoiceForum';
import Image from 'next/image';
import { ForumSlide, SceneFigure, sceneImage, slideForRoom } from '@/components/workChoiceForum/ForumVisuals';
import styles from './work-choice-forum.module.css';

const roomIcons = { orders: Boxes, employer: BriefcaseBusiness, eligibility: DoorOpen, return: Route, drafting: CalendarClock };
// Preserve the published fragment for each talk when sessions gain speakers or change order.
const talkAnchors: Record<string, string> = {
  'orders-1': 'orders-talk-1', 'orders-2': 'orders-talk-2',
  'orders-3': 'orders-talk-3', 'economics-1': 'orders-talk-4',
  'employer-1': 'employer-talk-1', 'employer-2': 'employer-talk-2',
  'employer-3': 'employer-talk-3', 'employer-4': 'employer-talk-4',
  'management-1': 'employer-talk-5', 'employer-quality': 'employer-quality',
  'eligibility-1': 'eligibility-talk-1', 'eligibility-2': 'eligibility-talk-2',
  'eligibility-3': 'eligibility-talk-3', 'eligibility-entry': 'eligibility-entry',
  'orders-a-worker': 'orders-a-worker', 'orders-a-director': 'orders-a-director',
};

// Older links to the three policy comparisons now open the exchange that weighs them.
const policyFragments: Record<string, string> = {
  'employer-quality': 'trial-work',
  'drafting-1': 'trial-levy',
  'return-4': 'trial-support',
};

const discussionDigest: Record<string,string> = {
  employer: '社員が毎週入力する伝票を、経理はもう見ていなかった。行政への報告だけでは見えない。では顧客の事情を聞く仕事を任せたら、応対件数が減る人を誰がどう評価するのか。',
  orders: '経営側は定期便を減らしたい。配達する人は、二便目の店先で追加注文を受けていた。取引先が必要とする便や試作に値段を付けても、その対価は働いた人に届くのか。',
  eligibility: '修理の受付に戻りたい人に、就職の難しさを示す点数が付いても、通院日の交代は決まらない。全国共通の公平な入口と、一社ごとに勤務を変える交渉をどう両立するか。',
  return: '新人に仕事を教える人は、全員が覚えた翌週に自分の仕事を失う。次の職を紹介できても介助者が来なければ通えない。移行の実績に、空白を埋める家族の勤務変更は残らない。',
  drafting: '支援の届かない町で、納付だけ求めるのは公平か。採用した会社だけが費用を負うのは公平か。窓口の不便を指摘した住民からも、改善の仕事まで無償で引き受けるのかと異論が出た。',
};
const plenaryDigest: Record<string,string> = {
  '認定を求める声と、支援を受けながら働きたい声': '宮地は応募の入口を求め、相馬は職場で頼める支援を求めた。認定の範囲を決める議論と、必要な人手や費用を職場で確かめる議論を分けた。',
  '雇用を数える企業と、支援を届ける地域': '小さな工場の大木は、職場に来る専門職を一社では雇えないと訴えた。企業の採用責任に、訪問の予算と、転職や療養の間も相談を受ける地域の責任を書き加えた。',
  '同じ「いつ届く？」に、二通りの投資判断': '出荷日が分かればよい客と、部品が届かず工事が止まる客がいた。芦田社長は日付の通知を自動化し、分納の交渉には担当者の勤務時間と倉庫への照会権限を用意する案に変えた。',
  '一度で解けた問題に、毎月の係を置くか': '包材を一度直せば、もう手直しは要らない。買い手は試作に払い、労使は工程を終えた後の賃金と勤務を話し合う。架空の持ち場をつくらずに暮らしを守る道を探った。',
  '会社に残らない人にも、自由に使える時間は返るか': '澄江が「弟が早く帰っても、収入を埋めるために私が夜勤を増やしたら？」と問うた。生活と自由な時間を守る点で一致したが、所得や介助の費用を誰がどこまで負うかは決まらなかった。',
  '役を断った住民の声で、宣言が変わった': '窓口の改善を提案した青野は、案内役を断った。提案を聞いてもらうために仕事を引き受ける必要はない。働いていない人の発言権も、宣言に残した。',
};
// The reader can follow one contested motion into the declaration without
// confusing the proposal with a settled position or the source material.
const decisions: Record<string, { article: string; issue: string; question: string }> = {
  employer: { article: 'work-with-accommodation', issue: '仕事と評価', question: '件数が減っても、顧客の事情を聞き取った仕事を評価できるか。' },
  orders: { article: 'earnings-and-income', issue: '試作の対価と支援の費用', question: '一度の試作には払えても、翌月から減る仕事と賃金をどうするか。' },
  eligibility: { article: 'work-discovery', issue: '働く機会の入口', question: '全国で共通の基準からこぼれた人は、どこで自分の仕事の条件を相談できるか。' },
  return: { article: 'work-transition', issue: '仕事が終わる日の所得と支援', question: '次の仕事が決まっても、初日に介助が間に合わないときは誰が動くか。' },
  drafting: { article: 'resident-participation', issue: '仕事を引き受けない人の発言権', question: '困りごとを伝えた住民が案内役を断ったら、改善を実行する人の費用はどこから出すか。' },
};
const voiceGroups = [
  { id: 'plenary-work', title: '雇用の質を、誰がどう判断するのか' },
  { id: 'plenary-application', title: '仕事が増えたことと、続けられたこと' },
  { id: 'plenary-choice', title: '認定で開く入口と、働き始めてからの選択' },
  { id: 'plenary-career', title: '仕事が減ったとき、時間と利益は誰に返るか' },
  { id: 'plenary-provision', title: '企業だけでは引き受けられないことを、誰が担うか' },
];

function GraphicBoard({ board }: { board: typeof forum.plenary.board }) {
  return (
    <figure className={styles.graphicBoard}>
      <a href={board.src} aria-label={`${board.title}の原寸画像を開く`}>
        <Image src={board.src} alt={board.alt} unoptimized width={1536} height={1024} />
      </a>
      <figcaption>
        <span>全体討議で交わされた発言を描いた、AI生成のグラレコ</span>
        <a href={board.src}>原寸で見る</a>
      </figcaption>
      <details data-section="" className={styles.boardTranscript}>
        <summary>板書の発言を文字で読む</summary>
        {board.transcript.map((text) => <p key={text}>{text}</p>)}
      </details>
    </figure>
  );
}

function SpeakerNote({ comment, name, articles }: {
  comment: (typeof forum.plenary.comments)[number];
  name: string;
  articles: typeof forum.declaration.articles;
}) {
  const articleIndex = articles.findIndex((article) => article.id === comment.article);
  if (articleIndex < 0) throw new Error(`Unknown declaration proposal for ${comment.lecture}`);

  return (
    <figure id={`voice-${comment.lecture}`} className={styles.speakerNote}>
      <blockquote>{comment.text}</blockquote>
      <figcaption id={policyFragments[comment.lecture]}>
        <span>{name} <small>［{comment.role}］</small></span>
        <a href={`#${comment.article}`}>宣言第{articleIndex + 1}項へ</a>
      </figcaption>
    </figure>
  );
}

export const getStaticProps = async () => ({ props: { forum } });

export default function WorkChoiceForumPage({
  forum: edition,
}: InferGetStaticPropsType<typeof getStaticProps>) {

  const forum = edition;
  const speakers = new Map(forum.sessions.flatMap((session) => session.talks.map((talk) => [talk.id, talk.name] as const)));

  function renderNotes(group: string) {
    return forum.plenary.comments.filter((comment) => comment.group === group).map((comment) => {
      const name = speakers.get(comment.lecture);
      if (!name) throw new Error(`Unknown forum speaker for ${comment.lecture}`);
      return <SpeakerNote key={comment.lecture} name={name} comment={comment} articles={forum.declaration.articles} />;
    });
  }

  return (
    <AxiomNextSiteLinksProvider mode="isolated_root">
      <PageSeo
        title={`${forum.title} | Next Being Lab`}
        description={forum.subtitle}
        path="/events/work-choice-forum"
        imagePath={sceneImage('opening')}
      />
      <AxiomNextSiteHeader currentPath="/events/work-choice-forum" />
      <main id="forum-content" className={styles.forum}>
        <header className={`${styles.hero} ${styles.cover}`}>
          <div className={styles.heroInner}>
            <nav className={styles.seriesNav} aria-label="フォーラムの会場">
              <Link href="/events" className={styles.back}>← フォーラムと音楽祭</Link>
              <Link href="/events/work-condition-forum#forum-top" className={styles.back}>第1弾の会場へ</Link>
            </nav>
            <p className={styles.eyebrow}>NBLバーチャルフォーラム　第2弾</p>
            <h1>{forum.title.split(/(?<=、)/u).map((phrase) => (
              <span className={styles.titlePhrase} key={phrase}>{phrase}<wbr /></span>
            ))}</h1>
            <p className={styles.subtitle}>{selectedEdition ? '「ここで働き続けたい」「ここから別の仕事に挑戦したい」。同じ職場で二つの願いを支えるには、誰が、何にお金を払うのか。働く人と、職業リハビリテーション、福祉、経営、政策に携わる人が、共同宣言の原案を書き換えていきます。' : forum.subtitle}</p>
            <div className={styles.heroActions}>
              <a href="#keynote">基調講演から読む <ArrowDown size={16} aria-hidden="true" /></a>
              <a href="#programme">五つの分科会から選ぶ</a>
              <a href="#plenary">全体討議</a><a href="#declaration">共同宣言と残った異論</a>
            </div>
            <p className={styles.fiction}>登壇者と対話は、11月の資料をもとにした創作です。<br /><Link className={styles.back} href="/december-brief">その後の議論へ　12月の分科会の意見書案とNBLの提案</Link></p>
          </div>
          <SceneFigure scene="opening" cover />
        </header>
        <div className={styles.body}>
          <section className={styles.intent} aria-labelledby="forum-purpose">
            <h2 id="forum-purpose">開催趣旨</h2>
            <p className={styles.lead}>{forum.lead}</p>
            <p className={styles.prose}>{forum.context}</p>
            <div className={styles.articleLinks}>
              <a href="#source-cross-interim">雇用と福祉の横断検討</a>
              <a href="#source-council-opinion-nov27">雇用制度の意見書案（11月27日）</a>
              <a href="#source-customized-employment">カスタマイズ就業の方法</a>
              <a href="#source-welfare-fees-november">障害福祉報酬改定の資料</a>
            </div>
          </section>
          <section id="keynote" className={styles.opening} aria-labelledby="opening-title">
            <p className={styles.eyebrow}>基調講演</p>
            <h2 id="opening-title">
              <Link href={`/events/work-choice-forum/lecture/${forum.keynote.id}`}>
                {forum.keynote.title}
              </Link>
            </h2>
            <p className={styles.speaker}>
              {forum.keynote.name} <span>{forum.keynote.role}</span>
            </p>
            <p className={styles.prose}>{forum.keynote.abstract}</p>
            <ForumSlide lecture={forum.keynote.id} />
            <Link
              className={styles.lectureLink}
              href={`/events/work-choice-forum/lecture/${forum.keynote.id}`}
            >
              基調講演を読む →
            </Link>
          </section>

          <nav id="programme" aria-labelledby="programme-title" className={styles.agenda}>
            <h2 id="programme-title">五つの分科会で何を議論するか</h2>
            <p className={styles.prose}>{forum.programmeReason}</p>
            <ol>
              {forum.sessions.map((session, index) => {
                const Icon = roomIcons[session.id as keyof typeof roomIcons];
                return (
                  <li key={session.id} data-room={session.id}>
                    <a href={`#${session.id}`}>
                      <small className={styles.roomIndex}><Icon size={18} aria-hidden="true" /> {selectedEdition ? '第' + (index + 1) + '分科会' : 'セッション ' + (index + 1)}</small>
                      <strong>{session.title}</strong>
                      <span>{session.question}</span>
                    </a>
                  </li>
                );
              })}
            </ol>
            <div className={styles.programEnd}>
              <a href="#plenary">全体討議 <ArrowRight size={15} aria-hidden="true" /></a>
              <a href="#declaration">共同宣言の六つの提案 <ArrowRight size={15} aria-hidden="true" /></a>
            </div>
          </nav>
          {forum.sessions.map((session, index) => (
            <section
              id={session.id}
              key={session.id}
              data-room={session.id}
              className={styles.session}
              aria-labelledby={`${session.id}-title`}
            >
              <header className={styles.sessionHeader}>
                <div>
                  <p className={styles.eyebrow}>
                    {selectedEdition ? '第' + (index + 1) + '分科会　／　創作' : 'セッション ' + (index + 1)}　{session.format}
                  </p>
                  <h2 id={`${session.id}-title`}>{session.title}</h2>
                  {!selectedEdition && <p className={styles.prose}>{session.intro}</p>}
                </div>
                <SceneFigure scene={session.id} link />
              </header>
              <div className={styles.motion}>
                <h3>討議に付す原案</h3>
                <p className={styles.prose}>{session.amendment.before}</p>
              </div>
              <details data-section="" className={styles.disclosure}>
                <summary>講演を読む（{session.talks.length}本）・発表資料を見る</summary>
              <div className={styles.talks}>
                {session.talks.map((talk, talkIndex) => (
                  <article
                    id={talkAnchors[talk.id] ?? `${session.id}-talk-${talkIndex + 1}`}
                    className={styles.talk}
                    key={talk.name}
                  >
                    <p className={styles.speaker}>
                      {talk.name}
                      <span>{talk.role}</span>
                    </p>
                    <h3>
                      <Link href={`/events/work-choice-forum/lecture/${talk.id}`}>
                        {talk.title}
                      </Link>
                    </h3>
                    {!selectedEdition && <p className={styles.prose}>{talk.abstract}</p>}
                  </article>
                ))}
              </div>
              <ForumSlide lecture={slideForRoom(session.id)!} />
              </details>
              <div className={styles.disclosure}>
                <h3 className={styles.prose}>{selectedEdition?'討議の要点':'原案への異論と応答'}</h3>
{selectedEdition && <p id={session.id+'-discussion'} className={styles.prose}>{discussionDigest[session.id]}</p>}
                {session.id==='orders' && selectedEdition && <nav className={styles.articleLinks} aria-label="二人が減便案を見直すまで"><Link href="/events/work-choice-forum/lecture/orders-a-worker">伊東さんの講演　追加注文の紙を持って</Link><Link href="/events/work-choice-forum/lecture/orders-a-director">片山さんの講演　一律削減を撤回した理由</Link><Link href="/articles-social-questions?article=orders-and-signals#full-article-reader">例題　追加便に値段をつけると？</Link></nav>}
                {!selectedEdition && <div id={`${session.id}-discussion`} className={styles.exchange}>
                  {session.exchange.map((turn, turnIndex) => (
                    <div className={styles.turn} key={turnIndex}>
                      <p className={styles.speaker}>{turn.name}</p>
                      <p className={styles.prose}>{turn.text}</p>
                    </div>
                  ))}
                </div>}
              </div>
              <aside className={styles.amendment}>
                <h3>共同討議を経た提案</h3>
                <p className={styles.prose}>{session.amendment.after}</p>
                {selectedEdition ? (
                  <>
                    <p className={styles.unsettled}><strong>残る問い</strong>{decisions[session.id].question}</p>
                    <nav className={styles.articleLinks} aria-label={session.title + 'の続き'}>
                      <a href={'#' + session.handoff.round}>討議後の発言を読む</a>
                      <a href={'#' + decisions[session.id].article}>共同宣言へ　{decisions[session.id].issue} →</a>
                    </nav>
                  </>
                ) : <a className={styles.lectureLink} href={`#${session.handoff.round}`}>全体討議へ · {session.handoff.text} →</a>}
              </aside>
              <div className={styles.articleLinks} aria-label="この分科会の背景資料">
                {selectedEdition && <strong>関連資料</strong>}
                {session.sourceIds.slice(0, 2).map((id) => {
                  const source = forum.sources.find((item) => item.id === id);
                  return source && <a key={id} href={`#source-${id}`}>{source.title}</a>;
                })}
              </div>
              {session.id === 'drafting' && (
                <Link className={styles.lectureLink} href="/support-organization-checklist?theme=employer&view=organization#support-workbench">
                  地域の支援体制を点検する →
                </Link>
              )}
              <a className={styles.returnLink} href="#programme">
                プログラムへ戻る ↑
              </a>
            </section>
          ))}
          <section id={forum.plenary.id} className={styles.session} aria-labelledby="plenary-title">
            <header className={styles.boardHeader}>
              <h2 id="plenary-title">{forum.plenary.title}</h2>
              <p className={styles.prose}>{forum.plenary.lead}</p>
            </header>
            <div className={styles.plenaryPhoto}><SceneFigure scene="plenary" /></div>
            <div id="plenary-management">
              <GraphicBoard board={forum.plenary.board} />
            </div>
            <p className={styles.plenaryOutcome}>{forum.plenary.outcome}</p>
            <details data-section="" open id="plenary-synthesis" className={styles.deliberation}>
              <summary>五つの分科会の発言で、何が変わったか</summary>
              {forum.plenary.decisions.map((decision) => (
                <section key={decision.title}>
                  <h3>{decision.title}</h3>
                  <p className={styles.prose}>{selectedEdition ? plenaryDigest[decision.title] ?? decision.text : decision.text}</p>
                </section>
              ))}
            </details>
            <section aria-labelledby="plenary-notes-title" className={styles.noteSection}>
              <h3 id="plenary-notes-title">討議を終えて、もう一言</h3>
              <div className={styles.noteGrid}>
                {renderNotes('featured')}
              </div>
              <details data-section="" className={styles.moreVoices}>
                <summary>ほかの短評を論点ごとに読む</summary>
                {voiceGroups.map((group) => (
                  <section id={group.id} key={group.id} className={styles.noteGroup}>
                    <h4 id={group.id === 'plenary-provision' ? 'next-steps' : undefined}>{group.title}</h4>
                    <div className={styles.noteGrid}>{renderNotes(group.id)}</div>
                  </section>
                ))}
              </details>
            </section>
            <a className={styles.lectureLink} href="#declaration">共同宣言の六つの提案へ ↓</a>
          </section>
          <section
            id="declaration"
            className={styles.declaration}
            aria-labelledby="declaration-title"
          >
            <p className={styles.eyebrow}>共同宣言　架空のフォーラムからの提案</p>
            <h2 id="declaration-title">{forum.declaration.title}</h2>
            <p className={styles.prose}>一般企業へ移ることを成功とするか。今いる場の仕事を守ることを成功とするか。全員の答えはそろいません。けれど、移りたい人にも残りたい人にも、賃金や支援がどう変わるかを答える責任がある。そこから六つの提案を書きました。</p>
            <div id="future-participation" className={styles.preamble}>
              {forum.declaration.preamble.map((paragraph) => (
                <p key={paragraph} className={styles.prose}>{paragraph}</p>
              ))}
            </div>
            <ol>
              {forum.declaration.articles.map((article) => (
                <li key={article.id} id={article.id}>
                  {article.aliases.map((id) => <span key={id} id={id} aria-hidden="true" />)}
                  <h3>{article.title}</h3>
                  <p className={styles.prose}>{article.text}</p>
                  {selectedEdition && <a className={styles.lectureLink} href={'#' + (Object.keys(decisions).find(room => decisions[room].article === article.id) ?? 'plenary')}>
                    {article.id === 'career-choice' ? '時間の使い道をめぐる全体討議へ' : 'この提案をめぐる分科会へ'} ↑
                  </a>}
                </li>
              ))}
            </ol>
            <figure id="declaration-poster" className={styles.declarationPoster}>
              <div className={styles.posterSheet}>
                <h3>働く選択を広げる六つの提案</h3>
                {[
                  { question: '制度の入口を、選べる仕事にどうつなぐ？', articles: forum.declaration.articles.slice(0, 3) },
                  { question: '仕事が変わるとき、暮らしと発言の機会は守られる？', articles: forum.declaration.articles.slice(3) },
                ].map((branch, row) => (
                  <div key={branch.question} className={styles.posterBranch}>
                    <p>{branch.question}</p>
                    <div className={styles.posterScenes}>
                      {branch.articles.map((article, column) => (
                        <a key={article.id} href={`#${article.id}`}>
                          <span className={styles.posterArt} aria-hidden="true"
                            style={{ backgroundPosition: `${column * 50}% ${row * 100}%` }} />
                          <span className={styles.posterCaption}><b>{row * 3 + column + 1}</b>{article.short}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <figcaption>
                <span>絵を選ぶと、同じ番号の提案を読めます。</span>
                <a href="/images/work-choice-forum-declaration-reform.png">要約図を原寸で開く</a>
              </figcaption>
            </figure>
          </section>
          <details data-section="" className={`${styles.sources} ${styles.disclosure}`}>
            <summary id="sources-title">フォーラムの背景を調べる</summary>
            <p>研究や審議で扱われた論点を、架空の登壇者が別々の立場で考えました。資料は原稿作成時点のものです。</p>
            <div className={styles.articleLinks}>
              <a href="#source-right-to-work">働く権利を定めた障害者権利条約第27条</a>
              <a href="#source-cross-interim">雇用・福祉の横断審議</a>
              <Link href="/materials#november-editions">NBLの国・地方への提言</Link>
            </div>
            {forum.sources.map((source) => (
              <article id={`source-${source.id}`} key={source.id}>
                <p className={styles.eyebrow}>
                  {source.group} · {source.date}
                </p>
                <h3>{source.title}</h3>
                <p className={styles.status}>{source.status}</p>
                {(!selectedEdition || !source.url) && <p className={styles.prose}>{source.text}</p>}
                {source.url && <a href={source.url}>参照先を開く ↗</a>}
              </article>
            ))}
          </details>
          <footer className={styles.footer}>
            <a href="#plenary">宣言に至った全体討議へ ↑</a>
            <Link href="/public-collaboration?material=work-choice-forum#proposal">この宣言に別案を伝える</Link>
            <Link href="/events/work-condition-forum">
              第1弾「働ける条件を設計する」へ →
            </Link>
            <a href="#forum-content">ページの先頭へ ↑</a>
          </footer>
        </div>
      </main>
      <AxiomNextSiteFooter />
    </AxiomNextSiteLinksProvider>
  );
}
