---
id: INF-028
title: Core Web Vitalsの測定目標
type: info
status: extracted
created: 2026-05-17
updated: 2026-05-17
source_cards:
  - SRC-021-Core-Web-Vitals参照元
tags:
  - info
  - domain/performance
---

# INF-028 Core Web Vitalsの測定目標

## 目的

公開後の表示品質を測るための数値目標を残す。

## 出典

- [[sources/SRC-021-Core-Web-Vitals参照元|SRC-021 Core Web Vitals参照元]]

## 元ネタ

- web.dev Core Web Vitals本文。
- 保存証跡: `evidence/external-site-improvement-2026-05-17/web-vitals.html`

## 確認済み事実

- web.devは、LCP、INP、CLSをCore Web Vitalsの主要指標としている。
- 良好な体験の目安として、LCPは2.5秒以内、INPは200ミリ秒以下、CLSは0.1以下が示されている。
- 評価はモバイルとデスクトップを分け、75パーセンタイルで見る考え方が示されている。

## 私の解釈

- KLGサイトの改善では、画像やアニメーションを増やす場合も、LCPとCLSを悪化させない設計が必要である。

## 使用候補

- 公開後のLighthouse、PageSpeed確認。
- 画像サイズ設計。
- レイアウトシフト確認。

## 要確認 / 使わない運用

- ローカル確認だけで公開環境の実測値とは扱わない。
