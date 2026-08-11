---
id: SRC-020
title: WCAG 2.2参照元
type: source
status: captured
created: 2026-05-17
updated: 2026-05-17
source_observed_at: 2026-05-17 16:41:06 +0900
evidence_captured_at: 2026-05-17 16:41:06 +0900
tags:
  - source
  - domain/accessibility
---

# SRC-020 WCAG 2.2参照元

## 目的

会社HP改善時のアクセシビリティ確認軸を、公式仕様へ戻れる形で残す。

## 元ネタ

- 種別: 外部Web仕様
- URL: https://www.w3.org/TR/WCAG22/
- 取得元: W3C
- 取得日時: 2026-05-17 16:41:06 +0900

## 記録場所

- 保存ファイル: `evidence/external-site-improvement-2026-05-17/wcag22.html`

## 確認済み事実

- WCAG 2.2には、文字コントラスト、画像化されたテキスト、フォーカス表示、フォーカスの隠れ、ターゲットサイズ、ヘルプ位置、重複入力などの達成基準が含まれる。
- 文字と画像化された文字の最小コントラスト比は、原則として4.5:1が基準として示されている。
- フォーカス表示は、キーボード操作時の視認性に関わる達成基準として示されている。

## 私の解釈

- 静的な会社HPでも、色、CTA、メニュー、フォームの見た目はアクセシビリティ基準で確認する必要がある。

## 再現手順

- 保存HTMLから `Contrast (Minimum)`, `Focus Visible`, `Target Size` を検索する。

## エビデンス

- `evidence/external-site-improvement-2026-05-17/wcag22.html`

## 使用候補

- デザインレビュー。
- CSSトークン確認。
- フォームとCTAのレビュー。

## 要確認 / 使わない運用

- WCAG達成を宣言する場合は、今回の簡易確認だけでなく包括的な検証が必要。
