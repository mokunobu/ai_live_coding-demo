---
id: SRC-025
title: USWDS Design Tokens Components参照元
type: source
status: captured
created: 2026-05-18
updated: 2026-05-18
source_observed_at: 2026-05-18
evidence_captured_at: 2026-05-18
tags:
  - source
  - source/design-tokens
  - domain/design-system
---

# SRC-025 USWDS Design Tokens Components参照元

## 目的

色、余白、文字、コンポーネントを、任意のCSS値ではなくトークンと部品で扱う根拠として残す。

## 元ネタ

- 種別: 公式デザインシステム文書。
- URL: https://designsystem.digital.gov/design-tokens/
- URL: https://designsystem.digital.gov/design-tokens/color/theme-tokens/
- URL: https://designsystem.digital.gov/components/overview/
- 取得元: U.S. Web Design System。
- 取得日時: 2026-05-18。

## 確認済み事実

- USWDSは、色、余白、タイポグラフィなどをdesign tokensとして扱う。
- line lengthのようなmeasureも、限定されたトークンとして扱っている。
- 公式コンポーネントでは、トークンベースの色を使うと説明している。
- コンポーネントは、共通UIニーズへの一貫した解決策として整理されている。

## 私の解釈

- KLGのCSSは、色や余白の自由入力を減らし、役割トークンを先に決める必要がある。
- 会社サイトに必要な部品は、ヘッダー、ヒーロー、カード、表、フォーム、CTA、プロセス、タグに絞る。

## 再現手順

- 上記URLを開き、design tokens、theme color tokens、components overviewを確認する。

## エビデンス

- https://designsystem.digital.gov/design-tokens/
- https://designsystem.digital.gov/design-tokens/color/theme-tokens/
- https://designsystem.digital.gov/components/overview/

## 使用候補

- KLG用CSS部品集。
- `DESIGN.md` のトークンルール。
- サービスカード、会社情報表、問い合わせフォームの設計。

## 要確認 / 使わない運用

- USWDSの政府サイト向け見た目を、そのままKLGへコピーしない。
- トークン運用と部品分解の考え方を使う。
