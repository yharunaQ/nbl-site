import ReportSelection from './ReportSelection';
import {selectedEdition} from '@/lib/content/selectedEdition';
import { NblOperatingPage } from './NblInstitute';
import type { GetServerSideProps } from 'next';
import PageSeo from '@/components/PageSeo';
import { NBL_WORK_DESIGN_GUIDE_V2_SYSTEMS } from '@/lib/fchma/core/nblWorkDesignGuideV2';
import { AxiomNextSiteLinksProvider } from './AxiomNextSiteLinks';
import AxiomNextNblPublicCandidateSiteSurface from './AxiomNextNblPublicCandidateSiteSurface';
import NblEcosystemPage, { ecosystemPageMetadata, type EcosystemSlug } from './NblEcosystemPage';

const legacyPages = {
  'articles-social-questions': [
    'NBLレポート｜Next Being Lab',
    '働きづらさの背景を、仕事・環境・支援・社会の関係から読み直すNBLの読み物。',
  ],
  'toolkit-studio': [
    'ツールキット｜Next Being Lab',
    '図解、マンガ、音楽を、職場での対話や研修に。仕事の条件を一緒に考えるための素材を探せます。',
  ],
  'work-condition-window': [
    '障害種類から見る｜Next Being Lab',
    '障害や病気のことから入り、具体的な仕事や環境の条件を確かめる入口。障害名・障害種類だけで働き方を決めません。',
  ],
  'theory-method-trust': [
    '二つの未来を考える｜NBL研究所｜Next Being Lab',
    '2036年の思考実験。AIに任せた後の仕事を引き受ける社会と、AIや人の支援で望む仕事を選べる社会。障害者雇用に見える分かれ道と、NBLの三つの道具を紹介します。',
  ],
  'about-boundary': [
    'サイト情報｜Next Being Lab',
    'Next Being Labの目的、運営、問い合わせ、出典・訂正・権利・プライバシーについて。',
  ],
} as const;
export const releaseCandidatePages = { ...ecosystemPageMetadata, ...legacyPages };
export type ReleaseCandidateSlug = EcosystemSlug | keyof typeof legacyPages;

export function releaseCandidateServerProps(slug: ReleaseCandidateSlug): GetServerSideProps {
  return async ({ query, res }) => {
    res.setHeader('Cache-Control', 'private, no-store');
    if (selectedEdition && slug === 'articles-social-questions' && typeof query.article==='string') return {props:{articleId:query.article.slice(0,96)}};
    const system = typeof query.system === 'string' ? query.system : undefined;
    const initialGuideSystemId =
      slug === 'work-design-views-guide' &&
      NBL_WORK_DESIGN_GUIDE_V2_SYSTEMS.some((item) => item.systemId === system)
        ? system
        : undefined;
    return { props: initialGuideSystemId ? { initialGuideSystemId } : {} };
  };
}

export default function AxiomNextNblV2ReleaseCandidatePage({ slug, initialGuideSystemId,articleId }: { slug: ReleaseCandidateSlug; initialGuideSystemId?: string;articleId?:string }) {
  if(selectedEdition && slug==='articles-social-questions') return <ReportSelection articleId={articleId}/>;
  if (slug === 'about-boundary') return <NblOperatingPage />;
  if (Object.prototype.hasOwnProperty.call(legacyPages, slug)) {
    const [title, description] = legacyPages[slug as keyof typeof legacyPages];
    return <AxiomNextSiteLinksProvider mode="isolated_root">
      <PageSeo title={title} description={description} path={`/${slug}`} noIndex />
      <AxiomNextNblPublicCandidateSiteSurface routeMode="development_preview" slug={slug} />
    </AxiomNextSiteLinksProvider>;
  }
  return <NblEcosystemPage slug={slug as EcosystemSlug} initialGuideSystemId={initialGuideSystemId} published={false} />;
}
