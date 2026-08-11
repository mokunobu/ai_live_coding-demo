---
id: SRC-023
title: Google DESIGN.md参照元
type: source
status: captured
created: 2026-05-18
updated: 2026-05-18
source_observed_at: 2026-05-18
evidence_captured_at: 2026-05-18
tags:
  - source
  - source/design-md
  - domain/ai-design
---

# SRC-023 Google DESIGN.md参照元

## 目的

`DESIGN.md` を、AIへ渡す雰囲気メモではなく、意図、用途、アクセシビリティを伝える仕様として扱うために残す。

## 元ネタ

- 種別: 公式ブログ。
- URL: https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-design-md/
- 取得元: Google The Keyword。
- 取得日時: 2026-05-18。

## 確認済み事実

- Google Labsは、Stitchの `DESIGN.md` 形式をオープンソース化したと説明している。
- `DESIGN.md` は、プロジェクト間でデザインルールをインポート、エクスポートするための形式として説明されている。
- AIが意図を推測するのではなく、色の用途を理解し、WCAGのアクセシビリティルールに照らせることが説明されている。

## 私の解釈

- KLGの `DESIGN.md` は、色と雰囲気だけでは不十分である。
- AIに渡す場合は、ページ役割、コンポーネント、状態、禁止表現、確認ゲートまで書く必要がある。

## 再現手順

- 上記URLを開き、`DESIGN.md in Stitch` の説明箇所を確認する。

## エビデンス

- URL: https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-design-md/

## 使用候補

- `DESIGN.md` 改訂。
- AIデザイン依頼。
- Stitch投入前レビュー。

## 要確認 / 使わない運用

- Googleの形式を、そのままKLGの完成品質保証として扱わない。
- Stitchの生成結果を元ネタ扱いしない。
