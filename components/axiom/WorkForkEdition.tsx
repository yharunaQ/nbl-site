import { useEffect, useState } from 'react';
import { ArrowRight, ArrowLeft, Download, Printer } from 'lucide-react';
import { AxiomNextSiteLink as Link } from './AxiomNextSiteLinks';
import { supportToolHref } from './organizationChecklistContent';
import { workForkIssues, type WorkForkIssueId } from './workForkIssues';
import styles from './WorkForkEdition.module.css';

import { NextOrder } from './NextOrder';
import { scriptUse } from './workForkUsage';

const base = '/preview/axiom-next-nbl-v2';
const shiftExample =
  '火曜の午後２時から20分間、本人が希望すれば、同僚に記録の保存方法を教える。その間の入力は急ぎの分だけ主任が引き取る。残りは２時20分から本人が再開する。金曜に、同僚が一人で保存できたか、入力や主任の仕事が終業後にずれ込まなかったかを三人で確かめる。';
const assessment =
  '入力件数を比べるときは、教えた20分を入力時間から外す。主任は同僚が自分でできるようになったことも面談で扱う。来週も教えたいかは、本人に改めて聞く。';

export default function WorkForkEdition({ issue }: { issue: WorkForkIssueId }) {
  return <Edition key={issue} issue={issue} />;
}

