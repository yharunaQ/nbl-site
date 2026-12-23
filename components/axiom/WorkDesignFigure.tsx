import {
  ArrowRight,
  Clock3,
  GitBranch,
  Hand,
  Eye,
  UsersRound,
  MessagesSquare,
  ClipboardCheck,
  Waypoints,
  MessageCircleQuestion,
  ChartNoAxesCombined,
  type LucideIcon,
} from 'lucide-react';
import styles from './WorkDesignGuideLayout.module.css';

type Diagram = [LucideIcon, string, [string, string, string], [string, string, string], string];
const diagrams: Record<string, Diagram> = {
  'WDG2-01': [
    MessagesSquare,
    '決める日をどこに置くか',
    ['本人が相談', 'シフト確定', '決裁者が返事'],
    ['本人が相談', '決裁者が返事', 'シフト確定'],
    '返事と確定の順を入れ替える。本人が別案を選ぶ時間も残す。',
  ],
  'WDG2-02': [
    Hand,
    '情報の渡し先を分ける',
    ['本人の希望', '上司と合意', 'チームに手順'],
    ['健康上の相談', '本人が選ぶ専門職', '必要な条件のみ職場へ'],
    '上段と下段は別経路。どちらも本人と目的・相手・範囲を確認する。',
  ],
  'WDG2-03': [
    GitBranch,
    '迷った品の行き先を決める',
    ['基準に合う', '通常の工程へ', '完成を確認'],
    ['判断が割れる', '保留の場所へ', '確認して再開'],
    '迷う品が一つあっても、残りの工程を安全に進められるか。',
  ],
  'WDG2-04': [
    Clock3,
    '短い勤務に、元の仕事量が収まらないとき',
    ['短い勤務', '元の処理量', '翌日に持越し'],
    ['短い勤務', '量と期限も変更', '勤務内に収まるか'],
    '終わる量に合わせた場合の比較。量を移すなら、引き取る人の勤務も確かめる。',
  ],
  'WDG2-05': [
    Eye,
    '参加と決定の時間差',
    ['情報が届く', '決定', '訂正が届く'],
    ['情報が届く', '保留・訂正', '再確認し決定'],
    'いつまでに何が見え、聞こえ、操作できると、仕事の判断に加われるか。',
  ],
  'WDG2-06': [
    Waypoints,
    '実習と初日の間をつなぐ',
    ['実習で使えた', '環境が変わる', '初日に再申請'],
    ['実習で使えた', '実機で確認', '初日から使える'],
    '使えると確認した条件と、当日まで残る不確実な点を分ける。',
  ],
  'WDG2-07': [
    MessageCircleQuestion,
    '職場と医療を往復する情報',
    ['職場での負荷', '本人と質問を選ぶ', '医療側へ'],
    ['医療上の注意', '本人と案を比べる', '職場で調整'],
    '必要な情報だけを往復させる。治療の判断と、勤務を決める権限は別。',
  ],
  'WDG2-08': [
    UsersRound,
    '交代する人を、さらに誰が代わるか',
    ['本人が離れる', '同僚が交代', '同僚の持ち場は？'],
    ['本人が離れる', '同僚が交代', '応援が元の持ち場へ'],
    '同時刻に二人分の仕事が残るなら、別の勤務か、元の仕事を減らす決定が要る。',
  ],
  'WDG2-09': [
    ChartNoAxesCombined,
    '改善が評価を下げるとき',
    ['不良を予防', '手直しが減る', '作業件数が減る'],
    ['不良を予防', '不良率を比較', '改善の貢献を評価'],
    '生産量や製品構成の変化も照合し、本人の工夫を確かめて評価に返す。',
  ],
  'WDG2-10': [
    ClipboardCheck,
    '一つの結果から次の判断へ',
    ['実施できない', '阻んだ条件を特定', '担当と再手配'],
    ['実施できた', '成果と負担を確認', '続ける・変える・止める'],
    '方法を試せなかったときと、試した結果が合わなかったときを分ける。',
  ],
};
const labels: Record<string, string[]> = {
  'WDG2-02': ['仕事', '健康'],
  'WDG2-03': ['通常', '例外'],
  'WDG2-07': ['往路', '復路'],
  'WDG2-09': ['件数', '品質'],
  'WDG2-10': ['未実施', '実施'],
};
export default function WorkDesignFigure({ id }: { id: string }) {
  const [Icon, title, a, b, caption] = diagrams[id];
  return (
    <figure className={styles.process}>
      <figcaption>
        <Icon size={23} aria-hidden="true" />
        {title}
      </figcaption>
      {[a, b].map((steps, i) => (
        <div key={i} className={styles.lane}>
          <b>{(labels[id] || ['変更前', '変更案'])[i]}</b>
          {steps.map((step, j) => (
            <span key={j}>
              {step}
              {j < 2 && <ArrowRight size={17} aria-hidden="true" />}
            </span>
          ))}
        </div>
      ))}
      <p>{caption}</p>
    </figure>
  );
}
