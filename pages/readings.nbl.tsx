import { MemoirFeature } from '@/components/axiom/NanbyoMemoir';
import issueStyles from '@/components/axiom/WhoseWork.module.css';
import { PairedReadings } from '@/components/axiom/WhoseWork';
import PageSeo from '@/components/PageSeo';
import { AxiomNextSiteHeader, AxiomNextSiteFooter } from '@/components/axiom/AxiomNextSiteChrome';
import {
  AxiomNextSiteLink as Link,
  AxiomNextSiteLinksProvider,
} from '@/components/axiom/AxiomNextSiteLinks';
import NblDiscoveryExperience from '@/components/axiom/NblDiscoveryExperience';
import { firstDayAssistance, workForkEditions } from '@/components/axiom/workForkRoutes';
import { employmentDictionary } from '@/lib/axiom/nblEmploymentDictionary';
import styles from '@/components/axiom/NblReadings.module.css';

const winter = '/editions/winter/venue/index.html';
const stories = [
  {
    ...workForkEditions['edition-inspection'],
    href: '/edition-inspection',
    kind: '短編　弁当箱の工場',
    lead: '返品報告は「傷あり、三個」。箱を開けた青野さんには、三個に共通するものが見えていた。',
  },
  {
    ...workForkEditions['edition-ict'],
    href: '/edition-ict',
    kind: '短編　タブレットの先生',
    lead: '同僚が教わりに来るたびに、入力の手が止まる。夕方、画面に残ったのは今日の入力件数だった。',
  },
  {
    ...firstDayAssistance,
    kind: '実例　松江のデザイン会社',
    lead: '在宅でも働ける。できるだけ会社に行きたい。その希望に応えようと、会社と市がそれぞれ動いた。',
  },
];
const satire = employmentDictionary.find((entry) => entry.term === '自立')!;

