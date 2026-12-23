import { useEffect, useState } from 'react';
import Link from 'next/link';
import EmploymentBasicsLayout from '@/components/axiom/EmploymentBasicsLayout';
import { employmentTopics, employmentSources as src } from '@/lib/axiom/nblEmploymentBasics';
import { employmentDictionary } from '@/lib/axiom/nblEmploymentDictionary';
import { termReadings, textbookReading } from '@/lib/materials/textbookReadings';
import styles from '@/components/axiom/EmploymentBasics.module.css';

const columns = ['用語', '悪魔の辞典（風刺）', '制度・実務での意味', 'NBLなら、こう使う'];
const normalize = (s: string) => s.normalize('NFKC').toLowerCase().replace(/障がい/g, '障害');

function downloadDictionary() {
  const rows = [columns, ...employmentDictionary.map(({ term, satire, meaning, nbl }) => [term, satire, meaning, nbl])];
  const csv = rows.map(row => row.map(s => '"' + s.replace(/"/g, '""') + '"').join(',')).join('\r\n');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }));
  link.download = 'NBL_障害者雇用と就労支援の悪魔の辞典_2026-12-23.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

export default function EmploymentDictionary() {
  const [query, setQuery] = useState('');
  // Client navigation changes the address via pushState, which can leave
  // :target unset. Move keyboard focus to the same entry that readers see.
  useEffect(() => {
    const focusTerm = () => {
      if (!location.hash.startsWith('#term-')) return;
      let id: string;
      try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
      const row = document.getElementById(id);
      const section = row?.closest('details');
      if (!row || !section) return;
      section.open = true;
      row.focus({ preventScroll: true });
      row.scrollIntoView?.({ block: 'start' });
    };
    focusTerm();
    window.addEventListener('hashchange', focusTerm);
    return () => window.removeEventListener('hashchange', focusTerm);
  }, []);
  const terms = normalize(query).trim().split(/\s+/);
  const matches = employmentDictionary.filter(({ term, satire, meaning, nbl }) => {
    const text = normalize([term, satire, meaning, nbl].join(' '));
    return terms.every(word => text.includes(word));
  });
  return (
    <EmploymentBasicsLayout edition="dictionary" title="障害者雇用・就労支援の悪魔の辞典" description="「自己決定」とは、用意した一択に、本人の署名をいただく手続き。そんな辞書が会議室に置かれていないか、言葉を一つずつ引き直してみます。">
      <p className={styles.note}>風刺は、言葉と行いのずれを描いた創作です。「制度・実務での意味」は法令の要旨や実務での使い方、「NBLなら」は提案です。<time dateTime="2026-12-23">2026年12月23日版</time>。</p>
      <div className={styles.toolbar}>
        <label htmlFor="find">辞典を検索</label>
        <input id="find" type="search" placeholder="例　手帳、終バス、賃金" value={query} onChange={event => setQuery(event.target.value)} />
        <span role="status">{matches.length} / {employmentDictionary.length}語</span>
        {query && <button type="button" onClick={() => setQuery('')}>絞り込みを解除</button>}
        <button type="button" onClick={downloadDictionary}>全{employmentDictionary.length}語を保存（CSV）</button>
      </div>
      {!matches.length && <p>該当する言葉がありません。短い言葉に変えるか、絞り込みを解除してください。</p>}
      {employmentTopics.map(({ id, title, question }) => {
        const entries = matches.filter(entry => entry.topic === id);
        if (!entries.length) return null;
        return (
          <details key={id + query.trim()} id={id} data-section="" className={styles.topic + ' ' + styles.group} open={!!query.trim()}>
            <summary><strong id={id + '-title'}>{title}</strong>　{entries.map(e => e.term).join('・')}</summary>
            <div className={styles.groupTitle}>

              <Link href={'/employment-basics#' + id}>条文を読む　{question} →</Link>
            </div>
            <table aria-labelledby={id + '-title'} role="table">
              <thead role="rowgroup"><tr role="row">{columns.map(label => <th key={label} scope="col" role="columnheader">{label}</th>)}</tr></thead>
              <tbody role="rowgroup">{entries.map(({ term, satire, meaning, nbl }) => {
                const reading = textbookReading(termReadings[term]);
                return (
                <tr key={term} id={'term-' + term} role="row" tabIndex={-1}>
                  <th role="rowheader" scope="row">{term}</th>
                  {[satire, meaning, nbl].map((cell, i) => (
                    <td key={columns[i+1]} role="cell">
                      <span aria-hidden="true" className={styles.mobileLabel}>{columns[i+1]}</span>{cell}
                      {i === 2 && <Link href={reading.href} className={styles.study} prefetch={false}>{reading.label}</Link>}
                    </td>
                  ))}
                </tr>
                );
              })}</tbody>
            </table>
            <a className={styles.back} href="#top">辞典の検索・目次へ ↑</a>
          </details>
        );
      })}
      <div className={styles.refs}>
        <strong>制度用語の出典</strong>
        <a href={src.basic}>障害者基本法2・18・19条</a>
        <a href={src.employment}>障害者雇用促進法2・8・36条の2〜4・37・43条</a>
        <a href={src.accommodation}>合理的配慮指針</a>
        <a href={src.treatment}>治療と就業の両立支援指針</a>
        <Link href="/employment-rare-disease#jobs">「採用のメリット」を実例から考える</Link>
        <a href={src.welfare}>障害者総合支援法5条13〜16項</a>
        <a href={src.rules}>同施行規則6条の10〜6条の10の4</a>
        <a href={src.retention}>報酬告示523号 別表第14の2・注1</a>
        <a href={src.coach}>JEEDのジョブコーチ解説</a>
      </div>
    </EmploymentBasicsLayout>
  );
}
