---
id: WRK-020
title: companion-core-vault命名判断 2026-05-20
type: work
status: active
created: 2026-05-20
updated: 2026-05-20
source_cards:
  - KNW-032-情報Vaultはsubmoduleで親リポジトリから参照する
tags:
  - work
  - domain/knowledge-management
  - domain/naming
---

# WRK-020 companion-core-vault命名判断 2026-05-20

## 目的

情報Vault分離時の、自分用repo名、親リポジトリ内の展開先、将来の公開kit名を決める。

## 元ネタ

- ユーザー提案: `companion-core-vault` を自分用repo名にする。
- ユーザー提案: 親リポジトリ内の展開先は `companion-core/` にする。
- ユーザー提案: 将来の公開システムrepoは `open-vault-kit` にする。
- ユーザー指摘: `vault/` 展開では `companion-core` の意味が見えない。
- ユーザー指摘: システム側の名前にObsidianっぽさも必要である。

## 確認済み事実

- `vault` はObsidianの保管庫ニュアンスを持つ。
- `core` は自分用AIの中核という意図を表す。
- `companion` は自分用AIを相棒として扱う意図を表す。
- `kit` は仕組み、テンプレート、ルール、scripts、skills、promptsを配る側の名前に合う。
- 親リポジトリ内の展開先は、短い方が参照とコマンドで扱いやすい。

## 私の解釈

- 自分用repo名には、AI相棒の中核とObsidian系Vaultの両方を出す必要がある。
- 親リポジトリ内の展開先は、repo名をそのまま繰り返すより、作業上の短さを優先してよい。
- 公開kit名には、個人名や中身の実データ感を入れない方がよい。
- `open-vault-kit` は、公開する仕組み側の名前として、短さとObsidian系Vault感を両立する。

## 判断

採用する名前は次の通り。

```text
自分用repo:
  companion-core-vault

親リポジトリ内の展開先:
  companion-core/

将来の公開システムrepo:
  open-vault-kit
```

## この判断になった理由

- `companion-core-vault` は、自分用AIの相棒感、思考中核、Obsidian系Vaultの3つを同時に表せる。
- `companion-core/` は、親リポジトリ内で毎回触るパスとして短く、AI相棒の中核という意味も残る。
- `open-vault-kit` は、将来公開する仕組み側として短く、`vault` によってObsidian系の文脈も残る。
- `companion-core-vault` と `open-vault-kit` は、実データ側と仕組み側の責務を混同しにくい。

## ユーザー提案の理由

- `companion-core-vault` は、作りたいものが単なる知識保管庫ではなく、自分用AIの中核であることを表す。
- `vault` を残すことで、Obsidian系の保管庫であることが伝わる。
- 展開先を `companion-core/` にすると、親リポジトリ内で名前の意味が見える。
- 公開システム側を `open-vault-kit` にすると、仕組み側であり、Obsidian系Vaultを作るkitであることが伝わる。

## 採用しなかった名前

- `working-knowledge`: ユーザーがダサいと判断済み。実データ名として採用しない。
- `sensemaking-vault`: 未合意の仮名だったため撤回する。
- `companion-core-vault` を展開先にも使う案: パスとして長く、親リポジトリ内の操作が重くなる。
- `open-companion-core`: `vault` が抜け、Obsidian系の保管庫感が弱い。
- `open-companion-vault-kit`: 意味は通るが、将来の公開kit名として少し長い。

## WIS候補ログ

- decision_topic: 自分用AIの実データrepoと公開kitの名前をどう分けるか
- 状況: 名前候補が、AI相棒感、Obsidian感、公開kit感のどれかに偏っていた。
- 採用判断: 自分用repoは `companion-core-vault`、展開先は `companion-core/`、公開kitは `open-vault-kit` に分ける。
- 使ったKNW: [[../knowledge/KNW-032-情報Vaultはsubmoduleで親リポジトリから参照する|KNW-032]]
- 期待結果: 名前を見ただけで、実データ、展開先、公開kitの役割が分かれる。
- 観測結果: 今回の分離作業で、`vault/` 展開では名前の意味が弱いと分かった。
- 次回変更: 公開kit抽出時は `open-vault-kit` のdescriptionで companion / AI / DIKW / MOC を補う。
- WIS候補にする理由: 今後も個人用実体名と公開システム名を分ける判断が再発する。

## 成果物

- [[../knowledge/KNW-036-公開kit名と自分用Vault名は役割で分ける|KNW-036 公開kit名と自分用Vault名は役割で分ける]]

## 検証結果

- 対象ファイルのTextLintを実行し、通過した。

## 未完了事項

- 親リポジトリ内のsubmodule展開先を `companion-core/` に揃える。
- `.gitmodules` のURLを `/Users/mokunobu/GitHub/companion-core-vault` に揃える。

## 使わない運用

- このWRKを元ネタとして扱わない。
- 未合意名を再利用しない。
