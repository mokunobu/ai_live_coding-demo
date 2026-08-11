---
id: SRC-027
title: W3C Design Tokens仕様参照元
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

# SRC-027 W3C Design Tokens仕様参照元

## 目的

デザイントークンを、デザインツールとコードをつなぐ共通仕様として扱う根拠を残す。

## 元ネタ

- 種別: W3C Community Group文書。
- URL: https://www.w3.org/community/design-tokens/
- 取得元: W3C Design Tokens Community Group。
- 取得日時: 2026-05-18。

## 確認済み事実

- Design Tokens Community Groupは、デザインシステムのスタイル要素を大規模に共有する標準を目的としている。
- 2025年10月28日に、Design Tokens Format Module、Color Module、Resolver Moduleの2025.10 final reportsが掲載されている。
- 色、文字、余白などのデザイン判断を1つの真実の源として扱うことが説明されている。

## 私の解釈

- KLGの `DESIGN.md` とCSSは、同じトークン名で接続する必要がある。
- `--brand`, `--surface`, `--ink` などの役割名を先に決める。
- 余白や行長も役割名で扱うと、見た目調整のブレが減る。

## 再現手順

- 上記URLを開き、Final reportsと2025.10の説明を確認する。

## エビデンス

- URL: https://www.w3.org/community/design-tokens/

## 使用候補

- `DESIGN.md` のトークン定義。
- CSS custom propertiesの命名。
- KLG用CSS部品集。

## 要確認 / 使わない運用

- W3C Community Groupの仕様を、ブラウザ実装仕様と混同しない。
- KLGでは過剰な多ブランド対応をしない。
