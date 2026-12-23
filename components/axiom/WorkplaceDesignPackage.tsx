import {selectedEdition} from '@/lib/content/selectedEdition';
import {routes,type Route} from './workDesignRoutes';
import { useEffect, useState } from 'react';
import { workDesignEntry, workDesignEntryPoints } from './workDesignEntryPoints';
import { NBL_CONSULTATION_CASE_V2_READER_PRODUCTION } from '@/lib/fchma/core/nblConsultationCaseV2ReaderProduction';
import { workGuideReaderCopy } from './workGuideReaderCopy';
import styles from './WorkplaceDesignPackage.module.css';
import { designDependencies, workplaceDesignPatterns } from './workplaceDesignPatterns';
import { useNextSiteHref } from './AxiomNextSiteLinks';
import { SITE_URL } from '@/lib/siteMetadata';

const fields = [
  ['目的と業務の成果', '任せたい仕事と、守りたい品質や納期。'],
  ['共通の設計と、一人ひとりが選ぶ方法', '共通の仕組みと、本人が選べる方法を書き換えられます。'],
  ['つながる工程・勤務・費用', '交代する人の元の仕事を何時まで動かせますか。同じ時間に重なる仕事と、費用を決める人を確かめます。'],
  ['期待する効果と、確かめたい副作用', '何が良くなり、誰にしわ寄せがないか。試す前後で比べること。'],
  ['異なる希望と、残る不利益', '便利にならない人、別の方法を希望する人、意見を言いづらい人には何が起きるか。本人が伝える範囲を選び、少数の不利益も別に残します。'],
  ['試す範囲と、戻す・組み直す条件', '誰がいつまで、何を試すことに合意したか。安全、健康、品質や負担にどんな変化があれば止めるか。元の方法に戻す担当と、次に決める日を書きます。'],
  ['他部署へ広げる条件', '共通化できる仕組み、部署ごとに変える条件、残す個別選択を分けます。担当交代後も続くか、違う仕事でも効果と副作用を確認できるかを確かめます。'],
  ['決まったこと・未決のことを、誰がいつ伝えるか', '部署全体に伝える変更と、希望した人に個別に返す条件を分けます。誰の承認を待つか、試さないことや別の方法を希望するとき誰に言えるかも残します。'],
  ['試した結果と、次に変えること', '実際に使えた方法、困った人の声、実施できなかった理由は何か。仕事の質や負担の変化を踏まえ、続ける・戻す・条件を変える判断と担当を書きます。'],
] as const;
const storageKey = 'nbl-workplace-design-package-v1';
const combinations = [
  {
    ids: ['WDG2-03', 'WDG2-09'],
    title: '手順を改善した人の仕事が減ったとき',
    check: '検品の工夫で返品が減れば、担当者が処理した返品の件数も減ります。元の注文量や品質の変化と照らし、工夫をした人や教えた人の貢献を、誰がいつ評価と賃金に反映できますか。',
    reconsider: '発注そのものが減ったなら、返品の減少だけで効果を決めません。次の提案を担いたい人には勤務時間と対価を、今の仕事を続けたい人にはその選択を残します。',
  },
  {
    ids: ['WDG2-06', 'WDG2-08'],
    title: '初日に教える人と、欠員を埋める人が同じなら',
    check: '午前の研修と受付の応援が重なります。受付の交代が決まっているなら今の研修を保ちます。決まらない場合、どちらの時刻を誰が動かせるか、本人が勤務を選ぶ前に返せますか。',
    reconsider: '時刻を変えると帰りの介助が使えない場合もあります。先に管理者が別の応援と費用を確かめ、本人の希望を聞かずに研修を外しません。',
  },
  {
    ids: ['WDG2-04', 'WDG2-08'],
    title: '休憩と、代わる人の仕事を一緒に変える',
    check: '休憩中に止める工程、別の人に渡す工程、締切を動かす工程を分けます。電話を取る役と現場の交代に同じ一人を数えていませんか。代わる人の元の仕事と賃金の扱いも確認し、休憩を増やした日の本人とチーム全体の業務量を比べます。',
    reconsider: '応援する人の残業や休憩中の作業が増える場合は、人数や仕事量を決め直してから広げます。全員一律の休憩時刻が合わない人には、時間帯を選べる方法を残します。',
  },
  {
    ids: ['WDG2-05', 'WDG2-02'],
    title: '情報へのアクセスと、見せる範囲を一緒に決める',
    check: '会議資料、文字起こし、緊急連絡が届く方法を複数用意し、アクセスできる人と保存期間を決めます。個人の病状を広く共有する前に、仕事の条件だけで運用できる方法を比べます。',
    reconsider: '共有する記録が増えて本人の情報管理が失われる場合は、録音・保存を含む共通化を見直します。文字、音声、対面のうち使いにくい方法がある人にも、別の受取り方を残します。',
  },
] as const;

