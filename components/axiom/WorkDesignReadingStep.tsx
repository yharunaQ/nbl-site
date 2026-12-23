import type { MouseEvent, ReactNode } from 'react';
import { ArrowRight, ArrowUp, ChevronDown, GitFork } from 'lucide-react';
import styles from './WorkDesignGuideLayout.module.css';
import { workDesignEntry } from './workDesignEntryPoints';
import { workDesignOverviews, workDesignStepLabels, type WorkDesignPart } from './workDesignOverviews';
import { workplaceDesignPatterns } from './workplaceDesignPatterns';
import { workDesignResearchLabels, type WorkDesignCoreTopic } from './workDesignCoreTopics';
import { AxiomNextSiteLink } from './AxiomNextSiteLinks';

export function WorkDesignTopicReader({ systemId, topic }: { systemId: string; topic: WorkDesignCoreTopic }) {
  return (
    <section className={styles.topicReader} aria-labelledby="guide-knowledge">
      <h2 id="guide-knowledge" tabIndex={-1}>
        {systemId === 'WDG2-07' ? '誰と、どんな仕事の条件を整えるか' : 'このテーマで検討すること'}
      </h2>
      {topic.distinctions.map(({ label, text, researchIds, sources }, index) => (
        <details key={label} id={`guide-${systemId}-point-${index + 1}`}>
          <summary>{label}<ChevronDown aria-hidden="true" size={17} /></summary>
          <div className={styles.topicBody}>
            <p>{text}</p>
            <ul aria-label={`${label}についての資料`}>
              {sources?.map(({ label: title, href }) => <li key={href}><a href={href}>{title}</a></li>)}
              {researchIds.map(id => (
                <li key={id}>
                  <AxiomNextSiteLink href={`/materials/research/${id}`} prefetch={false}>
                    NBL抄録｜{workDesignResearchLabels[id]}
                  </AxiomNextSiteLink>
                </li>
              ))}
            </ul>
          </div>
        </details>
      ))}
    </section>
  );
}

export function WorkDesignDiagram({ systemId }: { systemId: string }) {
  const entry = workDesignEntry(systemId);
  if (!entry) return null;
  const { situation, branches, check } = workDesignOverviews[entry.systemId];
  return (
    <figure className={styles.diagram} aria-labelledby="guide-diagram-title">
      <figcaption>
        <GitFork aria-hidden="true" size={24} />
        <div><span>設計例</span><h2 id="guide-diagram-title" tabIndex={-1}>{situation}</h2></div>
      </figcaption>
      <dl>
        {branches.map(({ when, action }) => (
          <div key={when}>
            <dt>{when}</dt>
            <dd><ArrowRight aria-hidden="true" size={17} />{action}</dd>
          </div>
        ))}
      </dl>
      <p className={styles.diagramCheck}><strong>試した後</strong>{check}</p>
    </figure>
  );
}

function returnToDiagram(event: MouseEvent<HTMLAnchorElement>) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const handbook = event.currentTarget.closest('#guide-handbook');
  if (!handbook) return;
  for (const part of handbook.querySelectorAll<HTMLDetailsElement>('details[data-work-design-part]')) {
    part.open = false;
  }
  handbook.querySelector<HTMLElement>('#guide-diagram-title')?.focus({ preventScroll: true });
}

export function WorkDesignReadingStep({ part, systemId, children }: {
  part: WorkDesignPart;
  systemId: string;
  children: ReactNode;
}) {
  const entry = workDesignEntry(systemId);
  if (!entry) return null;
  const label = workDesignStepLabels[part];
  return (
    <details id={`guide-${part}`} className={styles.step} data-work-design-part={part}>
      <summary>
        <h3><span className={styles.viewpoint}>{label}</span>
          <span className={styles.decision}>{workDesignOverviews[entry.systemId].decisions[part]}</span>
          <ChevronDown aria-hidden="true" size={18} />
        </h3>
      </summary>
      <div className={styles.stepBody}>
        <nav className={styles.stepContext} aria-label={`${label}の現在位置`}>
          <span>{entry.heading} <span aria-hidden="true">›</span> <strong>{label}</strong></span>
          <a href="#guide-handbook" onClick={returnToDiagram}><ArrowUp aria-hidden="true" size={14} />設計例の図に戻る</a>
        </nav>
        {part !== 'together' && <p className={styles.stepLead}>{workplaceDesignPatterns[systemId][part]}</p>}
        {children}
      </div>
    </details>
  );
}
