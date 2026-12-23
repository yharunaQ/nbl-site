export const employmentTopics = [
  { id: 'choice', title: '自立と職業選択', question: '支援を使うと「自立」ではないのか' },
  { id: 'quota', title: '手帳と雇用率', question: '手帳がないと、配慮も雇用率も対象外か' },
  { id: 'support', title: '働く場と支援', question: '就職すると、通勤の介助や福祉の支援はどうなるか' },
  { id: 'career', title: '定着と仕事の質', question: '入社して何年もたってから、支援が必要になったら' },
] as const;

export type EmploymentTopic = (typeof employmentTopics)[number]['id'];

export const employmentSources = {
  basic: 'https://laws.e-gov.go.jp/law/345AC1000000084',
  employment: 'https://laws.e-gov.go.jp/law/335AC0000000123',
  welfare: 'https://laws.e-gov.go.jp/law/417AC0000000123',
  rules: 'https://laws.e-gov.go.jp/law/418M60000100019',
  equality: 'https://laws.e-gov.go.jp/law/425AC0000000065',
  treaty: 'https://www.mofa.go.jp/mofaj/fp/hr_ha/page22_000899.html',
  qa: 'https://www.mhlw.go.jp/content/11600000/001237499.pdf',
  draft: 'https://www.mhlw.go.jp/content/11704000/001783414.pdf#page=18',
  draftEligibility: 'https://www.mhlw.go.jp/content/11704000/001783414.pdf#page=19',
  accommodation: 'https://www.mhlw.go.jp/web/t_doc?dataId=00009600&dataType=0&pageNo=1',
  treatment: 'https://www.mhlw.go.jp/web/t_doc?dataId=75ac0780&dataType=0&pageNo=1',
  supporter: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000146556.html',
  notice: 'https://www.mhlw.go.jp/web/t_doc?dataId=83aa8477&dataType=0&pageNo=1',
  retention: 'https://www.mhlw.go.jp/web/t_doc?dataId=83aa8477&dataType=0&pageNo=6',
  assistance: 'https://www.mhlw.go.jp/content/12401000/001776302.pdf#page=15',
  coach: 'https://www.jeed.go.jp/disability/person/job01.html',
  center: 'https://www.mhlw.go.jp/stf/newpage_18012.html',
};
