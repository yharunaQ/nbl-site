import type { Dispatch } from '@/lib/content/employmentDispatches';
import s from './Gazette.module.css';

type FigureName = Dispatch['figure'];
// The text is readable independently of the drawing, including when printed in monochrome.
const charts: Record<FigureName, [string, ...[string, string][]]> = {
  boxes: [
    '型紙で変わった箱詰めと、工場への請求',
    ['逆向き', '継ぎ目が枠に乗る。窓から日付が外れる'],
    ['正しい向き', '継ぎ目が切り欠きに収まる。日付が窓に合う'],
    ['先月まで', '詰め直しの単価 × 約3,000箱'],
    ['今月', '試作費と工場での調整費を一度だけ請求'],
  ],
  public: [
    '山口さんが望んだ会議への参加のしかた',
    ['金曜', '上司から、月曜の会議で何を決めるか教えてもらう'],
    ['退勤まで', '子どもの目の高さから売り場を撮り、写真に提案の理由を添えて送る'],
    ['月曜の朝', '山口さんは通院。会議では写真を見ながら、どの棚に並べるかを話し合う'],
  ],
  diner: [
    '企業が出した基金から、一人ひとりへの生活配当',
    ['共同基金', '月18万円 × 120人 × 12か月'],
    ['生活配当', '計2億5,920万円。契約しない人にも届く'],
    ['別に必要', '雇い主が支払う賃金と、三市が手配する介助の費用'],
  ],
  bikes: [
    '春に預かった十八台の内訳',
    ['戻った三台', '一度は断った。改めて希望日を聞いて受け付けた'],
    ['ほかの十五台', '初めの電話で希望日を聞き、空く日に合わせた'],
    ['整備士の時間', '見積もりは一日二度にまとめ、安全確認は一台ずつ'],
  ],
  alarm: [
    '緑の印から二分間、梱包室で起きたこと',
    ['午前10時', '全端末が受信。誰が気づいたかは未確認'],
    ['10時1分', '観察係が六人の作業を確認'],
    ['10時2分', '巡回員の合図で六人が手を止めた'],
    ['検証会', '各人に最初の合図を聞き、配信だけで出した合格を撤回'],
  ],
  parcels: [
    '四時の便を一台で出すための費用',
    ['会社', '通常の荷役、昇降台、応援の移動時間と交通費'],
    ['地域の基金', '現場の調整に入る専門家を派遣'],
    ['半年後に再審査', '午後3時15分から4時まで、調整後も残る確認作業の追加勤務分を基金が負担'],
  ],
  towns: [
    '二重予約を解消したＫ市の次年度予算',
    ['当初案', '1,200万円。隣町まで車で40分'],
    ['予約を取り消す', '−60万円。同じ人の同じ時間を200時間分'],
    ['代わりを頼む', '＋90万円。待機・移動・交代訓練に300時間分'],
    ['修正後', '1,230万円。どちらも一時間3,000円で計算'],
  ],
  shared: [
    '同じ注文の、最後の一桁',
    ['画像を開く', '「画像」。品番が聞こえない'],
    ['文字を認識', '「四一六」。かすれた八を六と誤読'],
    ['元の表を開く', '「変更前、四一六。変更後、四一八」'],
  ],
  route: [
    '東口を出た二人が見たもの',
    ['一人目', '目印の時計が柱の陰。駅を出て立ち止まる'],
    ['書き換え', '主催者が目印を郵便ポストに変更'],
    ['二人目', '変更した案内を見て受付まで歩けた'],
  ],
  chairs: [
    '希望は十脚のまま、納品を二回に',
    ['金曜に八脚', 'カウンターで開店。倉庫の在庫を手配'],
    ['月曜に二脚', '奥の二席を使う日に、次の便で納品'],
  ],
  envelope: [
    '水曜と木曜、動いたのは週報の締切',
    ['水曜午後', '高田さんは通院。同僚が急ぎの注文を受ける'],
    ['木曜午前', '高田さんが得意先と値段を交渉'],
    ['木曜午後', '同僚が週報を提出。金曜の本部会議に間に合う'],
  ],
  shift: [
    '同じ一週間、別々の記録',
    ['会議の議事録', '代理で取引先に三度説明'],
    ['当初の評価表', '代理はゼロ。見積書に一日の遅れ'],
    ['修正後', '準備も実績に入れ、遅れを取り消す。評点と給与は未定'],
  ],
  craft: [
    '異常を見つけたときの一枚',
    ['新人のころ', '材料が届いたところから順に説明'],
    ['先に渡す一行', 'どの箱を止めてほしいか'],
    ['次に見せるもの', '同じ光にかざした良品と、線が曲がる現物'],
  ],
};
function Illustration({ name }: { name: FigureName }) {
  const red = '#b73a20',
    teal = '#086a65',
    ink = '#173649',
    paper = '#fff9e9',
    ochre = '#ecaf49';
  const drawing = () => {
    switch (name) {
      case 'boxes':
        return (
          <>
            {[false, true].map((fits, i) => (
              <g key={i} transform={'translate(' + (8 + i * 180) + ' 5)'}>
                <rect x="0" y="0" width="140" height="86" rx="4" fill="#d4ad70" />
                <path
                  d="M17 14H122V30H135V55H122V72H17Z"
                  fill={paper}
                  stroke={ink}
                  strokeWidth="2"
                />
                <g transform={fits ? 'translate(19 16)' : 'translate(15 10)'}>
                  <rect width="101" height="54" rx="3" fill={fits ? teal : red} />
                  <rect
                    x={fits ? 100 : -12}
                    y="16"
                    width="13"
                    height="21"
                    fill={fits ? teal : red}
                  />
                  <rect x={fits ? 56 : 10} y={fits ? 9 : 27} width="35" height="17" fill={paper} />
                  <path
                    transform={fits ? 'translate(56 9)' : 'translate(10 27)'}
                    d="M4 6H30M4 11H24"
                    stroke={ink}
                    strokeWidth="2"
                  />
                </g>
                <rect
                  x="72"
                  y="22"
                  width="41"
                  height="23"
                  stroke={ochre}
                  strokeWidth="3"
                  strokeDasharray={fits ? '0' : '4 3'}
                  fill="none"
                />
              </g>
            ))}
            <path d="M156 48H180L171 39M180 48L171 57" fill="none" stroke={ink} strokeWidth="3" />
          </>
        );
      case 'chairs':
        return (
          <>
            {Array.from({ length: 10 }, (_, i) => (
              <g
                key={i}
                transform={'translate(' + (6 + 32 * i + (i > 7 ? 8 : 0)) + ',22)'}
                fill={i < 8 ? teal : red}
              >
                <rect x={1} width={22} height={22} rx={4} />
                <path d="M4 19V48M20 19V48" stroke="currentColor" strokeWidth={3} />
                <rect x={-1} y={26} width={26} height={7} rx={1} />
              </g>
            ))}
            <path d="M260 12V84" stroke={ink} strokeDasharray="4 4" />
          </>
        );
      case 'towns':
        return (
          <>
            <path d="M142 0h72l-15 45 20 55h-74l-19-52Z" fill="#a3dbda" />
            <path
              d="M93 63H245M93 65Q168 -21 245 65M125 65V38M208 65V36M167 65V22"
              fill="none"
              stroke={red}
              strokeWidth={4}
            />
            {[12, 258].map((x) => (
              <g key={x} transform={'translate(' + x + ' 10)'}>
                <path d="M0 68V24L19 13V24L38 13V24L60 10V68Z" fill={ink} />
                <path d="M9 36H49" stroke={paper} strokeWidth={6} strokeDasharray="9 6" />
                <circle cx={53} cy={27} r={20} fill={paper} stroke={teal} strokeWidth={3} />
                <path d="M53 12V27H40" stroke={ink} strokeWidth={3} fill="none" />
              </g>
            ))}
          </>
        );
      case 'route':
        return (
          <>
            <path d="M12 71H318M64 17V89M179 7V90M277 4V80" stroke="#dedacb" strokeWidth={18} />
            <circle cx={82} cy={32} r={22} fill={paper} stroke={ink} strokeWidth={3} />
            <path d="M82 17V32L97 39" stroke={ink} fill="none" strokeWidth={3} />
            <rect x={48} y={5} width={40} height={82} fill="#9caaab" />
            <path
              d="M105 71H227V29H320"
              fill="none"
              stroke={teal}
              strokeWidth={4}
              strokeDasharray="6 4"
            />
            <path d="M309 20L320 29L309 38" stroke={teal} fill="none" strokeWidth={3} />
            <path d="M192 43V69" stroke={ink} strokeWidth={7} />
            <rect x={171} y={8} width={42} height={42} rx={4} fill={red} />
            <path d="M179 19H205M185 28H199M185 33H199M192 33V41" stroke={paper} strokeWidth={2} />
          </>
        );
      case 'alarm':
        return (
          <>
            {Array.from({ length: 6 }, (_, i) => (
              <g transform={'translate(' + (12 + i * 54) + ' 5)'} key={i}>
                <circle cx={20} cy={10} r={10} fill={teal} />
                <path d="M15 10L19 14L26 6" stroke="white" fill="none" strokeWidth={2} />
                <circle cx={18} cy={40} r={10} fill={ink} />
                <path d="M3 80V64Q19 40 33 64V80" fill={ink} />
                <rect x={21} y={60} width={20} height={20} fill={ochre} />
                <path d="M32 60V68" stroke={red} strokeWidth="4" />
              </g>
            ))}
          </>
        );
      case 'bikes':
        return (
          <g stroke={ink} fill="none" strokeWidth={3}>
            <circle cx={115} cy={62} r={27} />
            <circle cx={226} cy={62} r={27} />
            <path
              d="M115 62L143 25L165 62H115M165 62L201 30H146M226 62L192 15H212M145 28L139 15H124"
              stroke={red}
              strokeWidth={5}
            />
            <circle cx={165} cy={62} r={6} fill={ink} />
            <path d="M20 45H68M46 32H80M39 59H73" stroke={teal} />
          </g>
        );
      case 'diner':
        return (
          <>
            <circle cx={98} cy={48} r={35} fill={paper} stroke={teal} strokeWidth={4} />
            <path d="M98 20V48L87 67" fill="none" stroke={ink} strokeWidth={4} />
            <ellipse cx={223} cy={66} rx={77} ry={22} fill={paper} stroke={teal} strokeWidth={3} />
            <path d="M171 63Q201 31 251 59L273 48L270 77L250 67Q200 92 171 63" fill={ochre} />
            <circle cx={188} cy={60} r={3} fill={ink} />
            <path
              d="M205 10q-10 8 0 15t0 15M227 5q-10 8 0 15t0 15"
              stroke={red}
              fill="none"
              strokeWidth={3}
            />
          </>
        );
      default:
        return null;
    }
  };
  const art = drawing();
  return art ? (
    <svg aria-hidden="true" viewBox="0 0 336 96">
      {art}
    </svg>
  ) : null;
}
export default function GazetteFigure({ name }: { name: FigureName }) {
  const [caption, ...rows] = charts[name];
  return (
    <figure className={s.graph}>
      <figcaption>
        <span>図解</span>
        {caption}
      </figcaption>
      <Illustration name={name} />
      <dl>
        {rows.map(([term, definition]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{definition}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}
