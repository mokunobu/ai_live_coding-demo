---
id: SRC-028
title: Git submodule参照元
type: source
status: captured
created: 2026-05-18
updated: 2026-05-18
source_observed_at: 2026-05-18
evidence_captured_at: 2026-05-18
tags:
  - source
  - source/git
  - domain/knowledge-management
---

# SRC-028 Git submodule参照元

## 目的

情報Vaultを別リポジトリへ分け、親リポジトリからsubmoduleとして参照する運用の根拠を残す。

## 元ネタ

- 種別: Git公式ドキュメント。
- URL: https://git-scm.com/docs/gitsubmodules
- URL: https://git-scm.com/docs/git-submodule.html
- 取得元: Git公式ドキュメント。
- 取得日時: 2026-05-18。

## 確認済み事実

- submoduleは、別のGitリポジトリを親リポジトリの作業ツリー内に置く仕組みである。
- 親リポジトリは、submoduleの中身そのものではなく、参照するcommit位置を記録する。
- submoduleには独自の履歴がある。
- clone後にsubmoduleの中身を取得するには、初期化と更新が必要である。

## 私の解釈

- `vault/` をsubmoduleにする場合、Markdown本文のcommit先はVault側リポジトリである。
- 親リポジトリ側のcommitは、どのVault commitを使うかを固定したい場合に使う。
- Codexに依頼する場合は、本文commitと親側の参照commitを分けて指示する。

## 再現手順

- Git公式の `gitsubmodules` と `git-submodule` を開く。
- submoduleの定義、履歴、初期化、更新、親リポジトリ側の記録を確認する。

## エビデンス

- https://git-scm.com/docs/gitsubmodules
- https://git-scm.com/docs/git-submodule.html

## 使用候補

- 情報Vaultを別リポジトリに分ける運用。
- Codexへのsubmodule作業指示。
- 親リポジトリとVaultリポジトリのcommit分離。

## 要確認 / 使わない運用

- 実際に使うsubmoduleパスは、親リポジトリごとに決める。
- `vault/` がdetached HEADの場合は、作業branchを確認してから編集する。
