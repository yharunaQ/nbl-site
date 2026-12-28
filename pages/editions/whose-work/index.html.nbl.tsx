import { ArrowRight } from 'lucide-react';
import PageSeo from '@/components/PageSeo';
import { AxiomNextSiteLinksProvider } from '@/components/axiom/AxiomNextSiteLinks';
import { AxiomNextSiteHeader, AxiomNextSiteFooter } from '@/components/axiom/AxiomNextSiteChrome';
import { PairedReadings } from '@/components/axiom/WhoseWork';
import s from '@/components/axiom/WhoseWork.module.css';
import layout from '@/components/axiom/NblReadings.module.css';

const path = '/editions/whose-work/index.html';

export default function WhoseWorkEdition() {
  return (
    <AxiomNextSiteLinksProvider mode="isolated_root">
      <PageSeo
        path={path}
        title="働きたい仕事は、誰が決める？ ｜ Next Being Lab"
        description="障害者雇用の30年と、AIで働き方が変わる二つの未来。研究者の連載と、一枚の絵でたどる物語。"
        imagePath="/editions/whose-work/img/5.webp"
        imageAlt="温室と印刷会社へ向かう道で、仲間が手を振り合う。"
        imageWidth={1536} imageHeight={1024}
      />
      <AxiomNextSiteHeader currentPath={path} />
      <main className={layout.page}>
        <PairedReadings feature />
        <nav className={s.explore} aria-label="特集の関連ページ">
          <a href="/employment">障害者雇用・就労支援</a>
          <a href="/work-and-ai#friday">金曜の２時間は、誰のもの？</a>
          <a href="/theory-method-trust#nbl-future">二つの未来を考える</a>
          <a href="/readings#whose-work">読み物と作品の一覧へ <ArrowRight size={16} aria-hidden="true" /></a>
        </nav>
      </main>
      <AxiomNextSiteFooter />
    </AxiomNextSiteLinksProvider>
  );
}
