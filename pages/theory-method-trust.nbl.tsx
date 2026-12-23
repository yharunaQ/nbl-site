import Page, { releaseCandidateServerProps } from '@/components/axiom/AxiomNextNblV2ReleaseCandidatePage';
export const getServerSideProps = releaseCandidateServerProps('theory-method-trust');
export default function Candidate(props: { initialGuideSystemId?: string }) { return <Page slug="theory-method-trust" {...props} />; }
