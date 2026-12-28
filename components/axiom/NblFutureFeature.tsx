import { RelatedReading } from '@/components/axiom/WhoseWork';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { AxiomNextSiteLink as Link } from './AxiomNextSiteLinks';
import { employmentQualitySource, nextSiteFlagships } from './workForkRoutes';
import styles from './NblFutureFeature.module.css';

const ipsSource = 'https://ipsworks.org/index.php/what-is-ips/';
const aiSource =
  'https://www.oecd.org/en/publications/using-ai-to-support-people-with-disability-in-the-labour-market_008b32b7-en.html';

export function NblFutureFeature() {
  return (
    <article className={styles.feature} aria-labelledby="future-title">
      <header className={styles.open} id="nbl-future">
        <p className={styles.kicker}>2036年の思考実験</p>
        <h1 id="future-title">二つの未来を考える</h1>
        <p className={styles.lead}>
          もし、超知能が仕事の大半を担えるようになったら。あなたは家具の卸会社で注文を入力しています。いつか、お店の人と一緒に、店に置く家具を選びたい。ある朝、注文の入力をすべてAIに任せると会社が発表します。
        </p>
      </header>

      <figure
        className={styles.spread}
        id="work-and-participation"
        aria-label="同じAIを使う二つの2036年"
      >
        <div className={styles.account}>
          <h2>
            「あなたに残せる
            <br />
            仕事を探しましょう」
          </h2>
          <p>
            「店への提案もAIに任せます。機械が読み取れない伝票だけ、お願いできますか」。出勤日は伝票がたまった日に限られます。
          </p>
          <p>断れば、来月の家賃が払えません。店の人に会う機会は、また遠のきました。</p>
        </div>
        <div className={styles.account}>
          <h2>
            「どんな仕事を
            <br />
            してみたいですか」
          </h2>
          <p>
            「新しい店を一軒、担当してみませんか」。客席の配置をAIと何通りも描き、店主と一緒に椅子を選ぶ。会社が時間と賃金を示し、必要な支援を手配します。
          </p>
          <p>AIで得た利益の一部が暮らしを支えます。今は断っても、家賃を払えます。</p>
        </div>
      </figure>

      <section className={styles.turn} id="work-choices" aria-labelledby="turn-title">
        <h2 id="turn-title">
          <span>いまの障害者雇用に、</span>
          <span>分かれ道がある。</span>
        </h2>
        <p>
          仕事に慣れても、任される役割が広がらない。せっかくの成果を会社が使わない。厚労省の研究会は、一部の障害者雇用でこうした問題を指摘しています。
        </p>
        <a href={employmentQualitySource}>雇用の質をめぐる研究会資料（6–7頁）</a>
        <p id="supported-employment">
          本人の希望から仕事を探す実践もあります。精神障害のある人の就職を支える「IPS」では、支援者が企業を訪ねます。目指すのは、同じような仕事をする同僚と同等の賃金で働けること。就職後も、本人が望む間は必要な支援が続きます。
        </p>
        <a href={ipsSource}>援助付き就業「IPS」の実践原則（英語）</a>
        <p>
          「店主への提案実績がない」。提案が通らなかったのか、そもそも店を任されたことがないのか。成約件数だけを読むAIには区別がつきません。５冊仕入れて５冊売れた書店の売上帳に、６冊目を買いに来た人が載らないのと同じです。
        </p>
        <Link href="/bookshop">火曜の書店で、仕入れる冊数を決めてみる</Link>
        <p className={styles.thesis}>
          まだ実績のない人に、最初の一軒を任せる。その機会をつくるのは誰でしょう。
        </p>
      </section>

      <section className={styles.practice} id="nbl-purpose" aria-labelledby="purpose-title">
        <p className={styles.kicker}>Next Being Labの仕事</p>
        <h2 id="purpose-title">
          <span>できる仕事が、</span>
          <span>選べる仕事になるまで。</span>
        </h2>
        <p id="ai-in-practice">
          AIの助けで仕事ができても、その仕事を頼み、対価を払う人が要ります。人の支援が必要なら、担当者の時間と費用も。NBLは、本人の希望に職場と地域が具体案を返せるよう、就労支援の研究をもとに道具をつくりました。
        </p>
        <figure className={styles.flow} id="nbl-tools" aria-labelledby="flow-title">
          <figcaption id="flow-title">望む仕事を選ぶための三つの道具</figcaption>
          <ul>
            <li>
              <span className={styles.actor}>働く人と相談相手</span>
              <h3>何を試したい？</h3>
              <p>自分のAIや相談相手と案を比べ、誰に何を伝えるかを選ぶ。</p>
              <Link href={nextSiteFlagships[0].href}>相談事例を読む</Link>
            </li>
            <li>
              <span className={styles.actor}>職場</span>
              <h3>どんな仕事を任せられる？</h3>
              <p>本人の希望と職場の需要を結び、仕事内容、学ぶ時間、賃金を提案する。</p>
              <Link href={nextSiteFlagships[1].href}>仕事設計ガイドを開く</Link>
            </li>
            <li>
              <span className={styles.actor}>支援機関・地域</span>
              <h3>誰が、いつ、支えられる？</h3>
              <p>必要な時間に支援できる人と、交代の手配、費用の支払元を確かめる。</p>
              <Link href={nextSiteFlagships[2].href}>支援体制を点検する</Link>
            </li>
          </ul>
          <p className={styles.caption}>
            職場と支援者の返事をもとに、本人が選び直せます。試す、別の仕事を探す、今は見送る。
          </p>
        </figure>
      </section>

      <RelatedReading source="theatre" />

      <section className={styles.ending} aria-labelledby="distribution-title">
        <h2 id="distribution-title">
          <span>AIが生む豊かさを、</span>
          <span>誰のために使うか。</span>
        </h2>
        <p>
          働きたい人には、望む仕事と賃金、必要な支援を。仕事を見送った人にも、生活を支える所得と、社会の決定に加わる権利を。NBLは、AIが生む時間と富をそのために使う社会を提案します。
        </p>
        <p>
          夕方に働く話がまとまっても、帰りの介助者がいない。そんな人も投票に加わり、三つの市の追加予算で、交代できる介助者を増やすことにした。これはNBLが書いた架空のニュースです。
        </p>
        <Link href="/toolkit-studio/virtual-news/citizens-invite-employers">
          「朝七時に夕飯を」　仕事を提案した二人のその後を読む
        </Link>
        <p>
          もし一票差で公募の拡大に決まったら、帰りの介助はどうなるでしょう。必要な支援を誰が保障するか。多数決で決めるのはどこからか。働くための条件を、まだ働けていない人も決められるかが問われます。
        </p>
        <Link href="/materials/policy#shared-time">
          政策案の試算　誰の勤務を、何時間確保できるか
        </Link>
        <div>
          <Link className={styles.storyLink} href="/questions">
            NBLが社会に問うこと <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <section className={styles.further} id="public-and-paid" aria-labelledby="nbl-evidence">
        <h2 id="nbl-evidence">NBLの道具の根拠と、まだ分からないこと</h2>
        <p>
          三つの道具は、働く人や職場、支援者についての研究をNBLが実務向けに編集したものです。架空の例で画面の動作は確認しましたが、実際の支援で役に立つかは分かりません。本人が望む仕事を選べるようになったかは、使った後に確かめる必要があります。
        </p>
        <details id="nbl-method-details">
          <summary>
            入力件数が減ったとき、NBLは何を調べるか <ArrowDown size={16} aria-hidden="true" />
          </summary>
          <h3>記録にない仕事を探す</h3>
          <p>
            入力が減った日、届いた注文が少なかったのか。画面から品番を探すのに時間がかかったのか。同僚に操作を教えていたのか。件数だけを見て、本人の能力を判断することはできません。
          </p>
          <p>
            本人の話を聞き、注文の数、実際の画面、同僚の記録を照らし合わせます。国際生活機能分類（ICF）の考え方を使い、障害や病気による難しさと、その仕事の条件との関係を調べます。
          </p>
          <h3>別の説明なら、次の一手も変わる</h3>
          <p>
            品番を読みやすくしたら一人で確かめられた。そんなときは、画面を直した後の誤りや疲れを確かめます。教える時間が隠れていたなら、本人が続けたいかを聞き、勤務表と評価の仕方を見直します。
          </p>
          <p>
            AIは、見落とした説明や反例を探すために使います。同じ詳しい資料をAIに渡した過去の比較では、NBLの原則を付け足しても判断が明確に良くなったとは言えませんでした。
          </p>
          <p>
            支援を試すかは本人が選びます。本人が望んだ仕事や賃金に近づいたか、同僚に負担が移らなかったか。結果が見立てと違えば、本人と職場の次の判断も変わります。
          </p>
          <nav aria-label="判断の根拠と反例を確かめる">
            <Link href="/edition-ict#fork">入力を担当する人、同僚、主任の話を比べる</Link>
            <Link href="/materials/research">研究抄録集で根拠と反例を読む</Link>
            <a href={aiSource}>障害者雇用におけるAIの可能性と課題（OECD、英語）</a>
            <Link href="/public-collaboration#proposal">別の経験や訂正を伝える</Link>
          </nav>
        </details>
      </section>
    </article>
  );
}