function selectedGuides(topics: string[]) {
  return NBL_CONSULTATION_CASE_V2_READER_PRODUCTION.guides
    .filter((guide) => topics.includes(guide.systemId)).map(workGuideReaderCopy);
}

function selectedCombinations(topics: string[]) {
  return combinations.filter((combination) => combination.ids.every((id) => topics.includes(id)));
}

function meetingPattern(id: string) {
  if (id !== 'WDG2-07') return workplaceDesignPatterns[id];
  return {
    title: '本人が希望する仕事に必要な条件を、職場と連携先で確かめる',
    change: '治療に合う勤務、実習から配属への引継ぎ、教え方、通勤や生活のうち、今回一緒に整えたい条件を書く。',
    choice: 'どの仕事を希望し、誰にどこまで伝えてよいかを本人と確かめる。',
    review: '約束した日に勤務や支援を開始できたか、希望する仕事を続けられたかを本人と振り返る。',
  };
}

export function workplaceDesignMarkdown(topics: string[], values: string[], origin = SITE_URL, guidePath = '/work-design-views-guide') {
  return [
    '# 職場全体の設計案',
    selectedEdition?'NBL仕事設計ガイド／検討用の下書き（例文を含む場合があります。内容と共有先を本人と確認してください）':'NBL仕事設計ガイド／検討用の下書き',
    '## 関連するテーマ',
    topics.map((id) => workDesignEntry(id)?.heading).filter(Boolean).join('／') || '未選択',
    ...fields.flatMap(([title], index) => values[index]?.trim() ? [`## ${title}`, values[index].trim()] : []),
    ...topics.slice(1).flatMap(id => {
      if(selectedEdition && routes[id])return [];
      const pattern = meetingPattern(id);
      return pattern ? ['## あわせて検討する案／' + pattern.title, pattern.change] : [];
    }),
    ...(topics.some((id) => designDependencies(id).length > 0) ? [
      '## 一緒に決めること',
      ...Array.from(new Set(topics.flatMap((id) => designDependencies(id).map((dependency) => dependency.reason)))).map((reason) => `- ${reason}`),
    ] : []),
    ...selectedCombinations(topics).flatMap((combination) => [
      `## 組合せで確かめること／${combination.title}`, combination.check, combination.reconsider,
    ]),
    '## 参照した設計テーマ',
    ...selectedGuides(topics).map((guide) => {
      const url = new URL(`${guidePath}?system=${guide.systemId}#guide-detail`, origin);
      return `[${guide.readerTitleJa}](${url.href})`;
    }),
    '## 次の確認',
    'この案の承認・実施・結果はそれぞれ確認する。本人に伝える条件と、本人が共有を選んだ内容を確認してから渡す。',
  ].join('\n\n');
}

function startingValues(topic: string) {
  const pattern = meetingPattern(topic);
  const values: string[] = fields.map(() => '');
  if(selectedEdition) return values;
  if (topic === 'WDG2-07') {
    values[2] = '職場で変えられる条件、相手が引き受けた支援、まだ返事を待つことを書く。誰の勤務時間と費用を使うかを確かめる。';
    values[7] = '本人へ返事をする担当と日を決める。支援の開始を待つ間に選べる別案も伝える。';
  }
  if (pattern) {
    values[0] = pattern.title;
    values[1] = `${pattern.change}\n${pattern.choice}`;
    values[3] = pattern.review;
    values[5] = '試す担当と期間、本人や同僚に話を聞く日を会議で決める。';
  }
  return values;
}

