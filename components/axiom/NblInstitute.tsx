import Link from 'next/link';
import PageSeo from '@/components/PageSeo';
import { founderProfile } from '@/lib/content/founderProfile';
import { AxiomNextSiteHeader, AxiomNextSiteFooter } from './AxiomNextSiteChrome';
import { AxiomNextSiteLinksProvider } from './AxiomNextSiteLinks';
import { employmentQualitySource } from './workForkRoutes';
import styles from './NblInstitute.module.css';

import { scriptUse } from './workForkUsage';

const email = 'info@nextbeinglab.org';
const contact = (subject: string) => 'mailto:' + email + '?subject=' + encodeURIComponent(subject);

export function NblOperatingPage() {
  return (
    <AxiomNextSiteLinksProvider mode="isolated_root">
      <PageSeo title="運営者・お問い合わせ｜Next Being Lab" description="研究所の運営者、作品の使い方、資料の訂正についての連絡先。" path="/about-boundary" />
      <AxiomNextSiteHeader currentPath="/about-boundary" />
      <main className={styles.reader}>
        <header><h1>運営者・お問い合わせ</h1>
          <p>Next Being Labは、超知能の時代に、誰もが自分の居場所を選び、社会のルールを決める側にも加われるかを問う研究所です。障害・難病と就労の現場から、働く人、職場、支援機関、制度や予算を決める人が使える作品と道具をつくっています。</p>
          <nav><a href="#operator-profile">運営者</a><a href="#script-terms">資料の利用</a><a href="#media-terms">音楽・画像の利用</a><a href="#analytics">閲覧の集計</a><a href="#contact">連絡先</a></nav>
        </header>
        <section id="operator-profile"><h2>運営責任者　{founderProfile.name}</h2>
          <p>{founderProfile.credential}。職業リハビリテーションの研究をもとに、本人・職場・支援者のそれぞれから見える働きづらさを調べています。AIを使って資料を比べ、見落としや反例を探します。何をどう解釈し、掲載するかは、運営責任者が判断します。</p>
          <nav><a href={founderProfile.researchProfileUrl}>研究歴・論文をresearchmapで見る</a><Link href="/theory-method-trust">研究所の目的と方法</Link></nav>
        </section>
        <section id="script-terms"><h2>資料と作品の利用条件</h2>
          <p>授業で資料を紹介したいときや、同僚に曲を聴いてほしいときは、作品のページのURLをそのままお知らせください。</p>
          <p>{scriptUse}</p>
          <p>作品ごとに利用条件がある場合は、その表示をご確認ください。外部の図版や引用資料には各権利者の条件が適用されます。法律上認められる引用などは、個別の許諾を求めずに行えます。</p>
          <p>そのほか、教材への転載、改変しての配布、販売・出版、大量の複製は、作品名と使い方を添えて事前にご相談ください。</p>
          <a href={contact('NBLの資料の利用について')}>利用についてメールで問い合わせる</a>
        </section>
        <section id="media-terms"><h2>音楽・画像の制作と利用</h2>
          <p>春と冬のフェスの音楽は、春名由一郎がSuno Proを使って制作しました。イラストや写真のように描いた場面の制作には、Google GeminiやOpenAIの画像生成機能などを使っています。バーチャル・ニュースの人物や出来事、フェスの舞台や出演者は架空です。</p>
          <p><strong>春のフェス</strong>　曲のページで「CC-BY-NC」と表示したMP3は、非営利での共有や編集に使えます。曲名、Next Being Lab、曲のページのURL、ライセンス表示を残し、編集した場合は変更点もお書きください。</p>
          <p><strong>冬のフェス・歌詞・画像</strong>　春のMP3の利用条件はこれらには及びません。別のサイトへの再掲載や、動画のBGM、研修用の配布物などに使いたい場合は、作品ごとの表示をご確認ください。許諾が必要なときは、作品名、使う場所、配布や販売の予定をお知らせください。</p>
          <a href={contact('NBLの楽曲・歌詞・画像の利用について')}>楽曲・歌詞・画像の利用について相談する</a>
        </section>
        <section id="analytics"><h2>閲覧の集計</h2>
          <p>記事や作品がどこから読まれたかを知り、今後の編集に生かすため、公開ページの閲覧数、訪問者数、参照元のサイトなどをVercel Web Analyticsで集計します。表紙、連載、絵物語、音楽、教材などが対象です。</p>
          <p>検索画面、お気に入りの一覧、冬フェスのテレビ用画面は集計しません。PDFや音声ファイルを直接開いた回数も、このページ集計には含みません。</p>
          <p>この集計にCookieは使いません。検索語、入力内容、URLの「?」や「#」以降は送りません。曲の再生、教材で選んだ答え、どこまで読んだかも記録しません。</p>
          <p>ブラウザが追跡の拒否を知らせている場合（Do Not Track、Global Privacy Control）や、参照元に検索条件などが含まれる場合は集計を見送ります。</p>
          <a href="https://vercel.com/docs/analytics/privacy-policy" rel="noreferrer">Vercelによるデータの取り扱い（英語）</a>
        </section>
        <section id="contact"><h2>編集部への連絡</h2>
          <p>誤りを見つけた時は、資料名かURLと気になった箇所をお知らせください。別の条件なら違う案が成り立つというご指摘も検討します。</p>
          <nav><Link href="/public-collaboration#proposal">資料の訂正・別案を伝える</Link><Link href="/projects#project-inquiry">会議や研修に使える資料</Link></nav>
          <p>その他のお問い合わせは <a href={contact('NBLへの問い合わせ')}>{email}</a> へ。個別の病状や第三者の情報を含む相談の受付は行っていません。サイトの資料は、個人の診断・就業可否や、個別の人事・制度の適用を決めるものではありません。</p>
        </section>
        <section><h2>発信と作品</h2><p>記事・作品に関連する話題をXでも取り上げています。元になった資料や、その後の改訂はサイトで読めます。</p>
          <nav><a href="https://x.com/NBL_workdesign">XのNBLアカウント</a><Link href="/readings">読み物と作品</Link></nav>
        </section>
      </main>
      <AxiomNextSiteFooter />
    </AxiomNextSiteLinksProvider>
  );
}

