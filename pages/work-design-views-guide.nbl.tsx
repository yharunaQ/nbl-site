import Page, { releaseCandidateServerProps } from '@/components/axiom/AxiomNextNblV2ReleaseCandidatePage';
export const getServerSideProps = releaseCandidateServerProps('work-design-views-guide');
export default function Candidate(props: { initialGuideSystemId?: string }) { return <Page slug="work-design-views-guide" {...props} />; }
