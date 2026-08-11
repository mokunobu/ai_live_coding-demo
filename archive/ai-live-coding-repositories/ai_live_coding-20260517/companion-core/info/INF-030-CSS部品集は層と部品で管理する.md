---
id: INF-030
title: CSS部品集は層と部品で管理する
type: info
status: extracted
created: 2026-05-18
updated: 2026-05-18
source_cards:
  - SRC-024-W3C-Design-System-CSS構成参照元
  - SRC-025-USWDS-Design-Tokens-Components参照元
  - SRC-027-W3C-Design-Tokens仕様参照元
tags:
  - info
  - domain/css
  - domain/design-system
---

# INF-030 CSS部品集は層と部品で管理する

## 目的

KLGサイトのCSSを、単なる見た目調整ではなく、層、トークン、部品、テンプレートとして扱うために残す。

## 出典

- [[../sources/SRC-024-W3C-Design-System-CSS構成参照元|SRC-024 W3C Design System CSS構成参照元]]
- [[../sources/SRC-025-USWDS-Design-Tokens-Components参照元|SRC-025 USWDS Design Tokens Components参照元]]
- [[../sources/SRC-027-W3C-Design-Tokens仕様参照元|SRC-027 W3C Design Tokens仕様参照元]]

## 確認済み事実

- W3C Design Systemは、CSSを設定、ベース、レイアウト、コンポーネント、テンプレート、ユーティリティの層で扱っている。
- USWDSは、色、余白、文字、measureをdesign tokensとして扱う。
- USWDSは、コンポーネントを共通UIニーズへの一貫した解決策として整理している。
- Design Tokens Community Groupは、色、文字、余白などのデザイン判断を共有する標準を目的としている。

## 私の解釈

- KLGのCSS部品集は、`tokens -> base -> layout -> components -> templates -> utilities` の順に整理する。
- 部品は、ヘッダー、ヒーロー、判断パネル、カード、事実表、工程表、フォーム、CTAに絞る。

## 使用候補

- `app/globals.css` の整理。
- `DESIGN.md` のCSS部品ルール。
- 実装レビュー。

## 要確認 / 使わない運用

- 外部デザインシステムの見た目をコピーしない。
- KLGの情報量と素材不足を前提に、必要最小の部品だけ採用する。
