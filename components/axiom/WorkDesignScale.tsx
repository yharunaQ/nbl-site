import { useState } from 'react';
import styles from './WorkDesignGuideLayout.module.css';

const workplaces = [
  [
    '小さな店',
    '店長が休んでも常連の注文を受けたい',
    '注文の見本と、途中から続きを頼める伝票を一種類つくる。新人も夕方の交代者も使える。',
    '聞き取りより文字での確認が得意な人には、注文を画面で受ける方法も試す。本人が接客を望むかを先に聞く。',
    '受け損ねた注文と、伝票を書く時間を一週間比べる。',
  ],
  [
    '大きな工場',
    '熟練者の勘を、次の勤務帯にも生かしたい',
    '合格品と判断を保留する品の実物を並べる。色に頼らず形と番号でも確かめられるようにする。',
    '手の動かしやすさに合わせて治具を借り、検査と調整のどちらを担いたいか本人と試す。',
    '工具代と指導時間を含めて再検査が減るか、作業の痛みが増えないかを見る。',
  ],
  [
    '拠点の離れた地域',
    '専門家が遠くても、採用の機会を逃したくない',
    '事業所で作業の写真と寸法を用意し、移動せずに相談できるようにする。本人の情報は写さない。',
    '通院や疲労で移動の負担が大きい場合も、本人が望めば遠隔で試し、実地で確かめる工程だけ訪問を共同手配する。',
    '移動費だけでなく、待ち日数、通信環境、現場の代行者の負担も比べる。',
  ],
];
export default function WorkDesignScale() {
  const [index, setIndex] = useState(0);
  const [, title, shared, choice, measure] = workplaces[index];
  return (
    <section className={styles.scale} aria-label="経営に生かす例">
      <h2>仕事にも、スロープを。</h2>
      <p>
        入口の段差をなくすと、車いすの人も、荷物を運ぶ人も通りやすくなります。仕事でも、何度も必要になる工夫は普段の手順に。人によって違う道具や支援は、必要なときに使えるよう、頼める先を決めておく方法があります。
      </p>
      <div className={styles.switches}>
        {workplaces.map(([name], n) => (
          <button type="button" key={name} aria-pressed={n === index} onClick={() => setIndex(n)}>
            {name}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <h3>{title}</h3>
        <dl>
          {[shared, choice, measure].map((item, i) => (
            <div key={i}>
              <dt>{['普段の仕組み', '選べる方法', '費用と効果'][i]}</dt>
              <dd>{item}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p>
        よく使うか、待つと機会を逃すか、維持にいくらかかるか。まず一つ、取りかかれるところから。整うまで採用や相談を待たせず、今必要な配慮は並行して本人と決めます。
      </p>
      <p>
        同じ病気でも、得意な作業や治療の時間、試したい役割は人それぞれです。
        <a href="/materials/guide#p4" style={{ textDecoration: 'underline' }}>
          障害や病気による支援ニーズを図解で見る →
        </a>
      </p>
      <details>
        <summary>小さな店で、手間の元が取れるか試算する</summary>
        <p>
          伝票の見本を作るのに60分。毎回の説明が5分から2分になるとすれば、20回の引継ぎで同じ60分が戻ります。月に30回なら差引き30分。たまにしか起きない注文なら、詳しい人にすぐつなぐ方が早いかもしれません。
        </p>
        <p>
          これは仮の計算です。更新の手間や注文の取り違え、任せられる仕事が増えたかも比べます。必要な配慮をするかどうかの採算基準には使いません。
        </p>
      </details>
    </section>
  );
}
