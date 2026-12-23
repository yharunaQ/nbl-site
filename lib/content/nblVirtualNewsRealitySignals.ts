import { selectedEdition } from './selectedEdition';
import type { NblVirtualNewsSourceLink } from './nblVirtualNews';

export const realityEvidenceStageLabels = {
  full_match: '主要な条件まで一致',
  implemented: '記事の一場面を実施済み',
  available: '利用できる支援・制度',
  research: '研究・試作で確認',
  related: '関連する実例',
} as const;

export type NblVirtualNewsRealitySignal = {
  id: string;
  dateLabel: string;
  sourceStatusLabel: string;
  evidenceStage: keyof typeof realityEvidenceStageLabels;
  timingLabel?: string;
  afterArticleDate?: true;
  headline: string;
  match: string;
  gap: string;
  revisit: string;
  sources: readonly NblVirtualNewsSourceLink[];
  relatedArticleSlug: string;
  report?: { path: string; title: string };
};

export const virtualNewsRealitySection = 'virtual-news-reality-signals';
export const virtualNewsRealityPath = '/virtual-news/reality';
export const programAtReport = {
  path: '/toolkit-studio/virtual-news/programat-lab-report',
  title: '開ける郵便を、自分のやり方で選ぶ　AIとつくる視覚支援の道具',
  dek: '見えない、見えにくい人が、自分で使う道具をAIとつくる。ミシガン大学の研究では、郵便の仕分けや動画の手ぶりを知るための試作品が生まれた。作り手になれた場面と、道具がうまく働かなかった場面を、研究記録からたどる。',
  sources: [
    {
      label: 'Seehornほかの研究論文「Bespoke Visual Assistance」',
      href: 'https://arxiv.org/abs/2607.21760',
      description:
        '2026年10月のASSETS 2026で発表された研究の著者公開版。参加者がつくった道具、試行過程と失敗を報告。',
    },
    {
      label: 'ミシガン大学 Human-AI Lab の研究発表案内',
      href: 'https://eecs.engin.umich.edu/event/personal-assistive-technology-a-human-ai-lab-research-showcase/',
      description: '2026年10月16日の学内発表案内。研究室と発表者、ProgramATの研究目的。',
    },
    {
      label: 'UIST 2026のデモ紹介',
      href: 'https://uist.acm.org/2026/assets/files/UIST-2026-Slides.pdf#page=115',
      description: '2026年11月の会議資料。発表者が示したコンセント、トランプ、会場案内の3例。',
    },
  ],
} as const;

