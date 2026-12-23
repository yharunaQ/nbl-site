import WorkDesignFigure from './WorkDesignFigure';
import { routes, routeId, type Route } from './workDesignRoutes';
import { workDesignEntry } from './workDesignEntryPoints';
import { ArrowRight, GitFork } from 'lucide-react';
import type { MouseEvent } from 'react';
import Link from 'next/link';
import styles from './WorkDesignGuideLayout.module.css';

type Sheet = {
  voice: string;
  hinge: string;
  tryIt: string;
  review: string;
  link: [string, string];
  evidence: string;
};
export const sheets: Record<string, Sheet> = {
  'WDG2-01': {
    voice: '「相談は聞いてくれました。来月のシフトは、いつ決まるんですか」',
    hinge:
      '面談は木曜。勤務表が固まるのは水曜です。よく話を聞けても、その順番では希望が来月の表に入りません。',
    tryIt:
      '本人が希望する二つの時間帯だけを、相談担当から勤務表を作る主任へ。火曜正午までに主任が本人に可否を返し、不在なら副主任が答えます。',
    review:
      '間に合わなければ、本人が待てるかを確認。主任が仮の枠を確保できるか店長に尋ね、確定日を返します。沈黙を同意として表に載せません。',
    link: ['/ask-for-work', '返事が欲しい日を添えて頼む'],
    evidence: '0004',
  },
  'WDG2-02': {
    voice: '「火曜だけ交代を頼みたい。病名まで朝礼で話すんですか」',
    hinge:
      '交代する人が知りたいのは、何時からどの電話を取るか。詳しい事情まで全員に伝えると、異動先でも話が一人歩きします。',
    tryIt:
      '本人と主任で、当番表には「火曜15時から受付交代」とだけ書く案を確認します。別の情報が要るときは、目的と相手、保管期限を先に本人と決めます。',
    review:
      '一週間後、交代ができたかと、思わぬ相手に伝わっていないかを別々に確認。共有を取りやめたいときは主任が以後の配布を止め、回収できる範囲を伝えます。',
    link: ['/ask-for-work', '伝える範囲を自分で選ぶ'],
    evidence: '0007',
  },
  'WDG2-03': {
    voice: '「見本どおり詰めたのに、また全部やり直しです」',
    hinge:
      '箱の並びが途中で変わりました。机の見本は昨日のまま。本人にもう一度教えても、別の班が同じ見本で詰めています。',
    tryIt:
      '班長が新しい見本に切替時刻と対象の注文番号を付け、古い見本を回収します。本人が最初の一箱を確かめ、違っていたら出荷前に止められるようにします。',
    review:
      '次の変更で、見本を替えた時刻と手直しの発生を照合。見本が最新でも迷うなら、向きや手触りをどう確かめたいか、本人と一箱を開けて試します。',
    link: ['/edition-inspection', '検品する人が気づいたことを読む'],
    evidence: '0029',
  },
  'WDG2-04': {
    voice: '「水曜は早く帰れます。でも木曜の朝、昨日の注文が全部残っています」',
    hinge:
      '15時の退勤までに、引継ぎにも10分かかります。15時に電話番を替えるだけだと、最後の一本で通院に間に合わなくなります。急に離れる日は、注文のどこまで確認したかを残し、代わる人がそこから再開します。',
    tryIt:
      '水曜は14時40分に電話を交代。本人が14時50分までに未決の注文を伝え、残り10分で片付けます。主任は交代する人の棚卸しを自分の勤務内に移します。得意先への翌日の提案は本人が続けます。',
    review:
      '二回の水曜と翌朝を比べます。通院、帰宅後の疲れ、未処理の注文、主任の残業のどれかに無理があれば、受注の締切や人員を店長と再検討。交代が来ない日は主任がその場で電話を引き取ります。',
    link: ['/plan-work', '二人の勤務時間に収まるか計算する'],
    evidence: '0010',
  },
  'WDG2-05': {
    voice: '「字幕は読めます。でも、訂正したいときにはもう次の議題です」',
    hinge:
      '難聴のある担当者に届いた数字が「15」か「50」か。字幕を待つ数秒の間に発注数が決まります。確かめてから返事をする時間が要ります。',
    tryIt:
      '本人が使いたい方法を聞き、司会が注文表に確定前の数字を出します。発言でもチャットでも訂正できるよう、確認を待ってから次へ。記録係の入力時間も会議に含めます。',
    review:
      '次の会議で訂正が決定に間に合ったかを本人と確認。接続が切れたら数量の決定を保留し、表で再確認してから担当者が発注します。',
    link: ['/materials/guide#p12', '聞こえ方と情報の受け取り方を読む'],
    evidence: '0033',
  },
  'WDG2-06': {
    voice: '「実習ではできた入力です。初日は自分の道具を使えますか」',
    hinge:
      '読み上げが動いたのは学校の端末。会社の端末には持ち込めません。そのまま入力速度を測っても、仕事を覚えたかは分かりません。',
    tryIt:
      '本人の了解を得て、採用担当が情報担当と試用時間を確保。応募の締切前に、会社の端末と架空の伝票で読み取りから送信まで試し、使える方法と初日の担当を本人に返します。',
    review:
      '準備が遅れたら採用担当が別日や別の方法を提案します。本人が応募を選んだ場合は、配属先でも同じ設定で動くか、初日に一緒に確かめます。',
    link: ['/first-day-assistance', '入社前に介助の手配を確かめた例へ'],
    evidence: '0002',
  },
  'WDG2-07': {
    voice: '「主治医に『軽作業です』と伝えました。どの作業を指していますか」',
    hinge:
      '伝票整理には、座って番号を照合する時間と、重い束を棚へ戻す時間があります。仕事の名前だけでは、どこを相談すればよいか決まりません。',
    tryIt:
      '本人が相談したい工程を選び、上司が重さ・回数・連続時間と台車を使う案を紙にします。本人が望めば、支援者が次の受診に向けて質問を一緒に整理。医療側には体調上の留意点を尋ねます。',
    review:
      '上司は助言を踏まえ、変更できる工程と開始日を本人へ。確認が済むまで無理な運搬を避け、代わる人の時間を確保。受診日を待てない時は相談先に連絡方法を確認します。',
    link: ['/plan-support', '訪問を頼める人と時間を確認する'],
    evidence: '0028',
  },
  'WDG2-08': {
    voice: '「私が30分代わります。その間のレジは誰が見ますか」',
    hinge:
      '応援を一人決めても、レジを空けられなければ休憩は始まりません。勤務表の同じ30分が二か所で使われています。',
    tryIt:
      '店長がピークの30分を勤務表で重ね、品出しを後にできる日だけ担当をレジに移します。納品と重なる日は追加勤務の費用を計算し、地区責任者に枠を求めます。',
    review:
      '一週間、休憩に出られた時刻、品出しの遅れ、残業を一緒に点検します。欠員の日は店長が売場の作業を減らす判断を引き受け、その都度の善意に任せません。',
    link: ['/materials/policy#shared-time', '同じ30分を二度、予算に入れないために'],
    evidence: '0104',
  },
  'WDG2-09': {
    voice: '「みんなに操作を教えた月ほど、私の評価が下がります」',
    hinge:
      '入力件数だけが評価表に残ります。教えた人が速くなるほど、質問を引き受けた本人の順位は下がります。',
    tryIt:
      '上司は今月の指導時間と、教わった人が自分で処理できた工程を評価面談に持ち込みます。来月も教えたいかは別に聞き、希望するなら件数目標と研修時間を調整。人事が手当や昇格の扱いを開始前に返します。',
    review:
      '一か月後、評価、賃金、本人が学びたかった仕事の時間を確認します。教える役を断っても、すでに教えた実績は残し、上司が次の当番を決めます。',
    link: ['/edition-ict#meeting', '教える時間を勤務表に書いてみる'],
    evidence: '0065',
  },
  'WDG2-10': {
    voice: '「出勤は増えました。夕飯をつくる力が残りません」',
    hinge:
      '試したのは週四日の出勤。実際には欠員のため、約束した途中休憩が取れない日が続いていました。比較したかった働き方はまだ試せていません。',
    tryIt:
      '本人がいったん前の勤務に戻ることを選んだら、上司は当番を組み直します。休憩を確保できる日だけ再度試す案と、今のまま日数を増やさない案を並べます。',
    review:
      '再開を望む場合は初週の終わりに、休憩の実施、本人が確かめたい帰宅後の暮らし、収入、交代者の負担を照合。つらさが増せば予定日を待たず中断し、連絡先は先に決めます。',
    link: ['/support-organization-checklist', '支援が実際に届いたかを確かめる'],
    evidence: '0008',
  },
};

