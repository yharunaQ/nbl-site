import { useState } from 'react';
import s from './PracticeEntry.module.css';

export const stories = [
  {
    topic: '同僚の休み',
    opening: '水曜の休み、もういいです。',
    scene:
      '書店の勤務表を見て、通院のために毎週水曜に休んでいる店員が言いました。店長は、勤務表を書き直そうとしています。',
    question: '水曜に出たいのですか。それとも、今の休み方で気になることがありますか。',
    paths: [
      {
        voice: '「毎週、同じ人が代わるでしょう。あの人も水曜に休みたいって」',
        reply:
          '「通院の予定はそのままで。水曜のどの仕事が重いか、私から当番の人に聞いてもいいですか。あなたの事情は話しません」',
        action:
          '同僚が困っていたのは、月に一度、子どもの迎えと返品集荷が重なる日。店長は問屋に集荷時刻の変更を相談します。変更できなければ、その日の受け渡しを誰が代われるか、元の仕事も含めて組み直します。',
        check: '次の集荷日、二人とも予定を守れたか。別の人に残業が移っていないか。',
      },
      {
        voice: '「いまは木曜に通えます。水曜の選書会議に、また出たいんです」',
        reply:
          '「どの棚を担当したいですか。木曜の休みも含めて、次の会議までに勤務案を持ってきます」',
        action:
          '勤務を替えても、すでに仕入れが終わっていれば、会議で希望を聞くだけになります。店長は注文の締切と担当を確認し、本人が提案できる棚と予算を相談します。',
        check: '会議に出られたか。選んだ本が仕入れの候補に上がったか。通院や休養も続けられたか。',
      },
    ],
    takeaway:
      '休みを返したいように聞こえた一言。変えたいのは、同僚の当番かもしれないし、自分が参加できる仕事かもしれません。',
    caseId: 'coworker-burden-redesign',
    related: '同僚の立場から相談を読む',
    link: '/editions/winter/venue/index.html#t19',
    label: 'フェスで聴く「わたしにも相談してよ」',
    system: '08',
    work: '当番と費用を組み直す',
  },
  {
    topic: '応募の前',
    opening: 'お店には、電話しないでください。',
    scene:
      '金曜に応募が締め切られる求人です。面接は翌週の水曜。相談員は店に同行の可否を尋ねるつもりでした。',
    question: 'お店には連絡しません。今ここで一緒に考えたいことはありますか。',
    paths: [
      {
        voice:
          '「応募は自分でします。水曜に駅からの道を一緒に歩いてくれる人がいるか、それだけ知りたいんです」',
        reply:
          '「ここで水曜の当番を確認して、木曜のお昼までに私からお返事します。ほかの窓口に頼むときは、先にあなたと相談します」',
        action:
          '相談員は面接への同席と駅からの同行を分け、移動と戻りの時間まで調べます。空きがなければそのことを伝え、事前の下見を望むか聞きます。どの時点で応募するかは本人が決めます。',
        check: '応募を決める前に、使える助けが分かったか。希望した日に実際に利用できたか。',
      },
      {
        voice:
          '「求人票に『接客』ってありますけど、やりたいのは商品の撮影なんです。今回は見送ります」',
        reply:
          '「分かりました。この店には連絡しません。撮影の仕事を探すとき、どんな写真を撮りたいか、また聞かせてください」',
        action:
          '応募も同行も手配しません。次に本人が望めば、写真を撮る頻度や、掲載する商品を誰が選ぶのかまで比べます。',
        check: '本人が見送った場合と、希望した助けが間に合わなかった場合を分けて記録できたか。',
      },
    ],
    takeaway:
      '店に連絡しない約束は同じです。相談員が調べる仕事が残るかどうかは、本人が何を頼んだかで変わります。',
    caseId: 'attendance-before-applying',
    related: '見学の帰りに介助が必要な相談を読む',
    link: '/support-organization-checklist',
    label: '期限までに支援が届いたか点検する',
    system: '02',
    work: '伝える情報の範囲を決める',
  },
  {
    topic: '家族の送迎',
    opening: 'もう、迎えには行けません。',
    scene:
      'ホテルで働く人の家族からの相談です。「では、本人の勤務を短くしましょうか」と答える前に、聞きたいことがあります。',
    question: 'どの日の、何時のお迎えが難しいですか。ご本人に伝えてよい範囲も教えてください。',
    paths: [
      {
        voice: '「迎えは今日までです。本人は、終わる時刻さえ読めればバスで帰れると言っています」',
        reply:
          '「明日からのお迎えは予定に入れません。ご本人がどの便を使いたいか、今日のうちにご本人と確認してもいいですか」',
        action:
          '本人は宴会の予約を担当したい。困るのは終業間際の変更電話です。本人が希望すれば、上司に、夕番が電話を取る時刻と、未処理の予約を引き継ぐ方法を相談します。',
        check: '引継ぎをしてバスに乗れたか。本人が育ててきた担当先を、翌朝も引き続き受け持てたか。',
      },
      {
        voice: '「車を手放します。定時に上がれても、バス停から家までが遠いんです」',
        reply:
          '「お迎えを続ける前提は外します。ご本人が望む移動方法と、いつから使えるかを相談しましょう」',
        action:
          '本人の希望は今の勤務を続けること。本人と相談員で、帰宅時に予約できる車と費用を確認します。今夜の移動が決まっていなければ先に扱い、翌月も頼めるかは別に調べます。',
        check: '帰れる手段と負担できる金額がそろったか。別の家族の無償の迎えに移っていないか。',
      },
    ],
    takeaway:
      '家族が決められるのは、自分が引き受ける範囲です。本人が続けたい仕事や変えたい勤務は、本人に聞きます。',
    caseId: 'family-life-burden',
    related: '家族と本人の希望を別々に整理する',
    link: '/materials/guide#p57',
    label: '図解テキストで介助と勤務を考える',
    system: '04',
    work: '勤務時間と仕事量を見直す',
  },
];

