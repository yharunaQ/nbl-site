import { MemoirLink } from './NanbyoMemoir';
import { CoverIssue } from '@/components/axiom/WhoseWork';
import { ArrowRight, Music2 } from 'lucide-react';
import { useEffect } from 'react';
import { AxiomNextSiteLink as Link } from './AxiomNextSiteLinks';
import { homeGuides, nextSiteHome } from './workForkRoutes';
import styles from './WorkForkHome.module.css';

// These fragments used to lead into the long cover. Keep saved links useful.
const movedSections = new Map([
  ['#start-here', homeGuides.employment.href],
  ['#choices-and-replies', homeGuides.employment.href + '#choices-and-replies'],
  ['#discovery', '/readings'],
  ['#learning-policy', '/materials'],
  ['#draft-editions', '/materials#choose'],
  ['#site-question', '/questions'],
]);

export default function WorkForkHome() {
  useEffect(() => {
    const followBookmark = () => {
      const href = movedSections.get(window.location.hash);
      if (href) window.location.replace(href);
    };
    followBookmark();
    window.addEventListener('hashchange', followBookmark);
    return () => window.removeEventListener('hashchange', followBookmark);
  }, []);

  return (
    <div className={styles.home}>
      <CoverIssue />
      <section className={styles.opening} aria-labelledby="opening-title">
        <div className={styles.coverCopy}>
          <p className={styles.identityLine}>2036年、もしAIが仕事の大半を担ったら。</p>
          <h1 id="opening-title"><span>AIが働くほど、</span><span>私たちは</span><span>自由になれるか。</span></h1>
          <p className={styles.intro}>仕事を決めるのは誰か。障害者雇用で問われてきたことが、私たち全員の問いになります。</p>
          <p className={styles.intro}>NBLは、誰もが望む仕事と暮らしを選べるように、就労支援の研究から現場で使える道具と政策案をつくります。</p>
          <Link className={styles.coverLink} href="/theory-method-trust#nbl-future">二つの未来を考える <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
        <figure className={styles.futureSpread}>
          <img
            src={nextSiteHome.image}
            srcSet={`${nextSiteHome.smallImage} 768w, ${nextSiteHome.image} ${nextSiteHome.imageWidth}w`}
            sizes="(max-width: 800px) calc(100vw - 36px), (max-width: 1264px) 62vw, 755px"
            width={nextSiteHome.imageWidth}
            height={nextSiteHome.imageHeight}
            alt={nextSiteHome.imageAlt}
            className={styles.futureImage}
            loading="eager"
          />
          <figcaption className={styles.futurePair}>
            <div className={styles.futureScene}>
              <h2><span>まだ役に立つと</span><br /><span>証明し続ける。</span></h2>
              <p>会社が割り当てた仕事を引き受ける。断れば、暮らしていけない。</p>
            </div>
            <div className={styles.futureScene}>
              <h2><span>あきらめていた</span><br /><span>仕事を選べる。</span></h2>
              <p>AIと人の支援で、自分から仕事を提案できる。断っても暮らしと発言権は守られる。</p>
            </div>
          </figcaption>
        </figure>
      </section>

      <nav className={styles.doors} aria-label="二つの入口">
        {Object.values(homeGuides).map(({id,href,title,lead}) => (
          <Link key={id} id={id} href={href} aria-labelledby={id + '-title'} aria-describedby={id + '-lead'}>
            <h2 id={id + '-title'}>{title}<ArrowRight size={23} aria-hidden="true" /></h2>
            <p id={id + '-lead'}>{lead}</p>
          </Link>
        ))}
      </nav>

      <MemoirLink />
      <aside className={styles.playbill} aria-label="NBL クリスマスフェス">
        <div>
          <a className={styles.invite} href="/editions/winter/venue/index.html">
            <img src="/editions/music-art/01.jpg" width="96" height="96" alt="" />
            <span><small>NBL クリスマスフェス 2026</small><strong>シンギュラリティ前夜</strong></span>
          </a>
          <a className={styles.single} href="/editions/winter/venue/index.html#t1"><Music2 size={17} aria-hidden="true" /><span>開幕の一曲<span>　きみと、何ができる。</span></span></a>
        </div>
      </aside>
      <section className={styles.pick} aria-labelledby="pick-title">
        <Link href="/bookshop">
          <img src="/editions/music-art/19.jpg" loading="lazy" width="720" height="720" alt="" />
          <div>
            <span>今月の一編　／　歌から生まれた短編</span>
            <h2 id="pick-title">5冊仕入れて、5冊売れた。</h2>
            <p>店長の予想は5冊、書店員は12冊。棚から最後の一冊が消えたあと、誰が来た？</p>
            <strong>火曜の書店で、仕入れを決める <ArrowRight size={16} aria-hidden="true" /></strong>
          </div>
        </Link>
      </section>
    </div>
  );
}
