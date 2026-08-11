import { CtaBand, PageIntro, SectionHeading, ServiceCards } from '../components';
import { services } from '../site-data';

export const metadata = {
  title: '支援内容 | 株式会社ナレッジグローツリー',
};

export default function ServicesPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="支援内容"
        title="課題、支援内容、成果物の型を分けて確認できます。"
        lead="事業名だけでは、相談者は自社の課題に当てはまるか判断できません。各支援領域を、対象課題、支援内容、残る成果物の型に分けて整理します。"
      />

      <section className="section" aria-labelledby="service-list-title">
        <SectionHeading eyebrow="Services" title="支援領域">
          <p>
            現行サイトで確認できる4事業と、トップで訴求されているDX/AI支援を、
            相談入口として再構成しています。
          </p>
        </SectionHeading>
        <ServiceCards services={services} />
      </section>

      <section className="section muted" aria-labelledby="scope-title">
        <SectionHeading eyebrow="判断材料" title="問い合わせ前に見えるようにすること">
          <p>
            実績名や料金は公開可否の確認が必要です。未確認情報を断定せず、
            代わりに相談時に確認する条件を明示します。
          </p>
        </SectionHeading>
        <div className="three-grid">
          <article className="plain-item">
            <span className="item-marker" aria-hidden="true" />
            <h3>対応範囲</h3>
            <p>相談、整理、設計、実装、研修、運用改善のどこまで扱うかを分けます。</p>
          </article>
          <article className="plain-item">
            <span className="item-marker" aria-hidden="true" />
            <h3>見積もり条件</h3>
            <p>料金を出せない場合でも、期間、対象人数、対象業務、成果物で条件を示します。</p>
          </article>
          <article className="plain-item">
            <span className="item-marker" aria-hidden="true" />
            <h3>公開可否</h3>
            <p>顧客名、画面、成果数値、写真は、公開できる範囲を確認してから掲載します。</p>
          </article>
        </div>
      </section>

      <CtaBand
        title="相談内容がまだ曖昧でも構いません。"
        text="最初の問い合わせでは、課題の整理から始められます。相談テーマが決まっていない場合も、そのまま書ける形にしています。"
      />
    </main>
  );
}
