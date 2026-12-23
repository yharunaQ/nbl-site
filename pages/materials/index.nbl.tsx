import { selectedEdition } from '@/lib/content/selectedEdition';
import type { GetStaticProps } from 'next';
import Image from 'next/image';
import PracticeLibrary from '@/components/materials/PracticeLibrary';
import DecemberPolicyLinks from '@/components/materials/DecemberPolicyLinks';
import Link from 'next/link';
import { ArrowRight, BookOpen, Landmark } from 'lucide-react';
import MaterialsShell from '@/components/materials/MaterialsShell';
import styles from '@/components/materials/Materials.module.css';
import { mainReadingCatalog, RESEARCH_ABSTRACT_COUNT } from '@/lib/materials/catalog';
import {
  currentEditionDate,
  researchPages,
  currentBookEditions,
  editionCover,
  editionPdf,
  isBookSlug,
} from '@/lib/materials/editions';
import { hasIllustratedBooks, hasIllustratedProposals } from '@/lib/materials/load';

const icons = { textbook: BookOpen, policy: Landmark };
type ShelfProps = { illustrated: boolean; illustratedProposals?: boolean };
export const getStaticProps: GetStaticProps<ShelfProps> = async () => ({
  props: { illustrated: hasIllustratedBooks(), illustratedProposals: hasIllustratedProposals() },
});

