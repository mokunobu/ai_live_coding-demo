const speakers = [
  {
    id: "01",
    accent: "cyan",
    name: "奥信 将人",
    role: "AI STRATEGIST / FOUNDER",
    description:
      "数多くの企業のAI導入を支援。実戦に即した「使えるAI」の権威として知られ、本セミナーではビジネス実装の極意を伝授。",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAZ_SfM3GRkoyq2OPlpOT73tkON5wcoAgKcajUBMyeshhrVGrsQmgKA7_CSJjbIb5Uxrz1vdSRJuRTff_Tp2nBJuAxH3ETbCaWFxTkIrJ3-iSbyJvh2GmE5034iO56WJnFWFSnPNlm93eCBNE0ZrehmxCKEzjexhSvHTHVchPMxtSJfyXthYrTVUkuRUcPVkBrtrk-zvVUJX5fqXhSboUDAm_dxzjPQ01T6o-Zh8Ud4XT2xYdx-lteMSlltJ0AUk77zrnf4yddNCH8"
  },
  {
    id: "02",
    accent: "magenta",
    name: "大西 智持",
    role: "TECH EVANGELIST / DEVELOPER",
    description:
      "AI開発の最前線で活躍するトップエンジニア。次世代の技術トレンドと、AIに選ばれるエンジニア像を鋭く解説。",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBRzGA0b-Mcjw-2umHo8NvAplygSfy4Nm9MmoIB__QJCQN1OpEixxNTLY2S0Yjk8egiEQ9nzAo5-8RRBvbwrcBy6bw3Jo4eqnL6Lh6AnwWkIv1gx1e0hParh_sE-gbWxWfy_mR3Q8DqEtPZrQcvIW4kp0WGX6DcbfL7NRNvvW5Y14gab5gdRnjI2UyTK5zZO4DCUsB_ncIjS-ccc8acw5tfPQpLxSpkibFHW9JV8zm_wJhr9WWBEFLEh0ke4tlZmwZ29vIZxMJqlhw"
  }
];

const seminarCards = [
  {
    time: "14:00 - 15:30",
    title: "AI Survival Keynote",
    body:
      "なぜ今、AIを武器にする必要があるのか。生存戦略の全体像を提示。"
  },
  {
    time: "15:45 - 17:15",
    title: "Deep Dive Workshops",
    body:
      "初心者・プロ別に分かれた実践的なAI活用メソッドを公開。"
  }
];

