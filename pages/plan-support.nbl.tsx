import { useState } from 'react';
import EmploymentTaskPage from '@/components/axiom/EmploymentTaskPage';

const checks = [
  [
    '訪問する人の勤務',
    '移動と訪問の時間を確保できるか。',
    '管理者が移動を含めて勤務表を確認する。',
    '管理者が移動を含む勤務を組み直す。',
  ],
  [
    'その間の窓口や別の訪問',
    '同じ人を二度数えていないか。必要な代行も確かめる。',
    'シフト担当が、予定の重なりと代行の要否を調べる。',
    'シフト担当が重なる予定を分け、必要な代行を確保する。',
  ],
  [
    '費用を出せる範囲',
    '交通費、同行や代行の勤務を誰の予算で賄うか。',
    '予算を決める人に、使える費目と承認日を確かめる。',
    '予算を決める人に追加の手当てを相談し、本人と別案も考える。',
  ],
] as const;
const labels = ['未確認', '確保済み', '不足', '不要と確認'];
export function visitPlan(values: number[]) {
  const ready = values.every((v) => v === 1 || v === 3);
  const rows = checks.map(([name, , verify, arrange], i) => {
    const v = values[i];
    const action = v === 0 ? verify : v === 2 ? arrange : '';
    return name + '　' + labels[v] + (action ? '。' + action : '');
  });
  const decision = ready
    ? '本人が訪問を望み、共有する範囲に合意できたら、相手先と日時を合わせます。'
    : '訪問はまだ確約できません。';
  return [decision, ...rows].join('\n');
}
export default function PlanSupport() {
  const [values, set] = useState([0, 0, 0]),
    [when, setWhen] = useState(''),
    [reply, setReply] = useState('');
  const note = [
    when.trim() ? '必要な日時　' + when.trim() : '訪問が必要な日時を本人と確認します。',
    visitPlan(values),
    reply.trim()
      ? '本人への返事　' + reply.trim()
      : '最初に受けた人が、本人の締切に間に合うように、返事をする担当と連絡日を決めます。',
    '間に合わないときは、先にできることを本人と相談します。職場への連絡は本人が望む範囲で。訪問後は、必要な変更を職場で使えたかを確かめます。',
  ].join('\n\n');
  return (
    <EmploymentTaskPage
      kind="support"
      lead="訪問に出る人の予定が空いていても、その人が窓口の唯一の当番なら、一つの勤務を二度使うことになります。"
      heading="機関内の打合せメモ"
      note={note}
      tip={
        <p>
          このメモは機関内用です。本人には決まったこと、未定の点、別の方法と次の連絡日を返します。支援が間に合わなかった場合は、本人が辞退したと記録しません。
        </p>
      }
    >
      <label>
        訪問が必要な日時
        <input
          value={when}
          onChange={(e) => setWhen(e.target.value)}
          placeholder="例　水曜の午前、面接の前に"
        />
      </label>
      {checks.map(([label, hint], i) => (
        <label key={label}>
          {label}
          <small>{hint}</small>
          <select
            value={values[i]}
            onChange={(e) => set(values.map((v, j) => (i === j ? Number(e.target.value) : v)))}
          >
            {labels.slice(0, i === 1 ? 4 : 3).map((name, k) => (
              <option value={k} key={k}>
                {name}
              </option>
            ))}
          </select>
        </label>
      ))}
      <label>
        誰がいつまでに何を返すか
        <textarea
          value={reply}
          onChange={(e) => setReply(e.target.value)}
          placeholder="例　受付担当が金曜の締切前、木曜の昼に手配の状況と別案を伝える。"
        />
      </label>
    </EmploymentTaskPage>
  );
}
