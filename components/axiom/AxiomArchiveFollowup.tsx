import Link from 'next/link';
import { resolveNextSiteHref } from './AxiomNextSiteLinks';
import { supportToolHref } from './organizationChecklistContent';

type Followup = { href: string; label: string };

export const archiveFollowups = {
  work: { href: '/work-design-views-guide?system=WDG2-03#guide-detail', label: '作業の指示・確認・評価を職場で決める' },
  time: { href: '/work-design-views-guide?system=WDG2-04#time-prepare', label: '体調に合わせて勤務時間と仕事量を組み直す' },
  access: { href: '/work-design-views-guide?system=WDG2-05#access-real-work', label: '会議と作業に必要な情報の渡し方を整える' },
  choice: { href: '/case-readings?case=person-controlled-coordination#case-detail', label: '本人が共有する相手と範囲を選ぶ事例を読む' },
  start: { href: '/first-day-assistance', label: '働き始める日に必要な介助と手配を確かめる' },
  team: { href: '/practice-workbook', label: '会議で担当・必要な時間・結果の見直し方を決める' },
  song: { href: '/resources/songs/mienai-nimotsu-no-hero', label: '「見えない荷物のヒーロー」を聴く' },
  comic: { href: '/toolkit-studio?image=ibd-02#toolkit-selected-infographic-library', label: '四コマ「初出勤とトイレマップ」を読む' },
} satisfies Record<string, Followup>;

const entry = { href: '/work-design-views-guide?system=WDG2-06#guide-detail', label: '採用・実習で確かめる仕事の条件を読む' };
const roles = { href: '/edition-ict', label: '「入力担当。」を読み、見えにくい役割と評価を考える' };
const workload = { href: '/work-design-views-guide?system=WDG2-08#guide-detail', label: '仕事を抜ける人の時間と分担を組み直す' };
const employers = {
  href: resolveNextSiteHref(supportToolHref('employer'), 'isolated_root'),
  label: '企業の仕事を理解する担当と時間を、支援機関で点検する',
};
const partnerships = {
  href: resolveNextSiteHref(supportToolHref('network'), 'isolated_root'),
  label: '地域で引き受ける機関、返答日、代わりの支援を調べる',
};
const continuity = {
  href: resolveNextSiteHref(supportToolHref('continuity'), 'isolated_root'),
  label: '就職後の見直しを、誰がいつ担うか確かめる',
};
const choiceInPractice = {
  href: resolveNextSiteHref(supportToolHref('choice', 'practice'), 'isolated_root'),
  label: '支援計画に、本人の希望と保留・選び直しを残す',
};
const life = {
  href: resolveNextSiteHref(supportToolHref('life'), 'isolated_root'),
  label: '働き方の変更が収入や生活の支援に及ぼす影響を確かめる',
};

const archiveArticles: Record<string, Followup> = {
  'reasonable-accommodation-system-design': archiveFollowups.choice,
  'japanese-ips-integrated-employment-support': continuity,
  'shared-sme-work-access-center': partnerships,
  'updating-low-expectation-jobs': roles,
  'hiring-work-condition-entry': entry,
  'rework-return-to-work-redesign': archiveFollowups.time,
  'disability-employment-work-design-implementation': archiveFollowups.work,
  'ai-era-work-condition-operating-system': archiveFollowups.team,
  'work-environment-first-disability-employment': archiveFollowups.work,
  'neurodiversity-craft-specialist-hiring': entry,
  'regional-employment-continuity-council': partnerships,
  'public-awareness-employment-campaign': archiveFollowups.start,
  'employment-burden-assessment-subsidy-special-zone': workload,
  'type-a-inclusive-business-support-municipality-model': employers,
  'accommodation-dialogue-work-design': archiveFollowups.choice,
  'team-fairness-work-allocation-redesign': workload,
  'medical-information-work-condition-translation': archiveFollowups.choice,
  'information-access-meeting-emergency-standard': archiveFollowups.access,
  'no-handbook-rare-disease-work-difficulty': archiveFollowups.time,
};

export function archiveArticleFollowup(slug: string) {
  return archiveArticles[slug] ?? archiveFollowups.team;
}

const forumPresentation: Record<string, Followup> = {
  'VF-01': archiveFollowups.work,
  'VF-02': archiveFollowups.choice,
  'VF-03': partnerships,
  'VF-04': continuity,
  'VF-05': archiveFollowups.work,
  'VF-06': choiceInPractice,
  'VF-07': roles,
  'VF-08': life,
  'VF-09': archiveFollowups.time,
  'VF-10': choiceInPractice,
  'VF-11': archiveFollowups.work,
  'VF-12': continuity,
  'VF-13': archiveFollowups.start,
  'VF-14': entry,
  'VF-15': archiveFollowups.access,
  'VF-16': employers,
  'VF-17': employers,
  'VF-18': entry,
  'VF-19': partnerships,
  'VF-20': choiceInPractice,
  'VF-21': archiveFollowups.team,
  'VF-22': continuity,
};

export function archiveForumFollowup(id: string) {
  return forumPresentation[id.toUpperCase()] ?? archiveFollowups.team;
}

export default function AxiomArchiveFollowup({
  heading,
  links,
  proposal,
}: {
  heading: string;
  links: readonly Followup[];
  proposal?: string;
}) {
  return (
    <section aria-label={heading} className="mx-auto my-8 w-full max-w-4xl rounded-xl border border-teal-900/20 bg-[#f5f9f5] px-5 py-4 text-slate-900 sm:my-10 sm:px-6">
      <h2 className="text-base font-bold sm:text-lg">{heading}</h2>
      <ul className="mt-2 grid gap-1 text-sm leading-6 sm:text-base">
        {links.map(({ href, label }) => (
          <li key={href}><Link className="inline-block py-1 font-semibold text-teal-900 underline underline-offset-4" href={href}>{label}</Link></li>
        ))}
      </ul>
      {proposal && (
        <p className="mt-4 border-t border-teal-900/15 pt-3 text-sm leading-6 text-slate-700">
          資料名と該当箇所を添えて編集部へ。
          <Link className="inline-block py-1 text-teal-900 underline underline-offset-4" href="/public-collaboration#proposal">{proposal}</Link>
        </p>
      )}
    </section>
  );
}