export default function WorkplaceDesignPackage({ initialTopic,addition }: { initialTopic: string; addition?:{id:string;row:Route} }) {
  const nextSiteHref = useNextSiteHref();
  const [origin, setOrigin] = useState(SITE_URL);
  const [topics, setTopics] = useState([initialTopic]);
  const [values, setValues] = useState<string[]>(() => startingValues(initialTopic));
  const [message, setMessage] = useState('');
  const [showText, setShowText] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [hasSavedDraft, setHasSavedDraft] = useState(false);
  const [open, setOpen] = useState(false);
  const markdown = workplaceDesignMarkdown(topics, values, origin, nextSiteHref('/preview/axiom-next-nbl-v2/work-design-views-guide'));

  useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash === '#workplace-design-package') setOpen(true);
    };
    const openFromLink = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest('a') : null;
      if (target && new URL(target.href, window.location.href).hash === '#workplace-design-package') setOpen(true);
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    document.addEventListener('click', openFromLink);
    return () => {
      window.removeEventListener('hashchange', openFromHash);
      document.removeEventListener('click', openFromLink);
    };
  }, []);

  useEffect(() => {
    if (!dirty) return;
    const protectDraft = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', protectDraft);
    return () => window.removeEventListener('beforeunload', protectDraft);
  }, [dirty]);

  useEffect(() => {
    setOrigin(window.location.origin);
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved.version !== 1 || !Array.isArray(saved.topics) || !Array.isArray(saved.values) ||
        (saved.values.length !== 7 && saved.values.length !== fields.length) || !saved.values.every((value: unknown) => typeof value === 'string') ||
        !saved.topics.every((id: unknown) => workDesignEntryPoints.some((topic) => topic.systemId === id))) {
        setMessage('保存された下書きの形式を読み取れませんでした。画面で新しく書き始められます。');
        return;
      }
      setTopics(saved.topics);
      setValues(fields.map((_, index) => saved.values[index] ?? ''));
      setHasSavedDraft(true);
      setMessage('このブラウザに保存した職場全体の設計案を開きました。');
    } catch {
      setMessage('ブラウザの保存を読み込めませんでした。ファイルへの書き出しは使えます。');
    }
  }, []);

  useEffect(() => {
    if (!dirty && !hasSavedDraft && !topics.includes(initialTopic)) {
      setTopics([initialTopic]);
      setValues(startingValues(initialTopic));
    }
  }, [initialTopic, dirty, hasSavedDraft, topics]);

  useEffect(()=>{
    if(!addition)return;
    const {id,row:[label,action,review]}=addition;
    setTopics(previous=>previous.includes(id)?previous:[...previous,id]);
    setValues(previous=>previous.map((value,i)=>{
      const line=i===1?label+'　'+action:i===3?review:'';
      return line&&!value.includes(line)?[value,line].filter(Boolean).join('\n'):value;
    }));
    setDirty(true); setOpen(true);
    setMessage('「'+label+'」の変更案と見直しの問いを入れました。同じ文は重ねて追加しません。');
    const frame=requestAnimationFrame(()=>{const f=document.getElementById('workplace-plan-1'); f?.focus({preventScroll:true}); document.getElementById('workplace-design-package')?.scrollIntoView({block:'start'});});
    return ()=>cancelAnimationFrame(frame);
  },[addition]);
  function saveHere() {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify({ version: 1, topics, values }));
      setDirty(false);
      setHasSavedDraft(true);
      setMessage('このブラウザに下書きを保存しました。このページで再開できます。');
    } catch {
      setMessage('ブラウザに保存できませんでした。残したい内容をファイルに保存してください。');
    }
  }

  function removeSaved() {
    try {
      window.localStorage.removeItem(storageKey);
      setHasSavedDraft(false);
      setDirty(true);
      setMessage('ブラウザに保存した下書きを削除しました。画面上の入力は残っています。');
    } catch {
      setMessage('保存を削除できませんでした。ブラウザのサイトデータを確認してください。');
    }
  }

  function addSelectedTopic(id: string) {
    setTopics((current) => current.includes(id) ? current : [...current, id]);
    setDirty(true);
    setMessage('選んだテーマを追加しました。すでに書いた設計案はそのまま残っています。必要な変更を追記してください。');
  }

  function download() {
    const url = URL.createObjectURL(new Blob([markdown], { type: 'text/markdown;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'NBL-職場全体の設計案.md';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage('設計案をファイルに書き出しました。共有する前に内容と渡す相手を確認してください。');
  }

  function renderField(index: number) {
    const [title, hint] = fields[index];
    return (
      <div key={title}>
        <label htmlFor={`workplace-plan-${index}`}>{title}</label>
        <p id={`workplace-plan-hint-${index}`}>{hint}</p>
        <textarea id={`workplace-plan-${index}`} aria-describedby={`workplace-plan-hint-${index}`} value={values[index]} rows={index === 1 ? 5 : 3} onChange={(event) => {
          setValues((current) => current.map((value, fieldIndex) => fieldIndex === index ? event.target.value : value));
          setDirty(true);
          setMessage('未保存の変更があります。');
        }} />
      </div>
    );
  }

  return (
    <details id="workplace-design-package" className={styles.package} open={open}>
      <summary onClick={(event) => { event.preventDefault(); setOpen((current) => !current); }}>{open ? '編集欄を閉じる' : '職場の会議に出す案を書く　｜　分担・勤務・費用'}</summary>
      <h2>会議に持っていく設計案</h2>
      <p>{selectedEdition?'設計図から加えた案のほか、自由に書き込めます。保存した下書きがある場合は、そちらを表示します。本人と相談し、個人名や病状の詳細は書かずに使ってください。':'勤務や予算を決める人に相談したいことを、見本に書き込めます。'}</p>
      <div className={styles.editor}>
        <p className={styles.topicSummary}>この案のテーマ：{topics.map((id) => workDesignEntry(id)?.heading).filter(Boolean).join('／') || 'テーマ未選択'}</p>
        {!topics.includes(initialTopic) && <div className={styles.pending}>
          <p>上で選んだ「{workDesignEntry(initialTopic)?.heading}」は、まだこの案に含まれていません。編集中の文章は残っています。</p>
          <button type="button" onClick={() => addSelectedTopic(initialTopic)}>このテーマを案に加える</button>
        </div>}
        <div className={styles.fields}>{[1, 2, 3].map(renderField)}</div>
        <details>
          <summary>試行の期間・本人への返事・結果も書く</summary>
          <div className={styles.fields}>{[0, 4, 5, 6, 7, 8].map(renderField)}</div>
        </details>
        <details className={styles.materials}>
          <summary>一緒に扱うテーマを選ぶ</summary>
          {Array.from(new Set([...topics, ...designDependencies(initialTopic).map(item => item.id),
            ...combinations.filter(pair => pair.ids.some(id => id === initialTopic || topics.includes(id))).flatMap(pair => pair.ids)])).map(id =>
            <label className={styles.relatedTheme} key={id}>
              <input type="checkbox" checked={topics.includes(id)} onChange={e => {
                if (e.currentTarget.checked) addSelectedTopic(id);
                else {
                  setTopics(current => current.filter(topic => topic !== id));
                  setDirty(true);
                  setMessage('関連テーマから外しました。自分で書いた文章は残ります。');
                }
              }} />
              {workDesignEntry(id)?.heading}
            </label>
          )}
          {selectedGuides(topics).filter(guide=>!selectedEdition || guide.systemId!==initialTopic).map((guide) => <p key={guide.systemId}><a href={`?system=${guide.systemId}#guide-knowledge`} target="_blank" rel="noreferrer">{guide.readerTitleJa}{selectedEdition?'の設計図を開く（別画面）':'の詳しい設計材料'}</a></p>)}
          {selectedCombinations(topics).map((combination) => <article key={combination.title}>
            <h3>{combination.title}</h3><p>{combination.check}</p><p>{combination.reconsider}</p>
          </article>)}
        </details>
        <p className={styles.help}>共有端末では、ブラウザに下書きを残さず、必要な内容だけをファイルに保存してください。</p>
        <div className={styles.actions}>
          <button type="button" onClick={download}>会議用の設計案を保存（Markdown）</button>
          <button type="button" onClick={() => setShowText((current) => !current)} aria-expanded={showText}>持ち帰り用テキストを表示</button>
          <button type="button" onClick={saveHere}>このブラウザに下書きを保存</button>
          <button type="button" onClick={removeSaved}>ブラウザの保存を削除</button>
        </div>
        {showText && <textarea aria-label="職場全体の設計案の持ち帰り用テキスト" readOnly value={markdown} rows={12} />}
        <p role="status" className={styles.help}>{message}</p>
      </div>
    </details>
  );
}
