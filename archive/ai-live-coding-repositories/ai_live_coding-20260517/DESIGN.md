---
name: KLG Company Site
description: B2B company website design system for Knowledge Grow Tree.
colors:
  primary: "#1D4F3A"
  secondary: "#2F6B4F"
  accent: "#B7822A"
  background: "#F7F7F2"
  surface: "#FFFFFF"
  surface-muted: "#ECEDE6"
  text-primary: "#18211D"
  text-muted: "#5B655F"
  border: "#D5D8CD"
  error: "#B42318"
typography:
  h1:
    fontFamily: "Noto Sans JP"
    fontSize: "3rem"
    fontWeight: 700
    lineHeight: 1.15
  h2:
    fontFamily: "Noto Sans JP"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.25
  body-md:
    fontFamily: "Noto Sans JP"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: "Noto Sans JP"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  sm: "4px"
  md: "8px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  xxl: "64px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  button-primary-hover:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  card-service:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    padding: "{spacing.lg}"
  input-default:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.sm}"
    padding: "{spacing.md}"
  input-focus:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.sm}"
    padding: "{spacing.md}"
  input-error:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.error}"
    rounded: "{rounded.sm}"
    padding: "{spacing.md}"
  page-background:
    backgroundColor: "{colors.background}"
    textColor: "{colors.text-primary}"
  section-muted:
    backgroundColor: "{colors.surface-muted}"
    textColor: "{colors.text-primary}"
  text-caption:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-muted}"
  focus-indicator:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.text-primary}"
  divider:
    backgroundColor: "{colors.border}"
    textColor: "{colors.text-primary}"
---

# KLG Company Site Design System

## 目的

KLGの会社HPを、実務的なB2B企業サイトとして設計する。
信頼でき、読みやすく、相談判断に使える画面を優先する。
汎用的なAIサービスLPには寄せない。

KLGの社名思想は、知識が育ち、業務で使える成果になること。
この比喩は装飾ではなく、情報構造として使う。

## 色

- `background` はページ全体の背景に使う。
- `surface` はフォーム、反復カード、小さなパネルに使う。
- `primary` と `secondary` はブランドと行動の色に使う。
- `accent` は注目、フォーカス、構造の強調に限定する。
- `error` はエラーや破壊的な状態だけに使う。
- 本文とUI状態は、WCAG AA相当のコントラストを目標にする。
- 緑だけの印象にしない。中立色で画面を支える。

## 文字

- 日本語の読みやすさを優先する。
- 日本語ビジネス文書に合うサンセリフを使う。
- H1とH2は強くする。ただし大きくしすぎない。
- 本文はスマートフォンでも読めるサイズを保つ。
- 重要な文章はHTMLテキストで置く。
- 意味の中心を大きな英語スローガンに任せない。

## レイアウト

- 初回表示で会社名、支援領域、次の行動を見せる。
- トップの下に、次のセクションの気配を残す。
- セクションは全幅に置き、内側だけを制約する。
- カードの中にカードを入れない。
- 関連情報は近づけ、別テーマは十分に離す。
- 日本語の行長を短く保つ。

## ページ構成

このサイトは、1枚LPではなく小規模な企業サイトとして実装する。

- `/` はトップページである。価値、相談入口、支援概要を要約する。
- `/services/` は支援内容ページである。課題、支援内容、成果物を分ける。
- `/ai-dx/` はAI/DX支援ページである。確認済み事実と要確認を分ける。
- `/process/` は進め方ページである。診断から確認までを説明する。
- `/company/` は会社情報ページである。確認状態つきで事実を出す。
- `/notices/` は電子公告ページである。PDFの移行状態を管理する。
- `/contact/` は問い合わせページである。送信機能の公開条件も示す。

トップページは要約に留める。
会社情報、公告、サービス詳細、問い合わせ状態を1ページに押し込まない。

## 視覚方針

- 子供っぽい木、果実、葉、自然モチーフを主役にしない。
- 木の比喩を使う場合は、情報構造として使う。
- 根は知識基盤、幹は支援プロセス、枝は支援領域を表す。
- 成果や果実は、確認済み成果物として扱える場合だけ使う。
- 装飾アートより、判断パネル、事実表、工程表、成果物例を優先する。
- 写真、ロゴ、事例が未確認なら作らない。
- 未確認素材の代わりに、成果物の型と確認状態を明示する。
- 初回表示は、実務的なB2B相談入口として見せる。

## 形

- ボタンとカードは `rounded.md` 以下にする。
- 入力欄は `rounded.sm` を使う。
- ピル形状は、タグや分割コントロール以外では避ける。
- カードは反復項目、フォーム、小さなUI群に限定する。

## CSS部品集

CSSは次の層で扱う。

