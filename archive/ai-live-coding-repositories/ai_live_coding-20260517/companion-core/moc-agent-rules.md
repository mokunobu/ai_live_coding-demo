---
title: AI作業ルール点検 MOC
type: moc
created: 2026-05-19
updated: 2026-05-19
tags:
  - graph/exclude
  - system/moc
  - domain/agent-rules
---

# AI作業ルール点検 MOC

AGENTS.md、外部ガードレール、Skill化候補を点検する入口。

## AI作業ルールを外部原則で点検する

- [[sources/SRC-029-Karpathy系AIコーディングガードレール参照元|SRC-029 Karpathy系AIコーディングガードレール参照元]]
- [[info/INF-033-Karpathy系4原則はAI作業失敗を短く抑える|INF-033 Karpathy系4原則はAI作業失敗を短く抑える]]
- [[knowledge/KNW-033-AI作業ルールは既存AGENTSを正本にし外部原則で差分確認する|KNW-033 AI作業ルールは既存AGENTSを正本にし外部原則で差分確認する]]
- [[work/WRK-014-Karpathy系AIガードレール確認-2026-05-18|WRK-014 Karpathy系AIガードレール確認 2026-05-18]]

## 使い方

- 現行 `AGENTS.md` を正本にする。
- 外部原則は、置換ではなく差分確認に使う。
- 効果率やstar数を品質根拠にしない。
- 必要なら短いチェックリストとしてSkillへ入れる。
- Skillにはカード本文を詰め込まず、読む入口と禁止事項だけを書く。

## 使わない運用

- 外部原則をそのまま現行ルールへ上書きしない。
- AI要約やSNS投稿を元ネタ扱いしない。
- 効果率やstar数を再現性の根拠にしない。
