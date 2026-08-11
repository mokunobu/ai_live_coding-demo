---
id: SRC-029
title: Karpathy系AIコーディングガードレール参照元
type: source
status: captured
created: 2026-05-18
updated: 2026-05-18
source_observed_at: 2026-05-18
evidence_captured_at: 2026-05-18
tags:
  - source
  - source/ai-coding
  - domain/agent-instructions
---

# SRC-029 Karpathy系AIコーディングガードレール参照元

## 目的

AIコーディング作業の失敗を減らすための短い行動原則を、外部参照へ戻れる形で残す。

## 元ネタ

- 種別: GitHubリポジトリ。
- URL: https://github.com/multica-ai/andrej-karpathy-skills
- URL: https://raw.githubusercontent.com/forrestchang/andrej-karpathy-skills/main/CLAUDE.md
- 取得元: GitHub、raw.githubusercontent.com。
- 取得日時: 2026-05-18。

## 記録場所

- 原本: GitHubリポジトリとraw `CLAUDE.md`。
- 保存ファイル: なし。
- 証跡: 上記URL。

## 確認済み事実

- `forrestchang/andrej-karpathy-skills` は、確認時点で `multica-ai/andrej-karpathy-skills` へリダイレクトされる。
- GitHub画面では、確認時点で約135k starsと表示されている。
- READMEは、Karpathy本人の公開プロジェクトではなく、Karpathyの観察に由来するガイドラインとして説明している。
- リポジトリには `CLAUDE.md`、`CURSOR.md`、Claude plugin向け構成、skill向け構成が含まれる。
- `CLAUDE.md` は4つの行動原則を中心にしている。

## 私の解釈

- この参照元の価値は、既存ルールを置き換えることではなく、AI作業の失敗条件を短い原則へ圧縮している点にある。
- 数値効果や「Karpathy本人が公開した」という表現は、一次情報としては扱わない。
- 既存の `AGENTS.md` と比較するための外部裏付けとして使える。

## 再現手順

- GitHubリポジトリを開く。
- READMEとstar数を確認する。
- raw `CLAUDE.md` を開き、4原則を確認する。
- 作者、ライセンス、対応ファイルを確認する。

## エビデンス

- https://github.com/multica-ai/andrej-karpathy-skills
- https://raw.githubusercontent.com/forrestchang/andrej-karpathy-skills/main/CLAUDE.md

## 使用候補

- `AGENTS.md` のAI作業ルール見直し。
- Codex Skillの短いチェックリスト。
- AIコーディングレビューの判断カード。

## 要確認 / 使わない運用

- star数は変動するため、数値を固定的な品質根拠にしない。
- 「Karpathy本人が公開した」と断定しない。
- 効果率の数値は、一次根拠が確認できるまで採用しない。