| 層 | 役割 | KLGでの対象 |
| --- | --- | --- |
| tokens | 値の基準 | 色、文字、余白、幅、線、角丸 |
| base | HTMLの基本 | body、リンク、見出し、フォーム要素 |
| layout | 情報の並び | section、grid、split、stack、cluster |
| components | 反復部品 | header、hero、card、table、timeline、form、CTA |
| templates | ページ固有 | top hero、page intro、contact layout |
| utilities | 補助 | narrow、muted、visually-hidden |

CSS値を部品内で直接増やさない。
新しい色、余白、幅は、先にtokensへ追加する。
反復する見た目はcomponentsへ移す。
ページ固有CSSはtemplatesへ限定する。

## コンポーネント

### ヘッダー

- 主要ナビは支援内容、AI/DX支援、進め方、会社情報、問い合わせである。
- 主要CTAは相談または問い合わせである。
- モバイルでは明確なメニュー状態を持たせる。

### ヒーロー

- 先に日本語の実内容を見せる。
- 誰を支援し、何を支援する会社かを説明する。
- ビジュアルは装飾ではなく、判断材料として使う。

### 判断パネル

- ヒーロー横のパネルは、相談前の判断材料に使う。
- 支援範囲、成果物例、進め方、未確認情報を見せる。
- 訪問者が読み進める理由を作る。

### サービスカード

- サービスカードは反復する支援領域だけに使う。
- 各カードには、サービス名、対象課題、支援内容を入れる。
- 成果物の型と次の導線も入れる。

### 会社情報表

- 会社情報は、ラベル、値、確認状態の表で出す。
- 不明情報や矛盾情報は `要確認` と表示する。
- 未確認情報を補完して公開しない。

### 電子公告リスト

- 電子公告は会社情報から分ける。
- PDFリンクは対象ファイルを確認してから出す。
- 掲載状態や移行状態を明示する。

### 問い合わせフォーム

フォームには次の状態を用意する。

- 通常状態。
- ホバー状態。
- フォーカス状態。
- 送信中状態。
- エラー状態。
- 完了状態。
- 無効状態。

エラーは色だけで示さない。
必ずテキストで理由を出す。

## 採用する表現

- 静かで、実務的で、信頼できるB2B画面にする。
- 編集された紙面のような構造と精密な余白を使う。
- 工程表、事実表、成果物例で情報を読みやすくする。
- 緑はブランドと行動の目印にする。
- 金色は小さな強調だけに使う。

## 避ける表現

- 青紫グラデーションを主役にしない。
- 発光するAI球体、脳、回路、宇宙背景を使わない。
- ガラス風カードや抽象的な塊を使わない。
- すべてのセクションを角丸カードにしない。
- 顧客ロゴ、実績数値、受賞歴を作らない。
- 木や葉の装飾は、理解を助ける場合だけ使う。

## 適用範囲

- 共通ルールは、余白、階層、文字、コントラスト、状態である。
- 領域ルールは、B2B、AI/DX、研修、企業サイト構造である。
- KLG固有ルールは、知識と木の比喩を情報構造に使うことである。

## レスポンシブ

- モバイルでは、情報のまとまりを維持する。
- ヒーローコピー、CTA、次セクションの入口を見せる。
- カードは小さい画面で1列にする。
- 長い日本語見出しは自然に折り返す。
- ナビはキーボードとタッチで操作できるようにする。

## 動き

- 動きは控えめで機能的にする。
- フォーカス、ホバー、開閉、工程の理解だけに使う。
- サービス理解を妨げる装飾アニメーションは使わない。

## アクセシビリティ

- 本文とUI状態はWCAG AA相当を目標にする。
- フォーカス状態を見えるようにする。
- 色だけで意味を伝えない。
- 見出し階層を正しく使う。
- 意味のある画像には代替テキストを入れる。
- フォームラベルは常に表示する。

## AI作業指示

AIや実装エージェントは、作業前にこのファイルを読む。
関連するKLGの判断カードも確認する。

作業時は次を守る。

1. 元ネタ、確認済み事実、解釈、要確認を分ける。
2. トップ、支援内容、AI/DX、進め方、会社情報を分ける。
3. 公告と問い合わせもページとして分ける。
4. 装飾的な木のビジュアルを主役にしない。
5. どのルールを反映したか、報告時に説明する。

## レビュー項目

- 初回表示で会社名、支援内容、次の行動が分かること。
- 1枚LPではなく、複数ページの企業サイトになっていること。
- サービス詳細、会社情報、公告、問い合わせが分かれていること。
- サービスカードに対象課題、支援内容、成果物の型があること。
- 未確認情報が、確認済み事実として扱われていないこと。
- 子供っぽい木、汎用AI表現、装飾自然モチーフが主役でないこと。
- モバイルで読順が崩れず、重要な行動が隠れないこと。
- 色、余白、角丸、文字がトークンに基づくこと。
- フォーカス、エラー、送信中、完了、無効状態が考慮されること。
- すべての主張が、確認済みのKLG事実に基づくこと。
