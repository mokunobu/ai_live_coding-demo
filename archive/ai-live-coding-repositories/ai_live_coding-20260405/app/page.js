import Image from "next/image";
import QRCode from "qrcode";

export const dynamic = "force-static";

const publishedUrl = "https://ai-live-coding-20260405.pages.dev";

const navItems = [
  { href: "#protocol", label: "PROTOCOL" },
  { href: "#timeline", label: "TIMELINE" },
  { href: "#grid", label: "GRID" },
  { href: "#access", label: "ACCESS" }
];

const modules = [
  {
    id: "01",
    icon: "◎",
    title: "AI COGNITION & EXECUTION",
    body:
      "AIを単なる生成ツールとしてではなく、ビジネスエンジンの核心として組み込むための戦略的プロトコルを公開。",
    codeA: "# LOAD_MODULE: STRATEGY_A1",
    codeB: "// 60 minutes session duration"
  },
  {
    id: "02",
    icon: "⌘",
    title: "NEURAL NETWORKING PARTY",
    body:
      "業界の先駆者たちとのダイレクト・リンク。非公開情報の交換と、次世代プロジェクトのための共創ネットワークの構築。",
    codeA: "# LOAD_MODULE: NETWORK_B2",
    codeB: "// Unlimited networking sync"
  }
];

const schedule = [
  {
    time: "14:00",
    title: "AI Seminar: The New Frontier",
    detail: "Main Auditorium // Module Alpha",
    icon: "▶"
  },
  {
    time: "16:00",
    title: "Neural Networking Party",
    detail: "Lounge Area // Data Sync",
    icon: "◉"
  }
];

export default async function Page() {
  const qrMarkup = await QRCode.toString(publishedUrl, {
    type: "svg",
    width: 320,
    margin: 1,
    color: {
      dark: "#030303",
      light: "#ffffff"
    }
  });

  return (
    <main className="page">
      <aside className="floating-qr" aria-label="公開サイトQRコード">
        <div
          className="qr-code-frame"
          dangerouslySetInnerHTML={{ __html: qrMarkup }}
        />
        <div className="qr-copy">
          <p className="qr-label">LIVE URL</p>
          <strong>SCAN TO OPEN</strong>
          <a href={publishedUrl} target="_blank" rel="noreferrer">
            {publishedUrl}
          </a>
        </div>
      </aside>

      <header className="top-nav">
        <div className="nav-brand">THE NEON PROTOCOL</div>
        <nav className="nav-links" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.label}
              className={item.label === "PROTOCOL" ? "active" : undefined}
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a className="register-button" href="#register">
          REGISTER
        </a>
      </header>

      <section className="hero-section circuit-bg" id="protocol">
        <div className="hero-overlay" />
        <div className="hero-inner">
          <div className="system-broadcast">SYSTEM BROADCAST // 2026.04.05</div>
          <h1 className="hero-title">
            AIに書かせるか、
            <br />
            AIに取って代わられるか。
          </h1>
          <div className="hero-meta-row">
            <div className="hero-meta-item hero-meta-pink">
              <div>
                <p>Location</p>
                <strong>KANDAI Me RISE UMEDA</strong>
              </div>
            </div>
            <div className="hero-meta-item hero-meta-yellow">
              <div>
                <p>Time-Sync</p>
                <strong>14:00 - 18:00 JST</strong>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-vertical-copy">ネオンプロトコル</div>
      </section>

      <section className="reality-section" id="grid">
        <div className="section-narrow split-grid">
          <div className="reality-copy">
            <h2 className="section-tag">
              <span className="tag-dot" />
              THE CRUEL REALITY
            </h2>
            <h3 className="section-headline">残酷な現実。</h3>
            <p>
              2026年、AIは単なるツールから「決定者」へと進化した。我々の産業、創造性、そして雇用。すべての領域が再定義されている。
            </p>
            <p>
              このセミナーは、AIを使いこなす側になるための最後の「アップグレード」だ。取り残されるか、あるいはシステムを支配するか。選択の余地はない。
            </p>
          </div>

          <div className="status-visual">
            <div className="status-image">
              <Image
                src="/images/network-core.jpg"
                alt="抽象的なデジタルネットワークのビジュアル"
                fill
                priority
                sizes="(max-width: 900px) 100vw, 34vw"
              />
            </div>
            <div className="status-banner">STATUS: CRITICAL</div>
          </div>
        </div>
      </section>

      <section className="modules-section">
        <div className="section-wide">
          <div className="section-center">
            <h2 className="modules-title">PROTOCOL MODULES</h2>
            <div className="modules-rule" />
          </div>

          <div className="modules-grid">
            {modules.map((module) => (
              <article className="module-card" key={module.id}>
                <div className="module-corner" />
                <div className="module-header">
                  <span className="module-number">{module.id}</span>
                  <span className="module-icon" aria-hidden="true">
                    {module.icon}
                  </span>
                </div>
                <h3>{module.title}</h3>
                <p>{module.body}</p>
                <div className="module-code">
                  <span>{module.codeA}</span>
                  <span>{module.codeB}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="timeline-section" id="timeline">
        <div className="section-narrow">
          <div className="timeline-list">
            {schedule.map((item) => (
              <div className="timeline-row" key={item.time}>
                <div className="timeline-time">{item.time}</div>
                <div className="timeline-copy">
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
                <div className="timeline-icon" aria-hidden="true">
                  {item.icon}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="access-section" id="access">
        <div className="section-wide access-grid">
          <div className="access-image-shell">
            <div className="access-image">
              <Image
                src="/images/umeda-architecture.jpg"
                alt="都市建築の抽象的なビジュアル"
                fill
                sizes="(max-width: 900px) 100vw, 48vw"
              />
            </div>
          </div>

          <div className="access-copy">
            <h2 className="section-tag plain-tag">ACCESS PROTOCOL</h2>
            <h3 className="section-headline">KANDAI Me RISE Umeda</h3>
            <p>
              大阪府大阪市北区鶴野町1-5
              <br />
              JR大阪駅、阪急梅田駅から徒歩圏内の最新型インテリジェント・ビル。
            </p>
            <div className="access-link-row">
              <span className="location-box" aria-hidden="true">
                ＋
              </span>
              <a href={publishedUrl} target="_blank" rel="noreferrer">
                Open Navigation Map
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section" id="register">
        <div className="cta-glow" />
        <div className="section-cta">
          <h2>
            未来を書き換える準備は
            <br />
            できているか？
          </h2>
          <a
            className="cta-button"
            href={publishedUrl}
            target="_blank"
            rel="noreferrer"
          >
            EVENT REGISTRATION
          </a>
          <div className="cta-note">LIMITED SLOTS // ACCESS LEVEL: ALPHA</div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-brand">THE NEON PROTOCOL</div>
        <div className="footer-links">
          <a href="#protocol">ENCRYPTED_LOG</a>
          <a href="#timeline">SYSTEM_STATUS</a>
          <a href="#access">PRIVACY_CORE</a>
        </div>
        <div className="footer-copy">
          © 2024 NEON PROTOCOL IT SEMINAR // ALL RIGHTS RESERVED
        </div>
      </footer>
    </main>
  );
}
