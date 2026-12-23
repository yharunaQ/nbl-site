import { selectedEdition } from '@/lib/content/selectedEdition';
import fs from 'node:fs';
import path from 'node:path';
import type { MaterialData, MaterialSlug } from './catalog';
import { ILLUSTRATED_BOOK_PATH, editionPdf, type BookPlate, type BookSection, type BookSlug } from './editions';
// Build-time only. The delivery pages consume the curated files, never restricted sources.
export function loadMaterial(slug: MaterialSlug): MaterialData {
  const data: MaterialData = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), 'content/materials', `${slug}.json`), 'utf8'),
  );
  if (slug === 'research') updatePracticeReferences(data.entries);
  // Resolve moved papers in the web reader without changing the dated print originals.
  if (slug === 'research' || slug === 'textbook') {
    for (const entry of data.entries) {
      entry.html = entry.html
        .replace('https://ctu.dk/wp-content/uploads/2020/12/SHERPA_main2017.pdf', 'https://pubmed.ncbi.nlm.nih.gov/28546319/')
        .replace('https://journals.gmu.edu/jipe/article/download/2890/1731/4903', 'https://journals.gmu.edu/jipe/article/id/1017/');
    }
  }
  if (selectedEdition && slug==='textbook') {
    for (const e of data.entries) e.html=e.html.replace(/href="\/materials\/policy\/(?:overview|all)"/g, 'href="/materials/policy#policy-summary"');
  }
  if (selectedEdition && slug==='policy') {
    // Retain the exact cited sections for research references, without a second book and chapter catalogue.
    const citations:Record<string,string[]>={
      '4':['4-1'], '8':['8-1','8-2','8-3'], '9':['9-2'], '10':['10-2','10-3'],
      technical:['t01','t04','t07','t27','t30','t32'],
    };
    data.entries = data.entries.filter(e=>Object.prototype.hasOwnProperty.call(citations,e.id)).map(e=>{
      const requested=citations[e.id];
      const kept=e.html.split(/(?=<h2 id=")/).filter(block=>requested.some(part=>block.startsWith('<h2 id="policy-'+(part.startsWith('t')?'technical-':'section-')+part+'">')));
      if(kept.length!==requested.length)throw new Error('Policy citation changed: '+e.id);
      return {...e, html:kept.join(''), title:e.id==='technical'?'政策の技術別冊から':e.title};
    });
  }
  return data;
}

// Keep the fixed editions and their citations intact. Use the current book name
// for the reading directions on the site, including links in the introductions.
function updatePracticeReferences(items: {html: string}[]) {
  for (const item of items) {
    item.html = item.html.replace(/教科書/g, '実践テキスト')
      .replace('実践テキスト12.6　開示が減った職場', '実践テキスト12.6　同じ「二人増えた」を読む')
      .replace('実践テキストの包装の試作', '実践テキストの包み方の絵');
  }
}

export function loadCurrentBook(slug: BookSlug): BookSection[] {
  const sections: BookSection[] = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), 'content/materials/editions', `${slug}.json`), 'utf8'),
  );
  const appendix = slug === 'textbook' && sections.find(({ id }) => id === 'appendix');
  if (appendix && hasIllustratedProposals()) {
    for (const proposal of ['national', 'local'] as const) {
      appendix.html = appendix.html.replace(`href="${editionPdf(proposal, false)}"`, `href="${editionPdf(proposal)}"`);
    }
  }
  if(selectedEdition && slug==='textbook') for(const section of sections){
    section.html=section.html.replace('/toolkit-studio/virtual-news/work-environment-first-disability-employment">職場を変えた会社','/articles-social-questions?article=after-hiring-blank#full-article-reader">相談件数から何が分かるか');
  }
  if (slug === 'policy') updatePracticeReferences(sections);
  return sections;
}

const illustratedFiles = path.join(process.cwd(), 'public', ILLUSTRATED_BOOK_PATH);
const practiceCaptions: Record<string, string> = {
  'chapter-2': '見学のあとも、返事は待ってもらえるだろうか。',
  'chapter-4': '箱を運ぶ人と、数字を照らし合わせる人。',
  'chapter-6': '同じ六件。勤務を半分にすると、一時間あたりの件数は倍になる。',
  'chapter-8': '別の職場でも。操作を教える時間は、誰の勤務に入っているだろう。',
  'chapter-11': '工房を訪ねた生徒が、働く人に聞いてみたいこと。',
  'chapter-12': '二人とも働き続けている。次の相談で、何を聞くだろう。',
};
const illustratedParagraphs: Record<string, string> = {
  'section-2': '外部サービスを使う場合',
  'section-3': '初期の運用目標案を',
  'section-4': '例えば架空の家計で',
  'section-5': '計算方法を示す仮定。',
  'section-6': '評価の単位は就職した人だけに絞らず',
};

export function hasIllustratedBooks() {
  return fs.existsSync(path.join(illustratedFiles, 'plates.json')) &&
    ['textbook', 'policy'].every(hasCoverAndPdf);
}

function hasCoverAndPdf(slug: string) {
  return ['.pdf', '-cover.webp'].every((suffix) => fs.existsSync(path.join(illustratedFiles, slug + suffix)));
}

export function hasIllustratedProposals() {
  return ['national', 'local'].every(hasCoverAndPdf);
}

export async function loadBookPlates(slug: BookSlug, sections: BookSection[]): Promise<BookPlate[]> {
  if (!hasIllustratedBooks()) return [];
  const manifest: Record<BookSlug, Pick<BookPlate, 'section' | 'src' | 'alt' | 'caption'>[]> = JSON.parse(
    fs.readFileSync(path.join(illustratedFiles, 'plates.json'), 'utf8'),
  );
  const { default: sharp } = await import('sharp');
  return Promise.all(manifest[slug].filter(plate => !(slug === "policy" && plate.section === "section-6")).map(async (plate) => {
    const { width, height } = await sharp(path.join(illustratedFiles, path.basename(plate.src))).metadata();
    if (!width || !height) throw new Error(`Unusable illustration: ${plate.src}`);
    if (plate.section === 'opening') return { ...plate, width, height };
    const section = sections.find(({ id }) => id === plate.section);
    if (slug === 'textbook' && section) {
      const chart = section.html.match(/<dl class="fork">[\s\S]*?<\/dl>/);
      const caption = practiceCaptions[section.id];
      if (!chart || !caption) throw new Error('Expected the chapter comparison and caption in ' + section.id);
      return { ...plate, width, height, caption, after: chart.index! + chart[0].length };
    }
    const prefix = illustratedParagraphs[plate.section];
    const matches = section && prefix ? [...section.html.matchAll(/^<p>(.*)<\/p>$/gm)]
      .filter(([, paragraph]) => paragraph.replace(/<[^>]+>/g, '').startsWith(prefix)) : [];
    if (matches.length !== 1) throw new Error(`Unresolved illustration position: ${plate.section}`);
    const [paragraph] = matches;
    return { ...plate, width, height, after: paragraph.index! + paragraph[0].length };
  }));
}
