import { AxiomNextSiteLink as Link } from './AxiomNextSiteLinks';
import { type useConsultationReturn, withConsultationOrigin } from './consultationReturn';
import { supportToolHref } from './organizationChecklistContent';
import { labourConsultation } from './consultationOptions';
import s from './ConsultationReply.module.css';

type Reading = NonNullable<ReturnType<typeof useConsultationReturn>>;

export default function ConsultationReply({ reading, side, theme }: {
  reading: Reading;
  side: 'work' | 'support';
  theme: string;
}) {
  const { entry, branch, reply, title, move } = reading;
  const work = side === 'work';
  const specific = work && branch?.guideSystemId === theme ? branch.readinessSectionId : undefined;
  return (
    <aside className={s.reply} aria-label="元の相談から考える返事" data-reading={reading.key}>
      <span>架空の相談から　／　{work ? '職場' : '支援機関'}の返事を考える</span>
      <h3>{title}</h3>
      <p>{branch ? <>仮の条件　{branch.conditionJa}</> : entry.turningQuestionJa}</p>
      <p>{move}</p>
      <p><strong>{reply[side]}</strong></p>
      {entry.entryId === 'accommodation-exit-risk' && <p>
        本人が希望するときは、<a href={labourConsultation} rel="noreferrer">総合労働相談コーナー（厚生労働省）</a>も選べます。相談するか、職場に伝えるかは本人が決めます。
      </p>}
      <details>
        <summary>誰が決めるか。何が起きたら止めるか</summary>
        <p>{entry.personControlJa}</p>
        <p>{entry.authorityBoundaryJa}</p>
        <p>{entry.stopConditionsJa}</p>
        <p>{entry.outcomeRevisionJa}</p>
      </details>
      <nav>
        <a href="#decision-note">{work ? '職場' : '支援機関'}から返す案を書く ↓</a>
        {work && <Link href={withConsultationOrigin(supportToolHref(reply.theme), reading)}>支援側の返事も考える →</Link>}
        {!work && branch && <Link href={withConsultationOrigin('/preview/axiom-next-nbl-v2/work-design-views-guide?system=' + branch.guideSystemId + '#guide-detail', reading)}>職場の返事も考える →</Link>}
        <Link href={reading.href}>元の相談メモに戻る →</Link>
        {specific && <a href={'#' + specific}>関連する設計例を読む ↓</a>}
      </nav>
      <small>この先はテーマ共通の{work ? '設計例' : '点検表'}です。書いた内容はほかの道具に転記されません。</small>
    </aside>
  );
}
