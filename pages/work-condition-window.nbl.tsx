import Page, { releaseCandidateServerProps } from '@/components/axiom/AxiomNextNblV2ReleaseCandidatePage';
export const getServerSideProps = releaseCandidateServerProps('work-condition-window');
export default function Candidate(props: { initialGuideSystemId?: string }) { return <Page slug="work-condition-window" {...props} />; }
