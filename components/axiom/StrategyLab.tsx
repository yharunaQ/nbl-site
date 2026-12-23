import { useState } from 'react';
import s from './SelectedEdition.module.css';

const rules: Record<
  string,
  { question: string; roles: [string, string]; tests: [string, string, string, string][] }
> = {
  'orders-and-signals': {
    question: '追加便を頼む条件を変えたら？',
    roles: ['店の返事', '事業所に見えるもの'],
    tests: [
      [
        '無料で追加',
        '使うかもしれないから取っておこう。',
        '三軒とも希望。どこで時刻が大切なのかは見えない。',
        '頼まないと損なら、違う事情でも同じ答えになる。',
      ],
      [
        '前日確認＋有料便',
        '在庫さえ分かれば二軒は不要。予約が変わる一軒は払っても頼みたい。',
        '確認の仕事と急な配送に別々の値段をつけられる。',
        '確認だけでも困り事が解ける店に、選べる別案が要る。',
      ],
      [
        '一軒に予算がない',
        '本当は必要だけれど、追加料金は払えない。',
        '有料便の申込みはゼロ。廃止しても大丈夫に見える。',
        '支払える額と必要性が違えば、選択だけから需要を読めない。',
      ],
    ],
  },
  'after-hiring-blank': {
    question: '相談する側は、どんな返事を予想する？',
    roles: ['社員の選択', '窓口の判断'],
    tests: [
      [
        '件数で翌月の人員を決める',
        '先月も間に合わなかった。今月も自分で調整する。',
        '相談が少ないので、来月の担当時間を減らす。',
        '相談しない方が得という予想を、翌月の勤務表が裏づける。',
      ],
      [
        '先に返答枠を用意',
        '勤務表が決まる前に返答があれば頼みたい。',
        '申請は増えた。間に合った変更と、なお待つ人を追う。',
        '返答できる勤務を先に用意すると、相談する理由が生まれる。',
      ],
      [
        '自分で変更できる',
        '希望の勤務に変えられた。相談は要らない。',
        '相談は減った。変更の実施も本人が確認できた。',
        '同じ減少でも、必要が解消したなら人員を他の支援に回せる。',
      ],
    ],
  },
  'reserve-contracts': {
    question: '二つの町が買った勤務を重ねてみる',
    roles: ['自治体の判断', '就業初日の結果'],
    tests: [
      [
        '別々に確認',
        '相手の町が応援を頼むだろう。双方が一人を確保したと記録。',
        '同時刻なら一方に行けない。当初の帳簿は1,200万円。',
        '自分の町の枠しか見えず、応援費は手を挙げた側の負担。',
      ],
      [
        '共同で確認・別時刻',
        '本人が時刻を選べて移動も可能。同じ勤務の二重計上を除く。',
        '一人で届く。1,200 − 60 ＝ 1,140万円。',
        '一緒に使える待機を、二度買う必要はない。',
      ],
      [
        '共同で確認・同時刻',
        '二人とも同じ朝を希望。追加勤務の費用を誰が持つか先に決める。',
        '別の一人に90万円。1,140 ＋ 90 ＝ 1,230万円。',
        '重複を除くことと、足りない供給を買うことは両立する。',
      ],
    ],
  },
};
export default function StrategyLab({ id }: { id: string }) {
  const [idx, pick] = useState(0);
  const game = rules[id];
  if (!game) return null;
  const row = game.tests[idx];
  return (
    <section className={s.experiment}>
      <p className={s.kicker}>思考実験　／　条件を切り替える</p>
      <h2>{game.question}</h2>
      <div className={s.levers}>
        {game.tests.map(([label], i) => (
          <button key={label} aria-pressed={idx === i} onClick={() => pick(i)}>
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <dl>
          {game.roles.map((label, i) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{row[i + 1]}</dd>
            </div>
          ))}
        </dl>
        <p>{row[3]}</p>
      </div>
      <small>登場人物の選択を仮定した例です。実測値や予測ではありません。</small>
    </section>
  );
}
