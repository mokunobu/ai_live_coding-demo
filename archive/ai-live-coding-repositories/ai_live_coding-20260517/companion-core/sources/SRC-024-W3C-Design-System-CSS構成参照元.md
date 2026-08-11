---
id: SRC-024
title: W3C Design System CSS構成参照元
type: source
status: captured
created: 2026-05-18
updated: 2026-05-18
source_observed_at: 2026-05-18
evidence_captured_at: 2026-05-18
tags:
  - source
  - source/css
  - domain/design-system
---

# SRC-024 W3C Design System CSS構成参照元

## 目的

CSSを単一ファイルの見た目調整ではなく、設定、ベース、レイアウト、コンポーネント、テンプレート、ユーティリティに分ける根拠として残す。

## 元ネタ

- 種別: 公式デザインシステム文書。
- URL: https://design-system.w3.org/
- 取得元: W3C Design System。
- 取得日時: 2026-05-18。

## 確認済み事実

- W3C Design Systemは、CSSアーキテクチャを段階化して説明している。
- 構成には、settings、functions、mixins、base、layoutsが含まれる。
- core components、advanced components、templates、utilitiesも含まれる。
- 汎用的なスタイルを低い階層に置き、具体性が高いスタイルを後続階層に置くと説明している。

## 私の解釈

- KLGのCSSも、単一 `globals.css` で見た目を積むより、役割別の部品集として管理した方が修正しやすい。
- 小規模Nextサイトでは、物理ファイル分割までは必須ではない。ただし、設計上は層を分ける必要がある。

## 再現手順

- 上記URLを開き、CSS architectureの説明を確認する。

## エビデンス

- URL: https://design-system.w3.org/

## 使用候補

- KLG用CSS部品集。
- `DESIGN.md` のCSS構成ルール。
- `globals.css` の整理。

## 要確認 / 使わない運用

- W3CのSass構成を、そのままNextの小規模サイトへ移植しない。
- 役割分離の考え方だけをKLGへ適用する。
