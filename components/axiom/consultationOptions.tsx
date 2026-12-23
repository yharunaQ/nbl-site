import { AxiomNextSiteLink as Link } from './AxiomNextSiteLinks';
import s from './ConsultationReply.module.css';

export const labourConsultation = 'https://www.mhlw.go.jp/general/seido/chihou/kaiketu/soudan.html';

export default function ConsultationOptions() {
  return <aside className={s.reply} id="consultation-options" aria-labelledby="consultation-options-title">
    <h2 id="consultation-options-title">相談先を選ぶ</h2>
    <p>職場への連絡や、誰に何を伝えるかは後で決められます。</p>
    <p><Link href="/employment-support-layers#request">職場で切り出す例を読む</Link>　通院で勤務を変えたいとき。</p>
    <p><a href={labourConsultation} rel="noreferrer">総合労働相談コーナーを探す（厚生労働省）</a>　配置や退職の話などを、職場の外で相談したいとき。</p>
    <p><a href="https://www.mhlw.go.jp/roudou-navi/jobseeker/04.html" rel="noreferrer">仕事探しの相談先を探す（厚生労働省）</a>　地域のハローワークの案内へ。</p>
    <small><Link href="/about-boundary#contact">NBL編集部への連絡</Link>は資料や記事について。個別の病状や第三者の情報を含む相談は受け付けていません。</small>
  </aside>;
}
