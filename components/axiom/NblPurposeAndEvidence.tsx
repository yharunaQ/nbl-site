import { AxiomNextSiteLink as Link } from './AxiomNextSiteLinks';
import styles from './NblPurposeAndEvidence.module.css';
import { supportResearch, supportToolHref } from './organizationChecklistContent';

// Reader-facing editorial account, not a new source finding or a service guarantee.
export const nblPurposeTitle = '多様な人の貢献が生まれる、仕事と支援をつくる。';
export const nblPurposeIntroduction =
  '障害者雇用・難病就労支援の知見とAIの力を結び、見落とされてきた仕事の条件を捉え直す。何から変えるかを明確にし、重要なリスクも伝える。本人と職場が、次の一歩を選べるように。';

export default function NblPurposeAndEvidence() {
  const base = '/preview/axiom-next-nbl-v2';
  return (
    <div className={styles.root}>
      <section className={styles.statement} aria-labelledby="nbl-purpose-title" id="nbl-purpose">
        <p className={styles.eyebrow}>NBLが目指すこと</p>
        <h2 id="nbl-purpose-title">{nblPurposeTitle}</h2>
        <p className={styles.lead}>{nblPurposeIntroduction}</p>
        <p>
          うまく働けない理由を、その人の能力や努力だけに求めていないでしょうか。仕事の渡し方、時間の組み方、情報へのアクセス、支援のつなぎ方。人を変えようとする前に、変えられる仕事の条件があります。
        </p>
        <p>
          仕事の目的と工程を見えるようにする。得意なことを活かせる分担を組む。必要な道具や情報、調整を使えるようにする。一部の人の我慢に頼っていた対応を、職場の仕組みに変える。共通の基盤を整えながら、一人ひとりに必要な対応も進めます。
        </p>
        <p>
          障害者雇用を、本業から切り離された特別対応で終わらせない。それは、全員を同じ場所・時間・やり方に合わせることではありません。本人の希望と企業の実際の仕事を、専門支援や異なる働き方も活かしてつなぐ。AIと人が協働する時代に、より多様な人が参加し、学び、力を発揮できる組織をつくる挑戦です。
        </p>
        <p className={styles.motto}>
          複雑な現実を、扱える知識へ。
          <br />
          知識を、今日から使える仕事の設計へ。
        </p>
        <section className={styles.strength} aria-labelledby="nbl-strength-title">
          <p className={styles.eyebrow}>NBLは、何を提供するのか</p>
          <h3 id="nbl-strength-title">
            分断された知見を、
            <br />
            <span className={styles.phrase}>判断が変わる</span>
            <wbr />
            <span className={styles.phrase}>ところまでつなぐ。</span>
          </h3>
          <p>
            詳しい障害・病気の知識があっても、実際の仕事や使える支援と結びつかなければ、助言は変わりません。職場の成功例だけでは、そこで声を上げられなかった人の困難は分かりません。NBLは、こうした知識のすき間を扱います。
          </p>
          <ol className={styles.capabilities}>
            <li>
              <h4>違いを消さずに、知識をつなぐ</h4>
              <p>
                本人、支援者、企業、国内外の資料を同じ立場の証言として混ぜず、具体的な仕事、健康の変動、環境、支援、時点まで保ちます。一般論へ急いで圧縮せず、共通する点と食い違う点を保ち、どの条件で判断が変わるかを原理として整理します。
              </p>
            </li>
            <li>
              <h4>結論を変える条件を、見つける</h4>
              <p>
                AIで複数の資料を読み合わせ、別の説明や反例も探す。「本人の問題」と見えた困難のどこを変えられるか、どの質問の答えで対応が分かれるかを具体化します。ICFはその相互作用を捉える座標であって、偏見を自動で消す保証ではありません。
              </p>
            </li>
            <li>
              <h4>勧める一手を、動く仕組みにする</h4>
              <p>
                必要な助言は明確に示す。その上で、誰が決めるか、何を用意するか、どんなリスクがあるか、いつ見直すかまで組み立てます。一般企業の仕事の設計と、障害者雇用・専門支援を別々の話にしません。
              </p>
            </li>
          </ol>
          <div className={styles.difference}>
            <p className={styles.eyebrow}>助言の違いで、確かめてください</p>
            <h4>「専門機関に紹介しましょう」で、終わらせない。</h4>
            <p>
              紹介先が受け入れるまで、誰が連絡役を持つのか。その間に職場で変えられることは何か。支援者が調整する勤務時間を、管理者は確保しているか。本人は、どこまでの共有を望んでいるか。
            </p>
            <p>
              <strong>まず、受入れ確認と、それまでの連絡役を決める。</strong>
              紹介が必要なら進めつつ、宙に浮く工程を埋める。相談事例では個別の対応を、チェックリストでは支援機関側の体制を具体化します。
            </p>
            <Link href={supportToolHref('network')}>支援機関のチェックリストで試す →</Link>
          </div>
          <p>
            これは「人間より優れたAI」という称号ではなく、NBLの専門的な仕事の中身です。多くの関係を保持して検討する負荷をAIで補い、人が扱える具体策へ変える。何を実現でき、何が未検証かは、下に分けて示します。
          </p>
        </section>
        <p>
          可能性を組合せでつくる。実行する責任と資源をそろえる。変化しても必要な機能をつなぐ。
          この三つの原理を、実践テキスト、具体的な政策パッケージ、相談と仕事の設計へ使っています。
          <Link href="/materials/research/reading-guide">知識をつなぐ三原理と、判断が変わる例を読む →</Link>
        </p>
        <nav className={styles.actions} aria-label="NBLの考え方を使う">
          <Link href={`${base}/work-design-views-guide?system=WDG2-03#guide-detail`}>
            任せる仕事と教え方を考える →
          </Link>
          <Link href={`${base}/case-readings`}>相談に合う対応を探す →</Link>
          <Link href={supportToolHref()}>支援の実践と体制を見直す →</Link>
          <a href="#nbl-evidence">根拠と検証の到達点を読む ↓</a>
        </nav>
      </section>

      <section className={styles.evidence} id="nbl-evidence" aria-labelledby="nbl-evidence-title">
        <p className={styles.eyebrow}>根拠と検証の範囲</p>
        <h2 id="nbl-evidence-title">役立つことを具体的に。未解決も、明らかに。</h2>
        <p>
          ガイド・相談事例・支援の実践と体制を見直す道具は、研究と現場の知見を、使う場面に合わせて検討・編集したものです。このサイトでAIが個別相談を受け、最終判断を出しているわけではありません。
        </p>
        <p>
          一例が、<Link href="/materials/research/NBL-RK-0002">準備と仕事への接続を扱う研究抄録</Link>です。参照した公開報告や支援モデルと読取りの範囲を示し、本人の学習と、企業から届く仕事情報・支援の受入れを分けて考えます。
          その判断を使う場面は、<Link href={`${base}/work-design-views-guide?system=WDG2-03#guide-detail`}>仕事の分け方・教え方を検討するガイド</Link>で確かめられます。
          <Link href={`${base}/about-boundary#operator-profile`}>運営責任者・春名由一郎のプロフィール</Link>は、サイト情報に掲載しています。
        </p>
        <dl className={styles.findings}>
          <div>
            <dt>研究の知見と、製品への編集を分ける</dt>
            <dd>
              支援の実践・体制改善ツールは、NIVRの調査研究報告書No.134・147・167・180を参照しています。研究が扱った具体的支援、機関の方針、地域連携、人材育成を、実際の取組を確かめる問いへ編集しました。各問から参照箇所を確認できます。8テーマや回答分岐はNBLの編集で、原調査の再現、検証済み尺度、JEEDによる推奨ではありません。
              <details>
                <summary>参照した報告書を開く</summary>
                <ul>
                  {Object.values(supportResearch).map((source) => (
                    <li key={source.url}>
                      <a href={source.url} target="_blank" rel="noreferrer">
                        {source.title}（PDF・別タブ）
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
            </dd>
          </div>
          <div>
            <dt>製品の改善で確認したこと</dt>
            <dd>
              限られた開発課題で、資料の本文と文脈へ戻り、ガイドの抜けを具体化できました。たとえば「支援機器がある」と「本番の仕事で使える」、「紹介した」と「相手が受け入れた」を分け、担当・待機中の対応・見直しを製品に反映しています。
            </dd>
          </div>
          <div>
            <dt>製品の確認と、効果の検証は別</dt>
            <dd>
              画面の動作や、持ち帰るメモなどは内部で確認します。企業・支援者・本人の知見を使ったAIの点検も行いますが、実利用者による使いやすさの評価ではありません。相談事例は架空の場面で、実際の支援成果を示す成功事例ではありません。チェックの回答から、機関の優劣や支援効果を判定することもできません。
            </dd>
          </div>
          <div>
            <dt>できたと言っていないこと</dt>
            <dd>
              どんな相談からでも必要な根拠を漏れなく探せること、一般モデルより優れた判断ができること、提案した支援が現場の成果を改善することは、まだ実証していません。検索の言い換えへの弱さや、必要な本人の経験が十分見つからない課題も残っています。
            </dd>
          </div>
          <div>
            <dt>否定的な比較結果も残す</dt>
            <dd>
              難病・障害者雇用に関する過去の固定比較では、NBLが準備した同じ詳細情報に、さらにNBLの原則を加えても、明確な優位は示されませんでした。これは追加の原則の効果に関する結果であり、共通して使った詳細情報の価値がないという結果ではありません。製品が使いやすくなったことでも、この結果は上書きしません。
            </dd>
          </div>
        </dl>
        <p>
          次の一手を勧めることと、結果を保証することは違います。根拠と状況に照らして具体策を示し、判断を変える条件とリスクも伝える。実施できたか、その後どうなったかを分けて確かめ、見立てを更新する。この両方をNBLは追求します。
        </p>
        <Link className={styles.returnLink} href="/readings#comic">
          マンガで、仕事の条件を見直す例へ →
        </Link>
      </section>
    </div>
  );
}
