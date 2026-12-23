import { useEffect, useState } from 'react';
import { AxiomNextSiteLink as Link, useNextSiteHref } from './AxiomNextSiteLinks';
import {
  practiceWorkbooks,
  resolveWorkbookId,
  practiceWorkbookMarkdown,
  workbookHref,
  type WorkbookDrafts,
  type WorkbookId,
} from './practiceWorkbook';

export default function AxiomPracticeWorkbook() {
  const nextSiteHref = useNextSiteHref();
  const [active, setActive] = useState<WorkbookId>('book1');
  const [drafts, setDrafts] = useState<WorkbookDrafts>({});
  const [saved, setSaved] = useState('');
  const [shared, setShared] = useState<string[]>([]);
  // The normal print view never includes another meeting's draft.
  const shareText = shared.length ? practiceWorkbookMarkdown(drafts, active, shared) : '';
  function switchForm(id: WorkbookId) {
    setActive(id);
    setShared([]);
    setSaved('');
  }
  const book = practiceWorkbooks.find((item) => item.id === active)!;
  useEffect(() => {
    const read = () =>
      switchForm(resolveWorkbookId(new URLSearchParams(window.location.search).get('form')));
    read();
    window.addEventListener('popstate', read);
    return () => window.removeEventListener('popstate', read);
  }, []);
  function choose(id: WorkbookId) {
    switchForm(id);
    window.history.replaceState(window.history.state, '', nextSiteHref(workbookHref(id)));
  }
  function update(field: string, value: string) {
    setDrafts((previous) => ({ ...previous, [active]: { ...previous[active], [field]: value } }));
    setSaved('');
    setShared(previous => previous.filter(id => id !== field));
  }
  function save(text: string, all = false) {
    const url = URL.createObjectURL(
      new Blob([text], { type: 'text/markdown;charset=utf-8' }),
    );
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = all ? 'nbl-practice-workbook.md' : 'nbl-' + active + '-meeting.md';
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setSaved(all ? '自分用の四様式の保存操作を行いました。保存先を確認してください。' : '選んだ欄だけの保存操作を行いました。保存先を確認してください。');
  }
  return (
    <main className="workbook">
      <div className="screen">
        <header>
          <p className="eyebrow">NBL / 考えたことを、次の打合せへ</p>
          <h1>会議用ワークブック</h1>
          <p>
            相談や仕事の調整を記録する三つの様式と、機関の機能・勤務・費用を見直す一枚です。必要な欄だけ使えます。記入を支援や就業への条件にしません。
          </p>
          <p>
            すでに相談や職場のメモがあれば、本人が共有を選んだ部分を手元に。ここには会議で新たに決めることだけを書けます。人員や予算の会議には、個人の事情を移さず様式4へ。
          </p>
        </header>
        <nav aria-label="会議用様式を選ぶ">
          {practiceWorkbooks.map((item, index) => (
            <button
              type="button"
              key={item.id}
              aria-pressed={active === item.id}
              onClick={() => choose(item.id)}
            >
              <small>様式 {index + 1}</small>
              {item.title}
            </button>
          ))}
        </nav>
        <section id="workbook-form" aria-labelledby="workbook-title">
          <h2 id="workbook-title">{book.title}</h2>
          <p>{book.purpose}</p>
          <p id="workbook-privacy" className="notice">
            入力はこの画面内だけで扱い、送信・自動保存しません。様式を切り替えても下書きは残りますが、再読込・ページ移動で消えます。個人名や病状の詳細は書かず、共有範囲・保存先は本人と関係者が選んでください。
          </p>
          {book.fields.map((field) => (
            <div className="field" key={`${active}-${field.id}`}>
              <label htmlFor={`${active}-${field.id}`}>
                <strong>{field.label}</strong>
              </label>
              <span id={`${active}-${field.id}-hint`}>{field.hint}</span>
              <textarea
                id={`${active}-${field.id}`}
                aria-describedby={`${active}-${field.id}-hint workbook-privacy`}
                rows={3}
                maxLength={3000}
                value={drafts[active]?.[field.id] ?? ''}
                onChange={(event) => update(field.id, event.target.value)}
              />
            </div>
          ))}
          <details className="example">
            <summary>架空の記入例を別に読む（入力は変わりません）</summary>
            <p>学習用の架空例です。実在事例、成功実績、承認済みの実施案ではありません。</p>
            {book.fields.map((field) => (
              <div key={field.id}>
                <h3>{field.label}</h3>
                <p>{book.example[field.id]}</p>
              </div>
            ))}
          </details>
        </section>
        <section className="sharing" aria-labelledby="meeting-output">
          <h2 id="meeting-output">この会議に渡す欄を選ぶ</h2>
          <p>「{book.title}」のうち、相手に見せてよい欄だけを選びます。欄を直すとその選択を、様式を替えるとすべての選択を解除します。</p>
          {book.fields.map(field => (
            <label className="shareField" key={field.id}>
              <input type="checkbox" disabled={!drafts[active]?.[field.id]?.trim()}
                checked={shared.includes(field.id)} onChange={event => {
                  setSaved('');
                  setShared(event.currentTarget.checked ? [...shared, field.id] : shared.filter(key => key !== field.id));
                }} />
              {field.label}を含める
            </label>
          ))}
          {shareText && <pre aria-label="会議に渡す内容">{shareText}</pre>}
          <div className="actions">
            <button type="button" disabled={!shareText} onClick={() => save(shareText)}>選んだ欄を保存（md）</button>
            <button type="button" disabled={!shareText} onClick={() => window.print()}>選んだ欄を印刷</button>
          </div>
        </section>
        <section className="notice">
          <h3>自分用の控え</h3>
          <p>ほかの様式や、選ばなかった欄も含みます。架空例は含みません。</p>
          <button type="button" onClick={() => save(practiceWorkbookMarkdown(drafts), true)}>四様式の入力を保存（md）</button>
          <details><summary>四様式をまとめて印刷する場合</summary>
            <p>個別の相談内容も含む控えです。渡す相手がいる場合は上の欄を選んでください。</p>
            <button type="button" onClick={() => {
              const print = document.getElementById('workbook-print');
              if (!print) return;
              print.textContent = practiceWorkbookMarkdown(drafts);
              try { window.print(); } finally { print.textContent = shareText || '会議に渡す欄が選ばれていません。'; }
            }}>四様式の入力を印刷</button>
          </details>
        </section>
        <p role="status">{saved}</p>
        <p>
          結果が得られたら、
          <button className="textButton" type="button" onClick={() => choose('book3')}>
            結果と再判断へ進む
          </button>
          。本人の保留・変更と各担当の権限を残します。
        </p>
        <footer>
          <Link href="/preview/axiom-next-nbl-v2/case-readings">相談事例へ</Link>
          <Link href="/preview/axiom-next-nbl-v2/work-design-views-guide">仕事設計ガイドへ</Link>
          <Link href="/preview/axiom-next-nbl-v2/support-organization-checklist">
            実践・体制改善ツールへ
          </Link>
        </footer>
      </div>
      <section className="print" aria-hidden="true">
        <pre id="workbook-print">{shareText || '会議に渡す欄が選ばれていません。'}</pre>
      </section>
      <style jsx>{`
        .workbook {
          max-width: 960px;
          margin: 0 auto;
          padding: 36px 24px 64px;
          color: #19313a;
          font-family: inherit;
          line-height: 1.8;
        }
        .eyebrow {
          color: #3e6777;
          font-size: 14px;
        }
        h1 {
          font-size: 32px;
          line-height: 1.35;
        }
        h2 {
          font-size: 24px;
        }
        h3 {
          font-size: 16px;
        }
        nav {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
          margin: 26px 0;
        }
        button {
          font: inherit;
          cursor: pointer;
          border: 1px solid #b8ced4;
          border-radius: 8px;
          background: #f2f7f7;
          color: #19313a;
          padding: 12px 16px;
        }
        nav button {
          text-align: left;
        }
        nav small {
          display: block;
          color: #436877;
        }
        nav button[aria-pressed='true'] {
          border: 2px solid #286379;
          background: #e7f1f4;
        }
        section {
          scroll-margin-top: 24px;
        }
        .notice {
          padding: 16px;
          background: #f3f5ef;
          border-radius: 8px;
          font-size: 14px;
        }
        .field {
          display: block;
          margin: 24px 0;
        }
        .field strong,
        .field span {
          display: block;
        }
        .field span {
          font-size: 14px;
          color: #52656a;
          margin: 5px 0 10px;
        }
        textarea {
          width: 100%;
          box-sizing: border-box;
          border: 1px solid #9fb5bd;
          border-radius: 6px;
          padding: 12px;
          font: inherit;
          background: white;
          color: #19313a;
          resize: vertical;
        }
        textarea:focus,
        button:focus-visible {
          outline: 3px solid #65a1b7;
          outline-offset: 3px;
        }
        .example {
          padding: 18px;
          border: 1px solid #ccdadd;
          border-radius: 8px;
          background: #fafbf9;
        }
        summary {
          cursor: pointer;
          font-weight: 600;
        }
        .sharing { margin: 32px 0; }
        .sharing pre { white-space: pre-wrap; overflow-wrap: anywhere; background: #f3f5ef; padding: 16px; font: inherit; }
        .shareField { display: flex; gap: 12px; align-items: center; min-height: 44px; }
        .shareField input { width: 18px; height: 18px; flex-shrink: 0; }
        button:disabled { color: #53666b; background: #edf0f1; cursor: default; }
        .notice details { margin-top: 16px; }
        .actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-top: 28px;
        }
        .textButton {
          border: 0;
          padding: 0;
          text-decoration: underline;
          background: transparent;
        }
        footer {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
          margin-top: 32px;
        }
        .print {
          display: none;
        }
        @media (max-width: 540px) {
          .workbook {
            padding: 24px 16px;
          }
          nav {
            grid-template-columns: 1fr;
          }
          h1 {
            font-size: 27px;
          }
        }
        @media print {
          .screen {
            display: none;
          }
          .print {
            display: block;
          }
          .workbook {
            max-width: none;
            margin: 0;
            padding: 0;
          }
          .print pre {
            white-space: pre-wrap;
            overflow-wrap: anywhere;
            font: 12pt/1.6 sans-serif;
          }
        }
      `}</style>
    </main>
  );
}
