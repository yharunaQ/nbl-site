import Page, { releaseCandidateServerProps } from '@/components/axiom/AxiomNextNblV2ReleaseCandidatePage';
export const getServerSideProps = releaseCandidateServerProps('support-organization-checklist');
export default function Candidate(props: { initialGuideSystemId?: string }) { return <Page slug="support-organization-checklist" {...props} />; }
