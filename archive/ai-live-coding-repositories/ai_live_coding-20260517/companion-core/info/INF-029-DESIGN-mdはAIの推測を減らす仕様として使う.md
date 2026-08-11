---
id: INF-029
title: DESIGN.mdはAIの推測を減らす仕様として使う
type: info
status: extracted
created: 2026-05-18
updated: 2026-05-18
source_cards:
  - SRC-023-Google-DESIGN-md参照元
tags:
  - info
  - domain/ai-design
---

# INF-029 DESIGN.mdはAIの推測を減らす仕様として使う

## 目的

KLGの `DESIGN.md` を、AI向けの見た目メモから実装仕様へ強めるために残す。

## 出典

- [[../sources/SRC-023-Google-DESIGN-md参照元|SRC-023 Google DESIGN.md参照元]]

## 元ネタ

- Google Labsによる `DESIGN.md` の説明。

## 確認済み事実

- `DESIGN.md` は、デザインルールをプロジェクト間で共有する形式として説明されている。
- AIが意図を推測するのではなく、色の用途やWCAGルールに照らせることが説明されている。

## 私の解釈

- KLGの `DESIGN.md` には、色、余白、ページ構成だけでなく、部品ごとの採用条件と失敗条件が必要になる。

## 使用候補

- `DESIGN.md` の部品別ルール。
- AIデザイン依頼。

## 要確認 / 使わない運用

- `DESIGN.md` があるだけで良いデザインになるとは扱わない。
