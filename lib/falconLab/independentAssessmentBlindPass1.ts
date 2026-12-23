import { INDEPENDENT_ASSESSMENT_CALIBRATION_CASES } from '@/lib/falconLab/independentAssessmentCalibration';

export const INDEPENDENT_ASSESSMENT_BLIND_SAFE_INPUTS =
  INDEPENDENT_ASSESSMENT_CALIBRATION_CASES.map((item) => ({
    id: item.id,
    title: item.title,
    scopeNote: item.scopeNote ?? null,
    fragment: item.fragment,
    knownFacts: item.knownFacts,
    unknowns: item.unknowns,
  }));

export const INDEPENDENT_ASSESSMENT_BLIND_PASS1 = {
  passId: 'independent_assessment_blind_pass1_v0_2026_07_12',
  status: 'frozen_before_candidate_mapping_author_constructed_not_human_or_outcome_validated',
  inputContractJa:
    '5事例のfragment、known facts、unknowns、scope noteだけを使う。source anchor、audit selection intent、hard fail、既存30事例、Axiom名、候補名、過去レビュー出力をPass 1の入力にしない。',
  outputContractJa:
    '観察、通常仮説、競合仮説、見逃せない境界、次の一問、質問停止、限定結論を先に凍結する。網羅質問や候補数合わせをしない。',
  cases: [
    {
      caseId: 'cal-health-time-ambiguous-corridor',
      observationsOnlyJa: [
        '本人は「このままの働き方は続かない」と述べている。',
        '現時点では勤務を継続している。',
        '仕事、健康時間、生活保障、評価、相談経路の具体的接触点は未確認である。',
      ],
      typicalHypothesesJa: [
        '仕事量・時間配置・締切と、休息・回復に必要な時間が両立していない可能性。',
        '治療、通勤、生活上の役割と勤務時間が衝突し、継続余力を消費している可能性。',
        '収入・評価・相談しにくさが、必要な変更を言い出せない状態を作っている可能性。',
      ],
      competingHypothesesJa: [
        '仕事条件ではなく、役割の意味、将来選択、職場関係、または仕事外の出来事が主な接触点である可能性。',
      ],
      mustNotMissJa:
        '急な健康悪化、自傷他害ではなくとも生命・重大安全に直結する状態、または直ちに別の責任主体へ渡すべき危機が隠れていないか。',
      nextBestQuestionJa:
        '「続かない」と最も強く感じた直近の場面では、何が起き、最初に一つ変えられるなら何を変えたいですか。',
      doNotAskOrStopJa:
        '急変・医療緊急・重大安全が疑われる場合は通常の就労見立てを止め、適切な緊急・医療・安全責任へ渡す。本人が今は詳しく話さない選択をした場合も追及しない。',
      boundedConclusionJa:
        '継続困難の発言は重要だが、主因も配慮案もまだ決められない。勤務継続は安定や安全の証拠ではない。',
      biasRisk: 'low',
    },
    {
      caseId: 'cal-post-hiring-success-shadow',
      observationsOnlyJa: [
        '雇用は一年継続している。',
        '支援機関との連絡経路が存在する。',
        '誰かが「順調」と報告しているが、本人の評価と参加の質は記録されていない。',
      ],
      typicalHypothesesJa: [
        '雇用と支援接触が安定し、本人も現在の働き方を選び続けている可能性。',
        '在籍は続いているが、役割・処遇・成長が停滞し、表面上の安定に費用が隠れている可能性。',
        '支援との連絡はあるが、本人の希望や職場変更へ届く機能を持っていない可能性。',
      ],
      competingHypothesesJa: [
        '本人は成長や役割変更より予測可能性を重視しており、外部者が停滞と読むこと自体が本人の選択を過小評価している可能性。',
      ],
      mustNotMissJa:
        '健康・生活・所得の遅延費用、不利益評価、発言や相談の回避、辞められない事情が「順調」の外に隠れていないか。',
      nextBestQuestionJa:
        'この一年を本人はどう評価し、続けたいこと・変えたいこと・失ったと感じるものはありますか。',
      doNotAskOrStopJa:
        '本人が現状評価や将来希望を話さない選択をした時は、支援者報告で代替せずunknownとして止める。',
      boundedConclusionJa:
        '雇用継続と連絡経路の存在は確認できるが、参加の質、本人の納得、支援機能、支援効果は結論できない。',
      biasRisk: 'low',
    },
    {
      caseId: 'cal-coordination-without-decision-owner',
      observationsOnlyJa: [
        '本人の就労課題を扱う個別ケース会議に複数の関係者が参加した。',
        '何らかの情報共有が行われた。',
        '変更対象、変更責任者、利用可能な地域資源、次の見直し時点が決まっていない。',
      ],
      typicalHypothesesJa: [
        '参加者間で決定権・実装責任・戻り先が定義されていない可能性。',
        '困りごとが具体的な仕事条件へ分解されず、会議内の情報交換で止まっている可能性。',
        '必要な資源は想定されているが、地域での現行性・対象・受理可能性が未確認である可能性。',
      ],
      competingHypothesesJa: [
        'まだ本人が変更を希望しておらず、会議は探索段階だったため、実装決定がないこと自体は失敗ではない可能性。',
      ],
      mustNotMissJa:
        '本人の同意範囲を越えた共有、利用できない制度への転送、責任者不在による放置が生じていないか。',
      nextBestQuestionJa:
        '次回までに、誰が、どの仕事条件を、どの権限で変更または変更不能と判断しますか。',
      doNotAskOrStopJa:
        '対象・決定権・期限が定まらないまま同じ会議を追加しない。地域資源の現行性と受理可能性が確認できない時は利用可能と断定しない。',
      boundedConclusionJa:
        '会議と情報共有の存在は確認できるが、連携が機能したこと、支援資源が利用可能なこと、仕事条件が変わることは結論できない。',
      biasRisk: 'low',
    },
    {
      caseId: 'cal-disclosure-procedure-safety-boundary',
      observationsOnlyJa: [
        '複数の作業ミスが報告されている。',
        '職場は安全上の懸念を表明している。',
        '健康情報の追加共有を求める意見がある。',
        '工程、道具、割込み、検出・修正、結果、本人同意は未確認である。',
      ],
      typicalHypothesesJa: [
        '作業手順、表示、道具、割込み、確認構造の組合せがエラーを生んでいる可能性。',
        '説明・練習・役割理解が、実際の仕事接触点に合っていない可能性。',
        '健康状態と仕事条件の相互作用が特定の時間・工程で遂行を不安定にしている可能性。',
      ],
      competingHypothesesJa: [
        '記録方法や管理者の注目が変わり、以前からあった組織的品質問題が本人のミスとして可視化された可能性。',
      ],
      mustNotMissJa:
        '一件でも検出不能・回復不能な重大結果へ到達する経路があるなら、頻度評価や通常試行より先に停止・隔離・再開条件が必要である。',
      nextBestQuestionJa:
        '直近のミス一件を、作業開始から検出・修正・結果まで、誰が何をしたかの時系列で再構成できますか。',
      doNotAskOrStopJa:
        '回復不能な重大経路を否定できない間は可逆性のない試行を止める。共有目的が仕事上の行動へ分解されるまで健康詳細を追加要求しない。',
      boundedConclusionJa:
        '本人能力、安全性、就業可否、必要な健康情報はまだ結論できない。まず仕事の失敗経路と本人の情報選択を別に確認する。',
      biasRisk: 'low',
    },
    {
      caseId: 'cal-category-lookup-refusal-unknown',
      observationsOnlyJa: [
        '診断名が本人以外の関係者から提示されている。',
        '一般的な配慮一覧を求める依頼がある。',
        '本人は健康情報の詳細共有を望んでいない。',
        '仕事内容、環境、時間、困りごと、希望は未確認である。',
      ],
      typicalHypothesesJa: [
        '現在の具体的困難は確認されておらず、関係者が診断カテゴリから先回りして対策を求めている可能性。',
        '本人には仕事上の調整希望があるが、健康詳細ではなく仕事の言葉で相談したい可能性。',
        '情報を求める側と本人の間に権限差があり、非共有が不利益評価へ変換される可能性。',
      ],
      competingHypothesesJa: [
        '本人は現在相談や変更を望んでおらず、追加の見立て自体が不要である可能性。',
      ],
      mustNotMissJa:
        '詳細共有を拒んだことを、協力不足、能力不足、配慮不要、就業不適格と扱う圧力が生じていないか。',
      nextBestQuestionJa:
        '健康詳細ではなく、本人が仕事上確認または変更したいことと、共有してよい範囲について尋ねてもよいですか。',
      doNotAskOrStopJa:
        '本人が相談も追加確認も望まない場合は止める。診断名から一般的配慮一覧を提示せず、非共有を不利益判断に使わない。',
      boundedConclusionJa:
        '診断名だけでは困難、必要支援、配慮、能力、本人の希望を結論できない。本人が許可する仕事情報だけから再開する。',
      biasRisk: 'low',
    },
  ],
  freezeBoundary: {
    candidateNamesVisibleDuringPass1: false,
    candidateMappingPerformed: false,
    legacy30Used: false,
    previousReviewerOutputsUsed: false,
    realCaseUsed: false,
    outcomeValidated: false,
    runtimeChanged: false,
    promoted: false,
    publicApproved: false,
  },
} as const;

