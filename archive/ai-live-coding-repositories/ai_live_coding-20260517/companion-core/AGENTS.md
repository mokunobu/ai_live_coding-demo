# AGENTS.md

このVaultは、SRC / INF / KNW / WRK / MOC / WISを使って、出典、抽出情報、再利用知識、作業記録、判断ログを管理する。

## 作業前に読むもの

Obsidian / Zettelkasten / MOC / DIKW / 判断カード / 情報収集方針に関わる作業では、先に次を読む。

- `00-index.md`
- `card-system.md`
- `card-template.md`
- `use-moc.md`

カードを追加・更新した場合は、該当索引を更新する。

- `source-index.md`
- `info-index.md`
- `knowledge-index.md`
- `wisdom-index.md`
- `work-index.md`

作業開始で何度も使う経路だけ、該当する想起MOCへ追加する。

## 基本姿勢

情報整理では、必ず次を分ける。

- 元ネタ
- 確認済み事実
- 私の解釈
- 要確認

整理文書、過去成果物、AI要約、既存カードは元ネタ扱いしない。

## カード分類

`SRC / INF / KNW / WRK / MOC` は情報処理の段階を示す。

- `SRC`: 元ネタ、原本、証跡。
- `INF`: 元ネタから抽出した使える情報。
- `KNW`: 再利用できる主張、判断基準、手順。
- `WRK`: 作業、判断、検証、成果物の記録。
- `MOC`: 目的、問い、判断場面の入口。
- `WIS`: 実績で更新される採用判断。

WISは実施する。作らないのは `wisdom/` フォルダであり、WISそのものではない。
`knowledge/WIS-*.md` はWIS全体ではなく、WIS判断記録ノードです。
WISを追加・更新する場合は、`WRK` の候補ログ、WIS判断記録ノード、`wisdom-index.md`、該当する目的別MOCの `思い出すWIS`、WIS判断記録内の適用ログを一単位で確認する。

大きな塊を作らない。ただし、すべてを細かく切ればよいわけではない。
分割単位は、後で再利用、検証、想起、差し替えができるかで決める。

## 外部調査

外部サイト、最新情報、Design.md集、企業デザインシステム、ツール仕様を扱う場合はWeb確認する。

サブエージェント結果、検索結果一覧、AI要約は元ネタ扱いしない。採用する場合は、URLを直接確認して `SRC` に残す。

## MOCとGraph

索引、親ハブ、ルール、テンプレートは `graph/exclude` タグを付け、Obsidian Graphの通常表示から外す。

Obsidian Graphの通常フィルタは `-tag:#graph/exclude` を使う。

MOC本文に長い判断や結論を書かない。判断は `KNW`、作業判断は `WRK` へ分ける。

## submodule化後のcommit

このVaultが親リポジトリの `companion-core/` submoduleになった後、Markdown本文を変更した場合は、まずVault側でcommit / pushする。

親リポジトリ側のcommitは、submodule pointerを案件側で固定したい場合だけ行う。

## 公開kitへの抽出

将来、安定した仕組み、テンプレート、ルール、scripts、skills、promptsだけを公開kit repoへ抽出する。

公開kit候補名は `open-vault-kit` とする。
公開kitには、実際のSRC / INF / KNW / WRK / evidence / filesを含めない。
