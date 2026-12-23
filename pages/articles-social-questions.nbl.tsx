import Page, { releaseCandidateServerProps } from '@/components/axiom/AxiomNextNblV2ReleaseCandidatePage';
export const getServerSideProps = releaseCandidateServerProps('articles-social-questions');
export default function Candidate(props: { initialGuideSystemId?: string }) { return <Page slug="articles-social-questions" {...props} />; }
