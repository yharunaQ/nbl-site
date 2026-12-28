import { RelatedReading } from '@/components/axiom/WhoseWork';
import { ArrowDown, ArrowRight, Music2 } from 'lucide-react';
import { ReaderGuide } from '@/components/axiom/ReaderGuide';
import { IllustratedLinks } from '@/components/axiom/IllustratedLinks';
import { AxiomNextSiteLink as Link } from '@/components/axiom/AxiomNextSiteLinks';
import { FridayShift } from '@/components/axiom/FridayShift';
import { nextSiteHome, workForkEditions } from '@/components/axiom/workForkRoutes';
import {
  programAtReport,
  virtualNewsRealityPath,
} from '@/lib/content/nblVirtualNewsRealitySignals';
import s from '@/components/axiom/EmploymentHome.module.css';

const scenes = [
  {
    id: 'week',
    label: '来週の職場　｜　実例と演習',
    title: '教えた時間は誰の成績に？',
    art: workForkEditions['edition-ict'].image,
    description:
      '介護施設で、同僚に端末の操作を教えたのは入力担当の職員。教えるほど入力件数が減るとしたら、主任はどう評価しますか。',
    href: '/edition-ict',
    more: '15分の職場演習を開く',
    moreHref: '/edition-ict#meeting',
  },
  {
    id: 'month',
    label: '来月の取引　｜　短編',
    title: '傷が減ったら、注文も半分？',
    art: workForkEditions['edition-inspection'].image,
    description:
      '弁当箱の同じ角にばかり傷がつく理由を見抜いた青野さん。包装を直すと、メーカーは検品の注文を減らしたいと言います。',
    href: '/edition-inspection',
    more: '見積書と青野さんへの返事を読む',
    moreHref: '/edition-inspection#estimate',
  },
  {
    id: 'society',
    label: '2036年の社会　｜　思考実験',
    title: '仕事を断っても暮らせる？',
    art: nextSiteHome.smallImage,
    description:
      '注文の入力をAIに任せたら、私の仕事はどうなる？　今の障害者雇用から、働く人が選べる仕事の違いを考えます。',
    href: '/theory-method-trust#nbl-future',
    more: '架空ニュース「朝七時に夕飯を」',
    moreHref: '/toolkit-studio/virtual-news/citizens-invite-employers',
  },
];

const reading = [
  {
    title: 'いま、どこまでできる？',
    items: [
      ['研究から', '郵便を仕分ける道具をAIとつくる', programAtReport.path],
      [
        '実例と出典',
        '遠隔で工場の受付を担当。その先は？',
        virtualNewsRealityPath + '#oryhime-factory-reception-2026',
      ],
    ],
  },
  {
    title: '仕事と利益をどう分ける？',
    items: [
      ['架空の新聞', 'その仕事、誰の成績になりましたか', '/virtual-news#credit'],
      ['社会への問い', '選べなかった仕事は、誰の記録に残るのか', '/questions'],
    ],
  },
] as const;

export default function WorkAndAI() {
  return (
    <ReaderGuide
      section="futureWork"
      navigation={
        <nav className={s.nav} aria-label="働き方改革の入口">
          <a href="#friday">
            ２時間の使い道を試す <ArrowDown size={15} aria-hidden="true" />
          </a>
          <a href="/editions/winter/venue/index.html#t22">
            <Music2 size={16} aria-hidden="true" />
            未来が相談に来たよ
          </a>
        </nav>
      }
    >
      <div className={s.home}>
        <section aria-labelledby="time">
          <h2 id="time" className="sr-only">
            働き方が変わったとき、次の仕事を決めるのは誰か
          </h2>
          <IllustratedLinks items={scenes} />
        </section>
        <FridayShift />
        <RelatedReading source="friday" />
        <div className={s.articles}>
          {reading.map(({ title, items }) => (
            <section key={title}>
              <h2>{title}</h2>
              <ul>
                {items.map(([kind, text, href]) => (
                  <li key={href}>
                    <Link href={href}>
                      <span>{kind}</span>
                      <strong>{text}</strong>
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <nav className={s.more} aria-label="関連する場面と読み物">
          <Link href="/search#topics-culture">
            仕事と利益をめぐる三つの場面から探す <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link href="/virtual-news">
            バーチャル・ニュースの一面へ <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </ReaderGuide>
  );
}