export const nblVirtualNewsRealitySignals: readonly NblVirtualNewsRealitySignal[] = [
  {
    id: 'oryhime-factory-reception-2026',
    afterArticleDate: true,
    evidenceStage: 'implemented',
    timingLabel: '架空記事掲載後に担当開始',
    dateLabel: '2026年8月に試行開始・10月22日報告',
    sourceStatusLabel: '機器提供者が公開した本人と導入企業の取材',
    headline: '大和鋼管工業、8月から工場の受付を遠隔で担当できるように',
    match:
      '栃木県の大和鋼管工業で、遠隔操作するOriHimeを通じて来訪者の受付、納品業者への応対、電話の取り次ぎを担う試行が2026年8月に始まった。応募した担当者の一人は、最初の1か月は社員と同時に接続して見守りを受け、9月から一人で受付に当たった。' +
      (selectedEdition
        ? ''
        : '架空のD社の7月4日付記事が描く、担当できる仕事を職場の組み方から広げる場面に重なる。'),
    gap: '仕事のある現場で行った試行。提供者による取材には、試行の継続期間、雇用契約や処遇、既存の補助職からの昇格の記載はない。先に始まっていたカフェでの遠隔接客とは、今回の工場受付の開始時期が異なる。',
    revisit:
      '試行後も本人が希望する接客を選べたか、対応が難しい場合の引継ぎ、社員の見守り時間、報酬や契約を確かめる。',
    sources: [
      {
        label: '大和鋼管工業と遠隔受付の担当者への取材（2026年10月22日）',
        href: 'https://media.orylab.com/interview/2167',
        description:
          '機器提供者が掲載した、導入企業と担当した本人の取材。8月の開始、実際の業務、9月の担当変更。',
      },
    ],
    relatedArticleSlug: selectedEdition ? 'neurodiversity-craft-specialist-hiring' : 'updating-low-expectation-jobs',
  },
  {
    id: 'uk-connect-to-work-september-2026',
    afterArticleDate: true,
    evidenceStage: 'implemented',
    timingLabel: '架空記事掲載後の支援・有給就業',
    dateLabel: '2026年9月実績・12月10日公表',
    sourceStatusLabel: '英国の公式運用統計',
    headline: '英国の地域就労支援、9月に約1,400人が就職後の初収入',
    match:
      '英国のConnect to Workでは、イングランドとウェールズの地域ごとに、希望する人へ仕事探しと職場定着の支援を提供する。2026年9月には、失業・非就業からの支援を受けた約1,400人に就職後の最初の収入があり、別に在職継続の支援を受けた約310人が所定の累計賃金基準に達した。' +
      (selectedEdition ? '' : '架空のK市の7月5日付記事より後の就業実績で、') +
      '支援事業自体は2025年4月から段階的に始まっていた。',
    gap:
      '初収入は就職前の支援を受けた人に限る。別集計の在職継続では、法定賃金水準で週18時間を26週働いた場合に相当する累計賃金を基準にした。' +
      (selectedEdition
        ? 'この統計からは、本人の希望どおりの仕事だったか、架空の二つの町で問題になった初日の訪問に間に合ったか、支援そのものがどれだけ就職につながったかは分からない。'
        : '支援の因果効果、日本のK市が描く協議会や覚書、本人が希望した仕事内容までは、この統計から分からない。'),
    revisit:
      '地域が職場をどこまで支え、採用後に本人が支援や担当を選び直せたか。収入に加え、勤務の希望との一致や職務の継続を確かめる。',
    sources: [
      {
        label: '英国雇用年金省の2026年9月分までの運用統計（12月10日公表）',
        href: 'https://www.gov.uk/government/statistics/connect-to-work-to-september-2026/connect-to-work-to-september-2026',
        description: '地域ごとの開始、支援経路の違い、初収入・在職継続の賃金基準を月別に集計。',
      },
      {
        label: '英国雇用年金省の支援手順紹介（2026年9月）',
        href: 'https://www.gov.uk/government/news/connect-to-work-delivers-for-thousands-more-as-programme-expands',
        description: '参加が任意であること、地域・事業主との調整、採用後の継続支援。',
      },
    ],
    relatedArticleSlug: 'regional-employment-continuity-council',
  },
  {
    id: 'japan-ips-work-preferences',
    evidenceStage: 'implemented',
    timingLabel: '架空記事に先行する支援',
    dateLabel: '2017年から2年間追跡・2022年10月公表',
    sourceStatusLabel: '日本の16事業所で行った追跡調査',
    headline: '援助付き雇用で、本人が望む職種・勤務時間を聞いてから就職を支援',
    match:
      '国内16事業所で、支援スタッフは利用を始めた人に、希望職種、月収、週の勤務時間、通勤時間、障害を職場に伝えるかを尋ねた。2年追跡した202人のうち、5項目すべてに回答して1回以上就職した112人の就職130件を研究班が分析した。' +
      (selectedEdition
        ? '架空の自転車店の記事と同じく、本人が望む仕事の条件を支援の出発点に置いた。'
        : '架空のB市と同じく、本人が望む仕事の条件を支援の出発点に置いた。'),
    gap: '調査は現場の支援を追ったもので、B市が描く地域全体の資金分担、職場開拓の手順、医療と生活支援の一体化を16事業所すべてで確認した研究ではない。就職後の比較では、希望との一致と勤続期間の関連にほかの要因も影響し得る。',
    revisit:
      '話を聞いた条件が、実際の求人探しと入社後の調整でどう扱われたか。本人自身が望む働き方に近づいたと評価したか、支援者・職場の記録とあわせて確かめる。',
    sources: [
      {
        label: '国立精神・神経医療研究センターの追跡調査報告',
        href: 'https://www.ncnp.go.jp/topics/2022/20221007p-2.html',
        description: '日本の援助付き雇用を行う事業所、対象数、希望の聞き取り項目、分析の適用範囲。',
      },
    ],
    relatedArticleSlug: 'japanese-ips-integrated-employment-support',
  },
  {
    id: 'kagawa-shared-orders-business-support',
    evidenceStage: 'implemented',
    timingLabel: '架空記事に先行する実施',
    dateLabel: '2011年から・2024年度の別事業',
    sourceStatusLabel: '農林水産省の実践資料・香川県の実施報告',
    headline: '農作業の受注を共同窓口に集め、作業単価をJAと交渉',
    match:
      '香川県では、A型・B型事業所と農家の作業受委託を共同窓口が仲介する。農林水産省の事例集によると、共同受注制度が2011年に始まって以来、窓口がJAなどと協議し、にんにくの作業単価を3回引き上げた。県は別途、2024年度にB型2事業所の商品開発・販路開拓も支援した。仕事を受ける条件を地域で整える点が、架空のM市と重なる。',
    gap: '引き上げたのは農作業の受託単価。A型で雇用契約を結んだ人の賃金や勤務時間が上がったかは、この資料では分からない。B型2事業所への経営支援の実績をA型の実績に読み替えない。',
    revisit:
      'A型の契約額から現場の助言・移動・調整にかかる費用を差し引き、本人の賃金、勤務時間、選べる仕事が継続してどう変わったかを追う。',
    sources: [
      {
        label: '農林水産省「農福連携等事例集」香川県社会就労センター協議会（2026年3月）',
        href: 'https://www.maff.go.jp/j/nousin/kouryu/noufuku/attach/pdf/jirei-70.pdf#page=182',
        description: '農家と事業所の連絡、日程調整、代金仲介、作業単価の引き上げ。',
      },
      {
        label: '厚生労働省「厚生労働」2022年12月号',
        href: 'https://www.mhlw.go.jp/stf/houdou_kouhou/kouhou_shuppan/magazine/202212_00002.html',
        description: '香川県のA型・B型と農家を結ぶ共同窓口、契約と作業調整の仕組み。',
      },
      {
        label: '香川県の農福連携プラス事業報告（2025年5月）',
        href: 'https://www.pref.kagawa.lg.jp/shogaifukushi/shuroshien/nouhukupulus.html',
        description: 'B型2事業所に対する商品開発、販路開拓、機器導入支援。',
      },
    ],
    relatedArticleSlug: 'type-a-inclusive-business-support-municipality-model',
  },
  {
    id: 'jeed-visible-meetings-and-alerts',
    evidenceStage: 'implemented',
    timingLabel: '架空記事に先行する実施',
    dateLabel: '2024年度の掲載事例',
    sourceStatusLabel: 'JEED事例集・事業所と本人の記録',
    headline: '会議に手話通訳、安否確認は全員にメール',
    match:
      'ある機器製造事業所は、重要な会議では、会社が費用を負担して手話通訳を手配し、地震などの際は全社員にメールで安否確認を送る仕組みを導入した。部品加工の作業指示は全従事者がモニターで確認できる。掲載事例で本人は、手話通訳により会社の方針を理解して仕事に取り組めると述べた。',
    gap: selectedEdition
      ? '複数の方法で緊急の情報を知らせる点が、架空の工場と重なる。作業中の一人ひとりが気づき、避難できたかまでは分からない。'
      : '会議と災害時の情報を複数の方法で届けるところが架空のO社に重なる。事前資料・決定メモの全社標準や、実際の災害で別経路まで含め全員に届いた実績は確認できない。',
    revisit:
      '通訳や文字で得た情報を本人が発言や仕事の判断に使えたか。端末が使えない場合や夜勤時も、訓練で確認と避難を終えられたかを確かめる。',
    sources: [
      {
        label: 'JEED「聴覚障害者の機器製造業における合理的配慮事例」',
        href: 'https://www.ref.jeed.go.jp/2024203.html',
        description: '会社負担の手話通訳、メールによる安否確認、本人が得た情報についての記述。',
      },
    ],
    relatedArticleSlug: 'information-access-meeting-emergency-standard',
  },
  {
    id: 'france-rqth-japan-nanbyo-support',
    evidenceStage: 'implemented',
    timingLabel: '架空記事に先行する制度・支援',
    dateLabel: 'フランスは2023年実績・日本は2024年度実績',
    sourceStatusLabel: 'フランスの制度統計・日本の支援事例',
    headline: '慢性疾患の仕事への影響も個別に見て、支援利用につなぐ',
    match:
      'フランスのRQTHは、慢性疾患などによって就職や就業継続が難しくなる場合も対象となり、障害の程度を示す率の基準を置かず個別に決定する。2023年末に認定が有効だったのは約280万人。日本では、難病患者就職サポーターが仕事を把握して主治医と職場の話し合いを支え、本人が希望する事務職に移って復職した事例を厚生労働省が報告した。',
    gap:
      'フランスの約280万人は全国で認定が有効だった人の合計で、難病患者だけの人数や支援の利用者数ではない。日本の事例には手帳の有無が記されていない。' +
      (selectedEdition
        ? '架空のC県が在職者の職場訪問に設けた予算や、求職者の訪問枠を別に確保する仕組みが、日本で実現したとはいえない。'
        : '架空のC県が描く雇用率の算定判定と、配慮の話し合い・支援への接続を別にする手順を日本が実施したとはいえない。'),
    revisit:
      '離職前の人も相談・認定・支援へ進めるか。共有する情報を本人が選べたか。認定や窓口の紹介の後に、必要な配慮と支援が届いたかを確かめる。',
    sources: [
      {
        label: 'フランスCNSA「自立支援部門報告」RQTH（PDF）',
        href: 'https://www.cnsa.fr/sites/default/files/2025-01/PUB-RapportdeBranche_v2025_01_31-avec-compression.pdf#page=50',
        description:
          '対象、障害の程度に関する率の基準を置かないこと、認定でつながる支援、全国の運用統計。',
      },
      {
        label: '厚生労働省「難病患者就職サポーター」活動実績・支援事例（PDF）',
        href: 'https://www.mhlw.go.jp/content/11704000/001573153.pdf#page=57',
        description: '2024年度の活動実績と、希望職務への復職に向けて業務と医療情報をつないだ事例。',
      },
    ],
    relatedArticleSlug: 'no-handbook-rare-disease-work-difficulty',
  },
  {
    id: 'mp-agro-warehouse-job-and-pay',
    evidenceStage: 'implemented',
    timingLabel: '架空記事に先行する職務変更',
    dateLabel: '2011年に嘱託登用・2013年度の記録',
    sourceStatusLabel: 'JEEDの事業所取材記録',
    headline: '品出しから梱包・入力へ仕事を広げ、月給制の嘱託社員に',
    match:
      'MPアグロ札幌物流センターの社員は、商品を棚から集める仕事から、梱包や補充へ担当を広げ、2011年にパートから嘱託社員になった。月給制と人事評価の対象となり、社員会議にも参加。仕事をさらに広げたいと自分から希望し、2013年にはパソコンでの入力を始めた。',
    gap: selectedEdition
      ? '職務が広がった経緯はわかります。月給がどう変わったか、希望するほかの人にも同じ機会があるかは、この記録からは分かりません。'
      : '架空のD社が描く、できる仕事の幅を広げて処遇を変える実例。登用時に会社が見たのは作業の正確さ、周囲との関係、担当を広げられる環境など。この記録から月給の増減や、本人が望む全員に同じ道があるかは分からない。',
    revisit:
      '登用前後の賃金・勤務時間、仕事を増やさない選択をした場合の処遇、本人の負担や希望の変化も確かめる。',
    sources: [
      {
        label: 'JEEDのMPアグロ札幌物流センター取材（2013年度）',
        href: 'https://www.ref.jeed.go.jp/25/25051.html',
        description: '参加した仕事の変化、嘱託登用と労働条件、本人が希望した業務。',
      },
    ],
    relatedArticleSlug: selectedEdition ? 'neurodiversity-craft-specialist-hiring' : 'updating-low-expectation-jobs',
  },
  {
    id: 'us-working-works-public-campaign',
    evidenceStage: 'implemented',
    timingLabel: '架空記事に先行する放送と教材',
    dateLabel: '2018年10月開始',
    sourceStatusLabel: '米国の啓発事業・制作資料',
    headline: '病気やけがの後も働くための調整を、公共広告と職場教材に',
    match:
      '米労働省が資金を出すCampaign for Disability Employmentは、病気やけがの後に、本人・職場・医療者が働き続けるために協力した経験を「Working Works」として紹介し、職場で話し合うための素材も作った。運営団体は、この作品を含む5作品が全国のテレビ・ラジオで通算49万9,000回を超えて放送されたと報告している。',
    gap: '放送回数は5作品を合計したもので、この1作品の回数や届いた人数ではない。架空記事が描く日本の難病当事者の相談しにくさを主題にした全国展開や、広告による職場の相談手順の変化を確認したものでもない。',
    revisit:
      '放送・配布の後に、本人の同意を尊重する相談や勤務調整が実際に増えたか。どの職場や学校で使われ、どんな条件を変えたかを確かめる。',
    sources: [
      {
        label: 'Campaign for Disability Employmentの放送実績と素材一覧',
        href: 'https://whatcanyoudocampaign.gov/psa-campaigns/',
        description: '対象5作品の通算放送回数と、職場用ガイドなどの配布物。',
      },
      {
        label: '「Working Works」の広告と関連資料',
        href: 'https://www.whatcanyoudocampaign.gov/psa-campaigns/working-works-psa',
        description: '回復と就労をめぐる本人・関係者の経験、対話に使うガイド。',
      },
    ],
    relatedArticleSlug: 'public-awareness-employment-campaign',
  },
  {
    id: 'us-cap-central-accommodation-fund',
    evidenceStage: 'implemented',
    timingLabel: '架空記事に先行する制度',
    dateLabel: '2024会計年度の実績',
    sourceStatusLabel: '米国防部門の配慮プログラム年報',
    headline: '支援機器の相談と手配を一か所に集め、共通予算で提供',
    match:
      '米国の国防部門はCAPに職場の必要性の評価と支援機器などの調達を集め、中央予算で提供してきた。2024会計年度の運営報告には、障害のある文官への職場での必要性評価238件、配慮提供3,891件が記録されている。架空のA社が描く「相談した部署の財布だけに頼らない」運用が、機器・関連サービスで実施されている。',
    gap: '3,891件は提供件数で、利用者数ではない。勤務時間や仕事の再設計までをすべてCAPが担う仕組みではない。2026年には調達年度の切替時に新規発注を止める告知もあり、中央化すれば常にすぐ届くとはいえない。',
    revisit:
      '申請から使用開始までにかかる期間、届くまでの代替手段、導入後に本人が望む仕事を担えたかを確かめる。',
    sources: [
      {
        label: 'CAP 2024会計年度年報・文官への提供実績（PDF）',
        href: 'https://cap.mil/file/get/documents/dea17e36-159b-438f-a40f-411c6100956b.pdf#page=6',
        description: '中央予算による供給と、必要性評価・配慮提供の実績。',
      },
      {
        label: 'CAPの2026年度調達終了の告知',
        href: 'https://cap.mil/news/fy26-procurement-cycle-has-ended',
        description: '新年度の資金が整うまでの発注停止と、急ぐ場合の連絡先。',
      },
    ],
    relatedArticleSlug: 'reasonable-accommodation-system-design',
  },
  {
    id: 'shift-return-to-work-monthly-review',
    evidenceStage: 'implemented',
    timingLabel: '架空記事に先行する社内運用',
    dateLabel: '2025年の実践報告',
    sourceStatusLabel: 'SHIFT担当者による実施報告',
    headline: '復職時に仕事の負荷を調整し、本人と会社で毎月見直す',
    match:
      'SHIFTは、復職時に負荷の少ない仕事から始め、本人・上司側の担当者・休職担当者が復職後6か月間、毎月振り返る運用を報告した。本人の希望や医師の意見に応じて、雇用形態を変えずに時短、休憩の追加、在宅勤務を組み合わせ、必要に応じて担当する仕事も調整した。',
    gap: '架空のF社と同じく、本人の体調と仕事の内容を一緒に見て見直す運用。SHIFTは休職前の勤務形態へ段階的に戻す方針を示しており、仕事の変更を長期に続ける道や、他の職場での効果はこの報告の対象外。',
    revisit:
      '当初の働き方へ戻す以外の道を本人が選べたか。仕事の量や締切の変更、職場内の分担、再調整が半年より後も続いたかを確かめる。',
    sources: [
      {
        label: 'SHIFT担当者の職業リハビリテーション研究・実践発表（PDF、2025年）',
        href: 'https://www.nivr.jeed.go.jp/vr/n8gui80000000llj-att/vr33_r14-05.pdf',
        description: '復職プランとチェックリスト、復職後の月次面談、勤務上の調整。',
      },
    ],
    relatedArticleSlug: 'rework-return-to-work-redesign',
  },
  {
    id: 'programat-personal-tools-2026',
    evidenceStage: 'research',
    timingLabel: '架空記事に先行する研究',
    dateLabel: '2026年10月・11月',
    sourceStatusLabel: '共同設計研究・学会デモ',
    headline: '使う人がAIと、自分のための道具を試作',
    match:
      'ミシガン大学などの研究で、視覚障害のある参加者がカメラを使った支援ツールをつくり、必要な出力に合わせて改良した。R社の架空記事と重なるのは、自分で必要な機能を決め、動くものにして試せた段階。',
    gap: '参加者はデジタル技術に慣れた少人数。論文にはうまく動かなかった道具もある。社内公募の変更や顧客を担当する仕事への移行は、この研究の対象外。',
    revisit:
      '技術経験の異なる人が支援を受けながら修正できるか、職場で採用された場合に誰が点検・保守を担い、本人が望む担当を選べたかを確かめる。',
    sources: [programAtReport.sources[0], programAtReport.sources[2]],
    relatedArticleSlug: 'employee-designed-ai-work-screens',
    report: programAtReport,
  },
  {
    id: 'accessnow-accessable-site-surveys-2026',
    evidenceStage: 'related',
    timingLabel: '架空記事に先行する実施',
    dateLabel: '2026年1月・10月',
    sourceStatusLabel: '専門サービス・発注者による実施報告',
    headline: '案内に載せる情報を、現地で調べる仕事',
    match:
      'カナダのAccessNowは、施設に着くまでの道や建物内の動線を現地で確かめるサービスを提供する。訓練を受けた調査員には障害のある人もいる。英国では別に、東ロンドンの公的医療機関がAccessAbleに案内作成を発注し、2026年10月12日時点で116施設の調査を報告した。',
    gap: '現地を調べる仕事への需要と供給は実在する。架空の印刷会社のように、AIで印刷の注文を失った企業で、社員の提案から下見の契約に切り替わった経緯や、同じ客から注文が続いたことは確認していない。',
    revisit:
      '案内の作成者と調査の発注者、本人が担う工程、料金と調査準備の人件費、二度目の発注理由が分かれば、架空記事の事業転換と比較できる。',
    sources: [
      {
        label: 'AccessNowの現地調査サービス紹介（2026年1月）',
        href: 'https://accessnow.com/blog/what-is-accessnow-verified/',
        description: '調査員、入口・動線・設備と、現地調査後に掲載する情報。',
      },
      {
        label: '東ロンドンNHSの調査委託・実施報告（2026年10月）',
        href: 'https://www.elft.nhs.uk/information-about-elft/equity-diversity/accessable-surveys-support-inclusivity-across-elft',
        description: '別の提供者AccessAbleへの発注、調査対象、実施済み施設数。',
      },
    ],
    relatedArticleSlug: 'print-shop-route-check',
  },
  {
    id: 'agefiph-post-accommodation-costs-2026',
    evidenceStage: 'implemented',
    timingLabel: '架空記事に先行する制度',
    dateLabel: '2026年6月末の実績',
    sourceStatusLabel: 'フランスの実施機関・運用統計',
    headline: '職場の条件を整えた後に残る費用を助成',
    match:
      'フランスのAgefiphが運用するRLHに基づく助成は、技術・勤務時間・仕事の分担などを調整した後も残る追加費用を対象にする。同機関の統計では2026年6月末の有効な認定は8,830件。' +
      (selectedEdition
        ? '架空の配送所の記事と重なるのは、仕事の条件を先に整えてから、なお残る費用を評価する順序だ。'
        : '架空特区が描く「仕事の条件を先に整え、残る費用を評価する」順序は、制度として運用されている。'),
    gap: '有効な認定の件数には自営業者も含まれ、助成がなければ失われた雇用の件数は分からない。フランスの運用は、日本の納付金財源の再配分や半年ごとの見直しが始まったことを示すものではない。',
    revisit:
      '日本で比較するなら、実際に必要な追加費用を誰が査定し、職務や勤務が変わったときいつ見直せるか、支援を使いながら望む仕事を続けられたかの検証が要る。',
    sources: [
      {
        label: 'Agefiphの助成制度案内',
        href: 'https://www.agefiph.fr/aides-financieres/aide-liee-la-reconnaissance-de-la-lourdeur-du-handicap',
        description: 'フランスの対象と、職場調整後の追加費用を扱う仕組み。',
      },
      {
        label: 'Agefiphの全国統計・RLH（PDF、2026年上半期）',
        href: 'https://www.agefiph.fr/sites/default/files/medias/fichiers/2026-11/Agefiph-national_TB_emploi-handicap_2026-SEM1.pdf#page=17',
        description: '2026年6月末に有効だった認定件数と、内訳。',
      },
    ],
    relatedArticleSlug: 'employment-burden-assessment-subsidy-special-zone',
  },
  {
    id: 'orylab-pilot-recruitment-2026',
    evidenceStage: 'related',
    timingLabel: '架空記事に先行する実施',
    dateLabel: '2021年6月・2026年2月',
    sourceStatusLabel: '常設店舗・通年採用の発表',
    headline: '遠隔接客が、店で募集される仕事に',
    match:
      'オリィ研究所は東京・日本橋の常設実験店を2021年に開き、2026年に遠隔接客や案内を担うパイロットの通年採用を始めたと発表した。架空のD社が問う「道具と工程を変えて、顧客と直接関わる役割をつくる」ことの実例。',
    gap: '店の接客に組み込まれたのは人が操作する遠隔技術。D社が描く、既存の補助業務から希望する役割へ移る社内の評価・処遇変更については、この発表の対象外。',
    revisit:
      '本人が選べる職務の幅、採用後の勤務・対価、現地スタッフとの分担が、店舗や配置先が変わっても続くかを確かめる。',
    sources: [
      {
        label: 'オリィ研究所の通年採用発表（2026年2月）',
        href: 'https://orylab.com/information/2026/02/02/certified-pilot-recruitment/',
        description: '公認OriHimeパイロットの役割と採用案内。',
      },
      {
        label: 'オリィ研究所の常設実験店開業発表（2021年6月）',
        href: 'https://prtimes.jp/main/html/rd/p/000000039.000019066.html',
        description: '常設店舗の営業、遠隔操作による接客やコーヒーの提供方法。',
      },
    ],
    relatedArticleSlug: 'updating-low-expectation-jobs',
  },
  {
    id: 'msr-accessible-programming-2025',
    evidenceStage: 'research',
    timingLabel: '架空記事に先行する調査',
    dateLabel: '2025年9月・2026年4月',
    sourceStatusLabel: '市販ツールを使った少人数研究',
    headline: '画面を読み上げて使う開発者、AIと画面設計を試す',
    match:
      'Microsoft Research Asiaは、画面読み上げを使う開発者16人が市販のGitHub Copilotを使う過程を調べた。参加者は試行後の2週間、日常の開発にも使い、一部では画面の見た目を扱う作業にも使えた。',
    gap: 'AIが返した情報を読み上げで探しづらい場面もあった。架空記事が描く全社導入、業務システムの改修、運用責任の分担までを裏付ける資料ではない。',
    revisit:
      '社内システムでも本人が必要な情報を確かめられるか。代替手段、誤りの確認にかかった時間、運用を誰が担ったかの記録があれば評価を更新する。',
    sources: [
      {
        label: 'Microsoft Research Asiaの研究紹介（2025年9月）',
        href: 'https://www.microsoft.com/en-us/research/articles/microsoft-study-shows-ai-assistants-help-with-development-for-programmers-who-are-blind-or-have-low-vision/?lang=ja',
        description: '16人の開発者が市販のAI開発支援を使った過程と課題。',
      },
      {
        label: 'Screen Reader Programmers in the Vibe Coding Era（CHI 2026）',
        href: 'https://www.microsoft.com/en-us/research/publication/screen-reader-programmers-in-the-vibe-coding-era-adaptation-empowerment-and-new-accessibility-landscape/',
        description: '研究論文の案内。自動化と開発者の制御、学習上の障壁。',
      },
    ],
    relatedArticleSlug: 'ai-era-work-condition-operating-system',
  },
  {
    id: 'microsoft-neurodiversity-hiring-2025',
    evidenceStage: 'implemented',
    timingLabel: '架空記事に先行する採用',
    dateLabel: '2025年4月',
    sourceStatusLabel: '企業の採用運用・実績公表',
    headline: '選考の時間と進め方を変え、複数の職種で採用',
    match:
      '米Microsoftの採用案内には面接時間の延長や長めの休憩、個別相談がある。同社は2025年の報告で、技術職、顧客サポート、財務などへの採用を紹介した。選考の形式を変え、職務で使う力を見られるようにする点が架空のE社と重なる。',
    gap: '特定の採用プログラムの運用。E社が描く応募前の職務体験や、採用前に試した勤務条件が入社後まで続くかは、この資料からは分からない。',
    revisit:
      '応募者が配慮を選べたか、入社後に希望した仕事と調整が続いたかを、採用側と本人の記録で確かめる。',
    sources: [
      {
        label: 'Microsoftの10周年報告（2025年4月）',
        href: 'https://blogs.microsoft.com/accessibility/a-decade-of-learning-building-a-dynamic-workforce-through-neurodiversity/',
        description: '採用された職種とプログラム運用に関する企業の報告。',
      },
      {
        label: 'Microsoftの応募者向け選考案内',
        href: 'https://careers.microsoft.com/v2/global/en/neurodiversity.html',
        description: '職種別の選考手順と面接時に利用できる配慮。',
      },
    ],
    relatedArticleSlug: 'hiring-work-condition-entry',
  },
  {
    id: 'jeed-yamagata-return-to-work-2026',
    evidenceStage: 'available',
    timingLabel: '架空記事に先行する支援案内',
    dateLabel: '2026年3月',
    sourceStatusLabel: '公的機関の支援案内',
    headline: '復職を前に、戻る仕事や勤務条件も相談',
    match:
      '山形障害者職業センターのリワーク支援は、本人の意向を踏まえた勤務条件・職務内容の調整を事業主と検討し、必要に応じて復職後の相談も行うと案内している。復職する本人の準備と、受け入れる職場の準備を並行させる点が架空のF社と重なる。',
    gap: 'センターの支援手順を示す資料。F社が描く会議や締切の見直し、復職後の段階的な職務・評価の変更が、相談した職場で実際にどこまで続いたかは分からない。',
    revisit:
      '復職前に合意した仕事の条件が復職後にも維持されたか、体調の変化と同僚の負担に応じて職場が修正できたかを確かめる。',
    sources: [
      {
        label: '山形障害者職業センターのリワーク支援案内（PDF、2026年3月）',
        href: 'https://www.jeed.go.jp/location/chiiki/yamagata/om5ru800000061h3-att/om5ru800000061jf.pdf#page=1',
        description: '復職前の計画、受入れの相談、復職後のフォロー。',
      },
    ],
    relatedArticleSlug: 'rework-return-to-work-redesign',
  },
  {
    id: 'scsk-accommodation-guide-treatment-support-2026-07-06',
    evidenceStage: 'related',
    dateLabel: '2026年7月報道',
    sourceStatusLabel: '企業の公開資料・報道',
    headline: 'SCSK、治療と仕事を両立するための制度と相談体制',
    match:
      '合理的配慮のガイド整備は日経BPの報道。SCSKの公開資料でも、治療と仕事の両立を支える施策と健康相談の体制を確認できる。本人と上司のやり取りに加え、会社として利用できる支援を整える点が架空のA社と重なる。',
    gap: '治療との両立支援と、職場で必要な配慮の費用を負担する仕組みは目的・対象が異なる。架空のA社が描く専門窓口・調達・合理的配慮の共通予算を一つの仕組みにした事例までは確認できていない。',
    revisit:
      '相談を受けた人事・現場・調達担当の役割、配慮にかかる費用の負担先、部署ごとの対応や待ち時間が分かれば、比較できる範囲が広がる。',
    sources: [
      {
        label: '日経BP Human Capital Onlineの報道（2026年7月）',
        href: 'https://project.nikkeibp.co.jp/HumanCapital/atcl/column/00084/070200064/',
        description:
          'ガイド整備と両立支援の報道。今回の調査では再取得できず、掲載済みの参照先を維持。',
      },
      {
        label: 'SCSKの健康関連施策',
        href: 'https://www.scsk.jp/corp/csr/professionals/health/measure.html',
        description: '治療と仕事の両立支援や高度医療見舞金の自社説明。',
      },
      {
        label: 'SCSKの健康相談・サポート体制',
        href: 'https://www.scsk.jp/corp/csr/professionals/health/support_system.html',
        description: '産業保健・相談体制の自社説明。',
      },
    ],
    relatedArticleSlug: 'reasonable-accommodation-system-design',
  },
];
