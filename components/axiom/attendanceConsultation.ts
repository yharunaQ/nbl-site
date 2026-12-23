import type { NblConsultationCaseV2ReaderCase } from '@/lib/fchma/core/nblConsultationCaseV2ReaderProduction';

export const attendanceEntryId = 'attendance-before-applying';

export const attendanceStory = {
  opening: '職場で商品の撮影を教わって、家ではカタログの原稿を整えたいです。出社するなら木曜がいいけれど、帰りの介助が決まっていません。応募する前に見学できますか。',
  workplaceReply: '火曜の午後に撮影を見学できます。入社後の研修日程は金曜にお知らせします。',
  supportReply: '火曜の見学は帰りに同行できます。就職後、毎週木曜も同行できるかは、金曜に分かったところまでお返事します。',
  choice: '火曜は見に行きます。応募するかは、金曜の返事を聞いてから決めたいです。応募の締切は何時ですか。',
};

export function isAttendanceEntry(item: NblConsultationCaseV2ReaderCase, id: string) {
  return id === attendanceEntryId && item.caseId === 'job-condition-placement-comparison';
}

export function attendanceConsultation(item: NblConsultationCaseV2ReaderCase) {
  return {
    ...item,
    entryId: attendanceEntryId,
    titleJa: '出社も在宅も考えたい。応募する前に何を聞ける？',
    openingJa: attendanceStory.opening,
    readerJa: '働きたい本人', phaseJa: '応募の前',
    doNotConcludeJa: '通える曜日が決まっていないことから、本人が在宅だけを希望しているとは言えません。',
    turningQuestionJa: '見学を決めるために、職場と支援機関のそれぞれに何を聞きたいですか。応募を決めるまでに、もう少し時間をかけて確かめたいことはありますか。',
    personControlJa: '職場には、仕事と勤務の条件だけを尋ねることもできます。どんな介助が必要かを誰にどこまで話すかは本人が決めます。金曜を待つ間に、希望を伝えて先に応募する道も、ほかの仕事を見てみる道もあります。',
    authorityBoundaryJa: '職場の上司は、撮影を教える人の勤務と、在宅で任せる原稿の範囲を決めます。支援の担当は本人が伝えてよいと言った条件で、木曜の帰りを担う人と代行の勤務を管理者に、費用を出せるかを予算の担当に確かめます。',
    stopConditionsJa: '許可していない情報を相手が求めた時や、帰りを家族が引き受ける前提で話が進んだ時は、連絡や手配を止めて確認できます。',
    outcomeRevisionJa: '火曜に見学したら、教わりたい仕事を見られたか、予定どおり帰れたかを本人と確かめます。返事が締切に間に合ったか、考える時間が残ったかも確かめます。別の求人に応募できても、返事を待つ間に逃した第一希望を「本人が辞退」として片づけません。',
    possibilities: [
      { hypothesisId: 'attendance-tasks', kind: 'primary' as const, statementJa: '職場で教わりたい工程と、家でも進められる工程が分かると、働きたい日を比べられます。', wouldReviseJa: '場所を選べても希望する仕事を任されないなら、担当や評価の条件も聞きます。' },
      { hypothesisId: 'attendance-return', kind: 'alternative' as const, statementJa: '通いたい日の帰りに介助を担える人がいるか、その勤務に使える費用があるかは別々の問いです。', wouldReviseJa: '既に曜日・時刻と費用が確定している地域では、その手配を使い、繰り返し照会する必要はありません。' },
      { hypothesisId: 'attendance-options', kind: 'counter' as const, statementJa: '本人は条件の確定を待つより、仕事への関心を先に伝えたいかもしれません。', wouldReviseJa: '本人が先に情報を集めて考えたい時は、応募を急がせず、求める返事と連絡先を相談します。' },
    ],
    branches: item.branches.map(branch => {
      if (branch.guideSystemId === 'WDG2-03') return { ...branch, conditionJa: '出社する日と在宅の日で、任される仕事が分からない', nextMoveJa: '会社に、出社して一緒に教わる仕事と、家で進められる仕事を聞きます。場所が変わると担当や評価まで変わるかも確かめられます。' };
      if (branch.guideSystemId === 'WDG2-06') return { ...branch, conditionJa: '仕事は分かったが、応募期限までに帰りの介助が決まらない', nextMoveJa: 'たとえば応募は金曜正午まで、返事は夕方。介助が未定でも応募できるなら、先に応募するかは本人が選べます。返事を聞いて決めたいなら、本人が望む範囲で、担当者が回答の前倒しや期限の相談をします。' };
      return { ...branch, conditionJa: '提案された勤務では、望んでいた仕事や暮らしが変わる', nextMoveJa: '条件を変える案を聞く、別の仕事を比べる、今日はここで終わることもできます。返事を受けた後に希望を変えてもかまいません。' };
    }),
  };
}
