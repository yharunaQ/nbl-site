import { useState } from 'react';
import EmploymentTaskPage from '@/components/axiom/EmploymentTaskPage';

const prompts = [
  ['その日に残る仕事の合計（分）', '延期・取りやめを決めた分は除き、引継ぎの時間も含めます。'],
  ['本人がその仕事に使える時間（分）', '勤務から休憩や別の業務を引いた時間です。'],
  [
    '交代する人が勤務内に引き受けられる時間（分）',
    'ほかの仕事と重ならず、担当できることを確認した分だけ。交代がなければ0。',
  ],
] as const;
export function workload(values: string[]) {
  if (values.some((v) => !v.trim()))
    return '時間は未確認です。本人と職場で、勤務内に終わる量を確かめます。';
  if (values.some((v) => !/^\d{1,6}$/.test(v.trim())) || Number(values[1]) > 1440)
    return '時間を確かめてください。一日分の分数を0以上の整数で記入します。';
  const [total, own, cover] = values.map(Number),
    gap = total - own - cover;
  const balance = '仕事 ' + total + '分 ／ 本人 ' + own + '分 ／ 交代 ' + cover + '分。';
  if (gap > 0)
    return (
      balance +
      '\n' +
      gap +
      '分が勤務内に収まりません。責任者が、今日やめる仕事、期限を変える仕事、応援を頼む仕事を決め直します。'
    );
  if (!total)
    return (
      balance +
      '\nこの日に残す仕事がありません。本人が続けたい担当や収入を失わないかを話し合います。'
    );
  if (total <= own)
    return (
      balance +
      '\n合計では本人の時間に収まります。早退後の締切や、一人ではできない工程がなければ、交代を増やす必要はありません。'
    );
  return (
    balance + '\n合計では収まります。交代が必要な時刻に、その工程を任せられる人がいるか確かめます。'
  );
}
export default function PlanWork() {
  const [times, setTimes] = useState(['', '', '']);
  const [plan, setPlan] = useState(''),
    [review, setReview] = useState('');
  const note = [
    workload(times),
    plan.trim() && '分担の案　' + plan.trim(),
    '本人に確認　続けたい役割、学ぶ機会、賃金への影響。この案を試すかは本人と相談します。',
    review.trim() ? '見直し　' + review.trim() : '試す前に責任者と見直す日を決めます。',
    '実際に交代できたか。持ち帰りや同僚の残業、翌日の疲れが増えたら、いったん止めて組み直します。',
  ]
    .filter(Boolean)
    .join('\n\n');
  return (
    <EmploymentTaskPage
      kind="work"
      lead="たとえば、残る仕事が360分、本人が使えるのは240分、同僚が代われるのは60分。あと何を変えれば、時間どおり帰れるでしょう。"
      heading="職場で相談する案"
      note={note}
      tip={
        <p>
          見積もりの単位は、同じ日の同じ仕事です。電話当番のように特定の時刻に人が必要な仕事は、時間の合計だけでは判断できません。
        </p>
      }
    >
      {prompts.map(([label, hint], i) => (
        <label key={i}>
          {label}
          <small>{hint}</small>
          <input
            type="text"
            inputMode="numeric"
            value={times[i]}
            onChange={(e) =>
              setTimes(
                times.map((t, j) =>
                  j === i
                    ? e.target.value.replace(/[０-９]/g, (c) =>
                        String.fromCharCode(c.charCodeAt(0) - 65248),
                      )
                    : t,
                ),
              )
            }
          />
        </label>
      ))}
      <label>
        誰が何を引き受け、何を減らすか
        <textarea
          value={plan}
          onChange={(e) => setPlan(e.target.value)}
          placeholder="例　本人が受注を確定。午後の電話は当番へ。月末集計の期限は係長が調整。"
        />
      </label>
      <label>
        試す期間と見直す人
        <input
          value={review}
          onChange={(e) => setReview(e.target.value)}
          placeholder="例　次の通院日だけ試し、翌日に本人と係長で確認"
        />
      </label>
    </EmploymentTaskPage>
  );
}
