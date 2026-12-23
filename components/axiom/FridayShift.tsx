import { useState } from 'react';
import s from './FridayShift.module.css';

const plans = [
  {
    choice: '時給のまま帰る',
    later: '自由時間',
    pay: '3,000円',
    explanation:
      '早く帰れる代わりに、金曜の収入は半分に。この条件でも、あなたは来週からAIを使いたいですか。',
  },
  {
    choice: '賃金を保って帰る',
    later: '自由時間',
    pay: '6,000円',
    explanation:
      '会社は午後の注文をすべて処理すれば、４時間分を払うと決めました。翌週も続けるには、誰と何を約束しますか。',
  },
  {
    choice: '新しい仕事を試す',
    later: '得意先の担当',
    pay: '6,000円',
    explanation:
      'あなたが希望していた、得意先と次の品を選ぶ仕事に２時間を使います。評価が入力件数のままなら、提案した品の売上は誰の成績でしょう。',
  },
] as const;

export function FridayShift() {
  const [index, setIndex] = useState(0);
  const [correction, setCorrection] = useState(false);
  const plan = plans[index];

  return (
    <section className={s.shift} id="friday" aria-labelledby="friday-title">
      <div className={s.intro}>
        <span>金曜の午後　／　架空の家具卸会社</span>
        <h2 id="friday-title">
          <span>AIで浮いた２時間は、</span>
          <span>誰のもの？</span>
        </h2>
        <p>
          注文の入力は午後１時から５時まで。時給1,500円で４時間働くと6,000円です。AIを使うと、同じ量の注文が３時に片づきます。
        </p>
        <p>会社と相談して、どの働き方を選びますか。</p>
      </div>
      <div className={s.experiment}>
        <div role="group" aria-label="午後３時からの働き方" className={s.choices}>
          {plans.map(({ choice }, i) => (
            <button
              type="button"
              key={choice}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              {choice}
            </button>
          ))}
        </div>
        <div className={s.line} aria-hidden="true">
          <span>13時</span>
          <span>15時</span>
          <span>17時</span>
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div className={s.bar}>
            <span>
              <span className="sr-only">13時から15時　</span>AIと注文入力
            </span>
            <span data-work={index === 2}>
              <span className="sr-only">15時から17時　</span>
              {plan.later}
            </span>
          </div>
          <p className={s.pay}>
            あなたの金曜の賃金　<strong>{plan.pay}</strong>
          </p>
          <p>{plan.explanation}</p>
        </div>
        <label>
          <input
            type="checkbox"
            checked={correction}
            onChange={(e) => setCorrection(e.target.checked)}
          />
          同僚の手直しに１時間かかる場合
        </label>
        <div role="status">
          {correction && (
            <p className={s.note}>
              注文処理はあなたの２時間と同僚の１時間で計３時間。二人分を合わせると、以前の４時間から減ったのは１時間です。同僚が後回しにした仕事は、いつ、誰が引き受けますか。
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
