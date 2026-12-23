import { useState } from 'react';
import { flushSync } from 'react-dom';
import { TaskMemo } from './EmploymentTaskPage';
import { organizationChecks } from './organizationChecklistContent';
import s from './PracticeEntry.module.css';

// Each pair concerns one event. The full review has a different unit of observation.
export const teamTopics = {
  network: [
    '紹介した先で支援が始まったか',
    '紹介状を送った日ではなく、本人が希望した日に実際に使えたか。',
    '受入れが決まるまでの連絡役と、先方で代われる人を確認する。',
  ],
  choice: [
    '本人が選び直せたか',
    '進路の決定前に、別案や保留を伝えて、予定を変えられたか。',
    '違う希望を聞き取る時間と、計画を変更できる人を決める。',
  ],
  work: [
    '実際の仕事を試せたか',
    '本人の希望した工程を、必要な道具や支援を使って試せたか。',
    '現場を訪ねる勤務と、受入先で教える人の時間を照らす。',
  ],
  employer: [
    '職場に新しい役割を提案できたか',
    '本人がやりたい仕事と、職場が必要としている仕事を、採用や分担を決める人と話せたか。',
    '企業に相談する担当と、業務や賃金を決められる相手を確認する。',
  ],
  adjustment: [
    '職場で工夫を使えたか',
    '例えば、休憩室を案内した後、必要な時に持ち場を離れ、仕事に戻れたか。',
    '交代する人がその時間に外せる仕事と、引継ぎの方法を確かめる。',
  ],
  continuity: [
    '就職後も相談できたか',
    '就職後、担当や仕事が変わったときに、本人が望む相談が間に合ったか。',
    '引継ぎ先が応じられる日と、その日まで返事をする窓口を決める。',
  ],
  life: [
    '治療と暮らしを守れたか',
    '通院日と翌日を通して、相談した勤務や移動の方法を実際に使えたか。',
    '通院の予定が変わったとき、勤務や移動を誰が調整できるか確かめる。',
  ],
  learning: [
    '教わった方法を現場で使えたか',
    '研修に参加した職員が、本人と相談して必要な支援を実際の職場で試せたか。',
    '同行して助言できる人、移動の費用、振り返る時間を勤務に入れる。',
  ],
} as const;
type Topic = keyof typeof teamTopics;
const delivery = {
  reached: '必要な時に届いた',
  late: '必要だったが、届かなかった・遅れた',
  declined: '利用できる条件を知り、本人が希望しなかった',
  unknown: '届いたか、希望があったか不明',
};
const capacity = {
  covered: '交代できる人と勤務・費用を確認済み',
  sole: '勤務時間内にできるが、担当は一人だけ',
  personal: '特定の人の残業や持ち出しに頼る',
  shortage: '必要な人・時間・費用が足りない',
  unknown: '代われるかは未確認',
};
type Delivery = keyof typeof delivery;
type Capacity = keyof typeof capacity;