export default function Readings() {
  return (
    <AxiomNextSiteLinksProvider mode="isolated_root">
      <PageSeo
        title="読み物と作品｜Next Being Lab"
        description="難病の就労支援と雇用率をめぐる春名由一郎の手記、障害者雇用の30年をたどる連載と、AIで変わる働き方を描いた絵物語。短編と実例、音楽、マンガ、バーチャルフォーラム、架空の新聞、風刺と論考を集めました。"
        path="/readings"
      />
      <AxiomNextSiteHeader currentPath="/readings" />
      <main className={styles.page}>
        <header className={styles.intro}>
          <h1>読み物と作品</h1>
          <nav className={[styles.jumpLinks, issueStyles.sections].join(" ")} aria-label="作品の種類">
            <a href="#nanbyo">難病と雇用率</a>
            <a href="#work-series">冬の連載</a>
            <a href="#future-picture">絵物語</a>
            <a href="#work-forks">物語と実例</a>
            <a href="#discovery">音楽フェス</a>
            <a href="#comic">マンガ</a>
            <a href="#forums">フォーラム</a>
            <a href="#news">新聞・風刺・論考</a>
          </nav>
        </header>

        <MemoirFeature />
        <PairedReadings />

        <section className={styles.cover} aria-labelledby="duet-title">
          <div className={styles.copy}>
            <p className={styles.kicker}>冬のフェスから生まれた短編</p>
            <h2 id="duet-title">
              5冊仕入れて、
              <br />
              5冊売れた。
            </h2>
            <p>午後三時に売り切れた。閉店までに、何人が空っぽの棚を見に来ただろう。</p>
            <p>
              仕入れの相談に戻りたい書店員と、ひとりでランチの注文をさばく洋食店の店員。二つの歌の主人公が、もし同じ書店で働いたら。
            </p>
            <Link href="/bookshop" className={styles.turn}>
              火曜の仕入れを決める <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className={styles.duet}>
            <a href={winter + '#t19'}>
              <img src="/editions/music-art/19.jpg" width="1254" height="1254" alt="" />
              <span>19　書店の歌を聴く</span>わたしにも相談してよ
            </a>
            <a href={winter + '#t20'}>
              <img src="/editions/music-art/20.jpg" width="1254" height="1254" alt="" />
              <span>20　洋食店の歌を聴く</span>お互いさま、何名さま？
            </a>
          </div>
        </section>

        <section id="work-forks" className={styles.section} aria-labelledby="work-forks-heading">
          <h2 id="work-forks-heading">物語と実例</h2>
          <div className={styles.stories}>
            {stories.map((story) => (
              <article key={story.href}>
                <p className={styles.label}>{story.kind}</p>
                <h3>
                  <Link href={story.href}>{story.title}</Link>
                </h3>
                <p>{story.lead}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="discovery" className={styles.section} aria-labelledby="music-heading">
          <h2 id="music-heading">二つの音楽フェス</h2>
          <div className={styles.pair}>
            <article>
              <h3>
                <a href={winter}>
                  <img src="/editions/music-art/01.jpg" alt="" loading="lazy" />
                  <span>第2弾　冬の7ステージ・26曲</span>シンギュラリティ前夜
                </a>
              </h3>
              <p>
                霞が関を歌う風刺から、超知能に仕事を任せたあとの暮らしまで。歌詞を追って、客席から一緒に歌えます。
              </p>
              <a className={styles.sample} href={winter + '#t22'}>
                就労支援の現場に贈る「未来が相談に来たよ」
              </a>
            </article>
            <article>
              <h3>
                <Link href="/resources/songs" aria-label="WORK UPDATE FEST">
                  <img src="/fest/2026gw/stage-07.jpg" alt="" loading="lazy" />
                  <span>第1弾　春の6ステージとアンコール・30曲</span>WORK UPDATE FEST
                </Link>
              </h3>
              <p>
                朝にならないとわからない体調。仕事を覚えたのに、何年たっても変わらない担当。働く一日をいろいろな声で。
              </p>
              <Link className={styles.sample} href="/resources/songs/mae-ni-susumenai-mama-de">
                次の仕事を望む人の歌「前に進めないままで」
              </Link>
            </article>
          </div>
        </section>

        <div id="comic" className={styles.strip}>
          <NblDiscoveryExperience />
        </div>

        <section id="forums" className={styles.section} aria-labelledby="forum-heading">
          <h2 id="forum-heading">NBLバーチャルフォーラム</h2>
          <p>
            研究発表を巡る第1弾と、立場の違う人たちが共同宣言を書き直す第2弾。登壇者も会場も架空です。
          </p>
          <div className={styles.pair}>
            <article>
              <h3>
                <Link href="/events/work-condition-forum">
                  <img
                    src="/images/work-condition-forum-virtual-city-hero-v1.webp"
                    alt=""
                    loading="lazy"
                  />
                  <span>第1弾　6分野・22の研究と実践</span>働ける条件を設計する
                </Link>
              </h3>
              <p>
                求人票にまだない仕事を交渉する。声を出さずに会議の決定を変える。どんな技術と支援で実現するのか。
              </p>
              <Link className={styles.sample} href="/events/work-condition-forum/text/VF-15">
                発表を読む　意思伝達装置で、会議を動かせるか
              </Link>
            </article>
            <article>
              <h3>
                <Link href="/events/work-choice-forum">
                  <img src="/images/work-choice-forum-press/opening.webp" alt="" loading="lazy" />
                  <span>第2弾　五つの分科会と共同宣言</span>
                  障害者雇用と福祉の改革で、働く選択は広がるか
                </Link>
              </h3>
              <p>
                経営者が減らしたい配達の二便目。配達員はそこで追加注文を取っていた。雇用を守る議論に、働く人の声が割って入る。
              </p>
              <Link className={styles.sample} href="/events/work-choice-forum#orders">
                第2分科会へ　減便案を覆した追加注文
              </Link>
            </article>
          </div>
        </section>

        <section id="news" className={styles.section} aria-labelledby="news-heading">
          <h2 id="news-heading">新聞・風刺・論考</h2>
          <p><a className={styles.sample} href="/editions/whose-work/work/themes.html">連載「仕事ができる」って、何だろう　５つの研究テーマと出典へ →</a></p>
          <div className={styles.columns}>
            <article>
              <p className={styles.label}>架空の新聞　全4面・13本</p>
              <h3>
                <Link href="/virtual-news">バーチャルニュース</Link>
              </h3>
              <p>月三千箱の注文が消えた。代わりに届いた「設計料」。</p>
              <p>
                箱詰めの失敗をなくしたら、詰め直す仕事も消えた。請求書には「個数」と「単価」。厚紙一枚に、いくらと書くか。
              </p>
            </article>
            <article className={styles.dictionary}>
              <p className={styles.label}>風刺　全34語から</p>
              <h3>
                <Link href="/employment-dictionary">悪魔の辞典</Link>
              </h3>
              <blockquote>
                <b>【{satire.term}】</b>
                {satire.satire}
              </blockquote>
            </article>
            <article>
              <p className={styles.label}>NBLレポート</p>
              <h3>
                <Link href="/articles-social-questions">障害者雇用のゲーム理論</Link>
              </h3>
              <p>
                「支援が決まれば採用します」「採用が決まれば支援します」。双方が待つのには理由がある。どうすれば先に動けるか。
              </p>
            </article>
          </div>
          <Link className={styles.brief} href="/december-brief">
            制度の動き　2026年12月の意見書案とNBLの提案 <span aria-hidden="true">→</span>
          </Link>
        </section>
      </main>
      <AxiomNextSiteFooter />
    </AxiomNextSiteLinksProvider>
  );
}
