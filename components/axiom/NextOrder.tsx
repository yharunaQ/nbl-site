import { AxiomNextSiteLink as Link } from './AxiomNextSiteLinks';
import s from './WorkForkEdition.module.css';

export function NextOrder() {
  return (
    <section id="estimate" className={s.order} aria-labelledby="order-title">
      <div>
        <p className={s.series}>ひと月後　／　架空の取引</p>
        <h2 id="order-title">
          傷が減った。
          <br />
          検品の注文は半分に？
        </h2>
        <p>
          弁当箱の検品を請け負う就労継続支援Ａ型事業所で働く青野さんは、段ボールの折り目が弁当箱の角に当たることに気づいた。メーカーの設計者と仕切りを直すと、次の便で傷が減った。
        </p>
        <p>
          「来月は全数の検品をやめて、半分だけ抜き取りでお願いできませんか。新しい箱の試験も、また青野さんに」
        </p>
        <p>事業所の責任者が、メーカーからの依頼を青野さんに伝えた。</p>
        <blockquote>「役に立ててよかったです。でも、次の調査は引き受けません」</blockquote>
        <a href="#scene">三つの弁当箱の場面に戻る ↑</a>
      </div>
      <div className={s.invoice}>
        <h3>事業所からメーカーへ　仮の見積書</h3>
        <dl>
          <div>
            <dt>従来　1,000個 × 100円</dt>
            <dd>10万円</dd>
          </div>
          <div>
            <dt>来月案　500個 × 100円</dt>
            <dd>5万円</dd>
          </div>
        </dl>
        <p>
          同じ単価で比べた検品代です。傷の見落としを防げるか、準備や集荷の費用をまかなえるかをメーカーと事業所で確かめてから、数量と単価を決めます。新しい箱の試験は別料金です。担当者もまだ決まっていません。
        </p>
        <h3>事業所の責任者から青野さんへ</h3>
        <p>
          「今回の発見と試験は、今月の評価に残します。次の調査はお断りしました。検品を続けたいか、ほかの仕事も試したいか、聞かせてください。来月の勤務と賃金の案を金曜にお返しします」
        </p>
      </div>
      <div className={s.balance}>
        <h3>５万円の節約は、誰の利益か。</h3>
        <p>
          この案を採れば、メーカーが払わずに済む５万円は、事業所が受け取れなくなる５万円と同じお金だ。検品と準備を合わせて何時間減るのか。その時間を誰が使えるのか。青野さんの賃金がどうなるかも、見積書だけでは分からない。
        </p>
        <Link href="/events/work-choice-forum/lecture/employer-3">
          フォーラムの講演　不要になった作業の席を、売り続けないために
        </Link>
      </div>
    </section>
  );
}
