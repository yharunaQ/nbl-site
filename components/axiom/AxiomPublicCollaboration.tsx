import { useEffect, useState } from 'react';
import Link from 'next/link';

const email = 'info@nextbeinglab.org';
const mailto = `mailto:${email}?subject=${encodeURIComponent('NBL資料の訂正・別案')}`;
const repository = 'https://github.com/yharunaQ/nbl-site';
const publicProposalTitle = '[NBL提案] ';
const publicProposalTemplate = [
  '### 資料名・版・該当箇所',
  '',
  '### 訂正や別案',
  '',
  '### 理由・出典・条件（分かる範囲で）',
  '',
  '公開できる内容を記入してください。個人を特定できる情報や勤務先の内部資料は、ここに掲載しないでください。',
  '',
  '[NBL資料の訂正・別案](https://nextbeinglab.org/public-collaboration#updates)',
].join('\n');
const newIssue = `${repository}/issues/new?title=${encodeURIComponent(publicProposalTitle)}&body=${encodeURIComponent(publicProposalTemplate)}`;
const proposalIssues = `${repository}/issues?q=${encodeURIComponent('is:issue in:title "[NBL提案]"')}`;

export default function AxiomPublicCollaboration({ basePath = '' }: { basePath?: string }) {
  const [target, setTarget] = useState('');
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('material') === 'work-choice-forum') {
      setTarget('創作フォーラム「障害者雇用と福祉の改革で、働く選択は広がるか」　共同宣言');
    }
  }, []);
  const [proposal, setProposal] = useState('');
  const [basis, setBasis] = useState('');
  const [status, setStatus] = useState('');
  const draft = [
    `資料名・版・該当箇所：${target.trim()}`,
    `訂正や別案：${proposal.trim()}`,
    ...(basis.trim() ? [`理由・出典・条件：${basis.trim()}`] : []),
  ].join('\n\n');

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setStatus('控えをコピーしました。必要な箇所をメールに貼り付けられます。');
    } catch {
      setStatus('下の控えの本文を選択してコピーできます。');
    }
  }

  function downloadDraft() {
    const url = URL.createObjectURL(new Blob([draft], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'nbl-proposal.txt';
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus('控えをテキスト形式で書き出しました。');
  }

  const fieldClass = 'mt-2 block w-full rounded-lg border border-slate-400 bg-white px-3 py-2 text-base text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800';
  const actionClass = 'inline-flex min-h-11 items-center rounded-lg border border-teal-800 px-4 py-2 font-semibold text-teal-950 hover:bg-teal-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800';
  const linkClass = 'font-semibold text-teal-900 underline decoration-teal-600 underline-offset-4 hover:text-teal-700';

  return (
    <div className="bg-[#faf9f4] text-slate-950">
      <main className="mx-auto max-w-3xl px-5 py-8 sm:px-8 sm:py-12">
        <Link href={basePath || '/'} className={linkClass}>NBLの表紙へ</Link>
        <header className="border-b border-slate-300 pb-7 pt-8">
          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl">資料の訂正・別案</h1>
          <p className="mt-4 text-lg leading-8">
            出典と説明が合わない、作品の描き方に違和感がある、政策案に別の選択肢がある。気づいた箇所を編集部に知らせることができます。
          </p>
          <a className={`${linkClass} mt-3 inline-block`} href="#updates">改訂の例を見る</a>
        </header>

        <section id="proposal" aria-labelledby="proposal-title" className="scroll-mt-32 py-7 sm:py-9">
          <h2 id="proposal-title" className="text-2xl font-bold">編集部に伝える</h2>
          <p className="mt-3 leading-7">
            資料のURLか名前と、気になった箇所をお書きください。疑問だけでもお寄せいただけます。ほかの読み方や参考になる資料があれば、一緒にお知らせください。
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
            <a href={mailto} className="inline-flex min-h-11 items-center rounded-lg bg-teal-900 px-4 py-2 font-semibold text-white hover:bg-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800">編集部宛てのメールを開く</a>
            <span className="text-sm">{email}</span>
          </div>

          <details className="mt-6 rounded-lg border border-slate-300 bg-white px-4 py-3 sm:px-5">
            <summary className="cursor-pointer font-semibold text-teal-950">下書きを手元にまとめる</summary>
            <p className="mt-3 text-sm leading-6" id="proposal-help">
              入力中の下書きはこの画面にあり、ページを離れると消えます。必要な箇所をコピーして、共有する内容をご自身で選んでください。個人を特定できる情報や内部資料は手元に置き、条件だけを書けます。
            </p>
            <div className="mt-4 space-y-4">
              <label className="block font-semibold">資料名・版・該当箇所
                <input className={fieldClass} value={target} onChange={(event) => setTarget(event.target.value)} placeholder="記事のURL、見出しなど" />
              </label>
              <label className="block font-semibold">訂正や別案
                <textarea className={fieldClass} rows={3} value={proposal} onChange={(event) => setProposal(event.target.value)} aria-describedby="proposal-help" />
              </label>
              <label className="block font-semibold">理由・出典・条件（分かる範囲で）
                <textarea className={fieldClass} rows={3} value={basis} onChange={(event) => setBasis(event.target.value)} />
              </label>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <button type="button" className={actionClass} onClick={copyDraft}>控えをコピー</button>
              <button type="button" className={actionClass} onClick={downloadDraft}>テキストで保存</button>
            </div>
            <p role="status" className="mt-2 text-sm text-teal-950">{status}</p>
            <label className="mt-3 block text-sm font-semibold">控えの本文
              <textarea readOnly className={fieldClass} value={draft} rows={5} />
            </label>
          </details>

          <details id="discussion" className="mt-4 scroll-mt-32 rounded-lg border border-slate-300 px-4 py-3 sm:px-5">
            <summary className="cursor-pointer font-semibold text-teal-950">GitHubに公開で書く場合</summary>
            <p className="mt-3 text-sm leading-6">
              投稿にはGitHubアカウントが必要です。本文とアカウント名は誰でも読めます。空欄のひな形が開くので、公開する内容を選んで記入してください。
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a href={newIssue} className={linkClass}>GitHubで公開提案を書く</a></li>
              <li><a href={proposalIssues} className={linkClass}>GitHubの提案一覧を見る</a></li>
            </ul>
          </details>
        </section>

        <section id="updates" aria-labelledby="updates-title" className="scroll-mt-32 border-t border-slate-300 pt-7 sm:pt-9">
          <h2 id="updates-title" className="text-2xl font-bold">改訂の例</h2>
          <p className="mt-3 leading-7">
            編集部で該当箇所と出典を確認します。ご連絡の内容を記事で紹介する場合は、掲載する内容と名前の表記を事前に相談します。
          </p>
          <article className="mt-5 border-l-4 border-teal-800 pl-4">
            <h3 className="font-bold">2026年11月25日　校正の仕事をめぐる三つの道具</h3>
            <p className="my-2 leading-7">帰りの介助が決まらないとき、返事を待つほかに、募集が始まれば希望の勤務のまま応募する選択も書き加えました。職場と支援機関には、未確定の条件と次の返答日を示す仕事が残ります。</p>
            <Link className={linkClass} href={`${basePath}/case-readings#proofreading-example`}>改訂した相談事例を読む</Link>
          </article>
        </section>
      </main>
    </div>
  );
}
