import { CtaBand, PageIntro, SectionHeading } from '../components';
import { noticeItems } from '../site-data';

export const metadata = {
  title: '電子公告 | 株式会社ナレッジグローツリー',
};

export default function NoticesPage() {
  return (
    <main id="main">
      <PageIntro
        eyebrow="電子公告"
        title="決算公告PDFの移行対象を分けて管理します。"
        lead="現行サイトで確認できる令和4年、令和3年、令和2年の決算書リンクを移行対象として扱います。PDF実ファイルと掲載形式は公開前に確認します。"
      />

      <section className="section" aria-labelledby="notice-list-title">
        <SectionHeading eyebrow="Notice list" title="移行対象">
          <p>PDFファイル、掲載期間、今後の年度追加方針は要確認です。</p>
        </SectionHeading>
        <div className="notice-list">
          {noticeItems.map((item) => (
            <article className="notice-row" key={item.label}>
              <h3>{item.label}</h3>
              <p>{item.status}</p>
            </article>
          ))}
        </div>
      </section>

      <CtaBand
        title="公告情報は、PDF確認後に公開状態へ進めます。"
        text="ファイル移行、掲載形式、更新方針を確認してから、公開ページとして整えます。"
      />
    </main>
  );
}
