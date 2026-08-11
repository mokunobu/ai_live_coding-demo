---
id: WRK-014
title: Karpathy系AIガードレール確認 2026-05-18
type: work
status: completed
created: 2026-05-18
updated: 2026-05-18
source_cards:
  - SRC-029-Karpathy系AIコーディングガードレール参照元
tags:
  - work
  - domain/agent-instructions
  - domain/ai-coding
---

# WRK-014 Karpathy系AIガードレール確認 2026-05-18

## 目的

ユーザーが提示したAIコーディングガードレール情報を、現行 `AGENTS.md` と比較し、置換が必要か判断する。

## 入力

- ユーザー提示情報。
- [[../sources/SRC-029-Karpathy系AIコーディングガードレール参照元|SRC-029]]
- 現行 [AGENTS.md](../../AGENTS.md)

## 確認済み事実

- 参照元リポジトリは実在する。
- 参照元は、Karpathy本人の公開プロジェクトではなく、Karpathyの観察に由来するガイドラインとして説明している。
- 参照元の中心は、4つのAIコーディング行動原則である。
- 現行 `AGENTS.md` は、4原則と重なるルールをすでに含む。

## 私の解釈

- 現行 `AGENTS.md` を置き換える必要はない。
- 4原則は、現行ルールの外部裏付けと短いチェックリストとして有用である。
- 改善するなら、AGENTS本文ではなく、情報Vault側にSRC/INF/KNWとして残すのがよい。

## 対応表

| 外部原則 | 現行運用での対応 | 判断 |
| --- | --- | --- |
| Think Before Coding | 迎合禁止、検証優先、元ネタ/事実/解釈/要確認の分離 | 対応済み |
| Simplicity First | 既存パターン優先、必要な範囲だけ実装、過剰抽象化を避ける | 対応済み |
| Surgical Changes | ユーザー変更を戻さない、関係ない変更をしない | 対応済み |
| Goal-Driven Execution | 実装、検証、結果報告まで継続する | 対応済み |

## 変更内容

- 外部参照をSRC化した。
- 4原則をINF化した。
- 既存 `AGENTS.md` を正本にし、外部原則で差分確認するKNWを作成した。
- AGENTS本文の置換は行っていない。

## 要確認 / 使わない運用

- 効果率の数値は、一次根拠が確認できるまで採用しない。
- star数を品質根拠として使わない。
- 外部テンプレートをそのままAGENTSへ貼らない。

## 検証

- 新規カードのtextlintを通す。
