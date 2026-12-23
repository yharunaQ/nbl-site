import { workDesignEntry } from './workDesignEntryPoints';
import type { NBL_CONSULTATION_CASE_V2_READER_PRODUCTION } from '@/lib/fchma/core/nblConsultationCaseV2ReaderProduction';
import { plainFlagshipJapanese } from './consultationPublicCopy';

type Guide = (typeof NBL_CONSULTATION_CASE_V2_READER_PRODUCTION.guides)[number];

const wording = new Map([
  ['相談の有無を本人の準備性の指標にせず、誰が受け、誰が決め、行き詰まったときにどこへ戻すかを平時から明確にする。', '相談しやすいよう、誰が受け、誰が決め、行き詰まったらどこに相談できるかを普段から明確にします。相談したかどうかから、本人が仕事を続けられるかを判断しません。'],
  ['今ほしいのは情報、相談、決定、実装、緊急保護のどれか。', '今必要なのは、情報を得ること、相談すること、決めること、決めた変更を行うこと、または急いで安全を確保することでしょうか。'],
  ['回答が遅れたとき、どの損失が先に起きるか。', '返事を待つ間に、先に何が起きるおそれがありますか。'],
  ['報復、差別、安全、解雇・退職強要の懸念がある場合は、通常改善を止め、独立した判断経路へ移す。', '報復、差別、安全、解雇や退職強要の心配がある場合は、職場内の通常の試行をいったん止め、独立した相談先や安全の専門家に確認します。'],
  ['能力を抽象評価する前に、具体的な仕事、順序、切替、品質、期限、裁量、支援可能点を調整可能な単位にする。', '仕事を具体的な作業に分け、順序、切替、品質、期限、自分で決められること、支援を頼めることのうち、何を変えられるか確かめます。'],
  ['健康・安全悪化、回復不能、無償の家庭負担、業務密度増大が見られたら試行を止め、条件または目標を戻す。', '健康や安全に影響が出る、回復が追いつかない、家族の無償の負担に頼る、時間当たりの仕事量が増える場合は、試行をいったん止めて、仕事の条件や目標を見直します。'],
  ['応募、通勤、実習、採用、配属、休職、復帰を別々のイベントにせず、条件と決定を次の局面へ引き継ぐ。', '応募、通勤、実習、採用、配属、休職、復帰で分かった条件や決めたことを、本人が共有を選ぶ範囲で次の担当に引き継ぎます。'],
  ['局面が変わっても、本人がゼロから説明・交渉し直さずに済むか。', '採用や配属などへ進んでも、本人が一から説明し直さずに済みますか。'],
  ['次の局面で失われる支援・裁量・関係は何か。', '次の段階に移ると、使えなくなる支援や、相談先、自分で決められることはありますか。'],
  ['どの結果が助言、仕事設計、本人選択の見直しを分けるか。', 'どんな変化があれば、助言の内容や仕事の条件を見直しますか。本人が別の働き方を選ぶために必要な返事は何ですか。'],
  ['家族・少人数職場・低資源地域の負担を前提化していないか。', '家族や少人数の職場、使える支援が限られる地域で、誰かが無理を引き受ける前提になっていませんか。'],
  ['無償負担が固定する、役割外業務が評価されない、安全余裕が失われる場合は案を止め、資源または仕事量を再決裁する。', '無償の負担が続く、役割外の仕事が評価されない、安全の余裕がなくなる場合はいったん止め、仕事量や人員、時間や費用を決められる人と配分し直します。'],
  ['提案、本人選択、権限者の承認、実装、観察、帰属判断、人間修正を分け、成功だけでなく無変化・悪化・中断・負担移転から見立てを更新する。', '何を提案し、本人と決める立場の人がそれぞれ何を選び、実際に何を試したかを分けます。改善、変化なし、悪化、中断、別の人への負担を確かめ、どの変更が影響したかを関係者で見直します。'],
  ['悪化や中断を意欲・遵守不足へ自動変換していないか。', '悪化や中断が起きたとき、本人に意欲がない、約束を守らないと決めつけていませんか。'],
  ['同意した範囲を越える観察、害・負担の増加、停止条件への到達、権限外の結論化では試行と記録拡張を止める。', '本人が同意した範囲を越えて観察する、害や負担が増える、事前に決めた中止条件に当てはまる、権限のない人が結論を出す場合は、試行を止め、必要のない記録を増やしません。'],
]);

function readerText(source: string) {
  return wording.get(source) ?? plainFlagshipJapanese(source);
}

export function workGuideReaderCopy(guide: Guide): Guide {
  return {
    ...guide,
    readerTitleJa: workDesignEntry(guide.systemId)?.heading ?? guide.readerTitleJa,
    purposeJa: readerText(guide.purposeJa),
    readinessQuestionJa: readerText(guide.readinessQuestionJa),
    individualizationQuestionsJa: guide.individualizationQuestionsJa.map(readerText),
    burdenAndEquityChecksJa: guide.burdenAndEquityChecksJa.map(readerText),
    stopAndEscalationJa: readerText(guide.stopAndEscalationJa),
    outcomeReviewJa: readerText(guide.outcomeReviewJa),
    currentGuideDeltaJa: readerText(guide.currentGuideDeltaJa),
  };
}
