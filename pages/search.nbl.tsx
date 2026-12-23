import NblEcosystemPage from '@/components/axiom/NblEcosystemPage';
import type { SearchWork } from '@/lib/content/siteSearchWorks';
import { searchReadings, type ReadingIndex } from '@/lib/content/searchReadingIndex';
export { getCandidateSearchProps as getStaticProps } from '@/lib/content/materialSearch';
export default function Search({works, readings}: {works: SearchWork[]; readings: ReadingIndex}) {
  return <NblEcosystemPage slug="search" works={[...works, ...searchReadings(readings)]} published={false} />;
}
