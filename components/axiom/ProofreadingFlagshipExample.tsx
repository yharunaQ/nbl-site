import { useEffect, useRef, useState, type ReactNode } from 'react';
import FlagshipDecisionNote from './FlagshipDecisionNote';
import { AxiomNextSiteLink as Link, useNextSiteHref, useNextSiteLinkMode } from './AxiomNextSiteLinks';
import styles from './ProofreadingFlagshipExample.module.css';

const base = '/preview/axiom-next-nbl-v2';
const title = '校正の仕事をしたい。求人は、まだない。';
const modelQuestionHref = '/questions#practice';
const edition = 'NBL 架空の校正事例 2026-11-27改訂';
const proof = { original: '受け取りは金曜まで。', print: '受け取りは金曜から。' };
const laterOrder = '後日、町の店から出版社に「受け取り方の問い合わせが多い。商品案内を校正してほしい」と見積もりを頼まれました。編集長は、原稿と照合する見積もりと、店に受取時刻を確かめて案内を書き直す見積もりを出します。店がどちらを注文するか、本人が参加したいか、支援の勤務を組めるかは、それぞれの返事を待ちます。次号の注文も未定です。';
const scene = [
  ['本人', '「文章の間違いを見つけるのが好きです。地元で校正をしてみたい。まず、どんな原稿があるか聞けますか。名前はまだ伝えずに」'],
  ['出版社の編集者', '「冊子を印刷に回す前に、原稿と見比べて数字や名前を確かめる仕事があります。今は編集者が兼ねています。求人にできる量か、賃金をどう出せるかは未定です。金曜までに編集長と調べます」'],
  ['支援機関の担当者', '「夕方の帰りの介助は、費用の枠があっても、その時間に入れる人がまだ見つかっていません。私が木曜に事業所に聞き直します。あなたから連絡して回る必要はありません」'],
  ['返事を聞いた本人', '「校正の希望はそのままです。今は応募の話を進めず、まず見本を見たい。帰りが決まってから、通う曜日を考えます」'],
] as const;
const roles = {
  case: {
    path: 'case-readings', link: '本人が希望と別案を選ぶ', heading: '次に何を聞くかは、自分で選べる',
    deck: '仕事を知ってから、試す・保留する・別の仕事を探すことを選ぶ',
    text: '校正の練習を始める前に、どんな原稿をどんな条件で扱う仕事か聞いてみます。この人は見本を頼みました。見本を見て、手順を習ってから試したいと思うことも、別の仕事を探したくなることもあります。何を試すかも、何を伝えるかも本人が決めます。',
    sampleTitle: '相談相手に渡せる一言', sample: 'どんな原稿を、どのくらいの時間で確かめる仕事ですか。会社には、まず仕事内容だけ聞いてください。私のことを伝える前に、もう一度相談してください。',
    exercise: '帰りの介助がまだ決まらないなか、会社から「当面は週一回だけ」と返事があったら、自分なら何を聞き、どこまで話して、いつ決めますか。自分の場では、返事を待っている条件を一つ選び、二通りの返事で考えを比べてみます。',
    note: '自分の希望や、伝えてよいことを書き留める',
    proofQuestion: '文字の違いを探す仕事と、お店に確かめて案内を書き直す仕事。見本を手にしたら、どちらをもう少し知りたいですか。',
  },
  work: {
    path: 'work-design-views-guide', link: '職場が工程・勤務・賃金を検討する', heading: '希望する時間で、どの工程を任せられるか',
    deck: '採用前に、任せる工程と職場が用意する勤務を調べる',
    text: '職場の準備性は、仕事を任せる条件を職場がどれだけ用意できるかで考えます。まず編集者が前号の原稿で照合の量、締切の偏り、修正を承認する人を調べます。担当を新たに置けそうなら、指導を勤務に入れ、教える人の既存業務の代行、評価と賃金を決める人を確認します。',
    sampleTitle: '職場から返せる途中経過', sample: '数字と固有名詞の照合を切り出せそうです。最終確認は編集者が担当します。週何時間の仕事になるか、指導の時間と賃金を確保できるかは未定です。編集長が金曜に途中経過を返します。',
    exercise: '照合が月末にしかなく、本人は毎週の勤務を希望したら、他の工程も組めるか調べます。仕事量が足りなければ、その理由を本人に返します。自分の職場では、兼務になっている工程を一つ選び、通常週と繁忙週で量・教える人の勤務・求人として提示できる条件を比べます。',
    note: '自分の職場の工程・勤務・評価を書き込む',
    proofQuestion: '「まで」に直せば原稿とは一致します。でも、何時までかは原稿にもありません。店への確認まで頼むなら、注文の範囲と対価、判断を返す人を誰が決めますか。',
  },
  support: {
    path: 'support-organization-checklist', link: '支援機関が担当と費用を調べる', heading: '費用があるのに人がいない時、誰が返事をするか',
    deck: '企業訪問と通勤介助を、担当者の勤務・代行・費用につなぐ',
    text: '仕事探しの段階から企業を訪ね、働き始めてからも支えるには、その仕事を職員の勤務に入れる必要があります。帰りの介助では、提供事業所が夕方の勤務と代行を組めるか確認します。出版社への訪問では、支援機関の管理者が訪問、初めて行く職員への同行、普段の業務の代行に要る時間を見積もり、費用を決める担当に照会します。',
    sampleTitle: '支援機関から本人に返す文例', sample: '帰りの介助は、木曜に提供事業所が勤務表を確認します。出版社への訪問は費用の承認待ちです。支援機関の担当から金曜に、決まったことと返事を待っていることをお伝えします。訪問を待つ間に、編集者から原稿の見本を見せてもらう方法もあります。職場に何を伝えるかは、一緒に決めましょう。',
    exercise: '初回だけ介助者が見つかったら、翌週の勤務と欠員時の代行を誰が確認し、本人にいつ返しますか。自分の地域で「予算はあるが担当が決まらない」と「担当はいるが費用が決まらない」を一つずつ想定し、照会先と返答期限を比べます。',
    note: '自分の機関の担当・代行・費用を書き込む',
    proofQuestion: '見本を読むだけなら自宅でもできます。本人が現場も見たいと言ったら、訪問の同行や帰りの手配に、誰の勤務を何時間使えますか。まだ手配できないことは、誰が本人に返しますか。',
  },
} as const;

