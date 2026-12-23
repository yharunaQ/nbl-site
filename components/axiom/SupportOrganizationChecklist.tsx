import { useEffect, useRef, useState } from 'react';
import { SceneLink } from './ReadingPaths';
import { CalendarDays, MessagesSquare } from 'lucide-react';
import { AxiomNextSiteLink as Link, useNextSiteHref, useNextSiteLinkMode } from './AxiomNextSiteLinks';
import {
  organizationChecks,
  organizationAnswerLabels,
  practiceAnswerLabels,
  organizationReviewText,
  supportResearch,
  supportModeLabels,
  supportAnswerLabel,
  supportResponseNextStep,
  supportPairObservation,
  supportHandoffLabels,
  supportHandoffRows,
  type SupportAnswers,
  supportToolHref,
  type SupportMode,
  type PracticeAnswer,
  type OrganizationAnswer,
} from './organizationChecklistContent';
import styles from './SupportOrganizationChecklist.module.css';
import { ownConsultationReplyHref, useConsultationReturn, withConsultationOrigin } from './consultationReturn';
import { AxiomNextSiteHeader, AxiomNextSiteFooter } from './AxiomNextSiteChrome';
import ResearchKnowledgeApplication from './ResearchKnowledgeApplication';
import { workbookHref } from './practiceWorkbook';
import ConsultationReply from './ConsultationReply';
import FlagshipDecisionNote, { OwnDecisionNote, OwnDecisionNoteLink, ownDecisionNoteHref } from './FlagshipDecisionNote';
import ProofreadingFlagshipExample from './ProofreadingFlagshipExample';

const base = '/preview/axiom-next-nbl-v2';
const emptyDraft = { owner: '', timing: '', note: '', continuity: '' };
const reviewKey = 'nbl:next-site:support-organization-review:v1';

