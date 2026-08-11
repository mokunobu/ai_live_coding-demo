import Link from 'next/link';
import { CtaBand, FactTable, PageIntro, SectionHeading } from '../components';
import { companyFacts } from '../site-data';

export const metadata = {
  title: '会社情報 | 株式会社ナレッジグローツリー',
};

export default function CompanyPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="会社情報"
        title="信頼確認に必要な会社情報を、確認状態つきで掲載します。"
        lead="会社情報は装飾ではなく、相談前の信頼確認タスクです。確認済みの情報と、公開前に正本確認が必要な情報を分けます。"
      />

      <section className="section" aria-labelledby="profile-title">
        <SectionHeading eyebrow="Profile" title="会社概要">
          <p>現行サイトと取得済み情報から確認できた会社情報です。</p>
        </SectionHeading>
        <FactTable facts={companyFacts} />
      </section>

      <section className="section muted" aria-labelledby="trust-title">
        <SectionHeading eyebrow="Trust" title="追加で確認すると信頼材料になる情報">
          <p>
            実績や写真を無断で作らず、公開可能な事実だけを増やします。
            掲載可否が決まるまで、要確認として扱います。
          </p>
        </SectionHeading>
        <div className="three-grid">
          <article className="plain-item">
            <span className="item-marker" aria-hidden="true" />
            <h3>所在地の正本</h3>
            <p>現行情報に表記揺れがあるため、公開前に正式表記を確認します。</p>
          </article>
          <article className="plain-item">
            <span className="item-marker" aria-hidden="true" />
            <h3>代表者・支援風景</h3>
            <p>実在感を補う素材として有効ですが、掲載許可と素材品質が必要です。</p>
          </article>
          <article className="plain-item">
            <span className="item-marker" aria-hidden="true" />
            <h3>実績・成果物例</h3>
            <p>顧客名や成果数値が出せない場合は、匿名事例や成果物の型で補います。</p>
          </article>
        </div>
      </section>

      <section className="section" aria-labelledby="notice-title">
        <SectionHeading eyebrow="Public notice" title="電子公告">
          <p>決算書リンクは、移行対象として別ページに分けます。</p>
        </SectionHeading>
        <Link className="button secondary" href="/notices/">
          電子公告を見る
        </Link>
      </section>

      <CtaBand
        title="会社情報を確認したうえで相談できます。"
        text="掲載前に確認が必要な項目は、確認済みとして扱わず、明示して進めます。"
      />
    </main>
  );
}
