---
id: INF-033
title: Karpathy系4原則はAI作業失敗を短く抑える
type: info
status: captured
created: 2026-05-18
updated: 2026-05-18
source_cards:
  - SRC-029-Karpathy系AIコーディングガードレール参照元
tags:
  - info
  - domain/agent-instructions
  - domain/ai-coding
---

# INF-033 Karpathy系4原則はAI作業失敗を短く抑える

## 目的

外部のAIコーディング行動原則を、既存 `AGENTS.md` と比較できる形で整理する。

## 出典

- [[../sources/SRC-029-Karpathy系AIコーディングガードレール参照元|SRC-029 Karpathy系AIコーディングガードレール参照元]]

## 元ネタ

- `CLAUDE.md` は、Think Before Coding、Simplicity First、Surgical Changes、Goal-Driven Executionを中心にしている。
- READMEは、AIが暗黙の仮定、過剰設計、無関係な変更、弱い完了条件で失敗することを問題としている。

## 確認済み事実

- Think Before Codingは、仮定、曖昧さ、複数解釈、トレードオフを表に出す原則である。
- Simplicity Firstは、要求外の機能や単発用途の抽象化を避ける原則である。
- Surgical Changesは、必要な箇所だけを変更し、既存スタイルに合わせる原則である。
- Goal-Driven Executionは、成功条件と検証を定義して進める原則である。

## 私の解釈

- 4原則は、AI作業ルールを短いプロンプトとして渡す用途に向いている。
- 現行 `AGENTS.md` は、4原則の内容をすでに多く含む。
- 現行 `AGENTS.md` は、元ネタ分離、ユーザー変更を戻さない、外部調査、文書化まで含むため、この4原則より案件運用に近い。

## 使用候補

- `AGENTS.md` を短いチェックリストへ要約するとき。
- Codex Skillの発火後に読む短い行動指針。
- 新しいリポジトリへ最低限のAI作業ルールを入れるとき。

## 再現手順

1. `CLAUDE.md` の4原則を読む。
2. 現行 `AGENTS.md` の基本姿勢、編集制約、検証方針と照合する。
3. 重複、足りない点、過剰な点を分ける。

## エビデンス

- [[../sources/SRC-029-Karpathy系AIコーディングガードレール参照元|SRC-029]]

## 要確認 / 使わない運用

- 効果率の数値を検証済み事実として扱わない。
- 既存 `AGENTS.md` を短い外部テンプレートで上書きしない。
