import Link from 'next/link';
import { navItems } from './site-data';

export function Header() {
  return (
    <header className="site-header" aria-label="サイトヘッダー">
      <Link className="brand" href="/" aria-label="トップへ戻る">
        <span className="brand-mark" aria-hidden="true">
          KLG
        </span>
        <span>
          <span className="brand-name">株式会社ナレッジグローツリー</span>
          <span className="brand-sub">Knowledge Grow Tree</span>
        </span>
      </Link>
      <nav className="desktop-nav" aria-label="主要ナビゲーション">
        {navItems.map((item) => (
          <Link href={item.href} key={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
      <Link className="header-cta" href="/contact/">
        相談する
      </Link>
      <details className="mobile-menu">
        <summary aria-label="メニューを開く">
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </summary>
        <div className="mobile-menu-panel">
          {navItems.map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
      </details>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <p className="footer-brand">株式会社ナレッジグローツリー</p>
        <p>AI導入、研修、業務システムづくりで増えた知識を、現場で使える形へ整えます。</p>
      </div>
      <nav aria-label="フッターナビゲーション">
        {navItems.map((item) => (
          <Link href={item.href} key={item.href}>
            {item.label}
          </Link>
        ))}
        <Link href="/notices/">電子公告</Link>
      </nav>
    </footer>
  );
}

export function PageIntro({ eyebrow, title, lead, children }) {
  return (
    <section className="page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="lead">{lead}</p>
      {children}
    </section>
  );
}

export function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {children}
    </div>
  );
}

export function CtaBand({ title, text, primaryHref = '/contact/', primaryLabel = '相談内容を整理する' }) {
  return (
    <section className="cta-band" aria-labelledby="cta-title">
      <div>
        <p className="eyebrow">お問い合わせ</p>
        <h2 id="cta-title">{title}</h2>
        <p>{text}</p>
      </div>
      <Link className="button primary" href={primaryHref}>
        {primaryLabel}
      </Link>
    </section>
  );
}

export function FactTable({ facts }) {
  return (
    <dl className="fact-table">
      {facts.map((fact) => (
        <div key={fact.label}>
          <dt>{fact.label}</dt>
          <dd>
            <span>{fact.value}</span>
            {fact.status ? <strong>{fact.status}</strong> : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function ServiceCards({ services }) {
  return (
    <div className="service-grid">
      {services.map((service) => (
        <article className="service-card" key={service.slug} id={service.slug}>
          <div>
            <p className="card-kicker">支援領域</p>
            <h3>{service.title}</h3>
          </div>
          <dl>
            <div>
              <dt>対象課題</dt>
              <dd>{service.problem}</dd>
            </div>
            <div>
              <dt>支援内容</dt>
              <dd>{service.support}</dd>
            </div>
          </dl>
          <div>
            <p className="card-kicker">成果物の型</p>
            <ul className="tag-list">
              {service.outputs.map((output) => (
                <li key={output}>{output}</li>
              ))}
            </ul>
          </div>
          <Link className="text-link" href={service.href}>
            詳しく見る
          </Link>
        </article>
      ))}
    </div>
  );
}
