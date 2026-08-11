import Link from 'next/link';
import { CtaBand, SectionHeading, ServiceCards } from './components';
import { companyFacts, deliverables, painPoints, processSteps, services } from './site-data';

export const dynamic = 'force-static';

export default function Home() {
  const confirmedFacts = companyFacts.filter((fact) => fact.status === '確認済み').slice(0, 4);

  return (
    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">AI/DX・研修・業務システム支援</p>
          <h1 id="hero-title">知識は増えた。仕事は、まだ変わらない。</h1>
          <p className="lead">
            ナレッジグローツリーは、AI導入、研修、業務システムづくりで増えた知識を、
            現場で使える手順、判断基準、運用ルール、画面へ落とし込む会社です。
          </p>
          <p className="hero-sub">
            ツールを入れても使われない。研修をしても業務に残らない。
            人にしか分からない判断が引き継げない。そうした詰まりを、
            言葉、手順、仕組みに分けて整えます。
          </p>
          <div className="hero-actions">
            <Link className="button primary" href="/contact/">
              知識が止まっている場所を相談する
            </Link>
            <Link className="button secondary" href="/services/">
              支援内容を見る
            </Link>
          </div>
        </div>
        <aside className="decision-panel" aria-label="相談前に確認できる判断材料">
          <p className="panel-label">相談前に確認できること</p>
          <dl className="signal-list">
            <div>
              <dt>支援範囲</dt>
              <dd>AI/DX、開発、IT基盤、研修、配信支援を分けて掲載。</dd>
            </div>
            <div>
              <dt>成果物例</dt>
              <dd>業務フロー、AI利用ルール、画面要件、研修後の手順書。</dd>
            </div>
            <div>
              <dt>進め方</dt>
              <dd>診断、整理、設計、実装、定着、確認の順に説明。</dd>
            </div>
            <div>
              <dt>未確認情報</dt>
              <dd>所在地、実績、料金、公告PDFは公開前確認として扱う。</dd>
            </div>
          </dl>
        </aside>
      </section>

      <section className="section muted" aria-labelledby="pain-title">
        <SectionHeading eyebrow="相談の入口" title="相談は、整理できていなくても構いません。">
          <p>
            最初から要件が固まっている必要はありません。いま起きている詰まりを、
            業務、知識、判断、仕組みに分けるところから始めます。
          </p>
        </SectionHeading>
        <div className="four-grid">
          {painPoints.map((item) => (
            <article className="plain-item" key={item.title}>
              <span className="item-marker" aria-hidden="true" />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="services-title">
        <SectionHeading eyebrow="支援内容" title="事業名ではなく、相談課題から選べるように。">
          <p>
            現行サイトの事業領域を、問い合わせ前に判断できる単位へ分けています。
            詳細ページでは、対象課題、支援内容、成果物の型を確認できます。
          </p>
        </SectionHeading>
        <ServiceCards services={services.slice(0, 3)} />
        <div className="section-action">
          <Link className="button secondary" href="/services/">
            すべての支援内容を見る
          </Link>
        </div>
      </section>

      <section className="section muted" aria-labelledby="deliverables-title">
        <SectionHeading eyebrow="成果物例" title="抽象的な支援ではなく、残るものを先に見せます。">
          <p>
            顧客名や実績数値は公開可否の確認が必要です。その代わり、
            相談前に確認できる判断材料として、作成・整理する成果物の型を示します。
          </p>
        </SectionHeading>
        <div className="deliverable-grid">
          {deliverables.map((item) => (
            <article className="deliverable-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="process-title">
        <SectionHeading eyebrow="進め方" title="知識を、仕事に戻すまで。">
          <p>
            考え方だけを整えるのではなく、現場で使われる状態まで分解します。
            成果を断定せず、確認しながら進めます。
          </p>
        </SectionHeading>
        <ol className="timeline compact">
          {processSteps.slice(0, 4).map((step, index) => (
            <li key={step.label}>
              <span className="step-number">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <p className="card-kicker">{step.label}</p>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="section-action">
          <Link className="button secondary" href="/process/">
            進め方を詳しく見る
          </Link>
        </div>
      </section>

      <section className="section muted" aria-labelledby="company-title">
        <SectionHeading eyebrow="会社情報" title="公開できる事実と、確認が必要な情報を分けます。">
          <p>
            会社情報は信頼確認のためのページです。トップでは確認済み事実を短く出し、
            詳細は会社情報ページへ分けます。
          </p>
        </SectionHeading>
        <dl className="fact-strip">
          {confirmedFacts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
        <div className="section-action">
          <Link className="button secondary" href="/company/">
            会社情報を見る
          </Link>
        </div>
      </section>

      <CtaBand
        title="まずは、知識が止まっている場所から。"
        text="AI導入、研修、業務システム、IT基盤のどれから相談すべきか決まっていなくても構いません。今起きている詰まりから整理します。"
        primaryLabel="お問い合わせへ進む"
      />
    </main>
  );
}
