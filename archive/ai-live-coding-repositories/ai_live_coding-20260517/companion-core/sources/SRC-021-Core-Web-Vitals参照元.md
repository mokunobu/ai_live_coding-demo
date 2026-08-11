---
id: SRC-021
title: Core Web Vitals参照元
type: source
status: captured
created: 2026-05-17
updated: 2026-05-17
source_observed_at: 2026-05-17 16:41:06 +0900
evidence_captured_at: 2026-05-17 16:41:06 +0900
tags:
  - source
  - domain/performance
---

# SRC-021 Core Web Vitals参照元

## 目的

会社HP改善時の表示速度、操作応答、視覚安定性の基準を残す。

## 元ネタ

- 種別: 外部Webページ
- URL: https://web.dev/articles/vitals
- 取得元: web.dev
- 取得日時: 2026-05-17 16:41:06 +0900

## 記録場所

- 保存ファイル: `evidence/external-site-improvement-2026-05-17/web-vitals.html`

## 確認済み事実

- Core Web Vitalsでは、LCP、INP、CLSが主要指標として示されている。
- 良好な体験の目安として、LCPは2.5秒以内、INPは200ミリ秒以下、CLSは0.1以下が示されている。
- 評価はモバイルとデスクトップを分け、75パーセンタイルで見る考え方が示されている。

## 私の解釈

- 静的サイトでも、重い画像やレイアウトシフトは印象を下げる原因になる。
- 速度と安定性も改善案に含める。

## 再現手順

- 保存HTMLから `Largest Contentful Paint`, `Interaction to Next Paint`, `Cumulative Layout Shift` を検索する。

## エビデンス

- `evidence/external-site-improvement-2026-05-17/web-vitals.html`

## 使用候補

- 画像方針。
- Cloudflare Pages公開後の測定。
- LighthouseやPageSpeedでの改善検証。

## 要確認 / 使わない運用

- ローカルビルド成功だけで、公開環境のCore Web Vitals達成とは判断しない。
