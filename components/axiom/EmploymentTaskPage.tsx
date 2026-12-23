import { useEffect, useState, type ReactNode } from 'react';
import PageSeo from '@/components/PageSeo';
import { AxiomNextSiteHeader, AxiomNextSiteFooter } from './AxiomNextSiteChrome';
import { AxiomNextSiteLinksProvider } from './AxiomNextSiteLinks';
import { employmentTasks, type EmploymentTask } from './employmentTasks';
import s from './EmploymentTaskPage.module.css';

type Props = {
  kind: EmploymentTask;
  lead: string;
  children: ReactNode;
  note: string;
  heading: string;
  tip?: ReactNode;
};
export function TaskMemo({ note, heading, file }: { note: string; heading: string; file: string }) {
  const [feedback, setFeedback] = useState('');
  useEffect(() => setFeedback(''), [note]);
  function save() {
    const url = URL.createObjectURL(new Blob([note + '\n'], { type: 'text/plain;charset=utf-8' }));
    const a = document.createElement('a');
    a.download = 'nbl-' + file + '.txt';
    a.href = url;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setFeedback('ファイルの保存を開始しました。');
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(note);
      setFeedback('文面をコピーしました。');
    } catch {
      setFeedback('コピーできませんでした。文面を選んでコピーするか、保存してください。');
    }
  }
  return (
    <section className={s.result} aria-labelledby="output-title">
      <h2 id="output-title">{heading}</h2>
      <div className={s.output} data-result="">
        {note || 'お願いしたいことを選ぶと、ここに文面が出ます。'}
      </div>
      {note && (
        <div className={s.screen}>
          <div className={s.buttons}>
            <button type="button" onClick={copy}>
              文面をコピー
            </button>
            <button type="button" onClick={save}>
              保存（txt）
            </button>
            <button type="button" onClick={() => window.print()}>
              印刷
            </button>
          </div>
          <small role="status">
            {feedback || '上の文面だけが対象です。渡す前に内容を確かめてください。'}
          </small>
        </div>
      )}
    </section>
  );
}

export default function EmploymentTaskPage({ kind, lead, children, note, heading, tip }: Props) {
  const task = employmentTasks[kind];
  return (
    <AxiomNextSiteLinksProvider mode="isolated_root">
      <PageSeo
        title={task.title + '｜Next Being Lab'}
        description={task.summary}
        path={task.href}
        noIndex
      />
      <div className={s.screen}>
        <AxiomNextSiteHeader currentPath={task.href} />
      </div>
      <main className={s.page} data-task={kind}>
        <div className={s.screen}>
          <a href="/employment">← 障害者雇用・就労支援</a>
          <h1>{task.title}</h1>
          <p className={s.lead}>{lead}</p>
        </div>
        <div className={s.grid}>
          <div className={s.screen}>
            <p className={s.notice}>名前や病名は不要です。入力は送信も自動保存もされません。</p>
            {children}
          </div>
          <div>
            <TaskMemo note={note} heading={heading} file={task.href.slice(1)} />
            <div className={s.screen}>{tip}</div>
          </div>
        </div>
        <nav className={s.screen} aria-label="詳しく調べる">
          <a href={task.reference}>{task.more} →</a>
          {kind === 'ask' && <a href="/case-readings#consultation-options">相談先を探す →</a>}
          {kind === 'support' && <a href="/policy-meeting">委託費を見直す会議の議案 →</a>}
        </nav>
      </main>
      <div className={s.screen}>
        <AxiomNextSiteFooter />
      </div>
    </AxiomNextSiteLinksProvider>
  );
}
