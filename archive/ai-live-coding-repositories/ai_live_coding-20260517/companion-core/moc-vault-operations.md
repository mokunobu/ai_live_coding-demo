---
title: 情報Vault分離・運用 MOC
type: moc
created: 2026-05-19
updated: 2026-05-19
tags:
  - graph/exclude
  - system/moc
  - domain/vault
---

# 情報Vault分離・運用 MOC

情報Vaultを親リポジトリから分離し、submoduleとして扱う作業の入口。

## 情報Vaultをsubmodule分離する

- [[sources/SRC-028-Git-submodule参照元|SRC-028 Git submodule参照元]]
- [[info/INF-032-Git-submoduleは本文commitと参照commitを分ける|INF-032 Git submoduleは本文commitと参照commitを分ける]]
- [[knowledge/KNW-032-情報Vaultはsubmoduleで親リポジトリから参照する|KNW-032 情報Vaultはsubmoduleで親リポジトリから参照する]]
- [[work/WRK-013-情報Vaultsubmodule分離準備-2026-05-18|WRK-013 情報Vault submodule分離準備 2026-05-18]]
- [[work/WRK-015-情報Vault分離実行計画-2026-05-18|WRK-015 情報Vault分離実行計画 2026-05-18]]
- [[work/WRK-017-Vault分離前の整理監査-2026-05-19|WRK-017 Vault分離前の整理監査 2026-05-19]]
- [[work/WRK-020-companion-core-vault命名判断-2026-05-20|WRK-020 companion-core-vault命名判断 2026-05-20]]
- [[knowledge/KNW-036-公開kit名と自分用Vault名は役割で分ける|KNW-036 公開kit名と自分用Vault名は役割で分ける]]

## 思い出すWIS

- [[knowledge/WIS-001-WIS運用は候補ログから想起入口までを一単位にする|WIS-001 WIS運用は候補ログから想起入口までを一単位にする]]

## Vault内の基本入口

- [[00-index|Project Information Vault]]
- [[card-system|カード管理ルール]]
- [[card-template|カードテンプレート]]
- [[source-index|Source Index]]
- [[info-index|Info Index]]
- [[knowledge-index|Knowledge Index]]
- [[work-index|Work Index]]
- [[use-moc|Use MOC]]

## 使い方

- 情報Vaultと案件固有の実装ファイルを分ける。
- submodule内のMarkdown本文は、submodule側でcommitする。
- 親リポジトリ側では、参照commitを固定したい場合だけpointerをcommitする。
- `companion-core/` を `docs/` の置き換えとして扱い、`companion-core/docs/` の二重構造にしない。
- 実体移動前に `WRK-015` の実行前チェックを通す。
- Skillには、カード本文ではなく読み方とcommit手順だけを書く。

## 使わない運用

- 親リポジトリに汎用ナレッジ本文を残し続けない。
- submodule内の本文commitと親repoのpointer commitを混同しない。
- `companion-core/docs/` の二重構造を作らない。
