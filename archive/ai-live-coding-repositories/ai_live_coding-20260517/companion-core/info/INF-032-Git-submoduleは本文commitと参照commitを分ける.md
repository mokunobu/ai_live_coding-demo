---
id: INF-032
title: Git submoduleは本文commitと参照commitを分ける
type: info
status: captured
created: 2026-05-18
updated: 2026-05-18
source_cards:
  - SRC-028-Git-submodule参照元
tags:
  - info
  - domain/git
  - domain/knowledge-management
---

# INF-032 Git submoduleは本文commitと参照commitを分ける

## 目的

submodule内で追加したMarkdownを、どちらのリポジトリへcommitするかを明確にする。

## 出典

- [[../sources/SRC-028-Git-submodule参照元|SRC-028 Git submodule参照元]]

## 元ネタ

- Git公式ドキュメントでは、submoduleは親リポジトリ内に置かれた別リポジトリとして説明されている。
- 親リポジトリは、submoduleの特定commitを参照する。

## 確認済み事実

- `vault/` がsubmoduleの場合、`vault/` 内のMarkdown本文はVaultリポジトリのファイルである。
- `vault/` 内の変更は、`vault/` に移動してcommitする。
- 親リポジトリ側では、submoduleが指すcommit位置をcommitできる。

## 私の解釈

- Vault本文の保存と、案件側の参照位置の固定は別作業である。
- 親リポジトリのpointer commitは、案件が使うVault版を固定したい場合に行う。
- Vaultだけを更新する場合、親リポジトリ側のcommitは不要である。

## 使用候補

- Codexへsubmodule内ノート追加を依頼するとき。
- Obsidian専用リポジトリを複数案件から参照するとき。
- 親リポジトリの `git status` に `vault (new commits)` が出たとき。

## 再現手順

1. 親リポジトリから `vault/` へ移動する。
2. `git status` と `git branch` で、submodule側の状態を確認する。
3. Markdownを追加または更新する。
4. `vault/` 内でcommitしてpushする。
5. 親リポジトリへ戻り、pointerをcommitするか判断する。

## エビデンス

- [[../sources/SRC-028-Git-submodule参照元|SRC-028]]

## 要確認 / 使わない運用

- detached HEADのまま作業しない。
- 親リポジトリのcommitだけで、Markdown本文が保存されたと誤解しない。