export function meetingPoint(d: Delivery, c?: Capacity) {
  if (d === 'declined')
    return '希望しなかった支援は手配しません。断っても相談を再開できる方法を残します。';
  if (d === 'unknown')
    return '不明のまま記録します。紹介日や受付件数から推測せず、本人が認めた範囲で、実際の開始日と希望を確かめます。';
  if (d === 'late') {
    const next = '窓口の担当が、本人の今の希望を聞き、別案と次の返事の日を相談します。';
    if (c === 'covered')
      return (
        next +
        '次回の人員がそろっていても、今回はどうだったでしょう。受付、承認、連絡、実際の開始を時刻順に並べます。'
      );
    if (c === 'sole')
      return (
        next + '担当の不在と遅れが重なったかを確かめ、代行に必要な権限と引継ぎの時間を決めます。'
      );
    if (c === 'personal')
      return next + '今回止まった時刻に、どんな勤務や立替えが必要だったかを確かめます。';
    if (c === 'shortage')
      return (
        next + '管理者が、必要な時間帯に不足した勤務と費用を分け、変更できる人に持ち込みます。'
      );
    return next + '勤務表と受入先に当たり、不足があったかを確かめます。';
  }
  if (c === 'covered')
    return '今の分担を残せそうです。次の交代時に本人の希望した時刻に届いたか、他の支援が遅れなかったかを確認します。';
  if (c === 'sole')
    return '今回は勤務内に届きました。次の休みまでに、誰がどこまで代行できるでしょう。必要な権限と引継ぎの時間を管理者が確保します。';
  if (c === 'personal')
    return '今回は届きました。勤務外の作業や個人が負担した費用を確認し、管理者が勤務に組み込む案と費用の出所を示します。';
  if (c === 'shortage')
    return '今回だけ使えた応援や費用を確認します。次回も引き受けると約束する前に、管理者が不足分を調整します。';
  return '今回届いたことは確認できました。次の勤務表で、同じ時刻に動ける人と、その人の元の持ち場を確認します。';
}
const blank = { fact: '', action: '', owner: '', due: '', revisit: '' };
const fields = [
  ['fact', '根拠にした事実', '紹介は月曜、支援開始は締切の翌日'],
  ['action', '次に確かめること・変えること', '受付当番に、先方の返答を確認する時間を取る'],
  ['owner', '担当する役割', '連携担当と勤務を決める人'],
  ['due', 'いつまでに', '次の木曜の打合せまで'],
  ['revisit', 'いつ、何を見直すか', '次の交代日に、返事と開始が間に合ったか'],
] as const;
type Draft = { d?: Delivery; c?: Capacity };
export default function TeamCheck() {
  const [id, setId] = useState<Topic>('network');
  const [emptyPrint, setEmptyPrint] = useState(false);
  function printBlank() {
    // Remove the completed note from the print tree before the browser snapshots it.
    flushSync(() => setEmptyPrint(true));
    try {
      window.print();
    } finally {
      setEmptyPrint(false);
    }
  }
  const [drafts, set] = useState<Partial<Record<Topic, Draft>>>({});
  const [notes, setNotes] = useState<Record<string, typeof blank>>({});
  const { d, c } = drafts[id] ?? {};
  const key = [id, d, c].join('/');
  const draft = notes[key] ?? blank;
  function update(patch: Partial<Draft>) {
    set((old) => ({ ...old, [id]: { ...old[id], ...patch } }));
  }
  const [title, example, prompt] = teamTopics[id];
  const finished = d === 'declined' || d === 'unknown' || (d && c);
  const note =
    d && finished
      ? [
          '支援チームの打合せ用　／　' + title,
          '今回　' + delivery[d],
          ...(d !== 'declined' && d !== 'unknown' && c ? ['次の交代　' + capacity[c]] : []),
          '',
          '話し合う案',
          meetingPoint(d, c),
          ...(d !== 'declined' && d !== 'unknown' && c !== 'covered' ? [prompt] : []),
          '',
          ...fields.map(([k, label]) => label + '　' + (draft[k].trim() || '＿＿＿＿＿＿＿＿')),
          '',
          '本人の意向と共有範囲を確かめる。本人への返事は、決まったことと未定のことを分けて伝える。',
        ].join('\n')
      : '';
  return (
    <main className={s.page + ' ' + s.team}>
      <header className={s.intro}>
        <p className={s.label}>支援者・機関チェックリスト</p>
        <h1>
          <span>担当が休んでも、</span>
          <span>支援は届く？</span>
        </h1>
        <p>
          チームで最近の一件を選びます。実務者は実際に起きたことを、管理者は次の勤務表を持ち寄ってください。
        </p>
      </header>
      <div className={s.compare}>
        <div>
          <label className={s.pick}>
            何を振り返りますか
            <select value={id} onChange={(e) => setId(e.target.value as Topic)}>
              {Object.entries(teamTopics).map(([key, value]) => (
                <option key={key} value={key}>
                  {value[0]}
                </option>
              ))}
            </select>
          </label>
          <fieldset>
            <legend>1　今回、本人に届いたか</legend>
            <p>{example}</p>
            <p className={s.help}>
              日時や費用が合わず諦めた場合は「必要だったが、届かなかった・遅れた」を選びます。
            </p>
            {Object.entries(delivery).map(([key, label]) => (
              <label key={key}>
                <input
                  type="radio"
                  name="delivery"
                  checked={d === key}
                  onChange={() => update({ d: key as Delivery, c: undefined })}
                />
                {label}
              </label>
            ))}
          </fieldset>
          {(d === 'reached' || d === 'late') && (
            <fieldset>
              <legend>2　次回、別の人でも担えるか</legend>
              <p>連携先が担う場合も含め、同じ時間帯に別の仕事と重なっていないか確かめます。</p>
              {Object.entries(capacity).map(([key, label]) => (
                <label key={key}>
                  <input
                    type="radio"
                    name="capacity"
                    checked={c === key}
                    onChange={() => update({ c: key as Capacity })}
                  />
                  {label}
                </label>
              ))}
            </fieldset>
          )}
          <small>
            記入した内容はテーマと回答の組合せごとに、この画面を開いている間だけ残ります。入力は送信されません。
          </small>
        </div>
        <div>
          {note ? (
            <>
              <div className={s.finding} role="status">
                <h2>会議で確かめること</h2>
                <p>{meetingPoint(d!, c)}</p>
                {c && c !== 'covered' && <p>{prompt}</p>}
              </div>
              <p className={s.help}>
                組織の改善に使う欄です。個人名や病状は書かず、空欄のまま印刷しても使えます。
              </p>
              {fields.map(([k, label, placeholder]) => (
                <label key={k} className={s.field}>
                  {label}
                  <input
                    maxLength={85}
                    value={draft[k]}
                    onChange={(e) => {
                      const value = e.target.value;
                      setNotes((old) => ({ ...old, [key]: { ...draft, [k]: value } }));
                    }}
                    placeholder={
                      id === 'network' && d === 'late' ? '例　' + placeholder : undefined
                    }
                  />
                </label>
              ))}
            </>
          ) : (
            <aside className={s.example}>
              <strong>たとえば　面接への同行</strong>
              <p>「水曜は、私が休みを振り替えて行きました」</p>
              <p>
                本人は面接に行けました。ところが、次の水曜も休みを替えないと行ける人がいません。
              </p>
              <p>この場合、次に相談するのは誰の勤務をどう組むかです。</p>
            </aside>
          )}
        </div>
      </div>
      <button type="button" className={s.blankButton} onClick={printBlank}>
        記入前の用紙を印刷する
      </button>
      {(!note || emptyPrint) && (
        <div className={s.paper + ' ' + s.blank}>
          <h2>支援者・機関チェックリスト</h2>
          <h2>{title}</h2>
          <p>個人名や病状を書かず、今回の実践と次回の体制を別々に確認します。</p>
          <h3>1　今回、本人に届いたか</h3>
          <p>{example}</p>
          {Object.values(delivery).map((label) => (
            <p key={label}>□　{label}</p>
          ))}
          <p>
            日時や費用が合わず諦めた場合は「届かなかった・遅れた」に含めます。本人が望まなければ手配せず、不明なときは推測で埋めません。
          </p>
          <h3>2　必要な支援なら、次回、別の人でも担えるか</h3>
          <p>{prompt}</p>
          {Object.values(capacity).map((label) => (
            <p key={label}>□　{label}</p>
          ))}
          <h3>3　チームで決めること</h3>
          {fields.map(([k, label]) => (
            <p className={s.rule} key={k}>
              {label}
            </p>
          ))}
          <p>本人が認めた範囲で確認し、決まったことと未定のことを分けて返します。　NBL</p>
        </div>
      )}
      {note && !emptyPrint && (
        <div className={s.paper}>
          <TaskMemo
            key={id + (d ?? '') + (c ?? '')}
            note={note}
            heading="支援者・機関チェックリスト　／　NBL"
            file="team-check"
          />
        </div>
      )}
      <nav className={s.links} aria-label="目的に合わせて調べる">
        <a href="/plan-support">一件の訪問を手配する →</a>
        <a href={'?theme=' + id + '&view=practice#support-workbench'}>
          「{organizationChecks.find((x) => x.id === id)?.short}」を詳しく点検する →
        </a>
        <a href="#support-overview">全8テーマを見渡す</a>
        <a href="#own-decision-note">自分たちの改善メモを書く</a>
        <a href="/policy-meeting">委託費を話し合う →</a>
      </nav>
      <p className={s.help}>
        NBLが会議用に編集した問いです。点数や職員の評価には使いません。
        <a href="#source-title">参考にした調査と編集範囲</a>
      </p>
    </main>
  );
}
