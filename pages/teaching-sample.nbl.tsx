import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import PageSeo from '@/components/PageSeo';
import { AxiomNextSiteHeader, AxiomNextSiteFooter } from '@/components/axiom/AxiomNextSiteChrome';
import { AxiomNextSiteLinksProvider } from '@/components/axiom/AxiomNextSiteLinks';

const files = '/downloads/teaching-library';
const textLink = 'font-semibold text-[var(--nbl-action)] underline underline-offset-4';

const prompts = [
  ['これまでの評価', 'どんな操作を教えたか。本人とどう確かめ、評価にどう残すか。'],
  ['来週の分担', '誰がいつ質問を受け、代わりにどの仕事を減らすか。夜勤の人はどうするか。'],
  ['条件が変わったら', '手順カードで質問がなくなったとき、評価と分担のどちらを変えるか。'],
  ['本人への返事と見直し', '本人が別案を出せる方法、確認する日、残業や負担が増えたときの見直し先。'],
];
export default function TeachingSample() {
  const [status, setStatus] = useState('');
  function downloadMemo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const values = prompts.map(([title]) => String(data.get(title) || '').trim());
    const text = ['管理職の演習　教える係を断ったら', '架空の場面についての演習メモ', ...prompts.map(([title], i) => title + '　' + (values[i] || '未記入')), window.location.origin + '/teaching-sample'].join('\n\n');
    const href = URL.createObjectURL(new Blob([text], {type: 'text/plain;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = href;
    link.download = 'nbl-work-evaluation.txt';
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(href), 30000);
    setStatus('保存操作を行いました。端末のダウンロード先をご確認ください。');
  }
  return (
    <AxiomNextSiteLinksProvider mode="isolated_root" published={false}>
      <PageSeo title="管理職の演習　教える係を断ったら｜Next Being Lab" description="教える係を断った人のこれまでの貢献と来週の分担を、主任の立場で考える25分の演習です。" path="/teaching-sample" noIndex />
      <AxiomNextSiteHeader currentPath="/teaching-sample" />
      <main className="mx-auto max-w-4xl px-5 pb-16 pt-10 text-slate-900 sm:px-8">
        <Link href="/projects#project-inquiry" className={textLink}>プロジェクトに戻る</Link>
        <header className="mt-7 overflow-hidden rounded-xl bg-[#f8f4ea] md:grid md:grid-cols-[3fr_2fr]">
          <div className="p-5 sm:p-7">
            <p className="text-sm font-semibold text-[#293b78]">人事・管理職のための演習 · 25分</p>
            <h1 className="mt-3 text-3xl font-bold leading-tight text-[#293b78] sm:text-4xl">教える係を断ったら、今までの仕事はどう評価する？</h1>
            <p className="mt-4 leading-8">操作を教えてきた入力担当者が、来週は入力に集中したいと言いました。主任になって、これまでの貢献を評価する一行と、来週の勤務表の一行を書きます。</p>
            <nav className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2" aria-label="演習の進め方">
              <a href="#read-sample" className={textLink}>場面を読む</a>
              <a href="#memo" className={textLink}>自分で書く</a>
              <a href="#reuse" className={textLink}>記入例を見る</a>
            </nav>
          </div>
          <Image src="/images/nbl-issue-ict-cover.webp" width={1200} height={800} alt="同僚のタブレットを指さし、操作を一緒に確かめる職員" className="h-auto w-full md:h-full md:object-cover" />
        </header>

        <section className="mt-10" aria-labelledby="read-sample">
          <h2 id="read-sample" className="scroll-mt-28 text-2xl font-bold">手元で読んで進行を確かめる</h2>
          <p className="mt-3 leading-8">参加者は「何を評価するか」「誰が来週の質問を受けるか」を書きます。進行役は、手順を直して質問がなくなった条件を後から読み上げ、勤務と評価のどこが変わるかを聞きます。</p>
          <ul className="mt-3 space-y-2">
            <li><a href={files + '/ict-participant.txt'} download className={textLink}>参加者用の場面と記入課題を保存（TXT）</a></li>
            <li><a href={files + '/ict-facilitator.txt'} download className={textLink}>進行表と二つの判断例を保存（TXT）</a></li>
          </ul>
          <p className="mt-3 leading-8">この二つのファイルは手元で読むための見本です。研修での複製・配布や改変には別途確認が必要です。いますぐ読み合わせたい方は、<Link href="/edition-ict#meeting" className={textLink}>無料の15分台本</Link>を掲載条件でお使いください。</p>
          <p className="mt-2 leading-8">事業所報告で確認できるのは、入力などを担当する職員が同僚の端末操作を助けていたことです。教材の登場人物の希望や勤務、評価は創作です。 <Link className={textLink} href="/edition-ict#meeting">NBLのICT特集と無料台本</Link>・<a className={textLink} href="https://www.ref.jeed.go.jp/2023/2023529.html">JEEDの事業所報告 第3節（2）</a></p>
        </section>


        <section className="mt-10" aria-labelledby="memo">
          <h2 id="memo" className="scroll-mt-28 text-2xl font-bold">主任として、評価と勤務表に一行ずつ</h2>
          <p className="mt-3 leading-8">まず、同僚から来週も質問が来ると考えて書きます。次に、手順カードを置いたら夜勤でも質問がなくなったとします。もう教える必要がなければ、先月教えた仕事の評価も変わるでしょうか。</p>
          <p className="mt-3 leading-8">架空の場面で練習します。実際の氏名や相談内容は記入しないでください。入力内容は送信されません。必要な場合はページを離れる前に保存してください。</p>
          <form className="mt-4 grid gap-4 rounded-lg border border-slate-300 bg-slate-50 p-4 sm:p-6" onSubmit={downloadMemo} onChange={() => setStatus('')}>
            {prompts.map(([title, hint]) => (
              <label className="grid gap-1 font-semibold" key={title}>{title}
                <span className="font-normal leading-7">{hint}</span>
                <textarea className="rounded border border-slate-500 bg-white p-2 font-normal" rows={2} maxLength={1000} name={title} />
              </label>
            ))}
            <div>
              <button className="min-h-11 rounded-md bg-[var(--nbl-action)] px-4 py-2 font-semibold text-white" type="submit">演習メモを保存（TXT）</button>
              <p className="mt-2" role="status">{status}</p>
            </div>
          </form>
          <details id="reuse" className="mt-5 scroll-mt-28 leading-8"><summary className={textLink}>記入例と比べる</summary>
            <p className="mt-3">評価の例　同僚が一人で入力できるよう、つまずいていた箇所を一緒に確かめ、操作を教えた。教えた時間を本人と確認し、入力件数だけで成績を決めない。</p>
            <p className="mt-3">分担の例　端末担当と相談し、火曜と木曜の15時から15分ずつ質問を受ける時間をつくる。主任がその分の集計を翌日に移す。夜勤の対応も決め、金曜に本人と担当者に負担が増えていないか聞く。</p>
            <p className="mt-3">手順カードで足りるようになったら、質問当番を続けるかを見直します。先月、同僚が自分で操作できるようになるまで教えたことは、評価に残ります。</p>
          </details>
        </section>

        <section className="mt-10" aria-labelledby="other-learning">
          <h2 id="other-learning" className="text-2xl font-bold">研修・会議の題材を選ぶ</h2>
          <ul className="mt-3 space-y-2">
            <li><Link className={textLink} href="/materials/textbook#chapter-8">仕事を覚えた人が、次の役割や学習の機会を選べるようにする（実践テキスト）</Link></li>
            <li><Link className={textLink} href="/learning/first-day-meeting.html">企業と支援機関が、応募前に返せる条件を整理する（会議教材）</Link></li>
            <li><Link className={textLink} href="/toolkit-studio#toolkit-studio-modules">体調と勤務、分担や引継ぎなどから研修素材を探す（図解・研修素材）</Link></li>
          </ul>
        </section>

        <section className="mt-10" aria-labelledby="after">
          <h2 id="after" className="text-2xl font-bold">演習で出た案を現場で検討する</h2>
          <p className="mt-3 leading-8">翌週、別の上司にこう尋ねてみます。「指導を断った人に、また質問が来ました。誰が受けますか。これまでに教えた仕事は、どう評価しますか」。無料の台本と自社の手順で引き継げれば、そこで十分です。説明を毎回やり直すなら、その人の時間も比較に入れます。</p>
          <ul className="mt-3 space-y-2">
            <li><Link className={textLink} href="/case-readings?case=role-evaluation-growth#decision-note">相談事例で、本人が別案や保留を面談に持っていく</Link></li>
            <li><Link className={textLink} href="/work-design-views-guide?system=WDG2-09#guide-detail">仕事設計ガイドで、追加する仕事と外す仕事、評価を決める</Link></li>
            <li><Link className={textLink} href="/support-organization-checklist?theme=employer&view=organization#support-workbench">体制改善ツールで、勤務・費用・担当の判断を組織に返す</Link></li>
          </ul>
          <p className="mt-3 leading-8">教材の誤りや、条件を変えたときの別案があれば、版・該当箇所・変更案をメモしてください。寄せ方はNBLの案内で確認できます。 <Link href="/public-collaboration#proposal" className={textLink}>資料の訂正・別案</Link></p>
        </section>
      </main>
      <AxiomNextSiteFooter />
    </AxiomNextSiteLinksProvider>
  );
}
