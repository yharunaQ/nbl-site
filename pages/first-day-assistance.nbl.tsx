import Page, { releaseCandidateServerProps } from '@/components/axiom/AxiomNextNblV2ReleaseCandidatePage';
export const getServerSideProps = releaseCandidateServerProps('first-day-assistance');
export default function Candidate(props: { initialGuideSystemId?: string }) { return <Page slug="first-day-assistance" {...props} />; }
