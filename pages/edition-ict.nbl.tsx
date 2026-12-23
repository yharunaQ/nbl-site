import Page, { releaseCandidateServerProps } from '@/components/axiom/AxiomNextNblV2ReleaseCandidatePage';
export const getServerSideProps = releaseCandidateServerProps('edition-ict');
export default function Candidate(props: { initialGuideSystemId?: string }) { return <Page slug="edition-ict" {...props} />; }
