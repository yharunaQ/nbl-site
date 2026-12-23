import { useState } from 'react';
import EmploymentTaskPage from '@/components/axiom/EmploymentTaskPage';

const requests = [
  [
    '話を聞いてほしい',
    '今日は、まず話を聞いてください。次に何をするかは、まだ決めていません。職場への連絡は待ってください。',
  ],
  [
    '自分で応募・相談したい',
    '私から連絡します。代わりに職場へ連絡せず、確認しておくとよいことを一緒に整理してください。',
  ],
  [
    '私のことを伏せて条件だけ聞いてほしい',
    '下に書いた条件だけを職場に尋ねてください。私の名前や事情は伝えないでください。私が誰か分かるおそれがあれば、連絡の前にもう一度相談してください。',
  ],
  [
    'いったん止めたい',
    'いったん話を止めてください。職場への連絡はしないでください。再開したくなったときの相談先を教えてください。',
  ],
] as const;

export default function AskForWork() {
  const [choice, choose] = useState<number | null>(null);
  const [topics, setTopics] = useState(() => requests.map(() => ''));
  const index = choice ?? 0;
  const [dates, setDates] = useState(() => requests.map(() => ''));
  const date = dates[index];
  const contact = choice === 2;
  const subject = topics[index].trim();
  const note =
    choice === null
      ? ''
      : [
          contact
            ? subject
              ? requests[2][1]
              : '今は職場へ連絡しないでください。何を聞いてよいかは、これから相談します。'
            : requests[choice][1],
          subject && (contact ? '聞いてほしいこと　' : '相談したいこと　') + subject,
          date.trim() && 'お返事をいただきたい時期　' + date.trim(),
        ]
          .filter(Boolean)
          .join('\n\n');
  return (
    <EmploymentTaskPage
      kind="ask"
      lead="相談相手にどう動いてほしいですか。選ぶと文面が変わります。書き足したことは、選択肢ごとに別々に、この画面を開いている間だけ残ります。"
      heading="相談相手に見せる文"
      note={note}
      tip={
        <p>
          何を話してよいか迷うときは、選ぶだけでも使えます。相談相手に見せる前に、あなたが誰か分かる情報が含まれていないか確かめてください。
        </p>
      }
    >
      <fieldset>
        <legend>今、お願いしたいこと</legend>
        {requests.map(([label], i) => (
          <label key={label}>
            <input name="request" type="radio" checked={choice === i} onChange={() => choose(i)} />
            {label}
          </label>
        ))}
      </fieldset>
      {choice !== null && (
        <>
          <label>
            {contact ? '職場に聞いてよい条件だけ' : '相談相手に伝えたいこと（任意）'}
            <textarea
              value={topics[index]}
              onChange={(e) => setTopics(topics.map((v, i) => (i === index ? e.target.value : v)))}
              placeholder={
                contact
                  ? '例　電話を取らずに、予約の確認を担当できますか。'
                  : '例　注文を決める仕事は、これからも続けたいです。'
              }
            />
          </label>
          <label>
            返事が欲しい時期（任意）
            <input
              value={date}
              onChange={(e) => setDates(dates.map((v, i) => (i === index ? e.target.value : v)))}
              placeholder="例　金曜の応募締切の前日まで"
            />
          </label>
        </>
      )}
    </EmploymentTaskPage>
  );
}