export const proofreadingExampleHref = '#proofreading-example';

type ExampleProps = { kind: keyof typeof roles; nextAction: ReactNode };

export default function ProofreadingFlagshipExample(props: ExampleProps) {
  const isolated = useNextSiteLinkMode() === 'isolated_root';
  const [requested, setRequested] = useState(false);
  useEffect(() => {
    const follow = () => {
      if ([proofreadingExampleHref, '#proofreading-note'].includes(window.location.hash)) setRequested(true);
    };
    follow();
    window.addEventListener('hashchange', follow);
    return () => window.removeEventListener('hashchange', follow);
  }, []);
  // Keep an opened exercise mounted so an unfinished note survives in-page links.
  return !isolated || requested ? <Exercise {...props} /> : null;
}

function Exercise({kind, nextAction}:ExampleProps) {
  const detail = useRef<HTMLDetailsElement>(null);
  const memo = useRef<HTMLDetailsElement>(null);
  const resolveHref = useNextSiteHref();
  const role = roles[kind];
  const exampleHref = resolveHref(base + '/' + role.path + proofreadingExampleHref);
  useEffect(() => {
    function followFragment() {
      const openMemo = window.location.hash === '#proofreading-note';
      if (!detail.current || (!openMemo && window.location.hash !== proofreadingExampleHref)) return;
      const parent = detail.current.parentElement?.closest('details');
      if (parent) parent.open = true;
      detail.current.open = true;
      if (!openMemo) detail.current.scrollIntoView?.({block:'start'});
      if (openMemo && memo.current) {
        memo.current.open = true;
        memo.current.scrollIntoView({ block: 'start' });
      }
    }
    followFragment();
    window.addEventListener('hashchange', followFragment);
    return () => window.removeEventListener('hashchange', followFragment);
  }, []);
  function downloadExample() {
    const questionUrl = new URL(modelQuestionHref, window.location.origin).href;
    const lines = [title + '（架空の相談）', 'まちの校正室の見本（架空）', laterOrder, '店の原稿　' + proof.original, '印刷前の紙面　' + proof.print, role.proofQuestion, role.sampleTitle, role.sample,
      '自分の場で考えること', role.heading, role.text, role.exercise,
      'この事例の背景にあるNBLの問い　' + questionUrl,
      edition + '　' + new URL(exampleHref, window.location.origin).href];
    const url = URL.createObjectURL(new Blob([lines.join('\n\n') + '\n'], { type: 'text/plain;charset=utf-8' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'nbl-proofreading-' + kind + '.txt';
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <section id="proofreading-example" className={styles.example} aria-labelledby="proofreading-example-title">
      <details ref={detail}>
        <summary className={styles.cover}>
          <span className={styles.kicker}>ある相談から　｜　架空の例</span>
          <h2 id="proofreading-example-title">{title}</h2>
          <span className={styles.deck}>{role.deck}</span>
        </summary>
        <div className={styles.body}>
          <p className={styles.lead}>夕方まで働きたい人が、町の出版社に関心を持ちました。求人票はまだありません。本人の了解を得て、支援者が出版社に仕事の中身を尋ねます。</p>
          <dl className={styles.scene}>{scene.map(([who, words]) => <div key={who}><dt>{who}</dt><dd>{words}</dd></div>)}</dl>
          <section className={styles.application}>
            <h3>{role.heading}</h3>
            <p>{role.text}</p>
            <div className={styles.sample}>
              <h4>{role.sampleTitle}</h4><p>{role.sample}</p>
              <button type="button" onClick={downloadExample}>この文例を保存（txt）</button>
            </div>
            {kind === 'support' && <p><strong>出版社に聞くのは、本人が選んだことだけ。</strong> この段階なら「校正に使う原稿の見本を拝見できますか」と尋ねられます。名前も帰宅介助の事情も添える必要はありません。</p>}
            <p>{role.exercise}</p>
            <figure className={styles.proof}>
              <figcaption>まちの校正室から　店頭受け取りの案内（架空の見本）</figcaption>
              <dl><div><dt>店の原稿</dt><dd>{proof.original}</dd></div><div><dt>印刷前の紙面</dt><dd>{proof.print}</dd></div></dl>
              <p>{laterOrder}</p>
              <p>{role.proofQuestion}</p>
            </figure>
            <details id="proofreading-note" ref={memo} className={styles.memo}><summary>{role.note}</summary>
              <FlagshipDecisionNote kind={kind} contextId="proofreading-before-job-opening" contextTitle={title + '（架空）'}
                question={role.heading} sourceHref={proofreadingExampleHref}
                publicContext={[...scene.map(item => item.join('　')), laterOrder, '店の原稿　' + proof.original, '印刷前の紙面　' + proof.print, role.proofQuestion, role.text, role.sample]}
                exercise={role.exercise}
                references={[
                  { label: edition, href: exampleHref },
                  { label: 'この事例の背景にあるNBLの問い', href: modelQuestionHref },
                ]} />
            </details>
            <p className={styles.related}>{nextAction}</p>
          </section>
          <nav className={styles.connections} aria-label="同じ校正の例を別の立場で考える">
            <h3>同じ相談を、別の立場から考える</h3>
            {Object.values(roles).filter(item => item !== role).map(item =>
              <Link key={item.path} href={base + '/' + item.path + proofreadingExampleHref}>{item.link}</Link>)}
            <Link href={modelQuestionHref}>この事例の背景にあるNBLの問いを読む</Link>
          </nav>
          <p className={styles.related}>{kind === 'support' ? <Link href="/materials/policy#trace-missing-support">勤務を組む人が足りない時と、費用が認められない時の政策案を読む</Link> :
            kind === 'work' ? <Link href="/materials/textbook#try-work-design">教える人の勤務をどうつくるか、実践テキストで考える</Link> :
            <Link href={base + '/first-day-assistance#matsue'}>松江の実例を読む　出社を望んだデザイナーに、会社と市はどう応えたか</Link>}</p>
        </div>
      </details>
    </section>
  );
}
