import Link from 'next/link';
import DecemberPolicyLinks from './DecemberPolicyLinks';
import { ArrowLeft, Download } from 'lucide-react';
import { materialCatalog } from '@/lib/materials/catalog';
import { ILLUSTRATED_BOOK_PATH, ILLUSTRATED_BOOK_EDITION, BOOK_TEXT_EDITION, bookEditionLabel, currentBookEditions, editionCover, editionPdf, isBookSlug, type BookPlate, type BookSection, type BookSlug } from '@/lib/materials/editions';
import MaterialsShell from './MaterialsShell';
import styles from './Materials.module.css';

const chapterPages = [5, 7, 9, 35, 37, 39, 41, 43, 45, 47, 49, 51, 53];

function EditionFigure({ plate }: { plate: BookPlate | undefined }) {
  if (!plate) return null;
  return (
    <figure className={styles.editionFigure}>
      {/* These locally served WebP assets are already sized and encoded for the reader. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={plate.src} alt={plate.alt} width={plate.width} height={plate.height}
        loading={plate.section === 'opening' ? 'eager' : 'lazy'} decoding="async" />
      <figcaption>
        <span>{plate.caption}</span>
        <a className={styles.editionFigureLink} href={plate.src} aria-label={`図版を拡大 — ${plate.alt}`}>図版を拡大</a>
      </figcaption>
    </figure>
  );
}

function BookChapterBody({ html, plate }: { html: string; plate: BookPlate | undefined }) {
  const position = plate?.after ?? 0;
  return (
    <>
      {position > 0 && <div className={styles.prose} dangerouslySetInnerHTML={{ __html: html.slice(0, position) }} />}
      <EditionFigure plate={plate} />
      {position < html.length && <div className={styles.prose} dangerouslySetInnerHTML={{ __html: html.slice(position) }} />}
    </>
  );
}

export default function CurrentBookReader({ slug, sections, plates = [] }: { slug: BookSlug; sections: BookSection[]; plates?: BookPlate[] }) {
  const meta = materialCatalog.find((item) => item.slug === slug)!;
  const edition = currentBookEditions[slug];
  const plateBySection = new Map(plates.map((plate) => [plate.section, plate]));
  const openingPlate = plateBySection.get('opening');
  const textPdfUrl = editionPdf(slug, false);
  const practice = slug === 'textbook';
  return (
    <MaterialsShell title={`${meta.kind}『${meta.title}』`} description={edition.subtitle} path={`/materials/${slug}`}>
      <div className={styles.completeBook} data-practice={practice || undefined}>
        <div className={styles.bookToolbar}>
          <Link href="/materials"><ArrowLeft size={16} aria-hidden="true" /> 資料集</Link>
        </div>
        <header className={styles.bookCover}>
          <div className={openingPlate ? styles.bookOpening : undefined}>
            <div>
              <p className={styles.eyebrow}>{meta.kind}</p>
              <h1>{meta.title}</h1>
              <p className={styles.articleLead}>{edition.subtitle}</p>
              <p className={styles.editionStamp}>{bookEditionLabel(Boolean(openingPlate))} ／ {edition.format}</p>

              <div className={styles.editionActions}>
                <Link className={styles.primary} href={practice ? '#reading-guide' : '/policy-meeting'}>
                  {practice ? '最初の相談から読む' : '委託会議の一枚を読む'}
                </Link>
                <a className={styles.editionDownload} href={editionPdf(slug)}>
                  <Download size={16} aria-hidden="true" /> 図解版のPDFを開く（{edition.illustratedPages}ページ）
                </a>
              </div>
            </div>
            {openingPlate && (
              <figure className={styles.readerJacket}>
                {/* Direct PDF page-one rendition, including its typeset title and publisher's mark. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={editionCover(slug)} alt={openingPlate.alt} width={420} height={594} />
                <figcaption>{!practice && openingPlate.caption} <a className={styles.editionFigureLink} href={openingPlate.src}>挿絵を拡大</a></figcaption>
              </figure>
            )}
          </div>
        </header>
        {practice && (
          <p className={styles.nextStudy}>
            <Link href="/materials/guide">詳しく学ぶ　図解テキスト『障害・病気と働くこと』</Link>
            <Link href="/materials/guide#p4">24項目から支援ニーズを調べる</Link>
          </p>
        )}
        <details className={styles.bookIndex} id="contents" data-section="">
          <summary>{practice ? '全13章と練習問題の目次' : '目次から選ぶ'}</summary>
          <nav aria-label="目次">
            {sections.map((section) => (
              <a key={section.id} href={`#${section.id}`}>
                {section.title}
              </a>
            ))}
          </nav>
        </details>
        {practice ? (
          <nav className={styles.practiceStarts} aria-label="場面を選んで読む">
            <a href="#chapter-3">午後だけ、なぜ間違える？</a>
            <a href="#chapter-8">工夫した人の評価が下がる？</a>
            <a href="#chapter-13">支援者が休む日には？</a>
          </nav>
        ) : (
          <>
          <nav className={styles.practiceStarts} aria-label="政策の判断から読む">
            <a href="#deadline">応募の締切に間に合うか</a>
            <a href="#shared-time">同僚の30分を誰が負担するか</a>
            <a href="#budget-decision">初年度の予算で何を優先するか</a>
          </nav>
          <details className={styles.bookIndex} id="reading-paths" data-section="">
            <summary>ほかの問いと制度資料</summary>
            <nav aria-label="知りたいことから読む">
              {[edition.highlight, ...edition.routes].filter(item => !['deadline','shared-time','budget-decision'].includes(item.id) && !sections.some(s => s.id === item.id)).map(({ id, label }) => (
                <a key={id} href={`#${id}`}>{label}</a>
              ))}
            </nav>
            <DecemberPolicyLinks />
          </details>
          </>
        )}
        {sections.map((section) => (
          <article className={styles.completeChapter} key={section.id} aria-labelledby={section.id}>
            <header>
              <h2 id={section.id}>{section.title}</h2>
              <a className={styles.chapterStandalone} href="#contents">目次に戻る ↑</a>
            </header>
            <BookChapterBody html={section.html} plate={plateBySection.get(section.id)} />
            {practice && /^chapter-\d+$/.test(section.id) && (
              <Link className={styles.deeper} href={'/materials/guide#p' + chapterPages[Number(section.id.slice(8)) - 1]}>
                図解テキストで第{section.id.slice(8)}章を詳しく読む →
              </Link>
            )}
            {slug === 'policy' && section.id === 'revision' && (
              <aside className={styles.appliedNote} aria-labelledby="policy-edition-note">
                <h3 id="policy-edition-note">編集部から　参照できる版と研究資料</h3>
                <p>本文が改訂の経緯として挙げる読者版v22、10月の研究稿、11月の点検記録は、この資料集には収録していません。</p>
                <p>紹介しても支援が始まらない理由は、<Link href="/materials/research/NBL-RK-0004">紹介後の支援断絶を扱った抄録</Link>で検討できます。必要な支援を誰が引き受け、何に費用を払うかについては、<Link href="/materials/research/NBL-RK-0005">制度と財源の組み換えを扱った抄録</Link>に、NBLの提案と見直す条件があります。</p>
              </aside>
            )}
            {slug === 'textbook' && section.id === 'chapter-8' && (
              <aside className={styles.appliedNote} id="try-work-design" aria-labelledby="try-work-design-title">
                <h3 id="try-work-design-title">夕方の介助が決まらないときの仕事と育成</h3>
                <p>本人は校正を覚えたい。帰宅の介助が頼める時刻に合わせて早く帰るなら、夕方の最終確認と、昼間に教われる照合を分けられるか。現場責任者が、教える人の勤務と、その間に代わる仕事も一緒に組みます。</p>
                <p><Link href="/work-design-views-guide#proofreading-note">校正の仕事設計メモで分担を確かめる</Link></p>
              </aside>
            )}
            {slug === 'policy' && section.id === 'section-5' && (
              <aside className={styles.appliedNote} id="trace-missing-support" aria-labelledby="trace-missing-support-title">
                <h3 id="trace-missing-support-title">帰宅介助の人員と、採用前の職場訪問費</h3>
                <p>架空の校正例では、働く日の帰りの介助と、求人を出す前に支援機関が校正の工程を調べる職場訪問に、それぞれ未決の条件があります。</p>
                <dl>
                  <dt>勤務日の帰宅介助に、夕方入れる人がいない</dt>
                  <dd>帰宅介助の提供事業所が、本人の希望する曜日・時刻に介助者や代行者を配置できるかを確かめます。帰宅介助費を使える場合でも、配置が決まるまでは本人に未確保と返します。一事業所で担えない枠は、自治体の介助の担当とともに、地域での代替や共同確保を検討します。</dd>
                  <dt>採用前の職場訪問は、費用を出せるか未決</dt>
                  <dd>支援機関は、校正工程を見る担当者の勤務時間、移動、同行や代行が必要な場合の費用を見積もります。訪問に使う事業の所管・委託元など、支出を決める人に、採用前の訪問が対象になるかと決裁の返答日を確認します。既存の契約や企業の対応で埋められない費用が繰り返し残るなら、必要な機能と費目を国の制度・予算の検討に戻します。</dd>
                </dl>
                <p>地域の運用と国の制度を比べるには、本人の選択が実際に何で止まったかを各地の記録で確かめます。勤務に入れる人が足りない地域と、提供者はいるが採用前には支出を決められない地域とでは、比べる案が変わります。前者なら共同で勤務や代替を確保する案、後者なら契約・予算・決定権限の変更を検討します。</p>
                <p><Link href="/support-organization-checklist#proofreading-note">校正の体制改善メモに戻る</Link>。帰宅介助と職場訪問ごとに、未決の費用や人員、確認する担当、本人に次に返す日を書きます。</p>
                <ul>
                  <li><a href="#section-3">既存制度の協定・一括改正・新給付を比較する</a></li>
                  <li><a href="#section-6">複数地域で何を記録し、政策の採否をどう判断するかを読む</a></li>
                  <li><a href="#section-7">国と地域それぞれに何を求めるかを読む</a></li>
                </ul>
              </aside>
            )}
          </article>
        ))}
        {practice && (
          <nav className={styles.practiceStarts} aria-label="物語と歌から考える">
            <Link href="/materials/guide">図解テキストで学ぶ</Link>
            <Link href="/employment-primer">入門書で菜月の選択を読む</Link>
            <a href="/editions/winter/venue/index.html#t22">『未来が相談に来たよ』を聴く</a>
          </nav>
        )}
        <section className={styles.editionArchive} aria-labelledby="edition-archive-heading">
          <h2 id="edition-archive-heading">補足資料・旧版</h2>
          <ul>
            <li><a href={`${ILLUSTRATED_BOOK_PATH}/${slug}.pdf`}>{ILLUSTRATED_BOOK_EDITION}のPDF（旧版）</a></li>
            <li><a href={textPdfUrl}>{BOOK_TEXT_EDITION}のPDF（旧版・{edition.pages}ページ）</a></li>
            <li><Link href={`/materials/${slug}/technical`} prefetch={false}>{edition.companion}</Link><p>{edition.companionNote}</p></li>
            <li><Link href={`/materials/${slug}/archive`}>2026年11月12日閲覧版（旧版）</Link><p>{edition.archiveNote}</p></li>
          </ul>
        </section>
        <details className={styles.readerContext}>
          <summary>書誌情報</summary>
          <p>{edition.bibliography}</p>
        </details>
        <section className={styles.editionArchive} aria-labelledby="edition-related-heading">
          <h2 id="edition-related-heading">この資料とあわせて読む</h2>
          <ul>
            <li><Link href="/materials/research" prefetch={false}>研究抄録集で、根拠と反証を確かめる</Link></li>
            {slug === 'policy'
              ? <li><Link href="/materials#november-editions">国・地方への共同提言案</Link></li>
              : <li><Link href="/materials/policy">総合政策案で、制度や財源の提案を読む</Link></li>}
          </ul>
        </section>
      </div>
    </MaterialsShell>
  );
}

export function ArchiveEditionNotice({ slug, companion }: { slug: string; companion?: boolean }) {
  if (!isBookSlug(slug)) return null;
  const edition = currentBookEditions[slug];
  return (
    <aside className={styles.archiveNotice} aria-label="版の案内">
      <strong>{companion ? edition.companion : '2026年11月12日閲覧版（旧版）'}</strong>
      <p><Link href={`/materials/${slug}`}>2026年12月改訂版の本文・PDFへ →</Link></p>
      {slug === 'policy' && <DecemberPolicyLinks />}
    </aside>
  );
}
