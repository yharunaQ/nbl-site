import Page, { releaseCandidateServerProps } from '@/components/axiom/AxiomNextNblV2ReleaseCandidatePage';
export const getServerSideProps = releaseCandidateServerProps('practice-workbook');
export default function Candidate(props: { initialGuideSystemId?: string }) { return <Page slug="practice-workbook" {...props} />; }
