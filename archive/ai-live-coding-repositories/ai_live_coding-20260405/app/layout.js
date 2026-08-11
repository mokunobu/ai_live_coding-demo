import "./globals.css";

export const metadata = {
  title: "THE NEON PROTOCOL | AI Seminar 2026",
  description:
    "AI時代に置いていかれないための視点を整理し、学び直しと実務の次の一歩を掴むためのイベントLP。"
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
