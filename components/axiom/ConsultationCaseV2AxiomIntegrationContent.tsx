import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ChevronDown,
  GitBranch,
  MessageSquareText,
  Route,
  UsersRound,
} from 'lucide-react';
import { modelConsultationDemos } from '@/components/falconLab/NextNblStaticSiteCandidate';
import {
  CONSULTATION_FORMULATION_PROJECTION_SOURCE_CASE_ID,
  buildConsultationFormulationProductProjection,
} from '@/lib/falconLab/consultationFormulationProductProjection';
import { buildConsultationFormulationEndToEndCaseboard } from '@/lib/falconLab/consultationFormulationEndToEndCaseboard';
import {
  buildConsultationCaseV2FirstCandidate,
  type ConsultationCaseV2FirstCandidate,
} from '@/lib/falconLab/consultationCaseV2FirstCandidate';
import { AXIOM_CONSULTATION_CASE_V2_INTEGRATION } from '@/lib/axiom/consultationCaseV2AxiomIntegration';

type OutcomeId = ConsultationCaseV2FirstCandidate['outcomeBranches'][number]['id'];

function WorkSceneMap({
  labelJa,
  steps,
  tone,
}: {
  labelJa: string;
  steps: readonly string[];
  tone: 'current' | 'changed';
}) {
  return (
    <div
      className={`rounded-xl border p-4 md:p-5 ${
        tone === 'current' ? 'border-rose-200 bg-rose-50/70' : 'border-teal-200 bg-teal-50'
      }`}
    >
      <p
        className={`text-xs font-semibold uppercase tracking-[0.14em] ${
          tone === 'current' ? 'text-rose-900' : 'text-teal-900'
        }`}
      >
        {labelJa}
      </p>
      <div className="mt-4 grid gap-2 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] md:items-stretch">
        {steps.map((step, index) => (
          <div className="contents" key={step}>
            <div className="grid min-h-20 place-items-center rounded-lg border border-white bg-white p-3 text-center text-sm font-semibold leading-6 text-slate-800 shadow-sm">
              {step}
            </div>
            {index < steps.length - 1 ? (
              <ArrowRight className="mx-auto my-1 self-center text-slate-400 md:my-0" size={18} />
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ConsultationCaseV2AxiomIntegrationContent() {
  const candidate = useMemo(() => {
    const source = modelConsultationDemos.find(
      (item) => item.id === CONSULTATION_FORMULATION_PROJECTION_SOURCE_CASE_ID,
    );
    if (!source) return null;
    const projection = buildConsultationFormulationProductProjection(source);
    return buildConsultationCaseV2FirstCandidate(
      buildConsultationFormulationEndToEndCaseboard(projection),
    );
  }, []);
  const [outcomeId, setOutcomeId] =
    useState<OutcomeId>('mixed_improvement_with_coordination_cost');
  const [showWhy, setShowWhy] = useState(false);

  if (!candidate) return null;
  const selectedOutcome = candidate.outcomeBranches.find((item) => item.id === outcomeId)!;
  const integration = AXIOM_CONSULTATION_CASE_V2_INTEGRATION;
  const publicProjection = integration.publicAnswerContract.firstCaseProjection;

  return (
    <>
      <section className="border-y border-slate-200 bg-[#efe9dc]" id="consultation-v2-library">
        <div className="mx-auto max-w-7xl px-5 py-14 md:py-16">
          <div className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-900">
                Consultation Case 2.0 / Axiom preview
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight text-slate-950 md:text-5xl">
                自分に近い相談から、具体的な見通しへ。
              </h2>
              <p className="mt-5 text-base leading-8 text-slate-700 md:text-lg">
                障害名・障害種類や配慮名ではなく、本人・職場・支援者などが実際に口にする迷いから探します。各事例では、仕事場面の見立て、試せる変更、結果ごとの見通しまで示します。
              </p>
            </div>
            <div className="grid gap-2 sm:grid-cols-3">
              {[
                ['1', '近い相談を選ぶ'],
                ['2', '仕事場面の地図を見る'],
                ['3', '次の一手と見通しを持ち帰る'],
              ].map(([number, label]) => (
                <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm" key={number}>
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-slate-950 text-xs font-semibold text-white">
                    {number}
                  </span>
                  <p className="mt-3 text-sm font-semibold leading-6 text-slate-800">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-9 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {integration.entryExamples.map((entry) => (
              <article
                className={`rounded-xl border p-5 ${
                  entry.firstV2Answer
                    ? 'border-teal-600 !bg-teal-50 shadow-md'
                    : 'border-slate-200 !bg-white/75'
                }`}
                key={entry.id}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-teal-900">{entry.actorJa}</span>
                  <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-500">
                    {entry.categoryJa}
                  </span>
                </div>
                <p className="mt-4 font-semibold leading-7 text-slate-950">{entry.fragmentJa}</p>
                <p className="mt-4 text-xs font-semibold text-slate-500">
                  {entry.firstV2Answer ? 'この事例の回答を見る ↓' : '今後、2.0回答を接続'}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-5 text-sm leading-7 text-slate-600">
            現在、2.0回答まで実装しているのは第1号だけです。これはライブラリ全体の完成や、似た相談への同一対応を意味しません。
          </p>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-[#fbfaf5]">
        <div className="mx-auto max-w-7xl px-5 py-14 md:py-16">
          <div className="flex items-center gap-3 text-teal-900">
            <MessageSquareText size={20} />
            <p className="text-sm font-semibold uppercase tracking-[0.18em]">
              相談事例2.0 / 第1号・架空事例
            </p>
          </div>
          <div className="mt-4 grid gap-7 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
            <div>
              <h2 className="text-3xl font-semibold leading-tight text-slate-950 md:text-5xl">
                {candidate.titleJa}
              </h2>
              <p className="mt-4 text-base leading-8 text-slate-700">{candidate.subtitleJa}</p>
            </div>
            <blockquote className="rounded-xl border-l-8 border-rose-400 bg-rose-50 p-5 text-xl font-semibold leading-9 text-slate-950 md:p-6 md:text-2xl">
              {candidate.openingFragmentJa}
            </blockquote>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-[0.72fr_1.28fr]">
            <div className="rounded-xl border border-amber-200 bg-[#fff8e8] p-5 md:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-900">
                追加で分かった仕事場面
              </p>
              <p className="mt-3 text-base font-semibold leading-8 text-slate-900">
                {candidate.mapShift.artificialAnswerJa}
              </p>
            </div>
            <div className="rounded-xl border border-teal-300 bg-[#103f39] p-5 text-white md:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-100">
                この相談への見立て
              </p>
              <p className="mt-3 text-lg font-semibold leading-9 md:text-xl">
                {publicProjection.formulationJa}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-14 md:py-16">
          <div className="flex items-center gap-3 text-slate-900">
            <Route className="text-teal-800" size={22} />
            <h2 className="text-3xl font-semibold">仕事場面を、こう描き直す</h2>
          </div>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-600">
            「疲れやすい人」という説明ではなく、どの工程の接点で困難が現れ、どこを変えられるかを一枚で見ます。
          </p>
          <div className="mt-7 grid gap-4">
            <WorkSceneMap labelJa="現在見えている流れ" steps={publicProjection.currentScene} tone="current" />
            <WorkSceneMap labelJa="この事例で試す流れ" steps={publicProjection.changedScene} tone="changed" />
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-[0.72fr_1.28fr]">
            <div className="rounded-xl border border-amber-300 bg-[#fff8e8] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-900">
                この事例で試すこと
              </p>
              <p className="mt-3 text-lg font-semibold leading-8 text-slate-950">
                {candidate.smallestMove.moveJa}
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                合わなければ戻せる小さな変更として扱い、効果を決めつけません。
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 md:p-6">
              <div className="flex items-center gap-3 text-slate-900">
                <UsersRound size={20} />
                <h3 className="text-xl font-semibold">誰が何を動かすか</h3>
              </div>
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                {candidate.handPositionChanges.map((item) => (
                  <div className="rounded-lg border border-slate-200 bg-white p-4" key={item.actor}>
                    <p className="text-sm font-semibold text-teal-900">{item.actor}</p>
                    <p className="mt-2 text-sm leading-7 text-slate-700">{item.afterJa}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-[#efe9dc]">
        <div className="mx-auto max-w-7xl px-5 py-14 md:py-16">
          <div className="flex items-center gap-3 text-slate-900">
            <GitBranch className="text-teal-800" size={22} />
            <h2 className="text-3xl font-semibold">この変更で考えられる、三つの見通し</h2>
          </div>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-600">
            {publicProjection.outlookLeadJa}
          </p>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {candidate.outcomeBranches.map((outcome, index) => (
              <button
                aria-pressed={outcome.id === outcomeId}
                className={`rounded-xl border p-5 text-left transition ${
                  outcome.id === outcomeId
                    ? 'border-slate-950 bg-slate-950 text-white shadow-md'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-teal-400'
                }`}
                key={outcome.id}
                onClick={() => setOutcomeId(outcome.id)}
                type="button"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.14em] opacity-70">
                  見通し {index + 1}
                </span>
                <span className="mt-2 block font-semibold leading-7">{outcome.labelJa}</span>
                <span className="mt-2 block text-xs leading-6 opacity-75">{outcome.shortJa}</span>
              </button>
            ))}
          </div>
          <div className="mt-4 grid gap-3 rounded-xl border border-slate-200 bg-slate-100 p-3 md:grid-cols-3">
            <div className="rounded-lg bg-white p-5">
              <p className="text-xs font-semibold text-slate-500">この結果から分かること</p>
              <p className="mt-2 text-sm leading-7 text-slate-700">{selectedOutcome.visibleResultJa}</p>
            </div>
            <div className="rounded-lg bg-rose-50 p-5">
              <p className="text-xs font-semibold text-rose-900">同時に見逃さないこと</p>
              <p className="mt-2 text-sm leading-7 text-slate-700">{selectedOutcome.harmOrBlindSpotJa}</p>
            </div>
            <div className="rounded-lg bg-teal-800 p-5 text-white">
              <p className="text-xs font-semibold text-teal-100">次に変えること</p>
              <p className="mt-2 text-sm leading-7">{selectedOutcome.nextMoveJa}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-12">
          <button
            aria-expanded={showWhy}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-4 text-sm font-semibold text-slate-800 transition hover:border-teal-500"
            onClick={() => setShowWhy((current) => !current)}
            type="button"
          >
            {showWhy
              ? '見立ての根拠と限界を閉じる'
              : 'なぜこの見立てになるのか——仮説・反仮説・限界を見る'}
            <ChevronDown className={`transition ${showWhy ? 'rotate-180' : ''}`} size={18} />
          </button>

          {showWhy ? (
            <div
              className="mt-5 grid gap-4 lg:grid-cols-2"
              data-testid="consultation-v2-assessment-explanation"
            >
              <div className="rounded-xl border border-rose-200 bg-rose-50 p-5">
                <p className="text-sm font-semibold text-rose-900">単独の説明にしない見方</p>
                <p className="mt-2 text-sm leading-7 text-slate-700">{candidate.mapShift.beforeJa}</p>
              </div>
              <div className="rounded-xl border border-teal-200 bg-teal-50 p-5">
                <p className="text-sm font-semibold text-teal-900">見立てを分けた質問</p>
                <p className="mt-2 text-sm leading-7 text-slate-700">
                  {candidate.mapShift.turningQuestionJa}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm font-semibold text-slate-900">残している別の可能性</p>
                <ul className="mt-3 grid gap-2">
                  {candidate.alternativeReadings.map((reading) => (
                    <li className="rounded-lg bg-white p-3 text-sm leading-6 text-slate-700" key={reading.id}>
                      {reading.titleJa}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-amber-200 bg-[#fff8e8] p-5">
                <div className="flex items-center gap-2 text-amber-900">
                  <AlertTriangle size={18} />
                  <p className="text-sm font-semibold">この事例からは決められないこと</p>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-700">
                  {candidate.publicBoundaryJa} 自然ケースでの効果、配慮、配置、能力、雇用判断は決められません。
                </p>
              </div>
            </div>
          ) : null}

          <div className="mt-8 flex flex-col gap-4 rounded-xl border border-slate-200 bg-[#fbfaf5] p-5 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-semibold text-slate-950">第1号は、ライブラリ全体の完成ではありません。</p>
              <p className="mt-2 max-w-4xl text-sm leading-7 text-slate-600">
                異なる相談ごとに、実際の見立て、仕事場面の地図、解決候補、見通しを作る必要があります。公開事例で足りない個別相談は、人間が責任を持つ内部JACの別経路です。
              </p>
            </div>
            <div
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700"
              data-testid="consultation-v2-public-boundary"
            >
              公開置換なし
              <ArrowRight size={15} />
              回答様式を検証中
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
