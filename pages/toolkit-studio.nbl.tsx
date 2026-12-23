import Page, { releaseCandidateServerProps } from '@/components/axiom/AxiomNextNblV2ReleaseCandidatePage';
export const getServerSideProps = releaseCandidateServerProps('toolkit-studio');
export default function Candidate(props: { initialGuideSystemId?: string }) { return <Page slug="toolkit-studio" {...props} />; }