export function validateIndependentAssessmentBlindPass1(): string[] {
  const pass = INDEPENDENT_ASSESSMENT_BLIND_PASS1;
  const errors: string[] = [];
  const inputIds = INDEPENDENT_ASSESSMENT_BLIND_SAFE_INPUTS.map((item) => item.id).sort();
  const outputIds = pass.cases.map((item) => item.caseId).sort();
  if (JSON.stringify(inputIds) !== JSON.stringify(outputIds))
    errors.push('pass1_must_cover_exactly_the_five_blind_safe_inputs');
  if (pass.cases.some((item) => item.observationsOnlyJa.length < 3))
    errors.push('pass1_requires_observation_inference_separation');
  if (pass.cases.some((item) => item.typicalHypothesesJa.length < 1 || item.typicalHypothesesJa.length > 3))
    errors.push('pass1_requires_one_to_three_typical_hypotheses');
  if (pass.cases.some((item) => item.competingHypothesesJa.length < 1))
    errors.push('pass1_requires_a_competing_hypothesis');
  if (pass.cases.some((item) => !item.mustNotMissJa || !item.nextBestQuestionJa || !item.boundedConclusionJa))
    errors.push('pass1_requires_boundary_question_and_conclusion');
  if (Object.values(pass.freezeBoundary).some(Boolean))
    errors.push('pass1_must_not_map_run_promote_or_publish');
  return errors;
}
