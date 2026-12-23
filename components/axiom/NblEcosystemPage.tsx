import PracticeEntry from './PracticeEntry';
import type { SearchWork } from '@/lib/content/siteSearchWorks';
import WorkForkEditionPage from './WorkForkEditionPage';
import { firstDayAssistance, isWorkForkEditionSlug, nextSiteHome, type WorkForkEditionSlug } from './workForkRoutes';
import FirstDayAssistancePage from './FirstDayAssistancePage';
import AxiomPublicCollaboration from './AxiomPublicCollaboration';
import PageSeo from '@/components/PageSeo';
import AxiomNextNblV2FlagshipSurface from './AxiomNextNblV2FlagshipSurface';
import { AxiomNextSiteLinksProvider } from './AxiomNextSiteLinks';
import SupportOrganizationChecklist from './SupportOrganizationChecklist';
import AxiomPracticeWorkbook from './AxiomPracticeWorkbook';
import AxiomProjectsPublishedSurface from './AxiomProjectsPublishedSurface';
import { AxiomNextSiteHeader, AxiomNextSiteFooter } from './AxiomNextSiteChrome';


export const ecosystemPageMetadata = {
  'public-collaboration': ['資料の訂正・別案｜Next Being Lab', '読んだ資料の誤りや別の見方を編集部に伝える方法と、これまでの訂正を案内します。'],
  projects: [
    'プロジェクト・協働の相談｜Next Being Lab',
    '仕事と支援の組織づくり、教育・研修、政策・制度・資源分析への協働の入口。',
  ],
  'practice-workbook': [
    '会議用ワークブック｜Next Being Lab',
    '判断、実施と受渡し、結果と再判断、機関の体制を整理する会議用の四様式。',
  ],
  home: [
    nextSiteHome.title,
    nextSiteHome.summary,
  ],
  'case-readings': [
    '相談事例　その一言の、つづき。｜Next Being Lab',
    '同じ悩みから別の選択に至る相談事例を読み、自分なら何を望み、何を知ってから選ぶかを考えます。伝えたい項目を選んで持ち帰れます。',
  ],
  'work-design-views-guide': [
    '仕事設計ガイド｜Next Being Lab',
    '工程・勤務・情報・評価を組み合わせ、職場で共通に整えることと、個別に選べる働き方を設計します。周囲への影響も検討し、部署の設計案を持ち帰れます。',
  ],
  search: [
    'NBLサイト内検索｜Next Being Lab',
    '仕事の困りごとから、相談事例・ガイド・図解・読み物を探します。個人の病状や個別相談を送信する窓口ではありません。',
  ],
  'support-organization-checklist': [
    '支援者・機関チェックリスト｜Next Being Lab',
    '本人や企業に届いている支援と、機関が用意できる人・時間・費用を突き合わせ、担当が替わっても支援を続けるための改善案をつくります。',
  ],
} as const;

export type EcosystemSlug = keyof typeof ecosystemPageMetadata | WorkForkEditionSlug | typeof firstDayAssistance.slug;

export default function NblEcosystemPage({
  slug,
  initialGuideSystemId,
  works,
  published = true,
}: {
  slug: EcosystemSlug;
  initialGuideSystemId?: string;
  works?: SearchWork[];
  published?: boolean;
}) {
  if (isWorkForkEditionSlug(slug)) {
    return (
      <AxiomNextSiteLinksProvider mode="isolated_root" published={published}>
        <WorkForkEditionPage slug={slug} />
      </AxiomNextSiteLinksProvider>
    );
  }
  if (slug === firstDayAssistance.slug) {
    return (
      <AxiomNextSiteLinksProvider mode="isolated_root" published={published}>
        <FirstDayAssistancePage />
      </AxiomNextSiteLinksProvider>
    );
  }

  const [title, description] = ecosystemPageMetadata[slug];
  return (
    <AxiomNextSiteLinksProvider mode="isolated_root" published={published}>
      <PageSeo
        title={title}
        description={description}
        path={slug === 'home' ? '/' : `/${slug}`}
        noIndex={!published}
        {...(slug === 'home' && {
          imagePath: nextSiteHome.image,
          imageWidth: nextSiteHome.imageWidth,
          imageHeight: nextSiteHome.imageHeight,
          imageAlt: nextSiteHome.imageAlt,
        })}
      />
      {slug === 'public-collaboration' ? (
        <><AxiomNextSiteHeader currentPath="/public-collaboration" /><AxiomPublicCollaboration /><AxiomNextSiteFooter /></>
      ) : slug === 'support-organization-checklist' || slug === 'case-readings' ? (
        <PracticeEntry slug={slug}>
          {slug === 'support-organization-checklist' ? <SupportOrganizationChecklist /> :
            <AxiomNextNblV2FlagshipSurface surface={slug} />}
        </PracticeEntry>
      ) : slug === 'practice-workbook' ? (
        <><AxiomNextSiteHeader currentPath="/practice-workbook" /><AxiomPracticeWorkbook /><AxiomNextSiteFooter /></>
      ) : slug === 'projects' ? (
        <AxiomProjectsPublishedSurface candidateBusinessContext />
      ) : (
        <AxiomNextNblV2FlagshipSurface surface={slug} initialGuideSystemId={initialGuideSystemId} works={works} />
      )}
    </AxiomNextSiteLinksProvider>
  );
}