export default function MaterialsHome({ illustrated, illustratedProposals = false }: ShelfProps) {
  return (
    <MaterialsShell
      title="資料を読む"
      description={`就労支援の図解テキストと実践編、総合政策案、国・地方への共同提言案、研究抄録${RESEARCH_ABSTRACT_COUNT}件。本文・目次と、関連する実務資料を読む。`}
      path="/materials"
    >
      <header className={styles.materialsIntro}>
        <h1>NBL資料集</h1>
        <p>{currentEditionDate}改訂　書名から本文を開けます。</p>
        <nav className={styles.shelfNavigation} aria-label="資料集の目次">
          {selectedEdition ? (
            <>
              <a href="#practice-materials">実務の道具</a>
              <a href="#meetings">会議と研修</a>
            </>
          ) : (
            <a href="#practice-materials">実務と研修</a>
          )}
          <a href="#november-editions">{selectedEdition ? '政策資料' : '共同提言案'}</a>
          <Link href="/search#topics">場面から探す</Link>
        </nav>
      </header>
      <section
        id="choose"
        className={
          selectedEdition ? styles.collection + ' ' + styles.currentShelf : styles.collection
        }
        aria-labelledby="reading-heading"
      >
        <h2 className="sr-only" id="reading-heading">
          読む資料を選ぶ
        </h2>
        <article className={styles.studyBook}>
          {illustrated && (
            <a
              href="/editions/2026-12-22/guide/guide.pdf"
              aria-label="『障害・病気と働くこと』全64頁のPDFを開く"
            >
              <Image
                src="/editions/2026-12-22/guide/cover.webp"
                unoptimized
                width={686}
                height={970}
                alt=""
              />
            </a>
          )}
          <div>
            <p>就労支援の図解テキスト　全64頁</p>
            <h3>
              <Link href="/materials/guide">障害・病気と働くこと</Link>
            </h3>
            <p>
              職場の16場面をマンガで読み、仕事を探すときから、復職や次の役割を考えるときまでの支援を学びます。
            </p>
            <nav aria-label="図解テキストを開く">
              <Link href="/materials/guide#p3">実務の13章</Link>
              <Link href="/materials/guide#p4">支援ニーズ24項目</Link>
              <a href="/editions/2026-12-22/guide/guide.pdf">PDFを開く</a>
            </nav>
          </div>
        </article>
        <div className={styles.cards}>
          {mainReadingCatalog.map((material) => {
            const { slug } = material;
            const Icon = isBookSlug(slug) ? icons[slug] : null;
            const book = isBookSlug(slug) ? currentBookEditions[slug] : null;
            const readerPath = `/materials/${slug}`;
            return (
              <article key={slug} className={styles.card}>
                <div className={styles.cardTop}>
                  {illustrated && (isBookSlug(slug) || slug === 'research') ? (
                    <a
                      className={styles.coverShelf}
                      href={editionPdf(slug)}
                      aria-label={`『${material.title}』の${book ? '図解版' : '概要版'}PDFを開く`}
                    >
                      <Image
                        className={styles.cardCover}
                        src={editionCover(slug)}
                        width={420}
                        height={594}
                        loading="eager"
                        sizes="160px"
                        alt=""
                      />
                      <span className={styles.coverFormat}>PDF</span>
                    </a>
                  ) : Icon ? (
                    <Icon size={25} strokeWidth={1.5} aria-hidden="true" />
                  ) : (
                    <div className={styles.indexCover}>
                      <span>研究抄録集</span>
                      <strong>{RESEARCH_ABSTRACT_COUNT}件の論証と反証</strong>
                    </div>
                  )}
                  <span>{book ? material.kind : '研究資料'}</span>
                </div>
                <h3>
                  <Link href={readerPath} prefetch={false}>
                    {material.title}
                  </Link>
                </h3>
                <p className={styles.count}>
                  {slug === 'research' ? '概要版　6分野・18件' : (book?.format ?? material.count)}
                  {illustrated && `　／　${book?.illustratedPages ?? researchPages}頁`}
                </p>
                <div className={styles.decision}>
                  {slug === 'textbook' && (
                    <Link href="/materials/textbook#reading-guide" className={styles.issueLink}>
                      手を貸すとき、どの仕事を残すか
                    </Link>
                  )}
                  {slug === 'policy' && (
                    <Link href="/policy-meeting" className={styles.issueLink}>
                      会議の一枚　応募に間に合う支援
                    </Link>
                  )}
                  {slug === 'research' && (
                    <Link
                      href="/materials/research/reading-guide#overlapping-evidence"
                      className={styles.issueLink}
                    >
                      ウェブ版　140件の調べ方
                    </Link>
                  )}
                  <Link
                    className={styles.textLink}
                    href={readerPath + '#contents'}
                    prefetch={false}
                  >
                    {book ? '目次から選ぶ' : 'ウェブ版140件を検索する'}{' '}
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      {selectedEdition ? (
        <PracticeLibrary illustrated={illustratedProposals} />
      ) : (
        <div className={styles.referenceGrid}>
          <section id="practice-materials" aria-labelledby="practice-materials-heading">
            <h2 id="practice-materials-heading">実務の参考資料</h2>
            <ul>
              <li>
                <Link href="/case-readings">相談事例　同じ一言を三つの場面で比べる</Link>
                <p>
                  <Link href="/case-readings#proofreading-example">
                    校正の仕事を題材に、三つの立場で考える
                  </Link>
                </p>
              </li>
              <li id="meetings">
                <Link href="/practice-workbook">会議用ワークブック</Link>
                <p>仕事の条件や機関の人員・費用を整理し、その会議に渡す欄を選べます。</p>
              </li>
              <li>
                <Link href="/materials/work-design">
                  企業向け仕事設計ガイド2.0（閲覧資料・10テーマ）
                </Link>
                <p>
                  <Link href="/work-design-views-guide">公開の仕事設計ガイドを使う</Link>
                </p>
              </li>
              <li>
                <Link href="/materials/support">支援機関チェックリスト（閲覧資料・8テーマ）</Link>
                <p>
                  <Link href="/support-organization-checklist">支援実践・体制改善ツールを使う</Link>
                </p>
              </li>
              <li>
                <a href="/learning/first-day-meeting.html">
                  会議教材『応募前に、初日の介助を確かめる』
                </a>
                <p>
                  初日の介助を例に、企業と支援側の返答を考える25分の教材。
                  <Link href="/teaching-sample#memo">管理職の演習と記入欄</Link>
                </p>
              </li>
            </ul>
          </section>
          <section id="november-editions" aria-labelledby="proposals-heading">
            <h2 id="proposals-heading">国・地方への共同提言案</h2>
            <p>
              2026年11月にNBLが起草した二つの議案です。支援を決める権限と財源の比較は12月の総合政策提言へ。
            </p>
            <ul className={styles.proposalList}>
              {(
                [
                  {
                    slug: 'national',
                    title: '国編『働く選択が制度の境目で消えないために』',
                    detail:
                      '既存制度の協定で対応できる範囲と、新しい支出・審査の権限が必要な場合を国で検討する。',
                  },
                  {
                    slug: 'local',
                    title: '地方編『応募・卒業・復職に間に合う地域の支援』',
                    detail:
                      '自治体と事業者が、返答の期限、担当と代替の勤務、引継ぎの費用を地域で検討する。',
                  },
                ] as const
              ).map((item) => (
                <li key={item.slug}>
                  {illustratedProposals && (
                    <Image src={editionCover(item.slug)} width={66} height={93} alt="" />
                  )}
                  <div>
                    <a href={editionPdf(item.slug, illustratedProposals)}>
                      {item.title}（PDF・{illustratedProposals ? 6 : 5}ページ）
                    </a>
                    <p>{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
            <DecemberPolicyLinks />
            <Link href="/materials/policy#section-7" prefetch={false}>
              総合政策提言で国と地方の今後の課題を読む
            </Link>
          </section>
        </div>
      )}
    </MaterialsShell>
  );
}
