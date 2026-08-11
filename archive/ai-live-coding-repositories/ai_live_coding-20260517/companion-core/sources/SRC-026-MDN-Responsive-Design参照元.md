---
id: SRC-026
title: MDN Responsive Design参照元
type: source
status: captured
created: 2026-05-18
updated: 2026-05-18
source_observed_at: 2026-05-18
evidence_captured_at: 2026-05-18
tags:
  - source
  - source/css
  - domain/responsive
---

# SRC-026 MDN Responsive Design参照元

## 目的

レスポンシブを、画面幅対応だけでなく、レイアウト、コンテンツ、メディア、性能を含む設計として扱うために残す。

## 元ネタ

- 種別: 公式学習文書。
- URL: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design
- 取得元: MDN Web Docs。
- 取得日時: 2026-05-18。

## 確認済み事実

- MDNは、レスポンシブデザインを、異なる画面サイズや解像度でも使いやすく表示する設計として説明している。
- 画面幅だけでなく、レイアウト、コンテンツ、メディア、性能が対象に含まれる。
- 固定幅は、狭い画面のスクロールや広い画面の余白過多につながると説明している。
- fluid grid、fluid image、media queryがレスポンシブの基本として説明されている。

## 私の解釈

- KLGサイトのCSS部品は、PC用の見た目を縮めるだけでは足りない。
- 各部品に、狭い画面での列数、読順、行長、CTA幅、余白の縮め方を持たせる必要がある。

## 再現手順

- 上記URLを開き、responsive web designの概要と基本技術を確認する。

## エビデンス

- URL: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design

## 使用候補

- CSS部品のレスポンシブ仕様。
- `DESIGN.md` のレスポンシブルール。
- 公開前確認ゲート。

## 要確認 / 使わない運用

- 特定のブレークポイントをMDNから直接借りない。
- KLGの文字量と部品ごとに、崩れ始める幅で判断する。
