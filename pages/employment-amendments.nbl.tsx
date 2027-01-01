import Link from 'next/link';
import EmploymentBasicsLayout from '@/components/axiom/EmploymentBasicsLayout';
import styles from '@/components/axiom/EmploymentBasics.module.css';
import { employmentSources as src } from '@/lib/axiom/nblEmploymentBasics';
import provisions from '@/lib/axiom/nblEmploymentAmendments.json';
import text from '@/lib/axiom/nblEmploymentAmendmentsText.json';

const acts: Record<string, string> = { basic: src.basic, employment: src.employment, welfare: src.welfare };

function Highlight({ clause, focus }: { clause: string; focus: string }) {
  const start = clause.indexOf(focus);
  if (!clause) return <>（新設）現行第37条第2項の対象区分は維持し、第43条の次に特例を置く。</>;
  if (start < 0) return <>{clause}</>;
  return <>{clause.slice(0, start)}<strong>{focus}</strong>{clause.slice(start + focus.length)}</>;
}

function Comparison({ row }: { row: (typeof provisions)[number] }) {
  const { id, law, label, heading, source, current, proposed, oldFocus, newFocus, note } = row;
  const proposedLabel = current ? 'NBL改正条文案' : 'NBL新設条文案';
  const citation = law + label;
  return (
    <details id={id} data-section="" className={styles.topic}>
      <summary><strong id={id + '-law'}>{citation}{!current && '（新設案）'}</strong>　<span id={id + '-title'}>{heading}</span></summary>
      <div className={styles.comparison}>
      <table role="table" aria-labelledby={id + '-law'}>
        <thead role="rowgroup"><tr role="row">
          <th scope="col" role="columnheader">現行条文</th>
          <th scope="col" role="columnheader">{proposedLabel}</th>
        </tr></thead>
        <tbody role="rowgroup"><tr role="row">
          <td role="cell"><span aria-hidden="true" className={styles.mobileLabel}>現行条文</span><Highlight clause={current} focus={oldFocus} /></td>
          <td role="cell"><span aria-hidden="true" className={styles.mobileLabel}>{proposedLabel}</span><Highlight clause={proposed} focus={newFocus} /></td>
        </tr></tbody>
      </table>
      <p><strong>提案の理由　</strong>{note}</p>
      {id === 'worker' && <p><strong>努力義務を残す案との違い　</strong>{text.alternative}</p>}
      {id === 'employer' && <p><strong>職場の例（架空）　</strong>{text.example}</p>}
      {id === 'quota' && <p>{text.quotaNote}合理的配慮の相談に、この認定を求めません。</p>}
      {id === 'quota' && <p><strong>分科会の意見書案との違い　</strong>{text.quotaEligibility}<Link href="/employment-rare-disease#recognition">失業する前に申請できることが、なぜ大切か</Link></p>}
      {id === 'quota' && <p><a href="/editions/nanbyo/11.html">手記 第11回　雇用率の対象人数を試算したとき、誰が外れたか</a></p>}
      <div className={styles.refs}>
        <a href={acts[source]}>{current ? citation : law + '第37・43条'}（e-Gov）</a>
        {id === 'choice' && <a href={src.treaty}>障害者権利条約第27条</a>}
        {id === 'quota' && <a href={src.draftEligibility}>雇用分科会の意見書案（12月22日会議用・19頁）</a>}
        {source === 'welfare' && <a href={src.rules}>同法施行規則</a>}
        {id === 'retention' && <a href={src.retention}>報酬告示 別表第14の2</a>}
        {id === 'care' && <a href={src.notice}>報酬告示 別表第2</a>}
      </div>
      </div>
    </details>
  );
}

export default function EmploymentAmendments() {
  return (
    <EmploymentBasicsLayout edition="amendments" title={text.title} description={text.lead}>
      <p className={styles.note}>{text.limits} 冒頭の場面は架空です。</p>
      <div id="contents" />
      <a className={styles.download} href="/editions/employment/2026-12-21-amendments.docx" download="NBL_新旧対照表_2026-12-21.docx">新旧対照表をWordで保存（全10項目）</a>
      <aside className={styles.verdict} aria-labelledby="meaning">
        <h2 id="meaning">「有為な職業人として自立」から受け継ぐもの</h2>
        <p>{text.reading}</p>
        <p>{text.history}</p>
        <nav aria-label="基本理念の出典">
          <a href={text.historyUrl}>1976年の施行通知（発職第194号）</a>
          <a href={src.employment}>現行の第3〜5条</a>
        </nav>
      </aside>
      <p>基本法第18条と雇用促進法第4・5条では、本人、国・自治体、事業主の役割を書き直します。支援を使って力を発揮できる仕事を探すことは、現行法の下でもできます。</p>
      {provisions.map(row => (
        <div key={row.id}>
          {row.id === 'retention' && <aside className={styles.verdict}>
            <h2>支援の対象を変えるために優先する二つの改正</h2>
            <p>就職前の支援利用歴がなくても使える就労定着支援と、難病などで今の対象区分から漏れる人を実雇用率に算入する特例です。どちらも基本法の改正を待たずに、各制度の法律から改められます。</p>
            <Link href="/employment-basics#map">省令・告示で変えられる範囲も早見表で確認する</Link>
          </aside>}
          {row.id === 'care' && <aside className={styles.verdict}>
            <h2>勤務先での介助と、働きながら使う福祉サービス</h2>
            <p>ここからは、勤務先を給付の対象に明記する場合と、一般雇用との継続的な併用まで認める場合の選択案です。就労定着支援の対象を広げるだけなら、第14項・第15項の改正は要りません。</p>
            <nav aria-label="福祉サービス別の条文案"><a href="#service14">就労移行支援</a><a href="#service15">就労継続支援</a></nav>
          </aside>}
          <Comparison row={row} />
        </div>
      ))}
    </EmploymentBasicsLayout>
  );
}
