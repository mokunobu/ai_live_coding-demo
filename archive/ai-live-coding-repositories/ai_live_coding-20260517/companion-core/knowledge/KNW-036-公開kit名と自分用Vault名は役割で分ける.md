---
id: KNW-036
title: 公開kit名と自分用Vault名は役割で分ける
type: knowledge
status: active
created: 2026-05-20
updated: 2026-05-20
source_cards:
  - WRK-020-companion-core-vault命名判断-2026-05-20
tags:
  - knowledge
  - scope/global
  - domain/knowledge-management
  - domain/naming
---

# KNW-036 公開kit名と自分用Vault名は役割で分ける

## 目的

情報Vault系repoの命名で、公開する仕組み側と自分用実データ側を混同しないようにする。

## 核となる主張

公開kit名は短く仕組みを示し、自分用Vault名はAI相棒の中核とObsidian系Vaultの実体を示す。

## 粒度チェック

- 1つの命名判断基準だけを扱う。
- 具体repo名の採否はWRKへ残す。
- 公開kitのライセンスや公開範囲は別カードで扱う。

## 適用範囲

- 使える場面: 自分用AI、Obsidian Vault、公開kit、submodule展開先の名前を決めるとき。
- 使わない場面: サービス名、会社名、商標リスク判断、法務確認が必要な正式プロダクト名。
- scope/global: 他のVault分離や公開kit抽出でも再利用できる。

## 元ネタ

- ユーザー提案: `companion-core-vault` / `companion-core/` / `open-vault-kit`
- [[../work/WRK-020-companion-core-vault命名判断-2026-05-20|WRK-020]]

## 確認済み事実

- `vault` はObsidian系の知識保管庫として伝わりやすい。
- `companion` は自分用AIの相棒感を示す。
- `core` は自分用AIの中核や判断基盤の意味を示す。
- `kit` は公開する仕組み、テンプレート、ルール集に合う。
- 親リポジトリ内の展開先は、repo名より短くしてもよい。

## 私の解釈

- 自分用repo名は、意味の強さを優先して `companion-core-vault` のように長めでもよい。
- 親リポジトリ内の展開先は、日常操作で触るため `companion-core/` のように短くする。
- 公開kit名は、導入しやすさと汎用性を優先して `open-vault-kit` のように短くする。
- `companion` やAI相棒の思想は、公開kit名に必ず入れるより、READMEやdescriptionで補う方が扱いやすい。

## 再現手順

1. 名前を、実データrepo、親repo内パス、公開kit repoに分ける。
2. 実データrepoには、何を保存するかの意味を入れる。
3. 親repo内パスには、日常操作しやすい短さを優先する。
4. 公開kit repoには、仕組みであることと導入しやすさを優先する。
5. 詳しい思想や対象ユーザーは、repo名ではなくdescription / READMEで補う。

## 判断基準

- 採用条件: 名前だけで実データ側と仕組み側を区別できる。
- 採用条件: 親repo内パスが長すぎない。
- 採用条件: Obsidian系Vaultの文脈が名前に残る。
- 不採用条件: 未合意の仮名である。
- 不採用条件: `open` を非公開実データrepoに付ける。
- 不採用条件: `kit` を実データrepoに付ける。
- 失敗条件: 名前から、実データ、展開先、公開kitのどれか分からなくなる。

## AIへの指示 / 作業への使い方

命名判断では、次の形を優先する。

```text
自分用repo:
  companion-core-vault

親repo内パス:
  companion-core/

公開kit:
  open-vault-kit
```

## レビュー質問

- `open` が非公開実データrepoに入っていないか。
- `kit` が公開システム側だけに使われているか。
- `vault` によってObsidian系の文脈が残っているか。
- 親repo内パスが日常操作で長すぎないか。
- ユーザー提案の理由をWRKに残しているか。

## 検証 / 完了条件

- 親リポジトリのsubmodule展開先が `companion-core/` になっている。
- 自分用repo名が `companion-core-vault` になっている。
- 将来公開kit名が `open-vault-kit` として記録されている。
- 名前判断の理由がWRKへ残っている。

## 関連カード

- WRK: [[../work/WRK-020-companion-core-vault命名判断-2026-05-20|WRK-020]]
- KNW: [[KNW-032-情報Vaultはsubmoduleで親リポジトリから参照する|KNW-032]]
