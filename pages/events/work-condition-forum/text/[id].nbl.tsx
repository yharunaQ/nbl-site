import AxiomArchiveFollowup, { archiveForumFollowup } from '@/components/axiom/AxiomArchiveFollowup';
import WorkConditionForumTextPage, {
  type WorkConditionForumTextPageProps,
} from '@/components/workConditionForum/TextPage';
import { NEXT_NBL_CARRYOVER_LINKS } from '@/lib/axiom/nextNblPublicCandidateCarryoverLinks';
import { firstForumReadings, textbookReading } from '@/lib/materials/textbookReadings';

export { getStaticPaths, getStaticProps } from '@/lib/content/workConditionForumPageData';

export default function WorkConditionForumEventTextPage(props: WorkConditionForumTextPageProps) {
  const reading = firstForumReadings[props.presentation.id];
  const study = reading && textbookReading(reading);
  return (
    <WorkConditionForumTextPage
      {...props}
      seoPath={`/events/work-condition-forum/text/${props.presentation.id}`}
      noIndex={false}
      forumHubHref="/events/work-condition-forum"
      textHrefBase="/events/work-condition-forum/text"
      statusLabel="創作講演 / バーチャルフォーラム"
      siteHomeHref={NEXT_NBL_CARRYOVER_LINKS.home}
      reportHref={NEXT_NBL_CARRYOVER_LINKS.report}
      toolkitHref={NEXT_NBL_CARRYOVER_LINKS.toolkit}
      followup={
        <AxiomArchiveFollowup
          heading="発表の論点を、自分の現場で確かめる"
          links={[archiveForumFollowup(props.presentation.id), ...(study ? [study] : [])]}
          proposal="発表の前提への異論や、現場の別案を提案する"
        />
      }
    />
  );
}
