import { useEffect, useState } from 'react';
import Link from 'next/link';
import { concert, DecemberFeature } from '@/components/axiom/DecemberFeature';
import s from '@/components/axiom/DecemberFeature.module.css';

const options = [
  { count: 5, caption: '店長の予想', response: '午後三時に売り切れた。閉店まで、棚は空いたまま。', review: '店長の読みは当たった？　売上帳で分かるのは、少なくとも5人が買ったこと。棚を見て、何も言わずに帰った人は載らない。' },
  { count: 12, caption: '書店員の予想', response: '午後三時に5冊目が売れた。そのあと、会社帰りの3人が、1冊ずつ買っていった。', review: '8冊が売れ、4冊が残った。12冊の予想は外れた。でも、5冊で止めていたら見えなかったお客さんがいた。残った4冊を置く場所と、仕入れに使えるお金も考えたい。' },
] as const;

export default function Bookshop() {
  const [order, setOrder] = useState<number | null>(null);
  const [shift, setShift] = useState(false);
  const [tried, setTried] = useState<number[]>([]);
  const [six, setSix] = useState(false);
  const [checks, setChecks] = useState(false);
  const [thursday, setThursday] = useState(false);
  useEffect(() => {
    let state = history.state?.nblBookshop;
    try { state = JSON.parse(sessionStorage.getItem('nbl:bookshop:' + history.state?.key) || 'null') || state; } catch {}
    if (state) { setOrder(state.order); setShift(!!state.shift); setTried(state.tried || []); setSix(!!state.six); setChecks(!!state.checks); setThursday(!!state.thursday); }
  }, []);
  useEffect(() => {
    const entryKey = history.state?.key;
    const save = () => {
      const state = { order, shift, tried, six, checks, thursday };
      if (entryKey) { try { sessionStorage.setItem('nbl:bookshop:' + entryKey, JSON.stringify(state)); } catch {} }
      if (history.state?.key === entryKey) history.replaceState({ ...history.state, nblBookshop: state }, '');
    };
    window.addEventListener('pagehide', save);
    document.addEventListener('click', save, true);
    return () => { save(); window.removeEventListener('pagehide', save); document.removeEventListener('click', save, true); };
  }, [order, shift, tried, six, checks, thursday]);
  const choose = (i: number) => { setOrder(i); setTried(previous => [...new Set([...previous, i])]); };
  const pick = order == null ? null : options[order];
  return <DecemberFeature path="/bookshop" title="5冊仕入れて、5冊売れた。" description="火曜の本屋で、あなたは何冊注文しますか。水曜に働く二人の話を聞くと、売上帳も勤務表も違って見えてくる。">
    <header className={s.spread}>
      <div>
        <p className={s.kicker}>仕事の分かれ道　／　書店の火曜と水曜</p>
        <h1>5冊仕入れて、<br />5冊売れた。</h1>
        <p className={s.deck}>店長の読みは、当たったのだろうか。</p>
        <p>歌では予約5冊に、店長が6冊を提案した。次の火曜。今度の新刊は予約が3冊。店長の予想は5冊。<br />書店員は、12冊はいけると言う。</p>
        <p>「この本を好きそうな人、うちでは予約しないんです。帰りに寄って、棚から選ぶから」</p>
        <a className={s.listen} href={concert + '#t19'}>19　わたしにも相談してよ　↗</a>
      </div>
      <img src="/editions/music-art/19.jpg" alt="点滴のしずくが青い本になって読者へ届く。手前では店長が本の山に一冊足す。" />
    </header>
    <div className={s.body}>
      <p className={s.note}>音楽フェスの二つの歌から生まれた架空の書店です。ここでの売れ方や勤務の例は、考えるために作りました。</p>
      <section>
        <p className={s.kicker}>火曜　午後二時　／　発注の締切</p>
        <h2>あなたなら、何冊入れますか。</h2>
        <p>同じ日に、1人1冊ずつ買いたい人が来ます。売り切れたその日は、取り寄せも追加の入荷もありません。</p>
        <div className={s.order} role="group" aria-label="初回の発注数を選ぶ">
          {options.map((o,i) => <button key={o.count} type="button" aria-pressed={order === i} onClick={()=>choose(i)}>
            <span>{o.caption}</span><strong>{o.count}冊</strong><span>発注する</span>
          </button>)}
        </div>
        <div className={s.ledger} aria-live="polite" aria-atomic="true">
          {pick ? <>
            <p className={s.kicker}>発売日　／　閉店後の売上帳</p>
            <div className={s.books} aria-hidden="true">
              {Array.from({length:pick.count}, (_,i)=><i key={i} data-sold={i<8} />)}
            </div>
            <h3>販売 {Math.min(pick.count,8)}冊　残り {Math.max(pick.count-8,0)}冊</h3>
            <p>{pick.response}</p><p>{pick.review}</p>
            <button type="button" onClick={()=>choose(order === 0 ? 1 : 0)}>同じ日に{order === 0 ? '12冊' : '5冊'}入れていたら →</button>
          </> : <p>注文を一つ選ぶと、その日の売上帳が開きます。もう一方の仕入れ方も試せます。</p>}
        </div>
        {tried.length === 2 && <div className={s.answer}>
          <button type="button" aria-expanded={six} onClick={() => setSix(!six)}>歌の店長の「6冊なら」を試す</button>
          {six && <><h3>販売6冊　残り0冊</h3><p>この短編の同じ日に6冊入れたら、6冊目まで売れて棚は空く。仕入れは5冊より1冊増え、12冊より6冊少ない。売上帳だけを渡されたら、7人目がいたか答えられるだろうか。</p><p>12冊の分岐では8人が買ったと分かった。6冊の帳簿だけでは、その2人も、黙って帰った人も見えない。売り切れは、需要を全部つかんだ証拠にはならない。</p></>}
        </div>}
        <details open={checks} onToggle={event => setChecks(event.currentTarget.open)}><summary>現実の店で、二人なら何を確かめる？</summary>
          <p>同じ日は二度来ない。次の新刊では、店長が予約の動きを、書店員が売り切れた時刻とその後の取り寄せを記録する。取次に追加できる時刻を聞き、初回を抑えて追加する案も比べる。記録する時間も勤務に入れる。</p>
          <p>黙って帰った人の数は、まだ分からない。売上と利益も違う。返品の条件や、ほかの本に使えた棚の広さで、次の判断は変わる。</p>
        </details>
      </section>
      <section id="wednesday">
        <p className={s.kicker}>水曜　正午　／　休憩まであと一人</p>
        <h2>「休めました」の、もう一人。</h2>
        <div className={s.duet}>
          <img loading="lazy" src="/editions/music-art/20.jpg" alt="注文の皿を両手に持つ、もう一つの店の歌い手" />
          <div>
            <p>書店員の通院は水曜。店長は仕入れの相談を火曜に移した。水曜のレジは同僚が引き受けた。</p>
            <p>勤務表には、ちゃんと休憩がある。<br />十二時になっても、列が途切れない。</p>
            <a className={s.listen} href={concert + '#t20'}>20　お互いさま、何名さま？　↗</a>
          </div>
        </div>
        <h3>店長から、二人への返事</h3>
        <blockquote>「休みは確保しました。火曜に仕入れを相談しましょう。水曜のお昼は交代でお願いします」</blockquote>
        <p>発注ボタンを押すのは誰だろう。正午にレジを代われるのは誰だろう。</p>
        <button className={s.action} type="button" aria-expanded={shift} aria-controls="roster" onClick={()=>setShift(!shift)}>{shift ? '最初の返事に戻る' : '勤務表を組み直した店長の返事を読む'}</button>
        <div hidden={!shift} id="roster" className={s.answer}>
          <p>「火曜に予算内で何冊入れるかは、あなたに任せたい。私の予想も持っていきます。水曜に追加する分の上限だけ二人で決めて、その日は私が発注します。休みの日に連絡はしません」</p>
          <p>「正午からのレジは私が代わります。取次との面談は、先方と相談して木曜の空き時間に移しました。応援が来なければ、配達の受付を私が一時止めます」</p>
          <p>これで一度試すか、それぞれに聞く。翌日、発注も休憩も実際にできたか確かめる。仕入れの判断も、昼の応援も、店長が勤務と評価に残す。</p>
        </div>
        <p>本人は担当を渡して休みたいかもしれない。店長に予算を動かす権限がなければ、本部が返事をする日が要る。二人の意向と店の条件で、この案も変わる。</p>
        <details open={thursday} onToggle={event => setThursday(event.currentTarget.open)}>
          <summary>木曜。勤務表には二人とも「休めた」とある。</summary>
          <p>「病院に行けたし、注文も自分で決められた。でも来週の新刊、私に相談せずに発注したのはどうして？」</p>
          <p>「私も昼には座れましたよ。取次の人から二度、電話が来たけど」</p>
          <p>引き継いだのは、水曜の追加注文まで。来週の選書を誰が決めるかは、本人にもう一度聞く。昼の電話は誰が取るか。その人が外せる仕事は何か。店長は、二人の返事を聞いてから次の勤務表をつくる。</p>
          <p>あなたなら、今週うまくいった何を残して、何を変えますか。</p>
          <p><Link href="/case-readings?case=role-evaluation-growth#case-detail">担当を続けたい人の話を読む</Link>　／　<Link href="/case-readings?case=coworker-burden-redesign#case-detail">応援に入った人の話を読む</Link></p>
        </details>
        <nav className={s.links} aria-label="自分の職場で使う">
          <Link href="/case-readings#own-decision-note">残したい仕事と、手放したい仕事を書く</Link>
          <Link href="/work-design-views-guide?system=WDG2-04#time-prepare">交代する人が外せる仕事を決める</Link>
          <Link href="/support-organization-checklist#own-decision-note">応援の費用と返答日を確かめる</Link>
        </nav>
      </section>
      <section className={s.last}>
        <p className={s.kicker}>2036年　／　あなたの仕事をAIが引き受けたら</p>
        <h2>あなたに返ってきたのは、<br />何の時間ですか。</h2>
        <p>この書店でAIに売上帳だけを渡したら、来週の仕入れは何冊になるだろう。5冊しか置かなかったことも、書店員が見ていたお客さんのことも伝わるだろうか。</p>
        <p>もしレジに入った回数だけで次の担当を決めたら、あの書店員はずっとレジの担当かもしれない。売上帳にないお客さんに気づく力を、次の仕入れに生かせるだろうか。</p>
        <nav className={s.links} aria-label="次の一曲と読み物">
          <a href={concert+'#t22'}>22　未来が相談に来たよ　↗</a>
          <Link href="/theory-method-trust#nbl-future">二つの未来を読む</Link>
          <Link href="/questions">選べなかった仕事は、誰の記録に残るのか。</Link>
          <Link id="estimate" href="/edition-inspection#estimate">もう一つの物語　弁当箱の傷が減ったら、検品の注文も半分に？</Link>
          <Link href="/december-brief">雇用の質を、制度はどこまで問えるか</Link>
        </nav>
      </section>
    </div>
  </DecemberFeature>;
}
