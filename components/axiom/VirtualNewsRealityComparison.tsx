import {selectedEdition} from '@/lib/content/selectedEdition';
import {
  realityEvidenceStageLabels,
  type NblVirtualNewsRealitySignal,
} from '@/lib/content/nblVirtualNewsRealitySignals';

export default function VirtualNewsRealityComparison({
  signal,
  inStory = false,
}: {
  signal: NblVirtualNewsRealitySignal;
  inStory?: boolean;
}) {
  return (
    <>
      <p className="mt-2 text-sm font-semibold leading-6 text-teal-900">
        {selectedEdition && signal.evidenceStage==='implemented'?'現場での実施記録':realityEvidenceStageLabels[signal.evidenceStage]}
        {!selectedEdition && signal.timingLabel && (
          <span className="ml-2 font-normal text-slate-700">· {signal.timingLabel}</span>
        )}
      </p>
      <dl className="mt-3 space-y-3 text-sm leading-7 text-slate-700">
        <div>
          <dt className="font-semibold text-slate-950">確認できた場面</dt>
          <dd>{signal.match}</dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-950">{selectedEdition?'ここからは分からないこと':'架空記事との違い'}</dt>
          <dd>{signal.gap}</dd>
        </div>
        {!inStory && <div>
          <dt className="font-semibold text-slate-950">次に確かめること</dt>
          <dd>{signal.revisit}</dd>
        </div>}
      </dl>
      <ul className="mt-4 space-y-2 text-sm leading-7">
        {signal.sources.map((source) => (
          <li key={source.href}>
            <a
              className="font-semibold text-teal-900 underline underline-offset-2"
              href={source.href}
            >
              {source.label}
            </a>
            {!inStory && <p className="text-slate-600">{source.description}</p>}
          </li>
        ))}
      </ul>
    </>
  );
}
