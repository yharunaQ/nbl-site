import Page, { releaseCandidateServerProps } from '@/components/axiom/AxiomNextNblV2ReleaseCandidatePage';
export const getServerSideProps = releaseCandidateServerProps('case-readings');
export default function Candidate(props: { initialGuideSystemId?: string }) { return <Page slug="case-readings" {...props} />; }
