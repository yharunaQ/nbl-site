import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowDown, ArrowRight, CalendarCheck, DoorOpen, Landmark, MessagesSquare,
  Scale, Store, UsersRound,
} from 'lucide-react';
import css from './ForumVisuals.module.css';

const forumPath = '/events/work-choice-forum';

type Scene = { lecture?: string; alt: string; caption: string };
const scenes: Record<string, Scene> = {
  opening: {
    lecture: 'keynote',
    alt: '木の演台で、客席を見ながら片手を開いて話す本間梢。',
    caption: '基調講演に立つ本間梢議長',
  },
  employer: {
    lecture: 'employer-1',
    alt: '相馬渉が伝票を客席に向け、マイクで説明している。',
    caption: '相馬渉が示す仕入伝票。経理が返品を照合するとき、欠けていた情報は何か',
  },
  orders: {
    lecture: 'orders-1',
    alt: '青野ひかりが包装の見本を手に、折ったときの見え方を示す。',
    caption: '青野ひかりの実演。包装を折ると、日付はどう見えるか',
  },
  eligibility: {
    lecture: 'eligibility-1',
    alt: '分科会で、宮地千里がもう一人の登壇者のそばで話している。',
    caption: '修理受付の経験と、通院を続けられる働き方を語る宮地千里',
  },
  return: {
    lecture: 'return-4',
    alt: '電動車椅子で登壇した水野航が、マイクを前に発言している。',
    caption: '一度の有償の仕事が終わっても、暮らしに必要な介助は続く。水野航の発言',
  },
  drafting: {
    lecture: 'drafting-2',
    alt: '篠田泉が資料を広げたテーブルで鉛筆を手に発言し、隣の登壇者が耳を傾ける。',
    caption: '地域で必要な仕事を、市はどう発注できるか。予算と仕様書を担う篠田泉',
  },
  plenary: {
    alt: '客席の女性がマイクを手に問いかけ、壇上の登壇者が手を広げて応じる。傍らには議論の板書がある。',
    caption: '全体討議。五つの分科会が持ち寄った異論を、共同宣言にどう生かすか',
  },
};

export function sceneForLecture(id: string) {
  return Object.keys(scenes).find((scene) => scenes[scene].lecture === id);
}

export function sceneImage(id: string) {
  return `/images/work-choice-forum-press/${id}.webp`;
}

export function SceneFigure({ scene, cover = false, link = false }: { scene: string; cover?: boolean; link?: boolean }) {
  const { alt, caption, lecture } = scenes[scene];
  return (
    <figure className={cover ? css.coverPhoto : css.scene} data-scene={scene}>
      <Image src={sceneImage(scene)} alt={alt} width={1440} height={960} unoptimized priority={cover} />
      <figcaption>
        <span>{link && lecture ? <Link href={`${forumPath}/lecture/${lecture}`}>{caption}</Link> : caption}</span>
        <small>AI生成の情景</small>
      </figcaption>
    </figure>
  );
}

type Slide = { room: string; author: string; title: string };
const slides: Record<string, Slide> = {
  keynote: { room: 'opening', author: '本間 梢', title: '制度が変わった翌朝、どんな仕事を選べるか' },
  'management-1': { room: 'employer', author: '塚本 律', title: '同じ納期の問い合わせに、二つの用件がある' },
  'orders-a-director': { room: 'orders', author: '片山 誠', title: '三軒に聞いて、配送の組み方が変わった' },
  'eligibility-3': { room: 'eligibility', author: '高瀬 円', title: '人の等級で、職場の費用は測れるか' },
  'return-2': { room: 'return', author: '堀口 澄江', title: '短い勤務で、誰に休む時間が戻るのか' },
  'drafting-1': { room: 'drafting', author: '大木 文', title: '雇用義務と納付金、二つの境界線' },
};

export function slideForRoom(room: string) {
  return Object.keys(slides).find((id) => slides[id].room === room);
}

export function hasSlide(lecture: string) {
  return Object.prototype.hasOwnProperty.call(slides, lecture);
}

