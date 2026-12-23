import { useEffect, useId, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { ownDecisionNoteHref, useOwnConsultationReply } from './consultationReturn';
import { AxiomNextSiteLink as Link } from './AxiomNextSiteLinks';
import decisionStyles from './FlagshipDecisionNote.module.css';

export { ownDecisionNoteHref } from './consultationReturn';

const decisionNoteEdition = 'NBL 持ち帰りメモ 2026-12-22';

const forms = {
  case: {
    title: '自分の選択を考えるメモ',
    introduction: '今の役割を守る、別の仕事を知る、いまは休む。自分が望む案を比べられます。相談相手に見せる欄は自分で選べます。',
    fields: [
      ['残したい仕事・生活', 'やってみたい仕事、続けたい役割、守りたい時間。今のやり方で助かっていることも書けます。'],
      ['今ある案と気になること', '誰からどんな案が出たか。受けると何が変わり、何が残るか。'],
      ['私から出したい別案', '仕事の内容・量・時間を一つ変えるとしたら。誰に何を頼めるか。'],
      ['断る・保留する条件', '決める前に聞きたいこと、困ったときの合図、元に戻す条件。'],
      ['話す相手と範囲', '自分が選んだ相手に、仕事の条件のうち何を伝えるか。'],
      ['次に選び直す日', '決める期限と、考える時間を残すために返事がほしい日。試した後に見直す日も書けます。'],
      ['返事を受けて、今どうしたいか', '自分から見送ったこと、返事を待つうちに選べなくなったこと。別の案に進んでも、元の希望を残せます。'],
      ['試して分かったこと・考え直したいこと', '選んだ仕事や支援を試せたか。やって初めて気づいた強みや困りごと、次も残したい条件。まだ試せていない理由もここに残せます。'],
    ],
  },
  work: {
    title: '現場会議に持ち込む仕事設計メモ',
    introduction: '工程や職場で見直したい条件から書き始め、現行と変更案を並べます。本人の希望と、管理者が手配する時間を確認してください。',
    fields: [
      ['現在の工程・量・困りごと', '求人の有無、既存業務の担当、時間帯、件数や締切。仕事を新たに組めそうな工程はどこか。'],
      ['提案する工程と仕事量', '残す工程、減らす・移す工程。誰が相談に加わり、誰が最後に決めるか。本人の別案と違う場合はその理由も。'],
      ['勤務・交代・育成の手配', '指導や応援を勤務に入れる時間と、外す仕事。同じ人を同時に二つの持ち場に入れていないか。交代する人の休憩と代行。'],
      ['役割・評価・対価', '手順を改善して作業が減ったとき、その貢献をどう評価するか。次の役割を断っても、等級や賃金を誰がどの基準で決めるか。'],
      ['試行の決裁と見直し', '本人が選べる試行期間、品質と負担を見る日、止める条件、元に戻す手順。'],
      ['本人へ返す勤務案と未決の条件', '確認できた条件と、ほかの人の返答を待つ条件を分けます。本人が引き続き決められることは何か。いつ誰が返し、別案を誰が引き取るか。'],
    ],
  },
  support: {
    title: '機関・地域の会議に持ち込む体制改善メモ',
    introduction: '現場でできた支援と、担当が替わると途切れる支援を比べ、チームが日々の業務として引き受ける条件を整理できます。',
    fields: [
      ['届けたい支援と期限', '決めるために返事が要る時刻と、実際に支援が要る時刻。誰のどんな選択が返事待ちか。'],
      ['有償の勤務と代行', '実際に動ける人の技能、指導者の勤務、移動時間。同じ人を別の訪問にも数えていないか。応援を出す側で止まる仕事は何か。'],
      ['費用と支払の分担', '訪問・調整・育成と、直接提供する支援を別々に見積もる。有償時間×単価、移動、代替要員と承認者。'],
      ['機関間の受渡しと本人への返答', '本人が考える時間と、機関の返事待ちを分ける。応募の期限までに誰が何を返すか。共有は本人が選んだ範囲で。'],
      ['未決・不承認時の代案', '明日の支援を誰が手配し、費用をいつ決めるか。本人が異議を伝えたり、別の方法を選んだりしても、必要な支援を続ける方法。'],
      ['次の担当者でも支援を届けられる条件', '習得が必要な技能、同行や引継ぎを勤務に入れる人。次の担当で実際に支援が届いたか、誰の経験から確かめるか。'],
    ],
  },
} as const;

type NoteKind = keyof typeof forms;

const otherForm = {
  title: '周囲の立場から返すメモ',
  introduction: '自分が引き受けられることと、本人に聞きたいことを分けましょう。あなたが引き受けられないことと、本人が希望しないことは別々に書けます。',
  fields: [
    ['私の立場と、私ができること', '家族、同僚、相談を受けた人など。引き受けられる曜日や時間、続けたいこと。名前は要りません。'],
    ['私が引き受けられないこと・保留すること', '休憩がなくなる、毎回は送迎できないなど。自分の都合や限界を書けます。'],
    ['本人にまだ確かめていないこと', '本人の希望を推測で埋めず、聞く時期や方法も本人と相談します。'],
    ['本人が伝えてよいとした内容と相手', '自分が伝えてよいことも別に確認。了解がなければ、本人の事情は伝えません。'],
    ['代わりの方法と返す日', '誰に何を頼めるか。勤務や費用を決められる人は誰か。返答が間に合わない時の別案。'],
    ['試せたことと見直す日', '本人と協力する人それぞれが続けたいか。負担が移った時は何を変えるか。'],
  ],
} as const;
const otherStarts = [['自分の立場から書く', 0], ['まだ聞いていないことを書く', 2]] as const;

type Props = {
  startAsOther?: boolean;
  kind: NoteKind;
  // null until the URL is known. An empty string uses the original standalone draft.
  originatingReading?: string | null;
} & ({
  own?: false;
  contextId: string;
  contextTitle: string;
  question: string;
  sourceHref: string;
  replyHint?: string;
  references?: readonly { label: string; href: string }[];
  publicContext?: readonly string[];
  exercise?: string;
} | {
  own: true;
  consultationReply?: boolean;
  contextId?: never;
  contextTitle?: never;
  question?: never;
  sourceHref?: never;
  replyHint?: never;
  references?: never;
  publicContext?: never;
  exercise?: never;
});

const ownLabels: Record<NoteKind, string> = {
  case: '自分の相談メモを書く',
  work: '自分の職場の仕事案を書く',
  support: '自分たちの改善メモを書く',
};

const writingStarts = {
  case: [['相談の前に希望を書く', 0], ['返事を聞いて選び直す', 6]],
  work: [['仕事の変更案を書く', 1], ['本人に返せる勤務案を書く', 5]],
  support: [['支援が必要な日を書く', 0], ['担当と返答期限を書く', 3]],
} as const;

const ownReplyCopy = {
  work: {
    title: '本人に返す仕事・勤務の案',
    instructions: '「相談できます」の先に、誰が何を決められるかを書きます。交代する人の時間と、未決の条件に誰がいつ答えるかも伝えます。',
  },
  support: {
    title: '本人に返す支援の案',
    instructions: '引き受けられる担当と日時、未決の費用、誰がいつ返事をするかを伝えます。その間に本人が選べることは何でしょう。',
  },
};

function revealOwnNote(detail: HTMLDetailsElement) {
  detail.open = true;
  detail.querySelector('summary')?.focus({ preventScroll: true });
}

export function OwnDecisionNoteLink({ className, kind }: { className?: string; kind: NoteKind }) {
  function open(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const detail = document.querySelector<HTMLDetailsElement>(ownDecisionNoteHref);
    if (detail) revealOwnNote(detail);
  }
  return <a className={className} href={ownDecisionNoteHref} onClick={open}>{ownLabels[kind]}</a>;
}

export function OwnDecisionNote({ kind, children }: {
  kind: NoteKind;
  children: ReactNode | ((consultationReply: boolean) => ReactNode);
}) {
  const detail = useRef<HTMLDetailsElement>(null);
  const [opened, setOpened] = useState(false);
  const replyFromLocation = useOwnConsultationReply();
  const consultationReply = replyFromLocation === true && kind !== 'case';
  useEffect(() => {
    function followFragment() {
      if (window.location.hash !== ownDecisionNoteHref || !detail.current) return;
      revealOwnNote(detail.current);
      setOpened(true);
      detail.current.scrollIntoView?.({ block: 'start' });
    }
    followFragment();
    window.addEventListener('hashchange', followFragment);
    return () => window.removeEventListener('hashchange', followFragment);
  }, []);

  return (
    <details id={ownDecisionNoteHref.slice(1)} ref={detail} className={decisionStyles.ownNote}
      onToggle={(event) => {
        if (event.currentTarget.open) setOpened(true);
        else if (opened) document.querySelector<HTMLAnchorElement>(`a[href="${ownDecisionNoteHref}"]`)?.focus();
      }}>
      <summary>自分の状況の記入欄を閉じる</summary>
      {opened && (kind === 'case' || replyFromLocation !== null) && <>
        <FlagshipDecisionNote kind={kind} own consultationReply={consultationReply}
          originatingReading={consultationReply ? 'own-situation' : undefined} />
        <nav className={decisionStyles.ownLinks} aria-label={consultationReply ? '返事を持ち帰る' : '自分の状況を別の道具で考える'}>
          {consultationReply && <Link href={`/preview/axiom-next-nbl-v2/case-readings${ownDecisionNoteHref}`}>
            元の相談メモに戻って、返事をもとに選び直す →
          </Link>}
          {typeof children === 'function' ? children(consultationReply) : children}
        </nav>
      </>}
    </details>
  );
}

export default function FlagshipDecisionNote(props: Props) {
  const key = JSON.stringify([props.kind, props.own, props.contextId, props.originatingReading]);
  return props.kind === 'case' ? <ChooseWriter key={key} {...props} /> : <DecisionNote key={key} {...props} />;
}

function ChooseWriter(props: Props) {
  const [other, setOther] = useState(Boolean(props.startAsOther));
  const [switched, setSwitched] = useState(false);
  return <>
    <fieldset className={decisionStyles.writer}>
      <legend>どの立場で書きますか</legend>
      {[false, true].map(side => <button type="button" key={String(side)}
        aria-pressed={other === side}
        onClick={() => { if (other !== side) { setOther(side); setSwitched(true); } }}>
        {side ? '周囲の立場から' : '自分の働き方について'}
      </button>)}
      <p>下書きは立場ごとに分かれます。切り替えたら、渡す欄を選び直してください。</p>
    </fieldset>
    {[false, true].map(side => (other === side || switched) &&
      <div key={String(side)} hidden={other !== side}>
        <DecisionNote {...props} other={side} inactive={other !== side} />
      </div>)}
  </>;
}

function DecisionNote(props: Props & { other?: boolean; inactive?: boolean }) {
  const { kind, own, contextId, contextTitle, question, sourceHref, replyHint, originatingReading, references = [], publicContext = [], exercise } = props;
  const form = props.other ? otherForm : forms[kind];
  const writer = kind === 'case' ? (props.other ? '周囲の人（本人の意向は別に確認）' : '自分の働き方を考える本人') :
    kind === 'work' ? '職場の立場からの案' : '支援機関の立場からの案';
  const reply = own && props.consultationReply && kind !== 'case' ? ownReplyCopy[kind] : undefined;
  const title = reply?.title ?? form.title;
  const fields = form.fields.map(([label, hint]) => [label,
    replyHint && (label === '本人へ返す勤務案と未決の条件' || label === '機関間の受渡しと本人への返答') ? `${hint} ${replyHint}` : hint,
  ] as const);
  const id = useId();
  const paper = useRef<HTMLDetailsElement>(null);
  function goToPaper() {
    if (!paper.current) return;
    paper.current.open = true;
    paper.current.querySelector('summary')?.focus();
  }
  const standaloneKey = `nbl:next-site:decision-note:v1:${kind}:${own ? 'own-situation' : contextId}`;
  const storageKey = (originatingReading ? standaloneKey + ':reading:' + originatingReading : standaloneKey) + (props.other ? ':other' : '');
  const [dirty, setDirty] = useState(false);
  const [exportMessage, setExportMessage] = useState('');
  useEffect(() => {
    if (props.inactive) { setShared([]); setExportMessage(''); }
  }, [props.inactive]);
  const [values, setValues] = useState<string[]>([]);
  const [shared, setShared] = useState<boolean[]>([]);
  const [origin, setOrigin] = useState('');
  const [ready, setReady] = useState(false);
  const [stored, setStored] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (originatingReading === null) return;
    setOrigin(window.location.origin);
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const saved: { values?: unknown } | null = JSON.parse(raw);
        if (!saved || !Array.isArray(saved.values)) {
          throw new Error('Invalid saved draft');
        }
        setValues(saved.values.slice(0, form.fields.length).map((value) =>
          typeof value === 'string' ? value.slice(0, 3000) : '',
        ));
        // Disclosure is chosen again on reopening, including on a shared device.
        setStored(true);
        setMessage('このブラウザに保存した下書きを開きました。');
      }
    } catch {
      setMessage('保存を読み込めませんでした。入力とファイルの書き出しは使えます。');
    }
    setReady(true);
  }, [storageKey, form.fields.length, originatingReading]);

  const selected = form.fields.flatMap(([label], index) =>
    shared[index] && values[index]?.trim() ? [[label, values[index].trim()]] : [],
  );
  const referenceText = [
    title,
    decisionNoteEdition,
    '書き手　' + writer,
    ...(own ? [] : [`参照した題材　${contextTitle}`, `題材で確かめること\n${question}`]),
    ...references.map(({ label, href }) => `${label} ${href.startsWith('/') ? origin + href : href}`),
  ].join('\n\n');
  const shareText = selected.length ? [
    referenceText,
    ...selected.map(([label, value]) => `${label}\n${value}`),
  ].join('\n\n') : '';
  const transferText = exercise ? `自分の場で考えること\n${exercise}` : '';
  const blankText = [referenceText, transferText, ...fields.map(([label, hint]) => `${label}\n${hint}\n\n____________________________________`)].filter(Boolean).join('\n\n');
  const aiPrompt = [
    referenceText,
    ...publicContext,
    transferText,
    own ? '私が何を考えたいか、分かっていることとまだ確かめることを質問してください。次の記入欄は必要なものから使い、私の説明にない事情は仮定せず、今のやり方を続ける案、変更する案、保留する案を比べてください。本人が選ぶことと、職場や支援機関が勤務・費用として決めることを分けてください。' :
      'この題材の観察・不明点・提案を分けてください。記入欄に沿って、別の案、今は決めない案、判断が変わる条件を検討してください。本人が選ぶことと、職場や支援機関が勤務・費用として決めることを分けてください。',
    exercise ? '別の地域や職場で使う場合、何が同じで何が違うかを確認してください。NBLの文例よりよい案があれば、どの事実を根拠に、誰が何を変えるかも示してください。' : '',
    fields.map(([label, hint]) => `${label}　${hint}`).join('\n'),
  ].filter(Boolean).join('\n\n');

  function update(index: number, value: string) {
    setValues((previous) => Object.assign([...previous], { [index]: value }));
    toggleShare(index, false);
    setDirty(true);
    setMessage(stored ? '未保存の変更があります。' : '');
  }

  function toggleShare(index: number, checked: boolean) {
    setExportMessage('');
    setShared((previous) => Object.assign([...previous], { [index]: checked }));
  }

  function saveHere() {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify({ values }));
      setStored(true);
      setDirty(false);
      setMessage(own ? 'このブラウザに保存しました。このメモを開くと再開できます。' : 'このブラウザに保存しました。この題材を開くと再開できます。');
    } catch {
      setMessage('このブラウザに保存できませんでした。残したい項目を選び、ファイルに保存できます。');
    }
  }

  function removeSaved() {
    try {
      window.localStorage.removeItem(storageKey);
      setStored(false);
      setMessage('このメモの端末内保存を削除しました。画面上の入力は開いている間使えます。');
    } catch {
      setMessage('保存を削除できませんでした。ブラウザのサイトデータを確認してください。');
    }
  }

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setMessage('テキストをコピーしました。');
    } catch {
      setMessage('自動でコピーできませんでした。下のテキスト欄から選んでコピーできます。');
    }
  }

  function print(text: string) {
    const frame = document.createElement('iframe');
    frame.title = '持ち帰り用の印刷';
    frame.className = decisionStyles.printFrame;
    const host = document.body;
    host.appendChild(frame);
    const printWindow = frame.contentWindow;
    if (!printWindow) {
      frame.remove();
      setMessage('印刷を開けませんでした。テキストを保存して印刷できます。');
      return;
    }
    const printDocument = printWindow.document;
    printDocument.documentElement.lang = 'ja';
    printDocument.title = title;
    const page = printDocument.createElement('div');
    page.style.cssText = 'white-space: pre-wrap; overflow-wrap: anywhere; font: 11pt/1.5 sans-serif; margin: 1cm';
    page.textContent = text;
    printDocument.body.appendChild(page);
    printWindow.addEventListener('afterprint', () => frame.remove(), { once: true });
    printWindow.focus();
    printWindow.print();
  }

  function download(text: string) {
    const url = URL.createObjectURL(new Blob([text + '\n'], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `nbl-${kind}-memo.txt`;
    link.click();
    if (text === shareText) setExportMessage('渡す' + selected.length + '項目のファイルを作りました。');
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function readSource(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const section = document.getElementById(event.currentTarget.hash.slice(1));
    if (!section) return;
    event.preventDefault();
    const heading = section.querySelector<HTMLElement>('h2, h3');
    if (heading) {
      if (!heading.hasAttribute('tabindex')) heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
    section.scrollIntoView({ block: 'start' });
  }

  return (
    <section className={decisionStyles.note} aria-labelledby={id}>
      <h3 id={id}>{title}</h3>
      {own && ready && <p className={decisionStyles.help}>{stored ? 'このブラウザに保存したメモ' : '新しいメモ'}</p>}
      <p>{reply?.instructions ?? form.introduction}</p>
      {props.other && contextId === 'family-life-burden' && <p>たとえば「火曜は送迎できません」。家族が送迎を断っても、本人が仕事を断ったことにはなりません。</p>}
      {own && kind === 'case' && !props.other && <p>
        相談相手に渡す項目を選び、紙やファイルで渡せます。職場から仕事や勤務の案を、支援機関から引き受けられる日時や担当を聞きます。
        返事が届いたら、内容を確かめて「返事を受けて、今どうしたいか」に自分で書き、別案と比べます。
      </p>}
      {own && kind === 'support' && !reply && <p>来週の訪問なら、代行者が外せる仕事と移動時間を確認します。誰も行けない時は、いつまでに誰が本人に別案を返しますか。</p>}
      {reply && <p>{kind === 'work'
        ? '返事をする前に、どの仕事を誰が決めるか確かめてください。新しい役割を断った場合も、これまでの貢献を誰がいつ評価し、処遇について答えますか。'
        : '本人が考えるために保留したことと、支援側の返事待ちを分けてください。必要な日に間に合わないときは、誰がいつまでに別案を返せますか。'}</p>}
      {reply && <p>本人に返す項目を選び、内容を確かめて紙やファイルで渡してください。本人が返事を受け取り、自分の希望と比べます。</p>}
      {originatingReading && !own && <p><strong>{replyHint}</strong></p>}
      {sourceHref && <p className={decisionStyles.context}><a href={sourceHref} onClick={readSource}>{contextTitle}</a></p>}
      {originatingReading && !own && <details className={decisionStyles.condition}>
        <summary>用紙に入る相談の条件と、誰が決めるかを確認する</summary>
        <p>{question}</p>
      </details>}
      {references.length > 0 && (
        <details className={decisionStyles.references}>
          <summary>参照した本文・版</summary>
          <p>{decisionNoteEdition}</p>
          <ul>{references.map(({ label, href }) => <li key={`${href}-${label}`}><a href={href}>{label}</a></li>)}</ul>
        </details>
      )}
      <p className={decisionStyles.help}>
        入力は送信されません。画面を移る前に、残したい内容をご自身で保存してください。共有する端末では、個人名や病状などの記入・ブラウザへの保存を避けてください。
      </p>
      <div className={decisionStyles.starts}>
        <p><strong>必要な欄だけ、一言から書けます。</strong></p>
        <div role="group" aria-label="メモの始め方">
          {(props.other ? otherStarts : writingStarts[kind]).map(([action, index]) => <button type="button" key={action}
            onClick={() => document.getElementById(`${id}-${index}`)?.focus()}>{action}</button>)}
          <button type="button" onClick={goToPaper}>空欄の用紙を使う</button>
        </div>
      </div>
      <div className={decisionStyles.fields}>
        {fields.map(([label, hint], index) => (
          <div key={label}>
            <label htmlFor={`${id}-${index}`}><strong>{label}</strong></label>
            <p id={`${id}-hint-${index}`}>{hint}</p>
            <textarea id={`${id}-${index}`} aria-describedby={`${id}-hint-${index}`} rows={2} maxLength={3000}
              value={values[index] ?? ''} onChange={(event) => update(index, event.currentTarget.value)} />
          </div>
        ))}
      </div>
      <div className={decisionStyles.actions}>
        <button className={decisionStyles.saveDraft} type="button" onClick={saveHere} disabled={!ready || !values.some((value) => value?.trim())}>このブラウザに下書きを保存</button>
        {stored && <button type="button" onClick={removeSaved}>端末内の下書きを削除</button>}
      </div>
      <details className={decisionStyles.share}>
        <summary>持ち帰る項目を選ぶ</summary>
        <p>書き手の立場が入ります。必要な項目を選び、下の本文を確認してください。{own ? '選んだ項目と用紙の表題が入ります。' : '選んだ項目と題材・問い・出典が入ります。'}一つの欄に共有したくない情報があれば、選ぶ前に内容を直してください。</p>
        <fieldset>
          <legend>ファイルに含める項目</legend>
          {fields.map(([label], index) => (
            <label key={label}>
              <input type="checkbox" disabled={!values[index]?.trim()}
                checked={Boolean(shared[index] && values[index]?.trim())}
                onChange={(event) => toggleShare(index, event.currentTarget.checked)} />
              {label}
            </label>
          ))}
        </fieldset>
        {shareText && <textarea aria-label="持ち帰り用テキスト" readOnly value={shareText} rows={7} />}
        <div className={decisionStyles.actions}>
          <button type="button" onClick={() => download(shareText)} disabled={!shareText}>選んだ内容を保存（txt）</button>
          <button type="button" onClick={() => copy(shareText)} disabled={!shareText}>選んだ内容をコピー</button>
          <button type="button" onClick={() => print(shareText)} disabled={!shareText}>選んだ内容を印刷</button>
        </div>
        <p className={decisionStyles.help} role="status">
          {exportMessage}
          {values.some(value => value?.trim()) && (stored && !dirty ? 'このブラウザにも下書きを保存済みです。' :
            '自分用の下書きは未保存です。ファイルに含めない欄は、移動すると失われます。')}
        </p>
      </details>
      <details className={decisionStyles.share} ref={paper}>
        <summary>紙で書く・自分のAIで考える</summary>
        <p>どちらにもあなたの入力は入りません。</p>
        <div className={decisionStyles.actions}>
          <button type="button" onClick={() => print(blankText)}>空欄の用紙を印刷</button>
          <button type="button" onClick={() => download(blankText)}>空欄の用紙を保存（txt）</button>
          <button type="button" onClick={() => copy(aiPrompt)}>自分のAIに渡す問いをコピー</button>
        </div>
        <textarea aria-label="自分のAIに渡す問い" readOnly value={aiPrompt} rows={5} />
      </details>
      <p className={decisionStyles.help} role="status">{message}</p>
    </section>
  );
}