export default function WorkDesignSheet({
  id,
  choose,
  follow,
  href,
}: {
  id: string;
  choose: (route: Route) => void;
  follow: (e: MouseEvent<HTMLAnchorElement>, id: string) => void;
  href: (id: string) => string;
}) {
  const sheet = sheets[id],
    [purpose, rows] = routes[id];
  return (
    <div id="guide-handbook" className={styles.atlas}>
      <div id="guide-knowledge" style={{ scrollMarginTop: '7rem' }}>
        <p className={styles.outcome}>
          この設計で目指すこと　<strong>{purpose}</strong>
        </p>
        <WorkDesignFigure id={id} />
      </div>
      <figure id={id === 'WDG2-04' ? 'time-prepare' : undefined}>
        <figcaption>
          <GitFork aria-hidden="true" />
          どこまで共通にし、何を選べるようにするか
        </figcaption>
        <p>
          どの案からでも始められます。規模や地域、仕事の内容と、本人が力を出しやすい方法に合わせて組み合わせてください。
        </p>
        <div className={styles.axis} aria-hidden="true">
          <span>設計の範囲</span>
          <span>職場で使う工夫</span>
          <span>試した後に見ること</span>
        </div>
        {rows.map((row, i) => {
          const [signal, action, check, num] = row,
            next = routeId(num);
          return (
            <div
              className={styles.branch}
              key={signal}
              id={
                id === 'WDG2-04' && !i
                  ? 'time-interruption'
                  : id === 'WDG2-05' && !i
                    ? 'access-real-work'
                    : undefined
              }
            >
              <h2>
                <b>{['普段から', '必要なとき', '本人と試す'][i]}</b>
                {signal}
                <ArrowRight size={19} aria-hidden="true" />
              </h2>
              <div>
                <strong>変更案</strong>
                {action}
                <button
                  type="button"
                  aria-label={signal + 'の変更を案に加える'}
                  onClick={() =>
                    choose([
                      ['共通の仕組み', '必要時の手配', '本人と試す方法'][i] + '・' + signal,
                      action,
                      check,
                      num,
                    ])
                  }
                >
                  ＋ 案に加える
                </button>
              </div>
              <div>
                <strong>見直し</strong>
                {check}
                <a href={href(next)} onClick={(e) => follow(e, next)}>
                  関連　{workDesignEntry(next)?.heading} →
                </a>
              </div>
            </div>
          );
        })}
      </figure>
      <p className={styles.condition}>
        本人が望む仕事と試さない選択、伝えてよい範囲を確認。実施前に、必要な人手・費用の決裁者、途中で止める連絡先、見直す日を決めます。
      </p>
      <details key={id}>
        <summary>職場の例を一つ見る　{sheet.voice}</summary>
        <p>{sheet.hinge}</p>
        <p>
          <b>試す案　</b>
          {sheet.tryIt}
        </p>
        <p>
          <b>見直し　</b>
          {sheet.review}
        </p>
        <Link href={sheet.link[0]}>{sheet.link[1]} →</Link>
      </details>
      <div className={styles.sheetLinks}>
        <a href="#workplace-design-package">会議用の案を書く・下書きを開く →</a>
        <Link href={'/materials/research/NBL-RK-' + sheet.evidence}>関連する研究抄録</Link>
      </div>
      <div className={styles.printBrief}>
        <h2>一緒に決めること</h2>
        {[
          '事業上の狙い・本人が望む仕事・守る条件',
          '変更案と期間・担当と代行・勤務と費用',
          '中止や変更の連絡先・本人に返す日・見直す日',
        ].map((x) => (
          <p key={x}>{x}</p>
        ))}
        <small>
          NBL　仕事設計ガイド　／　個人を特定できる事情を書かず、渡す前に本人と確認します。
        </small>
      </div>
    </div>
  );
}