export default function Home() {
  const liveSiteUrl = "https://ai-live-coding-demo.pages.dev/";

  return (
    <main className="page-shell">
      <header className="topbar">
        <div className="brand">SURVIVAL REVOLUTION 2026</div>
        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#speakers">Speakers</a>
          <a href="#schedule">Schedule</a>
          <a href="#venue">Venue</a>
        </nav>
        <a className="button button-primary small" href="#venue">
          Register Now
        </a>
      </header>

      <div className="floating-qr" aria-label="Live site QR code">
        <div className="floating-qr-label">Live Site</div>
        <img
          alt="QR code for ai-live-coding-demo.pages.dev"
          src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(liveSiteUrl)}`}
        />
        <a href={liveSiteUrl} target="_blank" rel="noreferrer">
          ai-live-coding-demo.pages.dev
        </a>
      </div>

      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-content">
          <div className="eyebrow">URGENT: 2026 AI SURVIVAL PROTOCOL</div>
          <p className="hero-meta">OSAKA / UMEDA 2026.04.05 SUN</p>
          <h1 className="hero-title">
            <span className="gradient-cyan">AIに書かせるか、</span>
            <br />
            <span className="gradient-magenta">AIに取って代わられるか。</span>
          </h1>
          <p className="hero-copy">
            生き残るための「武器」としてのAIを手に入れる。次世代の生存戦略を今、ここから始める。
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#schedule">
              Register Now
            </a>
            <a className="button button-secondary" href="#about">
              Learn More
            </a>
          </div>
        </div>
        <div className="scroll-indicator">
          <span>Scroll to survive</span>
          <div />
        </div>
      </section>

      <section className="section section-grid" id="about">
        <article className="panel panel-cyan">
          <div className="panel-icon">SCHOOL</div>
          <h2>For Beginners</h2>
          <h3>Understand the Basics</h3>
          <ul>
            <li>AIの基礎知識と最新トレンドの把握</li>
            <li>日常業務で即戦力となるプロンプト術</li>
            <li>非エンジニアのためのAI活用ロードマップ</li>
          </ul>
        </article>
        <article className="panel panel-magenta">
          <div className="panel-icon">TERMINAL</div>
          <h2>For Pros</h2>
          <h3>Master Advanced AI Development</h3>
          <ul>
            <li>大規模言語モデルの実装とチューニング</li>
            <li>自律型AIエージェントの構築手法</li>
            <li>2026年以降のAIエンジニア生存戦略</li>
          </ul>
        </article>
      </section>

      <section className="section section-speakers" id="speakers">
        <div className="section-heading">
          <h2>
            The <span>Masters</span>
          </h2>
          <p>Industry Leaders</p>
        </div>
        <div className="speaker-grid">
          {speakers.map((speaker) => (
            <article className="speaker-card" key={speaker.id}>
              <div className="speaker-image-wrap">
                <img alt={speaker.name} className="speaker-image" src={speaker.image} />
                <div className={`speaker-tag ${speaker.accent}`}>SPEAKER {speaker.id}</div>
              </div>
              <div className="speaker-body">
                <h3>{speaker.name}</h3>
                <p className={`speaker-role ${speaker.accent}`}>{speaker.role}</p>
                <p className="speaker-description">{speaker.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section schedule-section" id="schedule">
        <div className="background-word">Schedule</div>
        <div className="timeline-block cyan">
          <h2>
            PART 1: <span>SEMINAR SESSION</span>
          </h2>
          <p>AIの現在地と2026年への展望</p>
          <div className="schedule-grid">
            {seminarCards.map((card) => (
              <article className="schedule-card" key={card.title}>
                <div className="schedule-time">{card.time}</div>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="timeline-block magenta">
          <h2>
            PART 2: <span>NETWORKING PARTY</span>
          </h2>
          <p>共創の場: 未来のパートナーと出会う</p>
          <article className="schedule-card featured">
            <div className="schedule-time">17:30 - 19:30</div>
            <h3>Mix &amp; Mingle Session</h3>
            <p>
              登壇者を交えた懇親会。ここでしか聞けない裏話や、新たなビジネスチャンスが生まれるコミュニティ体験。
            </p>
          </article>
        </div>
      </section>

      <section className="section venue-section" id="venue">
        <div className="venue-copy">
          <h2>
            The <span>Venue</span>
          </h2>
          <div className="venue-list">
            <div>
              <h3>スクールノア KANDAI Me RISE 梅田校</h3>
              <p>〒530-0014 大阪府大阪市北区鶴野町1-5</p>
            </div>
            <div>
              <h3>2026.04.05 (SUN)</h3>
              <p>OPEN 13:30 | START 14:00</p>
            </div>
            <div className="qr-row">
              <img
                alt="QR code"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuARz85l4UF5L4cPsrE4HjShAeDFqsX2YrQkj4m4yIAK0ZeQF3gtza3ctQsGMv2oyG5vO83veId0JsbwCasEesaRWERJ9iHRMtLBshfrLM8047NNtDvuKMqfudBYshkAiBuq2iDDX_XOoELgEIi81xNKGZkBbWE7UL999w0DOtypVgPmNe5gK_R6iGcdD8uSlHMbovH_r3x1GJ8VQn7-TfkJPwZKmM1JUN7sH22IksogLbO5FET9rWXzan9ciNs_i0DRI9mixpPKN0g"
              />
              <p>Scan the QR code to lock in your survival spot.</p>
            </div>
          </div>
        </div>
        <div className="venue-map">
          <img
            alt="Map of Umeda Osaka area showing event location"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUuOAraVBof7kTseehecahILSuvpmvC5LjuqQZlXfCaaC_1D9QzBw4kXmxn_T6A4z1OGRmdMupwiz17Cn3GvMrX2dbk5V1yuXOdzHefurK-akvPzXG_pZ_Kxif-tQrxxIk6UxtuE7iLmLTTe9Dz2ppT-R1qFRhtiAmlHg-aAXdONwnSCVGHMQ3s10m-7Nuqku4NYHhoBmwixdnrl4ifMNMWbPL83X_JTl-B2ALzXRcxgGkxHzJq0zXgtt0n--l_-0x5f_jhb9GWLo"
          />
        </div>
      </section>

      <footer className="footer">
        <div className="footer-brand">SURVIVAL REVOLUTION</div>
        <div className="footer-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Contact</a>
        </div>
        <div className="footer-copy">© 2026 SURVIVAL REVOLUTION. ALL RIGHTS RESERVED.</div>
      </footer>
    </main>
  );
}
