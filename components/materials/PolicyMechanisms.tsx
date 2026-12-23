import { useState } from 'react';
import s from '../axiom/SelectedEdition.module.css';
const trials = [
  [
    '雇用率が上がる',
    '既に働いている人の算入が増えた。',
    '採用が増えなくても目標に近づき、新しい求人を出す理由が弱まる企業もあり得る。',
    '新規採用と在職者の雇用維持を別に集計。応募を見送った人と、応募先の仕事・処遇も調べる。',
  ],
  [
    '移行が増える',
    '福祉の事業所から企業に移る人に、慣れた支援員が同行する。',
    '移った先で働けても、送り出した側の指導者が抜け、残った人の仕事や収入が減るおそれがある。',
    '移行先の継続費と、送り出し側の交代・引継ぎを同時に積算。復帰の選択と両側の手取りを追う。',
  ],
  [
    '未達成の企業が減る',
    '雇用が進み、納付金を納める企業が少なくなると仮定する。',
    '納付金収入が細る一方で、働き続ける人への支援や、職場が変わった時の調整には人手が要る。',
    '企業間の負担調整と、必要な支援を保障する財源を分ける。支援の単価と継続期間が変わる場合も試算する。',
  ],
  [
    '処理が速くなる',
    'デジタル化で窓口の待ち時間と受付件数が減る。',
    '難しい相談が残り、途中で手続を諦めた人は待ち時間の統計からも消える。',
    '手続を中断した人にも別経路を保障。担当者の実働、最初の支援までの日数、本人が失った機会を調べる。',
  ],
];
export default function PolicyMechanisms() {
  const [pick, select] = useState(0);
  const r = trials[pick];
  return (
    <section className={s.experiment} id="policy-interactions">
      <p className={s.kicker}>制度をまたいで改革の先を読む</p>
      <h2>一つの目標が達成された。そのとき、隣の制度では？</h2>
      <div className={s.levers}>
        {trials.map(([label], i) => (
          <button key={label} aria-pressed={i === pick} onClick={() => select(i)}>
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <dl>
          <div>
            <dt>改革が進んだと仮定</dt>
            <dd>{r[1]}</dd>
          </div>
          <div>
            <dt>別の場所に起きうる変化</dt>
            <dd>{r[2]}</dd>
          </div>
        </dl>
        <p>
          <b>一緒に変えること　</b>
          {r[3]}
        </p>
      </div>
      <small>
        異なる分野の研究と政策案をAIと照合し、同時に成り立つかをNBLが検討した仮説です。将来の予測値は示していません。
      </small>
    </section>
  );
}