export default function ConsultationStories() {
  const [index, select] = useState(0);
  const current = stories[index];
  return (
    <main className={s.page}>
      <header className={s.intro}>
        <p className={s.label}>相談事例　／　架空の会話</p>
        <h1>その一言の、つづき。</h1>
        <p>同じ言葉から始まる二つの相談です。あなたなら、最初に何と返しますか。</p>
      </header>
      <nav className={s.switcher} aria-label="相談を選ぶ">
        {stories.map((story, i) => (
          <button
            key={story.caseId}
            type="button"
            aria-pressed={i === index}
            onClick={() => select(i)}
          >
            <span>0{i + 1}</span>
            {story.topic}
          </button>
        ))}
      </nav>
      <article key={current.caseId} aria-labelledby="opening">
        <header className={s.scene}>
          <h2 id="opening" aria-live="polite">
            「{current.opening}」
          </h2>
          <p>{current.scene}</p>
          <p className={s.question}>
            <strong>最初のひと言</strong>「{current.question}」
          </p>
        </header>
        <div className={s.pair}>
          {current.paths.map((path, i) => (
            <section key={path.voice}>
              <h3>
                <span>つづき　{['一', '二'][i]}</span>
                {path.voice}
              </h3>
              <p className={s.reply}>
                <strong>返事の例</strong>
                {path.reply}
              </p>
              <p>{path.action}</p>
              <p className={s.check}>
                <strong>その後に聞くこと</strong>
                {path.check}
              </p>
            </section>
          ))}
        </div>
        <footer className={s.bottom}>
          <p>{current.takeaway}</p>
          <nav aria-label="この場面に関連する資料">
            <a href={current.link}>{current.label} →</a>
            <a href={'/work-design-views-guide?system=WDG2-' + current.system + '#guide-detail'}>
              {current.work} →
            </a>
            <a href={'/case-readings?case=' + current.caseId + '#case-detail'}>
              {current.related} →
            </a>
          </nav>
        </footer>
      </article>
      <nav className={s.links} aria-label="相談のために">
        <a href="/ask-for-work">自分のお願いを一通にする →</a>
        <a href="#consultation-options">相談先を探す →</a>
        <a href="#case-browser">立場や言葉から30事例を探す →</a>
        <a href="#own-decision-note">自分の相談メモを書く</a>
      </nav>
    </main>
  );
}
