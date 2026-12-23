import { ArrowRight, NotebookPen } from 'lucide-react';
import { AxiomNextSiteLink as Link } from './AxiomNextSiteLinks';
import s from './PracticeTools.module.css';

export type IllustratedLink = {
  id: string;
  title: string;
  label: string;
  art: string;
  side?: 'left' | 'right';
  description: string;
  href: string;
  more: string;
  moreHref: string;
};

export function IllustratedLinks({
  items,
  write = false,
  lazy = false,
}: {
  items: readonly IllustratedLink[];
  write?: boolean;
  lazy?: boolean;
}) {
  return (
    <div className={s.tools}>
      {items.map(({ id, title, label, art, side, description, href, more, moreHref }) => (
        <article key={id} className={s.tool} aria-labelledby={id}>
          <Link href={href} className={s.main} aria-labelledby={id} prefetch={false}>
            <div className={s.scene}>
              <img src={art} alt="" data-side={side} loading={lazy ? 'lazy' : 'eager'} />
            </div>
            <div className={s.copy}>
              <span className={s.label}>{label}</span>
              <h3 id={id}>
                {title}
                <ArrowRight size={19} aria-hidden="true" />
              </h3>
              <p>{description}</p>
            </div>
          </Link>
          <Link className={s.sub} href={moreHref} prefetch={false}>
            {write && <NotebookPen size={18} aria-hidden="true" />}
            {more}
            {!write && <ArrowRight size={16} aria-hidden="true" />}
          </Link>
        </article>
      ))}
    </div>
  );
}
