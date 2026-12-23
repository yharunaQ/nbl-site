import {selectedEdition} from '@/lib/content/selectedEdition';
import type { GetStaticPaths, GetStaticProps } from 'next';
import MaterialReader, { type MaterialReaderProps } from '@/components/materials/MaterialReader';
import { materialCatalog, type MaterialSlug } from '@/lib/materials/catalog';
import { loadBookPlates, loadCurrentBook, loadMaterial } from '@/lib/materials/load';
import { isBookSlug } from '@/lib/materials/editions';
import { supportsCompleteBook } from '@/lib/materials/complete';
export const getStaticPaths: GetStaticPaths = async () => ({
  paths: materialCatalog.filter(m=>!selectedEdition || m.slug!=='work-design').flatMap((m) => [
    { params: { slug: m.slug, part: [] } },
    ...(supportsCompleteBook(m.slug) && !(selectedEdition && m.slug==='policy') ? ['all', 'archive'].map((part) => ({ params: { slug: m.slug, part: [part] } })) : []),
    ...loadMaterial(m.slug).entries.map((e) => ({ params: { slug: m.slug, part: [e.id] } })),
  ]),
  fallback: false,
});
export const getStaticProps: GetStaticProps<MaterialReaderProps> = async ({ params }) => {
  const slug = params?.slug as MaterialSlug;
  if (!materialCatalog.some((m) => m.slug === slug)) return { notFound: true };
  const part = params?.part as string[] | undefined;
  if (part && part.length > 1) return { notFound: true };
  if (selectedEdition && slug==='policy' && !part?.length) return {props:{slug,entry:null,contents:[],currentSections:[]}};
  if (!part?.length && isBookSlug(slug)) {
    const currentSections = loadCurrentBook(slug);
    return { props: { slug, entry: null, contents: [], currentSections, bookPlates: await loadBookPlates(slug, currentSections) } };
  }
  const data = loadMaterial(slug);
  if (part?.[0] === 'all' && supportsCompleteBook(slug))
    return { props: { slug, entry: null, completeEntries: data.entries.filter(e => e.id !== 'technical' && e.editionPart !== 'technical'), contents: data.entries.map(({ html, ...e }) => e) } };
  const archiveIndex = part?.[0] === 'archive' && supportsCompleteBook(slug);
  const entry = part?.length && !archiveIndex ? (data.entries.find((e) => e.id === part[0]) ?? null) : null;
  if (part?.length && !archiveIndex && !entry) return { notFound: true };
  return { props: { slug, entry, contents: data.entries.map(({ html, ...e }) =>
    slug === 'research' && !entry
      ? { ...e, searchText: html.replace(/<[^>]*>/g, ' ').replace(/&(?:amp|lt|gt|quot|#39);/g, (entity) => ({ '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'" })[entity]!).replace(/\s+/g, ' ').trim() }
      : e) } };
};
export default MaterialReader;