function SlideDiagram({ room }: { room: string }) {
  switch (room) {
    case 'opening':
      return <>
        <div className={css.inputs}>
          <div><Landmark aria-hidden="true" /><strong>制度が開く入口</strong><span>対象・雇用義務・財源</span></div>
          <div><UsersRound aria-hidden="true" /><strong>働ける条件を整える人</strong><span>職務・勤務・配慮・支援</span></div>
        </div>
        <div className={css.merge} aria-hidden="true"><ArrowDown /></div>
        <div className={css.centerResult}><strong>本人が望む仕事を選び、選び直せるか</strong><span>改革で応募先は増えたか。AIで生まれた時間は誰に戻ったか。</span></div>
      </>;
    case 'employer':
      return <div className={css.paths}>
        <div><CalendarCheck /><span>「確定した日付だけ分かればよい」</span><ArrowRight /><strong>顧客が予定を直接照会</strong></div>
        <div><MessagesSquare /><span>「二個あれば明日の工事を始められる」</span><ArrowRight /><strong>社員が分納・代替品を相談</strong></div>
        <p>相談に応じる権限と時間は誰が持つか。既存の営業で足りる場合もある。</p>
      </div>;
    case 'orders':
      return <>
        <div className={css.delivery}>
          <div><span className={css.storeIcons}><Store /><Store /></span><strong>二軒</strong><span>前日に在庫を確かめれば足りる</span><b>注文を確認して週一便へ</b></div>
          <div><span className={css.storeIcons}><Store /></span><strong>一軒</strong><span>夕方の予約で必要数が変わる</span><b>必要な日に有料の追加便</b></div>
        </div>
        <p className={css.underDiagram}>注文確認も配送も、今いる社員の勤務に組み込む。この再編による新規採用はゼロ。</p>
      </>;
    case 'eligibility':
      return <>
        <div className={css.pair}>
          <div><DoorOpen /><span>難病の個別認定案</span><strong>算定の入口を開く</strong><p>まず手帳がなく、失業中で就労困難性の高い人へ。ドイツの同等認定などが議論の参考に。</p></div>
          <div><Scale /><span>精神障害の「重度」区分</span><strong>算定の重みは変えない</strong><p>企業団体は雇用管理の手間を算定に反映するよう求めた。調査では負担感に等級別の明瞭な差はなかった。</p></div>
        </div>
        <div className={css.costQuestion}>
          <strong>職場に残る費用を、誰が補うか</strong>
          <p>ドイツの労働予算は、対象となる雇用に賃金助成と指導・伴走の費用を給付する。高瀬は、日本でも本人が望む職務に必要な追加費用を確かめて補う試行を提案。</p>
        </div>
      </>;
    case 'return':
      return <>
        <p className={css.branchRoot}>弟の勤務を短くしたとき</p>
        <div className={css.family}>
          <div><b>弟</b><span>午後に休める</span><ArrowRight /><strong>賃金・手取りは保てるか</strong></div>
          <div><b>姉</b><span>減収を夜勤で補うなら</span><ArrowRight /><strong>自分の睡眠が減る</strong></div>
        </div>
        <p className={css.underDiagram}>本人が希望する勤務と、家族が引き受けられる時間を、それぞれに聞く。</p>
      </>;
    case 'drafting':
      return <div className={css.numbers}>
        <div><span>雇用義務の対象となる民間企業</span><strong>37.5<small>人以上</small></strong><b>2026年7月から適用</b><p>制度上の常用労働者数で算定。法定雇用率は2.7％。</p></div>
        <div><span>納付金の対象を広げる議論</span><strong>100<small>人以下</small></strong><b>2026年11月の検討課題</b><p>この規模の企業にも納付を求めるか。地域で採用を支える体制も問われる。</p></div>
      </div>;
    default:
      throw new Error(`Unknown slide room: ${room}`);
  }
}

export function ForumSlide({ lecture, detail = false }: { lecture: string; detail?: boolean }) {
  const slide = slides[lecture];
  if (!slide) return null;
  const keynote = lecture === 'keynote';
  return (
    <figure id={detail ? 'lecture-slide' : `slide-${slide.room}`} className={css.slide} data-room={slide.room}>
      <div className={css.sheet} data-slide-sheet={lecture}>
        <div className={css.imprint}><span>{keynote ? '基調講演｜概念図' : '分科会｜発表スライド'}</span><span>{slide.author}</span></div>
        <h3>{slide.title}</h3>
        <div className={css.diagram}><SlideDiagram room={slide.room} /></div>
        <div className={css.folio}><span>NBL バーチャルフォーラム Ⅱ</span><span>{slide.room === 'eligibility' ? '日本は11月27日公表の意見書案。給付の比較はドイツ社会法典第9編第61条。' : '架空の講演をもとに構成'}</span></div>
      </div>
      <figcaption className={css.slideCaption}>
        {detail ? <a href="#lecture-exhibit">発表資料の表を見る ↓</a> :
          <Link href={`${forumPath}/lecture/${lecture}#lecture-slide`}>{slide.author}の講演で読む →</Link>}
        <a href={`/images/work-choice-forum-press/slide-${lecture}.png`}>図を原寸で開く</a>
      </figcaption>
    </figure>
  );
}
