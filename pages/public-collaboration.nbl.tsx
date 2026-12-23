import Page, { releaseCandidateServerProps } from '@/components/axiom/AxiomNextNblV2ReleaseCandidatePage';
export const getServerSideProps = releaseCandidateServerProps('public-collaboration');
export default function Candidate(props: { initialGuideSystemId?: string }) { return <Page slug="public-collaboration" {...props} />; }
