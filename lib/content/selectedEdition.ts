// The release builder sets this in the isolated site only. Earlier editions stay in source.
export const selectedEdition = process.env.NBL_SELECTED_EDITION === '1';

export const newspaperSections = [
  {
    id: 'front',
    title: '一面',
    slugs: [
      'type-a-inclusive-business-support-municipality-model',
      'public-awareness-employment-campaign',
      'citizens-invite-employers',
    ],
  },
  {
    id: 'employment-press',
    title: 'まちを動かす仕事',
    slugs: [
      'japanese-ips-integrated-employment-support',
      'information-access-meeting-emergency-standard',
      'employment-burden-assessment-subsidy-special-zone',
      'regional-employment-continuity-council',
    ],
  },
  {
    id: 'virtual-news-priority-themes',
    title: '商いと技術',
    slugs: [
      'shared-sme-work-access-center',
      'print-shop-route-check',
      'employee-designed-ai-work-screens',
    ],
  },
  {
    id: 'system-press',
    title: '働く人の時間',
    slugs: [
      'no-handbook-rare-disease-work-difficulty',
      'team-fairness-work-allocation-redesign',
      'neurodiversity-craft-specialist-hiring',
    ],
  },
];
export const featureStories = newspaperSections.flatMap((s) => s.slugs);
export const evidenceNotes = [
  'japan-ips-work-preferences',
  'jeed-visible-meetings-and-alerts',
  'france-rqth-japan-nanbyo-support',
  'agefiph-post-accommodation-costs-2026',
  'uk-connect-to-work-september-2026',
  'oryhime-factory-reception-2026',
  'kagawa-shared-orders-business-support',
  'mp-agro-warehouse-job-and-pay',
  'accessnow-accessable-site-surveys-2026',
  'programat-personal-tools-2026',
];