function Edition({ issue }: { issue: WorkForkIssueId }) {
  const story = workForkIssues[issue];
  const followThrough = story.followThrough;
  const other = issue === 'inspection' ? 'ict' : 'inspection';
  const [voice, setVoice] = useState(0);
  const [route, setRoute] = useState<number | null>(null);
  const [changed, setChanged] = useState(false);
  const [note, setNote] = useState('');
  const [includeNote, setIncludeNote] = useState(false);
  const [includeChoice, setIncludeChoice] = useState(false);
  const [status, setStatus] = useState('');
  const [origin, setOrigin] = useState('');
  useEffect(() => setOrigin(window.location.origin), []);
  const condition = changed ? 1 : 0;
  const activeRoute = route === null ? null : story.routes[route];
  const choice = activeRoute?.label || (route === null ? 'まだ決めない' : '自分で別案を出す');
  const result = activeRoute
    ? changed
      ? activeRoute.change
      : activeRoute.next
    : story.ownPrompts[condition];
  const relativeSource = (url: string) => url.startsWith('/');
  const discussion = [
    '1分｜場面を読み、三人が何を決めようとしているかを確かめる。',
    '4分｜台詞を黙読するか分担して読む。それぞれの立場で譲りたくないことを一つずつ挙げる。',
    '5分｜' + story.meetingTask,
    '3分｜' + story.reversal + '　先ほどの案を撤回しても、別案を書き足してもよい。',
    '2分｜動かせる人、時間や費用、返事をする日を記す。合意しなかった点、本人が保留した点もそのまま返す。',
  ];
  function packet(personal: boolean, origin = '') {
    return (
      [
        'Next Being Lab　仕事の分かれ道　' +
          story.number +
          '｜' +
          story.editionDate +
          ' 初出　2026年12月23日 演習改訂',
        story.title,
        story.provenance,
        story.opening,
        ...(followThrough ? [followThrough.title, ...followThrough.paragraphs] : []),
        story.question,
        ...(!personal
          ? [
              '配役と台詞',
              ...story.voices.map((v) => v.role + '\n「' + v.line + '」\n' + v.ask),
              '読み合わせの進め方（15分）',
              ...discussion,
              '比べる案と二通りの条件',
              ...story.routes.map(
                (r) =>
                  r.label +
                  '\n・' +
                  story.conditions[0] +
                  '　' +
                  r.next +
                  '\n・' +
                  story.conditions[1] +
                  '　' +
                  r.change,
              ),
            ]
          : [story.voices[voice].role + 'の席から\n' + story.voices[voice].ask]),
        ...(personal || includeChoice
          ? [
              '今回考えた条件　' + story.conditions[condition],
              '選んでいる案　' + choice,
              ...(route !== null ? [result] : []),
            ]
          : []),
        ...((personal || includeNote) && note.trim() ? ['自分の別案・異論\n' + note.trim()] : []),
        '編集部の見立て\n' + story.proposal + '\n' + story.boundary,
        ...(followThrough
          ? followThrough.otherWorkplaces.map((item) => item.setting + '\n' + item.question)
          : []),
        'この場で確かめること\n誰が決める？　　　　　\n時間・費用の手配は？　　　　　\n誰がいつ本人に返す？　　　　　\n決めずに残すことは？　　　　　',
        ...(issue === 'inspection'
          ? [
              '次の会議でもう一度　検品の注文が半分になったら、見積書と本人への返事はどう変わるか。' +
                origin +
                '/edition-inspection#estimate',
            ]
          : [
              '担当表の一例（架空）　' + shiftExample,
              '面談では　' + assessment,
              '後日、指導を断った人にまた質問が来た。誰の勤務に入れ、過去の貢献にどう答えるか。',
            ]),
        '台本の利用について\n' +
          scriptUse +
          '\n資料の利用について　' +
          (origin + '/about-boundary#script-terms'),
        '根拠と作品の出どころ',
        ...story.sources.map(
          (s) => s.title + '\n' + s.note + '\n' + (relativeSource(s.href) ? origin : '') + s.href,
        ),
        'ご自身のAIで検討するときの問い\n上の出典で確かめられることと創作を分けてください。私の選んだ条件で編集部の案が成り立たない例と別案を一つずつ出し、誰に何を確かめれば選び直せるか尋ねてください。入力する資料と個人情報の範囲は自分で選べます。',
      ].join('\n\n') + '\n'
    );
  }
  function download(personal: boolean) {
    const file = new Blob([packet(personal, window.location.origin)], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'nbl-' + issue + (personal ? '-my-choice.txt' : '-meeting.txt');
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    setStatus(personal ? '自分用のメモを書き出しました。' : '三役の台本を書き出しました。');
  }
  return (
    <article className={styles.edition}>
      <div className={styles.mast}>
        <Link href={base}>
          <ArrowLeft size={15} aria-hidden="true" /> NBLの表紙へ
        </Link>
        <Link href="/work-and-ai">働き方改革・超知能時代の仕事</Link>
      </div>
      <header className={styles.cover} id="scene">
        <div>
          <p className={styles.series}>
            仕事の分かれ道 <span>{story.number}</span>
          </p>
          <h1>{story.title}</h1>
          <p className={styles.opening}>{story.opening}</p>
          {!followThrough && (
            <p>三人の立場から同じ場面を読み、一つ条件が変わると選べる案がどう違うかを考えます。</p>
          )}
          <a className={styles.inkLink} href={followThrough ? '#story-response' : '#fork'}>
            {followThrough ? '物語の続きを読む' : '三人の話を読んで案を比べる'}{' '}
            <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a className={styles.simpleLink} href="#meeting">
            職場の打ち合わせで読み合わせる
          </a>
        </div>
        <figure>
          <img src={story.cover} alt={story.alt} />
          <figcaption>{story.provenance}</figcaption>
        </figure>
      </header>
      {followThrough && (
        <section id="story-response" className={styles.storyResponse}>
          <h2>{followThrough.title}</h2>
          {followThrough.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <a className={styles.practiceLink} href="#estimate">
            ひと月後の見積書と、青野さんへの返事を読む <ArrowRight size={16} aria-hidden="true" />
          </a>
          <br />
          <a className={styles.practiceLink} href="#practice-tools">
            自分の現場で、仕事や支援の条件を変えるには <ArrowRight size={16} aria-hidden="true" />
          </a>
          <details>
            <summary>特例子会社や、同じ会社の中でこの物語を読むと</summary>
            {followThrough.otherWorkplaces.map((item) => (
              <div key={item.setting}>
                <h3>{item.setting}</h3>
                <p>{item.question}</p>
              </div>
            ))}
          </details>
          <Link href="/toolkit-studio/virtual-news/employee-designed-ai-work-screens">
            架空ニュースを読む　得意先を任せる条件を変えた卸会社{' '}
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </section>
      )}
      {issue === 'inspection' && <NextOrder />}
      <section id="fork" className={styles.desk}>
        <h2>{story.question}</h2>
        {issue === 'ict' && (
          <p className={styles.sample}>
            ここからは架空の場面です。たとえば、同僚に操作を教えた20分間、入力の件数はゼロ。金曜の評価面談で、主任はこの20分をどう扱いますか。
          </p>
        )}
        <div className={styles.columns}>
          <div className={styles.voice}>
            <h3>席を替えて、話を聞く</h3>
            <div className={styles.tabs} role="group" aria-label="読む役を選ぶ">
              {story.voices.map((v, i) => (
                <button
                  key={v.role}
                  type="button"
                  aria-pressed={voice === i}
                  onClick={() => setVoice(i)}
                >
                  {v.role}
                </button>
              ))}
            </div>
            <div aria-live="polite">
              <p className={styles.dialogue}>「{story.voices[voice].line}」</p>
              <p>{story.voices[voice].ask}</p>
            </div>
          </div>
          <div className={styles.branch}>
            <fieldset>
              <legend>この場面で試したい案</legend>
              {story.routes.map((r, i) => (
                <label key={r.label}>
                  <input
                    type="radio"
                    name="fork-route"
                    checked={route === i}
                    onChange={() => {
                      setRoute(i);
                      setIncludeChoice(false);
                    }}
                  />
                  {r.label}
                </label>
              ))}
              <label>
                <input
                  type="radio"
                  name="fork-route"
                  checked={route === story.routes.length}
                  onChange={() => {
                    setRoute(story.routes.length);
                    setIncludeChoice(false);
                  }}
                />
                自分で別案を出す
              </label>
            </fieldset>
            <label className={styles.condition}>
              条件を変えて読み直す
              <select
                value={String(condition)}
                onChange={(e) => {
                  setChanged(e.target.value === '1');
                  setIncludeChoice(false);
                }}
              >
                {story.conditions.map((c, i) => (
                  <option key={c} value={i}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
            <div className={styles.result} aria-live="polite">
              <strong>{route === null ? '選ぶ前に' : choice}</strong>
              <p>
                {route === null
                  ? '上の案を一つ選ぶと、その場合に誰の返事や手配が要るかを読めます。選び直しは何度でもできます。'
                  : result}
              </p>
            </div>
          </div>
        </div>
        <div className={styles.memo}>
          <label htmlFor="fork-note">私ならどうする？</label>
          <p>
            編集部の案への異論、まだ決めたくない理由も書けます。入力はこの画面を離れると消えます。
          </p>
          <textarea
            id="fork-note"
            rows={3}
            maxLength={4000}
            value={note}
            onChange={(e) => {
              setNote(e.target.value);
              setIncludeNote(false);
              setStatus('');
            }}
          />
          <button type="button" className={styles.paperButton} onClick={() => download(true)}>
            <Download size={16} aria-hidden="true" /> 自分用のメモを保存（TXT）
          </button>
        </div>
      </section>
      <section id="meeting" className={styles.meeting}>
        <div className={styles.meetingTitle}>
          <p className={styles.series}>打ち合わせ・研修の進行役へ</p>
          <h2>15分の読み合わせ</h2>
          <p>
            {issue === 'ict'
              ? 'ある介護施設で、入力担当の職員が同僚の端末操作を助けていました。ここからは自分の職場に置き換える練習です。教える時間を勤務表に入れる案と、本人が入力に専念したいときの案を、三人の立場から考えます。'
              : '検品中に傷の原因を見つけた青野さん。最初の試験をメーカーに頼まれる直前に戻り、青野さん、検品を続ける仲間、発注担当の三人で、費用と勤務をどうするか話し合います。'}
          </p>
          <a href="#fork">三人の台詞と選択肢を開く ↑</a>
          {issue === 'ict' && <a href="#shift-example">担当表と評価の記入例へ ↓</a>}
        </div>
        <div>
          <ol>
            {discussion.map((line) => (
              <li key={line}>
                <strong>{line.split('｜')[0]}</strong>
                <span>{line.split('｜')[1]}</span>
              </li>
            ))}
          </ol>
          <p>
            台本には三人の台詞、条件別の案、根拠、会議の記入欄、自分のAIで問い直すための一問が入ります。
          </p>
          <details>
            <summary>この台本を会議や授業で使うとき</summary>
            <p>
              {scriptUse} <Link href={base + '/about-boundary#script-terms'}>利用条件を見る</Link>
            </p>
          </details>
          <label className={styles.permission}>
            <input
              type="checkbox"
              checked={includeChoice}
              onChange={(e) => setIncludeChoice(e.target.checked)}
            />
            私が試した条件と案も会議用の台本に含める
          </label>
          {note.trim() && (
            <label className={styles.permission}>
              <input
                type="checkbox"
                checked={includeNote}
                onChange={(e) => setIncludeNote(e.target.checked)}
              />
              私の自由記入も会議用の台本に含める
            </label>
          )}
          <div className={styles.actions}>
            <button type="button" onClick={() => download(false)}>
              <Download size={16} aria-hidden="true" /> 台本を保存（TXT）
            </button>
            <button type="button" onClick={() => window.print()}>
              <Printer size={16} aria-hidden="true" /> 台本を印刷
            </button>
          </div>
          <p className={styles.status} role="status">
            {status}
          </p>
          {issue === 'ict' && (
            <p>
              <Link href="/teaching-sample">
                管理職研修の教材見本を見る　勤務表と評価を別々に書く25分
              </Link>
            </p>
          )}
          {issue === 'ict' && (
            <p>
              <Link href="/theory-method-trust#nbl-future">
                入力も操作の説明もAIが担ったら、その人の居場所はどうなる？
              </Link>
            </p>
          )}
        </div>
      </section>
      <section id="responses" className={styles.notes}>
        <div>
          <p className={styles.series}>編集ノート</p>
          <h2>この案が合わないとしたら</h2>
          <p>{story.proposal}</p>
          <p>{story.boundary}</p>
          {issue === 'inspection' ? (
            <>
              <a href="#estimate">注文量が変わるときの見積書と、本人への返事 ↑</a>
            </>
          ) : (
            <>
              <section id="shift-example">
                <h3>担当表の記入例　火曜の20分</h3>
                <p>{shiftExample}</p>
                <h3>評価面談で主任が確かめること</h3>
                <p>{assessment}</p>
              </section>
              <h3>本人が断った翌週、また質問が来たら</h3>
              <p>
                「ちょっとだけ」がまた勤務表から消えていないか。代わりに質問を受ける人の時間と、これまで教えた人への評価を、次の上司も引き継げるでしょうか。
              </p>
              <a href="/editions/winter/venue/index.html#t20">
                同僚の昼休みを歌う「お互いさま、何名さま？」
              </a>
            </>
          )}
          <details>
            <summary>出典と、編集で変えたところ</summary>
            <p>
              {issue === 'inspection'
                ? '仮想フォーラムでは本人からの問いを受け、次の役割を断っても元の注文を守る案が加わりました。本作でも、通常分の数量・単価を残す判断を独立の選択にしました。'
                : '事業所報告をこの作品にする際、教え続けたいという希望を本人に割り当てず、入力に集中する案を加えました。過去の貢献を評価することは、次の指導役を引き受ける条件にしていません。'}
            </p>
            <ul>
              {story.sources.map((s) => (
                <li key={s.href}>
                  <a href={s.href}>{s.title}</a>
                  <p>{s.note}</p>
                </li>
              ))}
            </ul>
          </details>
          <p className={styles.readerAsk}>{story.reply}</p>
          <p>
            別の条件で答えが変わったら、違った条件と読み直したい箇所をメモに残せます。出典の読み方や別案を編集部に伝えるときは、この作品の名前と箇所を添えてください。
          </p>
          <Link href={base + '/public-collaboration#proposal'}>
            この作品の訂正・別案を編集部に伝える <ArrowRight size={15} />
          </Link>
        </div>
        <aside id="practice-tools">
          <h3>面談・勤務表・会議に持ち帰る</h3>
          <Link href={base + '/case-readings?case=role-evaluation-growth#decision-note'}>
            面談の前に、自分だけの別案を残す
          </Link>
          <Link
            href={
              base +
              '/work-design-views-guide?system=' +
              (issue === 'ict' ? 'WDG2-09' : 'WDG2-08') +
              '#guide-detail'
            }
          >
            {issue === 'ict'
              ? '担当時間と評価を勤務表に反映する'
              : '仕事を抜ける人の時間と分担を組み直す'}
          </Link>
          <Link href={supportToolHref(issue === 'ict' ? 'employer' : 'network')}>
            勤務や費用が決まらないとき、機関の議案をつくる
          </Link>
          <Link href={base + '/projects#project-inquiry'}>自分たちの題材で研修をつくる</Link>
          <Link className={styles.next} href={base + '/edition-' + other}>
            {workForkIssues[other].number}を読む
            <br />
            {workForkIssues[other].title} →
          </Link>
        </aside>
      </section>
      <div className={styles.printPacket} data-meeting-handout>
        <h2>仕事の分かれ道　会議用台本</h2>
        {packet(false, origin)
          .trimEnd()
          .split('\n\n')
          .map((block, index) => {
            const [lead, ...body] = block.split('\n');
            return (
              <div className={styles.printBlock} key={index}>
                {body.length || block.length < 32 ? <strong>{lead}</strong> : <span>{lead}</span>}
                {body.length > 0 && <p>{body.join('\n')}</p>}
              </div>
            );
          })}
      </div>
    </article>
  );
}
