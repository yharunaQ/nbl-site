import Page, { releaseCandidateServerProps } from '@/components/axiom/AxiomNextNblV2ReleaseCandidatePage';
export const getServerSideProps = releaseCandidateServerProps('about-boundary');
export default function Candidate(props: { initialGuideSystemId?: string }) { return <Page slug="about-boundary" {...props} />; }
