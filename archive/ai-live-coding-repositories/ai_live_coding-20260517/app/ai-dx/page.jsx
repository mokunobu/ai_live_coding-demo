import { CtaBand, PageIntro, SectionHeading } from '../components';
import { aiDxTopics } from '../site-data';

export const metadata = {
  title: 'AI/DX支援 | 株式会社ナレッジグローツリー',
};

export default function AiDxPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="AI/DX支援"
        title="AIを入れる前に、任せる仕事と確認方法を決めます。"
        lead="AI導入はツール選定だけでは定着しません。業務、判断、データ、確認者、運用ルールを分け、現場で使える状態へ近づけます。"
      />

      <section className="section" aria-labelledby="ai-dx-facts-title">
        <SectionHeading eyebrow="現行HPから確認できる範囲" title="掲載済みの支援テーマ">
          <p>
            ここでは、現行サイトで確認できた事実と、公開前に確認すべき点を分けています。
            未確認の実績や成果は断定しません。
          </p>
        </SectionHeading>
        <div className="two-grid">
          {aiDxTopics.map((topic) => (
            <article className="detail-card" key={topic.title}>
              <h3>{topic.title}</h3>
              <ul className="check-list">
                {topic.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
              <p className="note">{topic.caution}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section muted" aria-labelledby="ai-dx-flow-title">
        <SectionHeading eyebrow="進め方" title="AI活用を、業務の流れへ接続します。">
          <p>
            導入後に使われない状態を避けるため、AIに任せる作業と人が確認する作業を先に分けます。
          </p>
        </SectionHeading>
        <ol className="timeline">
          {[
            ['対象業務を決める', '時間がかかる作業、判断が属人化している作業、確認が多い作業を洗い出します。'],
            ['任せる範囲を決める', 'AIへ任せる作業、人が確認する作業、使わない情報を分けます。'],
            ['検証手順を作る', '出力の確認観点、失敗例、再実行条件を整理します。'],
            ['運用へ残す', 'プロンプト、手順、ルール、研修資料として残します。'],
          ].map(([title, text], index) => (
            <li key={title}>
              <span className="step-number">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <CtaBand
        title="AI導入の相談を、業務の言葉から始めます。"
        text="ツール名が決まっていなくても、いま困っている作業、確認、判断から整理できます。"
      />
    </main>
  );
}
