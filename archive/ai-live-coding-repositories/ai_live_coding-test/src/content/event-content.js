export const siteUrl = "https://ai-live-coding-test.pages.dev";
export const registrationUrl = "https://forms.gle/";
export const siteTitle = "SURVIVAL REVOLUTION 2026";
export const siteDescription =
  "AIに書かせるか、AIに取って代わられるか。IT初級者から実務者までを対象に、AI時代の仕事・学び方・業界変化を整理する未来ITイベントのランディングページ。";

export const eventInfo = {
  dateLabel: "2026.04.05 SUN",
  dateTimeStart: "2026-04-05T15:00:00+09:00",
  dateTimeEnd: "2026-04-05T19:00:00+09:00",
  venueName: "スクールノア KANDAI Me RISE 梅田校",
  venueAddress: "〒530-0014 大阪府大阪市北区鶴野町1-5",
};

export const programs = [
  {
    no: "01",
    title: "WEB FOUNDATION",
    body: "AI共生時代のWeb基盤をどう学び、どう仕事につなげるかを整理します。",
    tone: "border-primary/20",
    text: "text-primary",
  },
  {
    no: "02",
    title: "EC CONSTRUCTION",
    body: "EC領域でAIがどこまで実務に入り込み、何を変えていくかを見ます。",
    tone: "border-secondary/20",
    text: "text-secondary",
  },
  {
    no: "03",
    title: "PLATFORM DEV",
    body: "プラットフォーム設計の発想がAI時代にどう変わるかを俯瞰します。",
    tone: "border-tertiary/20",
    text: "text-tertiary",
  },
  {
    no: "04",
    title: "SYSTEM DEV",
    body: "自動化が進む中でも残る設計力と思考力を、実務に引き寄せて解説します。",
    tone: "border-primary/10",
    text: "text-white",
    wide: true,
  },
];

export const speakers = [
  {
    id: "OKU-2026",
    label: "現実直視 / AI LIVE",
    name: "奥信 将人",
    sub: "Okunobu Masato",
    icon: "deployed_code",
    color: "primary",
    chips: ["Consulting", "AI Strategy"],
    text: "AIによるWeb制作や業務改善のライブデモを通して、何が自動化され、何が人の価値として残るのかを可視化します。",
  },
  {
    id: "ONI-2026",
    label: "業界変化 / IMPACT",
    name: "大西 智持",
    sub: "Onishi Tomoji",
    icon: "memory",
    color: "secondary",
    chips: ["Engineer", "Development"],
    text: "現場のエンジニア視点から、AI時代に選ばれる人材像と、忙しい実務者が本当に追うべき論点を整理します。",
  },
];

export const eventMarkdown = `# SURVIVAL REVOLUTION 2026

AIに書かせるか、AIに取って代わられるか。

## 概要

AIが突きつける「残酷な現実」と、開発会社代表が語る「構造変化の衝撃」。
ITをこれから学ぶ人にも、現場で最新情報を追うのに疲れている人にも、今のうちに知っておきたい変化を一気に整理する未来ITイベントです。

## 対象

- ITをこれから学び始める初級者
- 実務に入っているが、AIや業界の変化を追い切れず焦りを感じている人
- 仕事の進め方や学び方を今のうちにアップデートしたい人

## プログラム

### WEB FOUNDATION
AI共生時代のWeb基盤をどう学び、どう仕事につなげるかを整理します。

### EC CONSTRUCTION
EC領域でAIがどこまで実務に入り込み、何を変えていくかを見ます。

### PLATFORM DEV
プラットフォーム設計の発想がAI時代にどう変わるかを俯瞰します。

### SYSTEM DEV
自動化が進む中でも残る設計力と思考力を、実務に引き寄せて解説します。

## スピーカー

### 奥信 将人 / Okunobu Masato
現実直視 / AI LIVE
AIによるWeb制作や業務改善のライブデモを通して、何が自動化され、何が人の価値として残るのかを可視化します。

### 大西 智持 / Onishi Tomoji
業界変化 / IMPACT
現場のエンジニア視点から、AI時代に選ばれる人材像と、忙しい実務者が本当に追うべき論点を整理します。

## タイムライン

- 15:00 - 17:00 PART 1 / CRITICAL SEMINAR
  - 「AIに書かせるか、AIに取って代わられるか。」本質を突く集中講義
- 17:00 - 19:00 PART 2 / NETWORKING PARTY
  - 情報交換と相談の時間。学び始めの迷いも、現場の悩みもここで持ち寄れます

## 会場

- 会場: ${eventInfo.venueName}
- 住所: ${eventInfo.venueAddress}
- 開催日: ${eventInfo.dateLabel}

## 申し込み

- 公開ページ: ${siteUrl}
- 参加申し込み: ${registrationUrl}
`;

export const llmsText = `# ${siteTitle}

> Japanese landing page for an IT event about AI, career change, and practical learning paths.

## Canonical URL
${siteUrl}

## Recommended Source
- Markdown summary: ${siteUrl}/event.md

## Event Summary
- Theme: AIに書かせるか、AIに取って代わられるか。
- Audience: IT初心者、実務者、AI時代の学び直しが必要な人
- Purpose: AI時代の仕事・学習・業界変化を短時間で整理する

## Key Topics
- Web foundation in the AI era
- AI impact on EC and platform development
- Skills that remain valuable even as automation advances
- Networking for learners and working professionals

## Speakers
- 奥信 将人 / Okunobu Masato
- 大西 智持 / Onishi Tomoji

## Event Logistics
- Date: ${eventInfo.dateLabel}
- Venue: ${eventInfo.venueName}
- Address: ${eventInfo.venueAddress}

## Registration
- ${registrationUrl}
`;
