import QRCode from "qrcode";

import DiscardHeroText from "./components/discard-hero-text";
import MarkdownCopyButton from "./components/markdown-copy-button";
import {
  eventInfo,
  eventMarkdown,
  programs,
  registrationUrl,
  siteTitle,
  siteUrl,
  speakers,
} from "../src/content/event-content";

const eventJsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: siteTitle,
  description:
    "AIに書かせるか、AIに取って代わられるか。AI時代の仕事・学び方・業界変化を短時間で整理する未来ITイベント。",
  startDate: eventInfo.dateTimeStart,
  endDate: eventInfo.dateTimeEnd,
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  inLanguage: "ja-JP",
  url: siteUrl,
  location: {
    "@type": "Place",
    name: eventInfo.venueName,
    address: {
      "@type": "PostalAddress",
      streetAddress: eventInfo.venueAddress,
      addressCountry: "JP",
    },
  },
  organizer: {
    "@type": "Organization",
    name: "SURVIVAL REVOLUTION 2026",
    url: siteUrl,
  },
};

export default async function HomePage() {
  const publicSiteQr = await QRCode.toDataURL(siteUrl, {
    margin: 1,
    width: 160,
    color: {
      dark: "#00ffff",
      light: "#00000000",
    },
  });

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(eventJsonLd),
        }}
        type="application/ld+json"
      />

      <aside
        aria-label="サイドナビゲーション"
        className="fixed left-0 top-0 z-40 hidden h-screen w-64 flex-col border-r border-outline-variant/15 bg-surface px-0 lg:flex"
      >
        <div className="p-8">
          <div className="mb-1 flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center bg-primary-container text-on-primary-container">
              <span aria-hidden="true" className="material-symbols-outlined text-xl">
                terminal
              </span>
            </div>
            <span className="font-headline text-lg font-bold tracking-widest text-primary-container">
              生存革命
            </span>
          </div>
          <p className="font-headline text-[10px] tracking-[0.3em] text-outline">
            {eventInfo.dateLabel}
          </p>
        </div>
        <nav aria-label="ページ内移動" className="flex-1 space-y-2 px-4">
          <a
            className="flex items-center gap-4 bg-surface-variant px-4 py-3 font-headline text-sm tracking-widest text-primary-container"
            href="#top"
          >
            <span aria-hidden="true" className="material-symbols-outlined">
              terminal
            </span>
            <span>ホーム</span>
          </a>
          <a
            className="flex items-center gap-4 px-4 py-3 font-headline text-sm tracking-widest text-outline transition hover:bg-surface-container-low hover:text-primary"
            href="#program"
          >
            <span aria-hidden="true" className="material-symbols-outlined">
              event_note
            </span>
            <span>プログラム</span>
          </a>
          <a
            className="flex items-center gap-4 px-4 py-3 font-headline text-sm tracking-widest text-outline transition hover:bg-surface-container-low hover:text-primary"
            href="#speakers"
          >
            <span aria-hidden="true" className="material-symbols-outlined">
              memory
            </span>
            <span>スピーカー</span>
          </a>
          <a
            className="flex items-center gap-4 px-4 py-3 font-headline text-sm tracking-widest text-outline transition hover:bg-surface-container-low hover:text-secondary"
            href="#register"
          >
            <span aria-hidden="true" className="material-symbols-outlined">
              key
            </span>
            <span>参加登録</span>
          </a>
        </nav>
      </aside>

      <main className="bg-grid min-h-screen bg-background text-on-background lg:ml-64">
        <header className="sticky top-0 z-30 bg-background/75 backdrop-blur-xl">
          <div className="mx-auto flex max-w-[1920px] items-center justify-between gap-4 px-6 py-4 md:px-10">
            <p className="font-headline text-2xl font-black uppercase tracking-tighter text-primary-container drop-shadow-[0_0_8px_rgba(0,255,255,0.8)]">
              SURVIVAL REVOLUTION 2026
            </p>
            <nav aria-label="ヘッダーナビゲーション" className="flex items-center gap-4 md:gap-8">
              <div className="hidden items-center gap-8 md:flex">
                <a className="font-headline text-sm uppercase tracking-tighter text-secondary" href="#top">
                  ミッション
                </a>
                <a
                  className="font-headline text-sm uppercase tracking-tighter text-on-surface-variant transition hover:text-primary"
                  href="#program"
                >
                  日程
                </a>
                <a
                  className="font-headline text-sm uppercase tracking-tighter text-on-surface-variant transition hover:text-primary"
                  href="#venue"
                >
                  会場
                </a>
                <a
                  className="font-headline text-sm uppercase tracking-tighter text-on-surface-variant transition hover:text-primary"
                  href="#speakers"
                >
                  スピーカー
                </a>
              </div>
            </nav>
          </div>
        </header>

        <a
          aria-label="公開ページのQRコードからサイトを開く"
          className="group fixed bottom-5 left-5 z-40 flex items-center gap-4 bg-surface-container-low/92 p-3 shadow-[0_0_28px_rgba(0,255,255,0.14),inset_0_0_0_1px_rgba(0,255,255,0.2)] backdrop-blur-xl transition hover:bg-surface-container-high/95 md:bottom-8 md:left-8 md:p-4"
          href={siteUrl}
          rel="noreferrer"
          target="_blank"
        >
          <img
            alt="公開URLのQRコード"
            className="h-24 w-24 flex-shrink-0 bg-black p-1.5 md:h-28 md:w-28"
            src={publicSiteQr}
          />
          <div className="min-w-0">
            <div className="font-headline text-[10px] uppercase tracking-[0.3em] text-primary md:text-xs">
              Scan Site
            </div>
            <div className="mt-1 text-sm font-semibold leading-5 text-on-surface md:text-base">
              このLPを共有
            </div>
            <div className="mt-1 max-w-[9rem] text-[11px] leading-4 text-on-surface-variant transition group-hover:text-primary-container md:max-w-[11rem]">
              {siteUrl}
            </div>
          </div>
        </a>

        <section
          aria-labelledby="hero-title"
          className="relative overflow-hidden px-6 py-20 md:px-10 md:py-24"
          id="top"
        >
          <div aria-hidden="true" className="absolute inset-0 opacity-20">
            <div className="absolute left-[-10%] top-12 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute right-[-5%] top-24 h-72 w-72 rounded-full bg-secondary/20 blur-3xl" />
            <div className="absolute bottom-0 left-1/2 h-52 w-[40rem] -translate-x-1/2 bg-gradient-to-r from-transparent via-tertiary/20 to-transparent blur-2xl" />
          </div>
          <div className="relative mx-auto max-w-6xl text-center">
            <p className="mb-8 inline-block bg-secondary-container px-4 py-1 font-headline text-xs font-bold tracking-[0.5em] text-on-secondary-container">
              URGENT ADVISORY // {eventInfo.dateLabel}
            </p>
            <p className="mb-5 font-headline text-lg font-bold tracking-tight text-white md:text-2xl">
              AIに書かせるか、
            </p>
            <h1
              className="glitch-text mx-auto mb-10 max-w-5xl font-headline text-5xl font-black tracking-tighter md:text-8xl"
              id="hero-title"
            >
              <DiscardHeroText />
            </h1>
            <p className="mx-auto mb-10 max-w-3xl text-base leading-8 text-on-surface-variant md:text-lg">
              AIが突きつける
              <strong className="font-bold text-white">「残酷な現実」</strong>
              と、開発会社代表が語る
              <strong className="font-bold text-secondary">「構造変化の衝撃」</strong>
              。ITをこれから学ぶ人にも、現場で最新情報を追うのに疲れている人にも、
              今のうちに知っておきたい変化を一気に整理するイベントです。
            </p>
            <div className="mx-auto grid max-w-3xl grid-cols-1 gap-4 md:grid-cols-2">
              <article className="bg-surface-container-high p-6 text-left shadow-[inset_4px_0_0_0_#00ffff]">
                <h2 className="mb-2 font-headline text-[10px] uppercase tracking-widest text-primary">
                  セミナー
                </h2>
                <p className="text-lg font-bold">AI時代の仕事と学び方を集中理解</p>
              </article>
              <article className="bg-surface-container-high p-6 text-left shadow-[inset_4px_0_0_0_#ff51fa]">
                <h2 className="mb-2 font-headline text-[10px] uppercase tracking-widest text-secondary">
                  ネットワーキング
                </h2>
                <p className="text-lg font-bold">相談・交流・次の一歩の言語化</p>
              </article>
            </div>
            <div className="mx-auto mt-8 flex max-w-3xl flex-col gap-3 bg-surface-container-low/80 p-4 text-left md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-headline text-[10px] uppercase tracking-[0.3em] text-primary">
                  AI / LLM Friendly
                </p>
                <p className="mt-1 text-sm leading-6 text-on-surface-variant">
                  AI検索やLLMで参照しやすいように、ページ内容のMarkdown版を用意しています。
                </p>
              </div>
              <div className="flex flex-col gap-3 md:flex-row">
                <a
                  className="w-full bg-surface-container px-4 py-3 text-left text-sm font-semibold text-on-surface transition hover:bg-surface-container-high md:w-auto"
                  href="/event.md"
                >
                  <span className="block font-headline text-[10px] uppercase tracking-[0.28em] text-primary">
                    File
                  </span>
                  <span className="mt-1 block">event.md を開く</span>
                </a>
                <MarkdownCopyButton markdown={eventMarkdown} />
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="program-title"
          className="bg-surface-container-lowest px-6 py-20 md:px-10"
          id="program"
        >
          <div className="mx-auto max-w-[1440px]">
            <header className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <h2 className="font-headline text-4xl font-black uppercase tracking-tighter md:text-5xl" id="program-title">
                Mission <span className="text-secondary">Directives</span>
              </h2>
              <p className="font-headline text-sm tracking-widest text-outline">
                PROTOCOL VERSION 1.0.42
              </p>
            </header>
            <div className="grid grid-cols-1 gap-2 md:grid-cols-3">
              {programs.map((program) => (
                <article
                  className={[
                    "bg-surface-container-high p-8",
                    program.wide
                      ? "md:col-span-3 flex flex-col gap-8 md:flex-row md:items-center"
                      : "border-t",
                    program.tone,
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  key={program.no}
                >
                  {program.wide ? (
                    <>
                      <div className="flex-1">
                        <p className={`mb-4 block font-headline text-4xl font-black ${program.text}`}>
                          {program.no}
                        </p>
                        <h3 className="mb-4 text-3xl font-bold">{program.title}</h3>
                        <p className="max-w-xl text-on-surface-variant">{program.body}</p>
                      </div>
                      <div className="flex h-32 w-full items-center justify-center overflow-hidden border border-primary/20 bg-primary/10 md:w-64">
                        <p className="animate-pulse font-headline text-xs text-primary">
                          SYSTEM STATUS: OPTIMIZING...
                        </p>
                      </div>
                    </>
                  ) : (
                    <>
                      <p className={`mb-4 block font-headline text-4xl font-black ${program.text}`}>
                        {program.no}
                      </p>
                      <h3 className="mb-2 text-2xl font-bold">{program.title}</h3>
                      <p className="text-sm leading-relaxed text-on-surface-variant">{program.body}</p>
                    </>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="speakers-title"
          className="bg-background px-6 py-24 md:px-10"
          id="speakers"
        >
          <div className="mx-auto max-w-[1440px]">
            <header className="mb-16 text-center">
              <h2 className="mb-4 font-headline text-5xl font-black tracking-tighter md:text-7xl" id="speakers-title">
                KEYNOTE <span className="text-primary">ARCHITECTS</span>
              </h2>
              <div aria-hidden="true" className="mx-auto h-1 w-24 bg-secondary" />
            </header>
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
              {speakers.map((speaker) => {
                const accent =
                  speaker.color === "primary" ? "border-primary text-primary" : "border-secondary text-secondary";
                return (
                  <article
                    className={`group relative border-b-4 bg-surface-container-low p-8 transition hover:bg-surface-container-high ${accent}`}
                    key={speaker.id}
                  >
                    <div className="flex flex-col items-start gap-8 md:flex-row">
                      <div className={`relative h-32 w-32 flex-shrink-0 ${speaker.color === "primary" ? "bg-primary/20" : "bg-secondary/20"}`}>
                        <div className="absolute inset-0 flex items-center justify-center opacity-60">
                          <span
                            aria-hidden="true"
                            className={`material-symbols-outlined text-5xl ${speaker.color === "primary" ? "text-primary" : "text-secondary"}`}
                          >
                            {speaker.icon}
                          </span>
                        </div>
                        <p
                          className={`absolute right-0 top-0 p-1 text-[8px] font-bold text-white ${speaker.color === "primary" ? "bg-primary" : "bg-secondary"}`}
                        >
                          {speaker.id}
                        </p>
                      </div>
                      <div className="flex-1">
                        <p
                          className={`mb-3 font-headline text-xs uppercase tracking-[0.25em] ${speaker.color === "primary" ? "text-primary" : "text-secondary"}`}
                        >
                          {speaker.label}
                        </p>
                        <h3 className="mb-2 font-headline text-3xl font-black uppercase tracking-tight">
                          {speaker.name}
                        </h3>
                        <p
                          className={`mb-4 text-sm ${speaker.color === "primary" ? "text-primary" : "text-secondary"}`}
                        >
                          {speaker.sub}
                        </p>
                        <p className="mb-6 text-sm leading-relaxed text-on-surface-variant">{speaker.text}</p>
                        <ul className="flex flex-wrap gap-2" aria-label={`${speaker.name}のキーワード`}>
                          {speaker.chips.map((chip) => (
                            <li
                              className={`bg-surface-variant px-3 py-1 font-headline text-[10px] uppercase ${speaker.color === "primary" ? "text-primary" : "text-secondary"}`}
                              key={chip}
                            >
                              {chip}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section aria-labelledby="timeline-title" className="bg-surface-container-lowest px-6 py-20 md:px-10">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-16 text-center font-headline text-4xl font-black tracking-tighter" id="timeline-title">
              EVENT <span className="text-primary">TIMELINE</span>
            </h2>
            <ol className="space-y-4">
              <li className="grid grid-cols-1 gap-6 bg-surface-container-high p-6 shadow-[inset_-4px_0_0_0_#00ffff] md:grid-cols-[140px_1fr]">
                <time className="font-headline text-2xl font-black text-primary" dateTime="2026-04-05T15:00:00+09:00">
                  15:00 - 17:00
                </time>
                <div>
                  <p className="mb-1 font-headline text-xs tracking-widest text-primary">PART 1</p>
                  <h3 className="text-xl font-bold">CRITICAL SEMINAR</h3>
                  <p className="text-sm text-on-surface-variant">
                    「AIに書かせるか、AIに取って代わられるか。」本質を突く集中講義。
                  </p>
                </div>
              </li>
              <li className="grid grid-cols-1 gap-6 bg-surface-container-high p-6 shadow-[inset_-4px_0_0_0_#ff51fa] md:grid-cols-[140px_1fr]">
                <time className="font-headline text-2xl font-black text-secondary" dateTime="2026-04-05T17:00:00+09:00">
                  17:00 - 19:00
                </time>
                <div>
                  <p className="mb-1 font-headline text-xs tracking-widest text-secondary">PART 2</p>
                  <h3 className="text-xl font-bold">NETWORKING PARTY</h3>
                  <p className="text-sm text-on-surface-variant">
                    情報交換と相談の時間。学び始めの迷いも、現場の悩みもここで持ち寄れます。
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        <section
          aria-labelledby="venue-title"
          className="bg-background px-6 py-24 md:px-10"
          id="venue"
        >
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center">
            <article>
              <h2 className="mb-8 font-headline text-5xl font-black tracking-tighter" id="venue-title">
                COMMAND <span className="text-primary">CENTER</span>
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="mb-2 text-lg font-bold text-secondary">VENUE</h3>
                  <p className="mb-1 text-2xl font-black">{eventInfo.venueName}</p>
                  <address className="not-italic text-on-surface-variant">{eventInfo.venueAddress}</address>
                </div>
                <div className="pt-4">
                  <div className="flex h-64 items-center justify-center overflow-hidden border border-outline-variant/30 bg-surface-container">
                    <div className="text-center">
                      <span aria-hidden="true" className="material-symbols-outlined mb-3 block text-6xl text-primary">
                        location_on
                      </span>
                      <p className="font-headline text-xs tracking-[0.3em] text-outline">
                        ACCESS NODE / OSAKA UMEDA
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            <section className="relative bg-surface-container-highest p-12" id="register" aria-labelledby="register-title">
              <div className="absolute left-0 top-0 h-2 w-2 bg-primary" />
              <div className="absolute right-0 top-0 h-2 w-2 bg-primary" />
              <div className="absolute bottom-0 left-0 h-2 w-2 bg-primary" />
              <div className="absolute bottom-0 right-0 h-2 w-2 bg-primary" />
              <h2
                className="mb-8 text-center font-headline text-3xl font-black uppercase tracking-tighter"
                id="register-title"
              >
                Join the <span className="text-primary">Resistance</span>
              </h2>
              <p className="mb-8 leading-8 text-on-surface-variant">
                変化が速すぎて置いていかれそうだと感じているなら、その感覚は間違っていません。
                だからこそ、次の時代に必要な視点をここでつかみ、自分の未来を自分で選びに来てください。
              </p>
              <a
                className="block w-full bg-primary-container py-5 text-center text-xl font-black tracking-tighter text-on-primary-container shadow-[0_0_20px_rgba(0,255,255,0.3)] transition hover:bg-secondary hover:text-white"
                href={registrationUrl}
              >
                イベントに参加する
              </a>
              <p className="mt-8 text-center text-[10px] leading-loose text-outline">
                迷っている今こそ、動くべきタイミングです。未来に選ばれる側へ進むなら、ここから参加してください。
              </p>
            </section>
          </div>
        </section>

        <footer className="border-t border-outline-variant/10 bg-surface-container-lowest px-8 py-10 md:px-12">
          <div className="mx-auto flex max-w-[1920px] flex-col items-center justify-between gap-6 md:flex-row">
            <p className="font-headline text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              © 2026 SURVIVAL REVOLUTION. ALL RIGHTS RESERVED.
            </p>
            <nav aria-label="フッターナビゲーション" className="flex flex-wrap justify-center gap-8">
              <a className="font-headline text-xs uppercase tracking-[0.2em] text-outline transition hover:text-primary" href="#">
                プライバシーポリシー
              </a>
              <a className="font-headline text-xs uppercase tracking-[0.2em] text-outline transition hover:text-primary" href="#">
                利用規約
              </a>
              <a className="font-headline text-xs uppercase tracking-[0.2em] text-outline transition hover:text-primary" href="#">
                お問い合わせ
              </a>
            </nav>
          </div>
        </footer>
      </main>
    </>
  );
}
