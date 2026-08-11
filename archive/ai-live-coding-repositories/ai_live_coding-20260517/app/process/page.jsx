import { CtaBand, PageIntro, SectionHeading } from '../components';
import { deliverables, processSteps } from '../site-data';

export const metadata = {
  title: '進め方 | 株式会社ナレッジグローツリー',
};

export default function ProcessPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="進め方"
        title="診断、整理、設計、実装、定着、確認に分けて進めます。"
        lead="支援内容が違っても、最初に知識と業務の詰まりを見つけ、現場で使える形へ変換する流れは共通です。"
      />

      <section className="section" aria-labelledby="process-list-title">
        <SectionHeading eyebrow="Process" title="知識を、仕事に戻すまで">
          <p>成果を断定せず、業務で使える状態になったかを確認しながら進めます。</p>
        </SectionHeading>
        <ol className="timeline">
          {processSteps.map((step, index) => (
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
      </section>

      <section className="section muted" aria-labelledby="deliverables-title">
        <SectionHeading eyebrow="Deliverables" title="残す成果物の型">
          <p>
            実装や研修だけで終わらせず、あとから参照できる文書、ルール、要件、手順として残します。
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

      <section className="section" aria-labelledby="quality-title">
        <SectionHeading eyebrow="Quality gate" title="公開前・導入前に確認すること">
          <p>会社サイトやAI活用支援では、見た目やツール導入だけで採用判断をしません。</p>
        </SectionHeading>
        <div className="three-grid">
          <article className="plain-item">
            <span className="item-marker" aria-hidden="true" />
            <h3>状態</h3>
            <p>問い合わせ、フォーム、エラー、完了、モバイル表示の状態を確認します。</p>
          </article>
          <article className="plain-item">
            <span className="item-marker" aria-hidden="true" />
            <h3>根拠</h3>
            <p>元ネタ、確認済み事実、解釈、要確認を分け、未確認情報を断定しません。</p>
          </article>
          <article className="plain-item">
            <span className="item-marker" aria-hidden="true" />
            <h3>運用</h3>
            <p>作った後に誰が更新し、何を見て改善するかを決めます。</p>
          </article>
        </div>
      </section>

      <CtaBand
        title="進め方から相談したい場合も対応できます。"
        text="何を作るべきか決まっていない場合は、診断と整理から始める前提で相談できます。"
      />
    </main>
  );
}
