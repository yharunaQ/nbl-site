import Page, { releaseCandidateServerProps } from '@/components/axiom/AxiomNextNblV2ReleaseCandidatePage';
export const getServerSideProps = releaseCandidateServerProps('edition-inspection');
export default function Candidate(props: { initialGuideSystemId?: string }) { return <Page slug="edition-inspection" {...props} />; }
