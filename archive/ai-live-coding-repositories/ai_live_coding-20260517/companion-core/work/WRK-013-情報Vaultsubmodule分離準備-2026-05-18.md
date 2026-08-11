---
id: WRK-013
title: 情報Vault submodule分離準備 2026-05-18
type: work
status: active
created: 2026-05-18
updated: 2026-05-19
source_cards:
  - SRC-028-Git-submodule参照元
tags:
  - work
  - domain/knowledge-management
  - domain/git
---

# WRK-013 情報Vault submodule分離準備 2026-05-18

## 目的

このリポジトリ内の情報Vault運用を、後で汎用Vaultリポジトリへ分離できる状態にする。

## 入力

- ユーザー方針: ナレッジだけでなく、出典、抽出情報、知識、作業記録を扱うVaultを別リポジトリに分ける。
- ユーザー指摘: `knowledge` や `obsidian-vault` では対象が狭い。情報管理全体を表す名前に寄せる。
- ユーザー方針: 追加したMarkdownは、submoduleの中でcommitする。
- ユーザー方針: まず実データを持つ `working-knowledge` を作る。将来、安定した仕組みだけを公開kitとして抽出する。
- ユーザー意図: 二層分離の考え方は参考にするが、DIKW、Zettelkasten、MOCを無視したテンプレートrepoにはしない。
- [[../sources/SRC-028-Git-submodule参照元|SRC-028 Git submodule参照元]]
- 現行の [AGENTS.md](../../AGENTS.md)
- 現行の [[../card-system|card-system]]

## 確認済み事実

- 現時点の親リポジトリには、Vault用の `.gitmodules` はない。
- `docs/card-system.md` は、Zettelkasten、MOC、SRC/INF/KNW/WRKの汎用ルールを含む。
- `docs/use-moc.md` には、KLG会社HP刷新やStitch利用の案件固有入口が含まれる。
- Git submoduleでは、Markdown本文のcommit先と親側の参照commitが分かれる。

## 私の解釈

- まず、現在の `docs/` を実知識repo `working-knowledge` として分離する。
- `working-knowledge` は雑多なメモ置き場ではなく、SRC / INF / KNW / WRK / MOCの関係を保つ実Vaultにする。
- 将来、`working-knowledge` の実運用から安定した仕組みだけを公開kitへ抽出する。
- 公開kitは、DIKW / Zettelkasten / MOCを実行するための仕組みであり、単なるフォルダテンプレートにはしない。

## 分離境界

情報Vault側へ移す候補は次の通り。

- 移行元 `docs/card-system.md` は、移行先 `vault/card-system.md` にする。
- 移行元 `docs/card-template.md` は、移行先 `vault/card-template.md` にする。
- 移行元 `docs/00-index.md` は、移行先 `vault/00-index.md` にする。
- 移行元 `docs/*-index.md` は、移行先 `vault/*-index.md` にする。
- 移行元 `docs/moc-*.md` は、移行先 `vault/moc-*.md` にする。
- 移行元 `docs/sources/` は、移行先 `vault/sources/` にする。
- 移行元 `docs/info/` は、移行先 `vault/info/` にする。
- 移行元 `docs/knowledge/` は、移行先 `vault/knowledge/` にする。
- 移行元 `docs/work/` は、移行先 `vault/work/` にする。
- 移行元 `docs/files/` は、移行先 `vault/files/` にする。
- 移行元 `docs/evidence/` は、移行先 `vault/evidence/` にする。
- 移行元 `docs/templates/` は、移行先 `vault/templates/` にする。
- 移行元 `docs/inbox/` は、移行先 `vault/inbox/` にする。
- scope/global、scope/domain、scope/localの各カード。
- Git、Zettelkasten、Design.md、CSS部品、レビュー手順のカード。

親リポジトリ側へ残す候補は次の通り。

- `DESIGN.md`
- `app/`
- `package.json` などのビルド設定。
- `public/` など公開物の正本。
- NextやCloudflareなど、サイト実装に必要な設定。

## 変更内容

- Git submodule参照元をSRC化した。
- submoduleの本文commitと参照commitをINF化した。
- 情報Vaultをsubmoduleで参照する判断カードを作った。
- 親リポジトリの `AGENTS.md` へ、submodule運用の入口を追加した。
- MOCに新規カードを追加した。
- MOC用途のファイルと索引用ファイルを分けた。

## 次の作業

1. 実知識repo `working-knowledge` を作る。
2. 移行対象のMarkdownをコピーして初期commitする。
3. 親リポジトリへ `vault/` としてsubmodule追加する。
4. 親リポジトリの `AGENTS.md` から `vault/AGENTS.md` を読むようにする。
5. 案件固有カードは、`scope/local` とprojectタグを付けてVault側へ置く。
6. 将来、安定した仕組みだけを公開kitへ抽出する。
7. Skillを作る場合は、カード本文ではなく読み方とcommit手順だけを書く。

## 要確認 / 使わない運用

- 実知識repo名は `working-knowledge` とする。
- submoduleパスは `vault/` を候補にする。
- 公開kit repo名は `open-knowledge-vault-kit` を候補にする。
- この作業では、実体のファイル移動と `git submodule add` は行っていない。
- scopeや出典を付けずに、KLG固有情報を汎用カードへ混ぜない。

## 検証

- 新規カードのtextlintを通す。
- 親リポジトリのビルド対象には影響しない。
