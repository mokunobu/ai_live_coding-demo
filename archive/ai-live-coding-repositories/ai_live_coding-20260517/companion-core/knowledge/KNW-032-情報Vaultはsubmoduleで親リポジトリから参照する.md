---
id: KNW-032
title: 情報Vaultはsubmoduleで親リポジトリから参照する
type: knowledge
status: active
created: 2026-05-18
updated: 2026-05-18
source_cards:
  - SRC-028-Git-submodule参照元
  - INF-032-Git-submoduleは本文commitと参照commitを分ける
tags:
  - knowledge
  - scope/global
  - domain/git
  - domain/knowledge-management
---

# KNW-032 情報Vaultはsubmoduleで親リポジトリから参照する

## 目的

案件ごとのリポジトリに情報Vaultを重複させず、別リポジトリから再利用できる運用にする。

## 核となる主張

情報Vaultは親リポジトリへ直接混ぜず、submoduleとして参照し、本文commitと参照commitを分ける。

## 適用範囲

- 使える場面: 複数案件で同じZettelkasten、MOC、判断カードを使う場合。
- 使える場面: Codexに情報Vaultを読ませながら、案件コードを編集する場合。
- 使わない場面: 1案件だけで完結する一時メモを置く場合。
- scope/global。

## 元ネタ

- [[../sources/SRC-028-Git-submodule参照元|SRC-028]]
- [[../info/INF-032-Git-submoduleは本文commitと参照commitを分ける|INF-032]]

## 確認済み事実

- Gitのsubmoduleは、親リポジトリ内に別リポジトリを置く仕組みである。
- 親リポジトリは、submoduleの参照commitを記録する。
- submodule側のファイル本文は、submodule側リポジトリにcommitする。

## 私の解釈

- `vault/` には出典、抽出情報、知識、作業記録、テンプレート、証跡を置く。
- 案件固有カードも、`scope/local` とprojectタグを付ければVault側で管理できる。
- 案件固有のコード、ビルド設定、公開物、成果物の正本は親リポジトリに残す。
- Skillにはカード本文を詰め込まず、読む入口、禁止事項、commit手順だけを書く方が安全である。
- Codexへの依頼では、submodule内commitと親リポジトリ側commitを明示する。

## 再現手順

1. 情報Vaultを別リポジトリとして用意する。
2. 親リポジトリへ `vault/` などの名前でsubmodule追加する。
3. 親リポジトリの `AGENTS.md` に、submoduleを読む入口を書く。
4. Vault内のMarkdownを変更したら、先にsubmodule内でcommitしてpushする。
5. 案件側で参照commitを固定したい場合だけ、親リポジトリ側でもcommitする。

## 判断基準

採用条件は次の通り。

- 同じカード運用を複数リポジトリで使う。
- 情報整理ルールと案件コードを分けたい。
- Vault更新履歴をコード変更履歴から分けたい。

不採用条件は次の通り。

- そのファイルがコード、ビルド設定、公開物、成果物の正本である。
- 外部共有できない顧客情報や証跡を含む。
- submodule更新を管理する運用者が決まっていない。

失敗条件は次の通り。

- scopeや出典を付けずに、汎用カードと案件固有カードを混ぜる。
- submodule内のMarkdownを親リポジトリだけで保存したと思い込む。
- 親リポジトリの参照commitを更新せず、案件側の再現性が崩れる。

## AIへの指示 / 作業への使い方

```text
vault/ は情報Vaultのsubmoduleです。
カード、出典、作業記録、テンプレートを追加または変更したら、まず vault/ 内でcommitしてpushしてください。
親リポジトリのsubmodule pointer更新は、案件側でその版を固定する場合だけ行ってください。
案件固有の情報カードは scope/local を付けて vault/ 側へ置いてください。
コード、ビルド設定、公開物、DESIGN.mdの正本は親リポジトリ側へ置いてください。
```

## レビュー質問

- そのカードは複数案件で再利用できるか。
- 案件固有の事実や証跡が混ざっていないか。
- submodule内commitと親リポジトリ側commitを分けているか。
- Skillへ入れる内容が、本文ではなく手順に限定されているか。

## 検証 / 完了条件

- 親リポジトリにsubmoduleの読み方が書かれている。
- 情報Vault側にカード運用ルールがある。
- Codexへ渡すcommit手順が明文化されている。

## 関連カード

- SRC: [[../sources/SRC-028-Git-submodule参照元|SRC-028]]
- INF: [[../info/INF-032-Git-submoduleは本文commitと参照commitを分ける|INF-032]]
- WRK: [[../work/WRK-013-情報Vaultsubmodule分離準備-2026-05-18|WRK-013]]
- supports: [[KNW-003-デザイン判断カード運用|KNW-003]]
- applies_to: 情報Vaultリポジトリ、親リポジトリのAGENTS.md、Codex Skill
