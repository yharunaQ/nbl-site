import Link from 'next/link';
import Image from 'next/image';
import MaterialsShell from '@/components/materials/MaterialsShell';
import pages from '@/content/materials/editions/guide.json';
import styles from '@/components/materials/EmploymentGuide.module.css';

const edition = '/editions/2026-12-22/guide';
const routes = [
  ['指示の聞き違い', 12, '聞こえ方や伝える手段を調べる'],
  ['覚えたはずの仕事で迷う', 24, '記憶、注意、段取りを分けてみる'],
  ['通院と昇進を両立したい', 55, '主任の勤務を二通り考える'],
  ['復帰後の疲れがとれない', 58, '本人と職場の両方から考える'],
] as const;

export default function EmploymentGuide() {
  return (
    <MaterialsShell path="/materials/guide" title="障害・病気と働くこと　就労支援の図解テキスト"
      description="障害や病気による支援ニーズ24項目と、仕事を探し、働く条件を整える13章。職場での困りごとからも読めます。">
      <div className={styles.book}>
        <Link href="/materials">← 資料集</Link>
        <header className={styles.cover} id="p1">
          <div>
            <p className={styles.kicker}>就労支援の図解テキスト</p>
            <h1>障害・病気と働くこと</h1>
            <p>人と仕事の関係を見つめ、働く条件を整える。支援の実務を学ぶ13章と、障害や病気による支援ニーズ24項目を収めました。</p>
            <div className={styles.open}>
              <a href="#p2">はじめから読む</a>
              <a href={edition + '/guide.pdf'}>PDFを開く（全64頁）</a>
            </div>
          </div>
          <Image src={edition + '/cover.webp'} width={686} height={970} unoptimized priority
            alt="三人の仕事仲間が設計図を手に町の模型を作る表紙" />
        </header>
        <nav aria-label="図解テキストの目次" className={styles.bar}>
          <a href="#p3">13章の目次</a>
          <a href="#p4">障害・病気から</a>
          <a href="#situations">場面から</a>
          <a href="#p59">相談先</a>
        </nav>
        <nav aria-labelledby="situations" className={styles.start}>
          <h2 id="situations">職場で起きていることから</h2>
          <div>
            {routes.map(([title,n,description]) =>
              <a key={n} href={'#p' + n}><strong>{title}</strong><span>{description}　→</span></a>
            )}
          </div>
          <p>事例と会話は架空です。病名から働けるかを判断せず、実際の仕事や本人の希望と照らしてお読みください。</p>
        </nav>
        {pages.map(page => (
          <article key={page.no} data-kind={page.kind} className={styles.page}
            id={'p' + page.no} aria-labelledby={'title-' + page.no}>
            <header><span>{page.no >= 11 && page.no <= 34 && '支援ニーズ　'}{page.group}</span>
              <a href={edition + '/guide.pdf#page=' + page.no}>PDF {page.no}頁</a>
            </header>
            <h2 id={'title-' + page.no}>{page.title}</h2>
            <p className={styles.lead}>{page.lead}</p>
            {/* Build-time manuscript only. All text, links and art are shared with the printed edition. */}
            <div className={styles.prose} dangerouslySetInnerHTML={{ __html: page.html }} />
          </article>
        ))}
        <nav className={styles.out} aria-label="関連する読み物">
          <Link href="/employment-primer">入門書　菜月と青果店の物語</Link>
          <Link href="/materials/textbook">実践編　人の得意を、仕事にする</Link>
          <Link href="/materials/research">研究抄録集で論証を確かめる</Link>
          <a href="#p1">表紙に戻る ↑</a>
        </nav>
      </div>
    </MaterialsShell>
  );
}
