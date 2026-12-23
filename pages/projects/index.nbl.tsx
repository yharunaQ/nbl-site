import Page, { releaseCandidateServerProps } from '@/components/axiom/AxiomNextNblV2ReleaseCandidatePage';
export const getServerSideProps = releaseCandidateServerProps('projects');
export default function Candidate(props: { initialGuideSystemId?: string }) { return <Page slug="projects" {...props} />; }