function restoreReview(raw: string) {
  const review = JSON.parse(raw);
  if (!review || typeof review !== 'object') throw new Error('Invalid saved review');
  const answers: SupportAnswers = { practice: {}, organization: {} };
  const drafts: Record<string, typeof emptyDraft> = {};
  for (const item of organizationChecks) {
    const practice = review.answers?.practice?.[item.id];
    const organization = review.answers?.organization?.[item.id];
    if (typeof practice === 'string' && Object.prototype.hasOwnProperty.call(practiceAnswerLabels, practice)) {
      answers.practice[item.id] = practice as PracticeAnswer;
    }
    if (typeof organization === 'string' && Object.prototype.hasOwnProperty.call(organizationAnswerLabels, organization)) {
      answers.organization[item.id] = organization as OrganizationAnswer;
    }
    const draft = review.drafts?.[item.id];
    if (draft && typeof draft === 'object') {
      drafts[item.id] = {
        owner: typeof draft.owner === 'string' ? draft.owner.slice(0, 120) : '',
        timing: typeof draft.timing === 'string' ? draft.timing.slice(0, 120) : '',
        note: typeof draft.note === 'string' ? draft.note.slice(0, 1500) : '',
        continuity: typeof draft.continuity === 'string' ? draft.continuity.slice(0, 1500) : '',
      };
    }
  }
  const selected = organizationChecks.some((item) => item.id === review.selected) ? review.selected as string : '';
  const active = organizationChecks.find((item) => item.id === review.active)?.id;
  const mode = review.mode === 'practice' || review.mode === 'organization' ? review.mode as SupportMode : undefined;
  return { answers, drafts, selected, active, mode };
}
export default function SupportOrganizationChecklist() {
  const nextSiteHref = useNextSiteHref();
  const isolated = useNextSiteLinkMode() === 'isolated_root';
  const returnTo = useConsultationReturn();
  const [mode, setMode] = useState<SupportMode>('organization');
  const [active, setActive] = useState('work');
  const [answers, setAnswers] = useState<SupportAnswers>({ practice: {}, organization: {} });
  const [selected, setSelected] = useState('');
  const [drafts, setDrafts] = useState<Record<string, typeof emptyDraft>>({});
  const [saved, setSaved] = useState(false);
  const [reviewStored, setReviewStored] = useState(false);
  const [reviewMessage, setReviewMessage] = useState('');
  const titleRef = useRef<HTMLHeadingElement>(null);
  const current = organizationChecks.find((item) => item.id === active)!;
  const focus = organizationChecks.find((item) => item.id === selected);
  const draft = drafts[selected] ?? emptyDraft;
  const otherMode: SupportMode = mode === 'organization' ? 'practice' : 'organization';
  const index = organizationChecks.indexOf(current);
  const handoffRows = supportHandoffRows(current.handoff);
  useEffect(() => {
    let previousSearch: string | undefined;
    const readLocation = () => {
      // Hash-only movement within the worksheet must not reset an in-progress view.
      if (window.location.search === previousSearch) return;
      previousSearch = window.location.search;
      const params = new URLSearchParams(window.location.search);
      const theme = params.get('theme');
      setActive(organizationChecks.some((item) => item.id === theme) ? theme! : 'work');
      setMode(params.get('view') === 'practice' ? 'practice' : 'organization');
    };
    readLocation();
    window.addEventListener('popstate', readLocation);
    return () => window.removeEventListener('popstate', readLocation);
  }, []);
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(reviewKey);
      if (!raw) return;
      const review = restoreReview(raw);
      setAnswers(review.answers);
      setDrafts(review.drafts);
      setSelected(review.selected);
      const params = new URLSearchParams(window.location.search);
      if (!params.has('theme') && review.active) setActive(review.active);
      if (!params.has('view') && review.mode) setMode(review.mode);
      setReviewStored(true);
      setReviewMessage('このブラウザに保存した全体点検を開きました。');
    } catch {
      setReviewMessage('保存を読み込めませんでした。画面の入力と書き出しは使えます。');
    }
  }, []);

  function saveReview() {
    try {
      window.localStorage.setItem(reviewKey, JSON.stringify({ answers, drafts, selected, active, mode }));
      setReviewStored(true);
      setSaved(false);
      setReviewMessage('全テーマの回答と改善メモを、このブラウザに保存しました。');
    } catch {
      setReviewMessage('ブラウザに保存できませんでした。必要ならファイルに書き出せます。');
    }
  }

  function removeReview() {
    try {
      window.localStorage.removeItem(reviewKey);
      setReviewStored(false);
      setSaved(false);
      setReviewMessage('端末内の全体点検を削除しました。画面を閉じるまでは記入内容を使えます。');
    } catch {
      setReviewMessage('端末内の保存を削除できませんでした。ブラウザのサイトデータを確認してください。');
    }
  }

  function markReviewEdited() {
    setSaved(false);
    setReviewMessage(reviewStored ? '全体点検に未保存の変更があります。' : '');
  }

  function writeLocation(id: string, view: SupportMode) {
    const url = new URL(window.location.href);
    url.searchParams.set('theme', id);
    url.searchParams.set('view', view);
    window.history.replaceState(window.history.state, '', url);
  }
  function chooseTheme(id: string) {
    setActive(id);
    writeLocation(id, mode);
    requestAnimationFrame(() => {
      titleRef.current?.focus({ preventScroll: true });
      titleRef.current?.scrollIntoView?.({ block: 'start' });
    });
  }
  function chooseMode(view: SupportMode) {
    setMode(view);
    writeLocation(active, view);
  }
  function selectActiveForMeeting() {
    setSelected(active);
    markReviewEdited();
  }

  function updateDraft(field: keyof typeof emptyDraft, value: string) {
    setDrafts((previous) => ({ ...previous, [selected]: { ...emptyDraft, ...previous[selected], [field]: value } }));
    markReviewEdited();
  }
  function download(onlySelected: boolean) {
    const url = URL.createObjectURL(
      new Blob([organizationReviewText(answers, selected, draft.owner, draft.timing, draft.note, drafts, onlySelected)], {
        type: 'text/markdown;charset=utf-8',
      }),
    );
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = onlySelected ? 'nbl-support-' + selected + '.md' : 'nbl-support-practice-and-organization-review.md';
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setSaved(true);
  }
  function question(kind: SupportMode) {
    const check = current[kind];
    const labels = kind === 'practice' ? practiceAnswerLabels : organizationAnswerLabels;
    return (
      <div className={styles.check} key={`question-${active}-${kind}`}>
        <fieldset>
          <legend>{check.question}</legend>
          <p className={styles.small} id={`observe-${kind}`}>
            {check.observe}
          </p>
          <div className={styles.options}>
            {Object.entries(labels).map(([value, label]) => (
              <label key={value}>
                <input
                  type="radio"
                  name={`support-${kind}-${active}`}
                  value={value}
                  checked={answers[kind][active] === value}
                  aria-describedby={`observe-${kind}`}
                  onChange={() => {
                    setAnswers((previous) =>
                      kind === 'practice'
                        ? {
                            ...previous,
                            practice: { ...previous.practice, [active]: value as PracticeAnswer },
                          }
                        : {
                            ...previous,
                            organization: {
                              ...previous.organization,
                              [active]: value as OrganizationAnswer,
                            },
                          },
                    );
                    markReviewEdited();
                  }}
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        {answers[kind][active] ? (
          <p className={styles.response} role="status">
            {supportResponseNextStep(kind, answers[kind][active])}
          </p>
        ) : null}
        {answers[kind][active] ? (
          <button
            className={styles.textButton}
            onClick={() => {
              setAnswers((previous) => {
                const next = { ...previous[kind] };
                delete next[active];
                return { ...previous, [kind]: next };
              });
              markReviewEdited();
            }}
          >
            この回答を未回答に戻す
          </button>
        ) : null}
        <details className={styles.evidence}>
          <summary>この問いの研究上の参照箇所</summary>
          <p>
            研究が扱う支援・組織条件をもとに、NBLが実務用に編集した問いです。原文や原調査の回答尺度ではありません。
          </p>
          <ul>
            {check.sources.map((s) => (
              <li key={`${s.report}-${s.location}`}>
                <a href={supportResearch[s.report].url} target="_blank" rel="noreferrer">
                  {supportResearch[s.report].title}（PDF・別タブ）
                </a>
                <span> — {s.location}（報告書の印刷ページ）</span>
              </li>
            ))}
          </ul>
        </details>
      </div>
    );
  }
  return (
    <div className={styles.root}>
      <AxiomNextSiteHeader currentPath="/support-organization-checklist" />
      <main className={styles.main}>
        <section className={styles.intro} aria-labelledby="support-title">
          <p className={styles.eyebrow}>{isolated ? <a href="/support-organization-checklist">← 一件を振り返るチェックリスト</a> : "支援機関の管理者・支援実務者へ"}</p>
          <h1 id="support-title">
            就労支援の
            <br className={styles.mobileBreak} />
            実践・体制改善ツール
          </h1>
          <p className={styles.lead}>
            来週の訪問を引き受けた担当者が休んだら、誰が行けるでしょう。
            {isolated ? <Link className="underline" href="/plan-support">一件の訪問の勤務・代行・費用を確かめる →</Link> : '担当・代行・費用と返答日を、チームで考えます。'}
          </p>
          <div className={styles.entrances}>
            <a href="#support-workbench" onClick={() => chooseMode('organization')}>
              <strong><CalendarDays size={21} aria-hidden="true" />機関の体制から始める →</strong>
              <span>8テーマから、担当と代行の勤務や費用を点検する。</span>
            </a>
            <a href="#support-workbench" onClick={() => chooseMode('practice')}>
              <strong><MessagesSquare size={21} aria-hidden="true" />日々の支援から始める →</strong>
              <span>本人や職場に何が届き、何がまだ届いていないかを確かめる。</span>
            </a>
          </div>
          <nav className={styles.startLinks} aria-label="点検や改善の始め方">
            <a href="#support-overview">全8テーマを見渡す</a>
            <OwnDecisionNoteLink kind="support" />
          </nav>
        </section>

        <OwnDecisionNote kind="support">
          {(consultationReply) => consultationReply ? (
            <Link href={ownConsultationReplyHref(`${base}/work-design-views-guide`)}>職場からの返事も考える →</Link>
          ) : <>
            <Link href={`${base}/case-readings${ownDecisionNoteHref}`}>本人が希望や別案を整理する →</Link>
            <Link href={`${base}/work-design-views-guide${ownDecisionNoteHref}`}>職場が変えられる仕事や勤務の案を書く →</Link>
          </>}
        </OwnDecisionNote>

        <section
          id="support-workbench"
          tabIndex={-1}
          aria-labelledby="support-workbench-title"
          className={styles.workbench}
        >
          {returnTo && <ConsultationReply reading={returnTo} side="support" theme={current.id} />}
          <h2 id="support-workbench-title">今変えたいテーマを選ぶ</h2>
          <div className={styles.layout}>
            <nav className={styles.themes} aria-label="支援の8テーマ">
              {organizationChecks.map((item) => (
                <button
                  key={item.id}
                  onClick={() => chooseTheme(item.id)}
                  aria-current={active === item.id ? 'true' : undefined}
                >
                  <span>{item.short}</span>
                </button>
              ))}

            </nav>
            <article className={styles.area} aria-labelledby="support-theme-title">
              <h3 ref={titleRef} tabIndex={-1} id="support-theme-title">
                {current.title}
              </h3>
              <p>{current.opening}</p>
              <div className={styles.modeSwitch} role="group" aria-label="確認する視点">
                {(['organization', 'practice'] as const).map((kind) => (
                  <button key={kind} aria-pressed={mode === kind} onClick={() => chooseMode(kind)}>
                    {kind === 'organization' ? '機関の体制' : '支援の実践'}
                  </button>
                ))}
              </div>
              {question(mode)}
              <details className={styles.counterpart} key={`counterpart-${active}-${mode}`}>
                <summary>
                  {otherMode === 'practice'
                    ? '実際の支援はどうか、一緒に確かめる'
                    : 'それを支える体制も、一緒に確かめる'}
                </summary>
                {question(otherMode)}
              </details>
              <div className={styles.handoff}>
                <h4>本人が選び直すために確かめること</h4>
                <p>{current.handoff.person}</p>
                <details className={styles.evidence} key={active}>
                  <summary>この返事に必要な職場・機関の担当、時間、費用</summary>
                  <dl>
                    {handoffRows.filter(({ label }) => label !== supportHandoffLabels.person).map(({ label, value }) => (
                      <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                    ))}
                  </dl>
                </details>
                {current.example && (
                  <details className={styles.evidence} key={current.example.title}>
                    <summary>{current.example.title}（架空例）</summary>
                    <p>{current.example.situation}</p>
                    <p>{current.example.plan}</p>
                    <p>{current.example.change}</p>
                  </details>
                )}
              </div>
              <nav className={styles.handoffActions} aria-label="打合せに持ち帰る">
                <a className={styles.save} href="#decision-note">担当・時間・費用の案を書く ↓</a>
                <a href="#organization-action" onClick={selectActiveForMeeting}>全体点検の改善メモを書く ↓</a>
              </nav>
              <p className={styles.small}>{current.caution}</p>
              {active === 'employer' && (
                <p className={styles.small}><Link href={`${base}/edition-ict#meeting`}>端末操作を教える時間と担当を、読み合わせで検討する →</Link></p>
              )}
              {active === 'network' && (
                <aside className={styles.small}>
                  <h3>紹介から、通常業務の共同設計へ</h3>
                  <p>医療では治療と本人の就業目標を、教育では在学中の経験と卒業後の受入れをつなぐ。連携先も、目標・担当・勤務と費用を自らの通常業務で変える必要があります。会議や紹介の回数だけで、必要な支援が始まったとは判断しません。</p>
                  <p>共同計画への合意と、正式な給付決定・必要時刻の実提供は別です。計画の後に残る権限、担当勤務と支払を、正当な各主体へ結びます。全職種に同じ役割や記録共有を求める方法にはしません。</p>
                  <Link href="/materials/research/NBL-RK-0027">通常業務を変える根拠と反条件へ →</Link>
                  <Link href="/materials/textbook#chapter-11">関係分野の業務と引継ぎを学ぶ →</Link>
                  <br />
                  <Link href="/materials/textbook/technical#textbook-technical-t40">医療・教育・福祉・産業保健の実践詳論へ →</Link>
                </aside>
              )}
              <nav className={styles.pager} aria-label="確認テーマの前後へ">
                <button
                  disabled={index === 0}
                  onClick={() => chooseTheme(organizationChecks[index - 1].id)}
                >
                  ← 前のテーマ
                </button>
                <button
                  disabled={index === organizationChecks.length - 1}
                  onClick={() => chooseTheme(organizationChecks[index + 1].id)}
                >
                  次のテーマ →
                </button>
              </nav>
            </article>
          </div>
        </section>

        <details data-section="" className={styles.task}>
          <summary>相手に渡す返事を書く　｜　必要な欄を選んで保存</summary>
        <section id="decision-note" className={styles.action} tabIndex={-1} aria-label="機関と地域の判断を残す">
          <FlagshipDecisionNote
            originatingReading={returnTo === undefined ? null : returnTo?.key ?? ''}
            kind="support" contextId={current.id} contextTitle={current.title}
            replyHint={returnTo?.reply.support}
            question={returnTo ? [returnTo.reference, returnTo.reply.support].join('\n') : `${current.organization.question}\n${current.practice.question}`} sourceHref="#support-workbench"
            publicContext={[...(returnTo ? [returnTo.entry.outcomeRevisionJa, '以下はテーマ全体の点検例です。'] : []), current.opening, ...handoffRows.map(({ label, value }) => `${label}　${value}`), current.revisit]}
            references={[
              ...(returnTo ? [{ label: '元の相談事例', href: nextSiteHref(returnTo.href.replace('#decision-note', '#case-detail')) }] : []),
              { label: 'NBL 支援実践・体制改善ツール（問いの編集版 2026-09-15）', href: nextSiteHref(supportToolHref(current.id, mode)) },
              ...[...current.organization.sources, ...current.practice.sources].filter((source, index, all) =>
                all.findIndex((item) => item.report === source.report && item.location === source.location) === index,
              ).map((source) => ({
                label: `${supportResearch[source.report].title} ${source.location}`,
                href: supportResearch[source.report].url,
              })),
            ]}
          />
          <nav className={styles.next} aria-label="機関の判断を本人と職場の条件へつなぐ">
            <Link href={returnTo?.href ?? `${base}/case-readings?case=${current.case}#case-detail`}>
              {returnTo ? `元の相談メモに戻る　${returnTo.title}` : `相談事例で本人の希望と別案を確かめる　${current.caseLabel}`} →
            </Link>
            <Link href={withConsultationOrigin(`${base}/work-design-views-guide?system=${current.guide}#guide-detail`, returnTo)}>職場が変える条件を確かめる　{current.guideLabel} →</Link>
            <SceneLink entry={current.id} />

          </nav>
        </section>

        </details>
        <details data-section="" className={styles.task}>
          <summary>チームの全体点検　｜　8テーマの回答と改善メモ</summary>
        <section id="support-overview" className={styles.overview} aria-labelledby="overview-title">
          <h2 id="overview-title">支援と体制の、どこを確かめたか</h2>
          <p className={styles.small}>
            未回答は未確認のまま残ります。回答が違うときは別々に持ち寄れます。
          </p>
          <div className={styles.tableWrap}>
            <table>
              <caption className={styles.srOnly}>
                8テーマの自己チェック状況。未回答は未確認のまま残します。
              </caption>
              <thead>
                <tr>
                  <th scope="col">テーマ</th>
                  <th scope="col">支援の実践</th>
                  <th scope="col">機関の体制</th>
                </tr>
              </thead>
              <tbody>
                {organizationChecks.map((item) => (
                  <tr key={item.id}>
                    <th scope="row">
                      <a href="#support-theme-title" onClick={() => chooseTheme(item.id)}>
                        {item.short}
                      </a>
                    </th>
                    <td>{supportAnswerLabel('practice', answers.practice[item.id])}</td>
                    <td>{supportAnswerLabel('organization', answers.organization[item.id])}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section
          id="organization-action"
          tabIndex={-1}
          className={styles.action}
          aria-labelledby="organization-action-heading"
        >
          <h2 id="organization-action-heading">全体点検と改善メモ</h2>

          <label className={styles.field}>
            今回の改善テーマ
            <select
              value={selected}
              onChange={(e) => {
                setSelected(e.target.value);
                markReviewEdited();
              }}
            >
              <option value="">自分たちで選ぶ（未回答でも選べます）</option>
              {organizationChecks.map((item) => (
                <option value={item.id} key={item.id}>
                  {item.short}
                </option>
              ))}
            </select>
          </label>
          {focus ? (
            <>
              <div className={styles.proposal}>
                <h3>{focus.title}</h3>
                <div className={styles.pair}>
                  {(['practice', 'organization'] as const).map((kind) => (
                    <div key={kind}>
                      <strong>
                        {kind === 'practice' ? '支援の実践' : '機関の体制'}：
                        {supportAnswerLabel(kind, answers[kind][selected])}
                      </strong>
                      <p>{supportResponseNextStep(kind, answers[kind][selected])}</p>
                    </div>
                  ))}
                </div>
                <p>{supportPairObservation(answers, selected)}</p>
                <h4>打合せで検討する案</h4>
                <p>{focus.action}</p>
                <dl>
                  <dt>決める役割の例</dt>
                  <dd>{focus.owner}</dd>
                  <dt>最初の一歩</dt>
                  <dd>{focus.firstStep}</dd>
                  <dt>実施後に確かめること</dt>
                  <dd>{focus.revisit}</dd>
                </dl>
                <p className={styles.small}>{focus.caution}</p>
              </div>
              <p id="organization-privacy" className={styles.small}>
                入力は送信・自動保存しません。再開する場合は下でこのブラウザに保存できます。個人名・病状・個別相談は書かず、役割名や業務の改善だけを書いてください。
              </p>
              <label className={styles.field}>
                自分たちで決めたこと・まだ確認すること
                <textarea
                  rows={3}
                  value={draft.note}
                  maxLength={1500}
                  aria-describedby="organization-privacy"
                  placeholder="比較できる仕事の条件、維持する支援、実行する権限・有償時間・費用・代替。決めたことと未確認を分けて記入。"
                  onChange={(e) => updateDraft('note', e.target.value)}
                />
              </label>
              <label className={styles.field}>
                担当が替わっても支援が届くようにするには
                <textarea
                  rows={2}
                  value={draft.continuity}
                  maxLength={1500}
                  aria-describedby="organization-privacy"
                  placeholder="誰にどの技能を引き継ぎ、同行・代行の時間と費用をどう確保するか。待ったままの人にも届いたか、いつ確かめるか。"
                  onChange={(e) => updateDraft('continuity', e.target.value)}
                />
              </label>
              <div className={styles.fields}>
                <label className={styles.field}>
                  決める人・一緒に確認する役割
                  <input
                    value={draft.owner}
                    maxLength={120}
                    aria-describedby="organization-privacy"
                    placeholder="例：管理者と企業支援担当"
                    onChange={(e) => updateDraft('owner', e.target.value)}
                  />
                </label>
                <label className={styles.field}>
                  次に確認する日・機会
                  <input
                    value={draft.timing}
                    maxLength={120}
                    aria-describedby="organization-privacy"
                    placeholder="例：次の会議、試行の2週間後"
                    onChange={(e) => updateDraft('timing', e.target.value)}
                  />
                </label>
              </div>
              <p className={styles.small}>
                テーマを切り替えても、そのテーマの下書きはこの画面にいる間は残ります。会議の相手が変わるときは、選んだテーマだけを保存し、内容を確認してから渡せます。
              </p>
              <nav className={styles.next} aria-label="改善テーマに関連するガイドと相談事例">
                <Link href={withConsultationOrigin(`${base}/work-design-views-guide?system=${focus.guide}#guide-detail`, returnTo)}>
                  {focus.guideLabel} →
                </Link>
                <Link href={returnTo?.href ?? `${base}/case-readings?case=${focus.case}#case-detail`}>
                  {returnTo ? `元の相談でこの返事を比べる　${returnTo.title}` : focus.caseLabel} →
                </Link>
                <Link href={focus.id === 'network' ? '/materials/textbook#chapter-11' : '/materials/textbook#chapter-13'}>実行する担当と資源を、実践テキストで学ぶ →</Link>
                <details>
                  <summary>勤務や予算の変更を別の会議で決めるとき</summary>
                  <Link href={workbookHref('book4')}>個人の事情を移さず、勤務と費用を決める様式4へ →</Link>
                  <Link href={workbookHref('book3')}>実施後の結果と再判断を記録する →</Link>
                </details>
              </nav>
              {focus.id === 'continuity' && (
                <details className={styles.evidence}>
                  <summary>年間の支援容量も計画する場合（任意）</summary>
                  <p>個別の引継ぎと再相談の経路に加え、機関全体の新規・継続支援へ必要な勤務時間を比べる、別の計画例です。</p>
                  <ResearchKnowledgeApplication mode="capacity" />
                </details>
              )}
              <p className={styles.small}>
                別のページへ進む前に、全体点検をブラウザへ保存するか、ファイルに書き出してください。
              </p>
            </>
          ) : (
            <p>
              該当するテーマがなければ、<OwnDecisionNoteLink kind="support" />こともできます。
            </p>
          )}
          <p className={styles.small}>全体の保存・印刷には別のテーマの下書きも入ります。相手に渡す項目を選ぶ場合は<a href="#decision-note" style={{ textDecoration: 'underline' }}>担当・時間・費用のメモ</a>を使えます。</p>
          <div className={styles.actions}>
            <button className={styles.secondary} onClick={saveReview}>全体点検をこのブラウザに保存</button>
            {reviewStored && <button className={styles.secondary} onClick={removeReview}>端末内の全体点検を削除</button>}
             {focus && <button className={styles.save} onClick={() => download(true)}>「{focus.short}」だけを保存（md）</button>}
            <button className={styles.secondary} onClick={() => download(false)}>
              全回答と全テーマの改善メモを保存（md）
            </button>
            <button className={styles.secondary} onClick={() => window.print()}>
              全体点検と改善メモを印刷
            </button>
          </div>
          <p role="status">
            {saved ? '書き出しを開始しました。ダウンロードしたファイルを確認してください。' : reviewMessage}
          </p>
        </section>

        </details>
        <section className={styles.source} aria-labelledby="source-title">
          <h2 id="source-title">問いの根拠</h2>
          {active === 'work' && <p>たとえば、指示が重なると作業が止まる。順序を一覧にすると正確に進む工程があるか、本人の希望を聞き、企業と試す人と時間を決めます。</p>}
          <details>
            <summary>4報告書の役割と、NBLが編集した範囲</summary>
            {Object.values(supportResearch).map((s) => (
              <div key={s.url}>
                <h3>
                  <a href={s.url} target="_blank" rel="noreferrer">
                    {s.title}（PDF・別タブ）
                  </a>
                </h3>
                <p>{s.role}</p>
              </div>
            ))}
            <p>
              8テーマへの整理、問い・回答選択肢、改善案と画面の分岐はNBLの編集です。原調査を再現するものではなく、過去の得点・全国結果との比較はできません。支援者の自己報告を、本人の経験そのものとは扱いません。
            </p>
            <p>
              この回答から機関を二類型に判定したり、支援効果や因果関係を認定したりしません。改善案の実施可能性と結果は、その都度確認します。
            </p>
          </details>
          <Link href="/policy-meeting">支援の人手が足りないとき、委託契約をどう変えるか →</Link>
          <Link href={`${base}/theory-method-trust#nbl-evidence`}>
            NBLが確かめてきたこと・まだ確かめられていないこと →
          </Link>
        </section>

        <ProofreadingFlagshipExample kind="support" nextAction={
          <a href="#support-workbench" onClick={() => chooseTheme('employer')}>自分の機関で、企業訪問の担当と勤務を点検する</a>
        } />

        <section className={styles.printOnly} aria-hidden="true">
          <p className={styles.printTitle}>就労支援の実践・体制改善メモ</p>
          <p>NBL編集版 2026-09-15 · 自己チェックであり、原調査票・認定尺度ではありません。</p>
          <h2>{focus ? focus.title : '改善テーマ：未選択'}</h2>
          {focus ? (
            <>
              {(['practice', 'organization'] as const).map((kind) => (
                <p key={kind}>
                  <strong>
                    {supportModeLabels[kind]}：{supportAnswerLabel(kind, answers[kind][selected])}
                  </strong>
                  <br />
                  {supportResponseNextStep(kind, answers[kind][selected])}
                </p>
              ))}
              <p>{supportPairObservation(answers, selected)}</p>
              <p>
                <strong>検討する案（未決定）：</strong>
                {focus.action}
              </p>
              <p>
                <strong>役割の例：</strong>
                {focus.owner}
              </p>
              <p>
                <strong>最初の一歩：</strong>
                {focus.firstStep}
              </p>
              <p>
                <strong>実施後の確認：</strong>
                {focus.revisit}
              </p>
              {supportHandoffRows(focus.handoff).map(({ label, value }) => (
                <p key={label}><strong>検討する返答（未決定）・{label}：</strong>{value}</p>
              ))}
              <p>{focus.caution}</p>
            </>
          ) : null}
          <p>
            <strong>決めたこと・確認すること：</strong>
            {draft.note || '未記入（案を採用したという意味ではありません）'}
          </p>
          <p>
            <strong>決める役割：</strong>
            {draft.owner || '未記入'}　<strong>次の確認：</strong>
            {draft.timing || '未記入'}
          </p>
          {draft.continuity && <p><strong>担当が替わっても支援が届く条件：</strong>{draft.continuity}</p>}
          {organizationChecks.filter(item => item.id !== selected && Object.values(drafts[item.id] ?? {}).some(value => value.trim())).map(item => (
            <div key={item.id}>
              <h2>別テーマの改善メモ：{item.title}</h2>
              <p>検討する案（未決定）：{item.action}</p>
              <p>自分たちで決めたこと・まだ確認すること：{drafts[item.id].note || '未記入'}</p>
              <p>決める人・一緒に確認する役割：{drafts[item.id].owner || '未記入'}</p>
              <p>次に確認する日・機会：{drafts[item.id].timing || '未記入'}</p>
              {drafts[item.id].continuity && <p>担当が替わっても支援が届く条件：{drafts[item.id].continuity}</p>}
              <p>実施後の確認：{item.revisit}</p>
              {supportHandoffRows(item.handoff).map(({ label, value }) => (
                <p key={label}><strong>検討する返答（未決定）・{label}：</strong>{value}</p>
              ))}
            </div>
          ))}
          <table>
            <caption>
              8テーマの自己チェック状況（未回答・不明・機会なしは不足と判定しません）
            </caption>
            <thead>
              <tr>
                <th>テーマ</th>
                <th>支援の実践</th>
                <th>機関の体制</th>
              </tr>
            </thead>
            <tbody>
              {organizationChecks.map((item) => (
                <tr key={item.id}>
                  <th>{item.short}</th>
                  <td>{supportAnswerLabel('practice', answers.practice[item.id])}</td>
                  <td>{supportAnswerLabel('organization', answers.organization[item.id])}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            設計参照：NIVR
            No.134・147・167・180。設問ごとの出典対応は画面と保存用mdに記載。実施は本人の意向と役割・権限を踏まえて決めます。点検完了まで今必要な支援を待たせません。個人情報は記入せず、共有範囲を確認してください。
          </p>
        </section>
      </main>
      <AxiomNextSiteFooter />
    </div>
  );
}