export function NblMethodOpening() {
  return (
    <header className={styles.reader}>
      <h1>居場所も、社会の仕組みも、誰が決めるか</h1>
      <p>つくったものが捨てられても、雇った人数は実績に残る。厚生労働省の研究会は、一部の障害者雇用で、法定雇用率を満たすことが目的になった例を取り上げました。作業に習熟しても、次の仕事を任されないという指摘もあります。働く人が何をできるようになり、次に何をしたいかは、雇用人数を数えても分かりません。<a href={employmentQualitySource}>研究会が挙げた例を読む（分科会資料1、6–7頁）</a></p>
      <section id="work-and-participation"><h2>同僚に教えた時間は、誰の仕事になる？</h2>
        <p>岩手の介護施設では、入力や書類の仕分けを担当する職員が、端末操作に困った同僚を助けていました。その人が指導役を望んだか、施設がこの時間をどう評価したかは、報告からは分かりません。<a href="https://www.ref.jeed.go.jp/2023/2023529.html">事業所の報告・第3節（2）を読む</a></p>
        <p>自分の部署ならどうでしょう。入力件数だけを見れば、誰かに教えた時間は成績を下げるかもしれません。本人が教えたいなら、その時間と、代わりに入力する人を勤務表に入れる。断りたいなら別の質問先を決め、すでに助けた仕事は評価する。就労支援の現場で考えてきた、働く人と仕事の条件を一緒に変える方法が、同僚全員の働き方にかかわってきます。</p>
        <Link href="/edition-ict#meeting">自分の職場で15分の読み合わせをする</Link>
      </section>
      <section id="nbl-future"><h2>超知能がその仕事を担ったら、誰が社会を決めるのか</h2>
        <p>もし入力も操作の説明も超知能が引き受けたら、昨日まで頼られた人に、ここにいてよい理由をもう一度求めるのでしょうか。職場では仕事に見合う評価や賃金を決めます。社会が「暮らしてよい」「決定に加わってよい」という資格まで同じ尺度で決めれば、いずれ誰もが居場所を割り当てられる側に立ちます。</p>
        <p>人の知的な能力を広い分野で超える「超知能」が誰の手にもあれば、働く人も自分のAIで別案を考えられます。それでも、設備を持つ側だけが何を作り、利益をどう分けるかを決めるなら、その別案を選んで暮らすことはできません。</p>
        <p>NBLは、働きたい人が仕事を選んで学び、賃金を得られることと、休む日にも家賃や食費と必要な介助を確保できることを、どちらも大切にします。超知能で生まれる豊かさをどう分け、支援を誰が担うか。そうしたルールや地域の予算を決める場に、支援を使う本人も加われる社会を目指します。会議で話す、書面で意見を出す、音楽を聴いて過ごす。どれを選ぶかも本人が決められます。</p>
      </section>
      <section><h2>なぜ、障害と就労から始めるのか</h2>
        <p>今の仕事にやりがいを感じ、同じ仲間と続けたい人もいます。売上や雇用人数だけを見て、周囲がその仕事をなくしてしまえば、また本人から決定を取り上げることになります。障害者権利条約は、障害のある人が選んで働く権利、生活と社会保障の権利をそれぞれ掲げ、関係する政策の決定には当事者の関与を求めています。<a href="https://www.mofa.go.jp/mofaj/fp/hr_ha/page22_000899.html">障害者権利条約の第4条3項・第27条・第28条を読む</a></p>
        <p>「応募する前に見学できますか」。NBLの相談事例では、商品の撮影を教わりたい人に、職場は火曜の見学を、支援機関はその帰りの同行を約束します。入社後の帰りの介助はまだ未定です。本人は見学だけ決め、応募の返事を金曜まで待てます。次に問うのは、夕方の同行を支援者の有給の勤務に組み、次の人にも返事ができるか。NBLは、こうした相談の道具や会議の台本をつくり、現場で変えきれない人員や費用の問題を政策の提案にします。</p>
        <nav><Link href="/events/work-choice-forum#declaration">フォーラムの異論と共同宣言を読む</Link><Link href="/case-readings?case=attendance-before-applying#case-detail">職場と支援機関の返事を、応募前の相談事例で読む</Link></nav>
      </section>
      <section id="nbl-evidence"><h2>出社を支えた介助、就職前に見通せなかった介助</h2>
        <p>松江のデザイナー、藤村光さんは、実習した会社にできるだけ出社し、在宅でも働きたいと考えました。会社と働き方を相談し、藤村さんから相談支援専門員へ、そこから市へと働きかけました。会社は勤務時間を調整し、横になって仕事ができる設備を用意し、市は以前からの通勤支援に職場介助を加えました。取材当時の働き方と、市での支援の利用状況を事例集で確かめられます。<a href="https://www.mhlw.go.jp/content/12200000/001259677.pdf#page=5">藤村さんと社長の話を読む（厚生労働省掲載の事例集、3–5頁）</a></p>
        <p>一方、別の当事者は、介助を受けて企業実習を経験し、働きたい気持ちが強くなったと話しています。ところが、希望した就職先で働こうと上司に相談した段階では、介助を受ける道筋がついていませんでした。</p>
        <p>この二つの報告から浮かぶのは「働く場所を選ぶ前に、必要な介助を見通せるか」という問いです。その問題が各地でどれほど起きているか、どの予算や制度を変えれば届くかは、それぞれ別の資料に照らして調べる必要があります。</p>
        <nav><Link href="/first-day-assistance#matsue">二つの報告と原典を読む</Link><Link href="/materials/policy#trace-missing-support">地域への提案を検討する</Link></nav>
      </section>
      <section id="ai-in-practice"><h2>AIと調べ、人が確かめる</h2>
        <p>AIが担うのは、当事者の経験、企業や支援機関の調査、制度の資料を読み合わせ、食い違いを見つけ、別の説明や選択肢を組み立てる仕事です。政策案から逆にたどることもできます。予算が付いても現場に人がいなければ、その制度を使いたい日に使えるでしょうか。</p>
        <p>実際に出せる勤務や費用は職場と地域が確かめ、本人はどの案を選ぶか、何を伝えるかを決めます。NBLは根拠と反例を調べ、見落としがあれば相談の道具にも教材や政策案にも訂正を返します。</p>
        <nav><Link href="/questions#test-question">自分のAIで考え、NBLの記録と照らす</Link></nav>
      </section>
      <section id="public-and-paid"><h2>研究と作品を、各地で使い継ぐために</h2>
        <p>問い、作品、三つの道具は無料で使えます。相談の持ち帰りメモ、組織で検討できる政策案、自分のAIで問い直せる資料を公開し、NBLに依頼しなくても各地で試せる形を目指します。</p>
        <p>同じ教材でも、使う地域や仕事が変われば、別の結論が出ることがあります。どんな条件で答えが変わったのかを、次の担当者にも伝えてください。</p>
        <nav><Link href="/teaching-sample">管理職の立場で、評価と分担を考える</Link><Link href="/about-boundary#script-terms">資料の利用条件を確かめる</Link></nav>
      </section>
      <section><h2>案が役に立つ条件を問い直す</h2>
        <p>研究抄録では、提案の根拠になったのは誰の経験やどの調査か、ほかにどんな説明があり得るかを示しています。根拠と結論が合わないと感じた箇所は、NBLに異論を返せます。</p>
        <nav><Link href="/materials/research">研究抄録を読む</Link><Link href="/public-collaboration#proposal">根拠や解釈に異論を伝える</Link></nav>
      </section>
    </header>
  );
}
