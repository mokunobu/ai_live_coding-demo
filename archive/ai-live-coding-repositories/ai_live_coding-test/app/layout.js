import "./globals.css";
import { siteDescription, siteTitle, siteUrl } from "../src/content/event-content";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: siteTitle,
    locale: "ja_JP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "event",
};

export default function RootLayout({ children }) {
  return (
    <html className="dark" lang="ja">
      <head>
        <link href="/event.md" rel="alternate" title="イベント内容のMarkdown" type="text/markdown" />
        <link href="/llms.txt" rel="alternate" title="LLMs向け要約" type="text/plain" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;700;900&family=Plus+Jakarta+Sans:wght@300;400;600;800&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
