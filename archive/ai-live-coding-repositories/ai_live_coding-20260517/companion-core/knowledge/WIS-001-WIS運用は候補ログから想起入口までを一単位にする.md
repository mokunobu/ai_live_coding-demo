---
id: WIS-001
title: WIS運用は候補ログから想起入口までを一単位にする
type: wisdom
status: active
created: 2026-05-20
updated: 2026-05-20
decision_topic: WISをVaultでどう実装するか
recall_triggers:
  - WIS
  - Wisdom
  - DIKW
  - ウィズダム
  - 実績判断
  - 想起
  - どう実現
  - 言葉遊び
entry_mocs:
  - moc-moc-design
  - moc-vault-operations
source_cards:
  - WRK-018-WIS設計の妥当性調査-2026-05-19
  - KNW-035-WISは実績判断ログとして構築する
operation_unit:
  wrk_candidate_log: WRK-019-WIS運用実装修正-2026-05-20
  wisdom_index: wisdom-index
  entry_mocs:
    - moc-moc-design
    - moc-vault-operations
  application_log: self
tags:
  - wisdom
  - scope/global
  - domain/knowledge-management
  - domain/decision-record
supersedes:
superseded_by:
---

# WIS-001 WIS運用は候補ログから想起入口までを一単位にする

## 目的

WISを、名前だけの分類やフォルダではなく、次回作業で実際に想起、適用、更新できる運用単位にする。
このファイル単体をWIS本体にしない。
このファイルは採用判断を保持するWIS判断記録ノードであり、WRK候補ログ、WIS索引、入口MOC、適用ログと揃って初めてWIS運用として扱う。

## 判断命題

WISは、`WRK` の候補ログ、WIS判断記録ノード、`wisdom-index.md`、目的別MOCの `思い出すWIS`、WIS判断記録内の適用ログを一単位として更新する。

## 粒度チェック

- 1つの判断主題だけを扱う。
- このカードの判断主題は、WISをVaultでどう実装するかに限定する。
- 個別のデザイン判断、サイト制作判断、submodule判断は別WISに分ける。

## 状況

- WISを導入するだけでは、次回の作業開始時に思い出せない。
- WIS判断記録ノードだけを作っても、入口MOCに接続しなければ実作業で使われない。
- MOCだけに書いても、採用判断、使う条件、適用ログ、差し替え履歴が残らない。
- `wisdom/` フォルダだけを作ると、DIKW名の保管場所が増えるだけで、判断更新の仕組みにならない。

## 想起トリガー

- WISをやるのか、やらないのかを確認している。
- WisdomとKnowledgeの役割差を確認している。
- DIKWをVault構造へどう落とすかを検討している。
- MOCや索引からWISをどう想起するかを決めている。
- WISが言葉だけで実装されていない可能性を点検している。

## 採用判断

- WIS候補は、個別作業の `WRK` に `WIS候補ログ` として残す。
- 昇格するWISの判断記録ノードは、`knowledge/WIS-*.md` に作る。
- WISを追加、状態変更、差し替えした場合は、`wisdom-index.md` を更新する。
- 作業開始時に思い出す必要があるWISだけ、目的別MOCの `思い出すWIS` に置く。
- WISを使った場合は、該当WRKとWIS判断記録ノードの適用ログへ結果を残す。

## MOC作成判断

- MOCは作る。ただしWISごとに作らない。
- 既存の目的別MOCがある場合は、そのMOCの `思い出すWIS` にWIS判断記録ノードを追加する。
- 既存MOCでは作業入口を選べない場合だけ、新しい目的別MOCを作る。
- `wisdom-index.md` は一覧管理であり、作業開始のMOCではない。

## MOCとの違い

MOCは「この作業では何を見るか」に答える。
WISは「この状況では何を採用するか」に答える。

| 種別 | 役割 | このカードでの例 |
| --- | --- | --- |
| MOC | 入口と地図 | `moc-moc-design.md` から、WIS設計に関係するSRC / INF / KNW / WRK / WISへ進む |
| WIS | 採用判断と更新履歴 | WISを単独カードにせず、候補ログ、索引、MOC、適用ログまで揃えると判断する |

リンク集だけならMOCに留める。
採用判断、使う条件、使わない条件、適用ログを持つ場合だけWISにする。

## 使う条件

- 同じ判断を、次回以降の作業で再利用する必要がある。
- 判断の採用条件、使わない条件、結果、差し替え履歴を残す必要がある。
- MOCのリンク集だけでは、採否や更新理由を再現できない。
- KNWの一般ルールだけでは、今回どのルールを採用するかが決まらない。

## 使わない条件

- 1回限りの作業記録で、次回の採用判断に影響しない。
- ただのカード一覧で足りる。
- KNWの判断基準だけで十分に決まる。
- 観測結果や次回変更を書けない。

## 根拠

- KNW: [[KNW-035-WISは実績判断ログとして構築する|KNW-035 WISは実績判断ログとして構築する]]
- WRK: [[../work/WRK-018-WIS設計の妥当性調査-2026-05-19|WRK-018 WIS設計の妥当性調査 2026-05-19]]

## 更新先

- WRK候補ログ: [[../work/WRK-019-WIS運用実装修正-2026-05-20|WRK-019 WIS運用実装修正 2026-05-20]]
- WIS索引: [[../wisdom-index|Wisdom Index]]
- 入口MOC: [[../moc-moc-design|MOC構造設計 MOC]], [[../moc-vault-operations|情報Vault分離・運用 MOC]]
- 適用ログ: この判断記録ノードの `適用ログ`

## 適用ログ

| 日付 | WRK | 条件一致 | 採用判断 | 観測結果 | 次回変更 |
| --- | --- | --- | --- | --- | --- |
| 2026-05-20 | [[../work/WRK-019-WIS運用実装修正-2026-05-20|WRK-019]] | WISが実装として不足している指摘に一致 | 5点セットで実装し、WIS判断記録ノード、索引、MOCを追加 | ルール文言だけでなく、次回想起できる入口まで作った | 次にWISを使った作業で、WRKとWIS判断記録ノードの適用ログを必ず更新する |

## 更新判断

- 維持: WISが次回作業で想起され、判断の再説明を減らした場合。
- 修正: 入口MOCや想起トリガーが弱く、必要な場面で開けなかった場合。
- 差し替え: 別の運用単位の方が、WIS判断記録ノードと索引より再現性を高めると分かった場合。
- 廃止: WISが実作業の判断を改善せず、参照負荷だけを増やした場合。

## 次回の使い方

- `use-moc.md` から `moc-moc-design.md` または `moc-vault-operations.md` に入る。
- `思い出すWIS` にこのカードが出たら、`recall_triggers` と `使う条件` を確認する。
- 条件が合う場合だけ、このカードの採用判断に従ってWISを更新する。

## 関連カード

- supports: [[KNW-035-WISは実績判断ログとして構築する|KNW-035]]
- applies_to: [[../moc-moc-design|MOC構造設計 MOC]]
- applies_to: [[../moc-vault-operations|情報Vault分離・運用 MOC]]
