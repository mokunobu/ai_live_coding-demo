---
title: MOC構造設計 MOC
type: moc
created: 2026-05-19
updated: 2026-05-19
tags:
  - graph/exclude
  - system/moc
  - domain/knowledge-organization
---

# MOC構造設計 MOC

MOC、索引、Graph表示、目的別MOCの分割を見直す入口。

## MOC構造を見直す

- [[sources/SRC-030-MOCとリンク型ナレッジ参照元|SRC-030 MOCリンク型ナレッジ参照元]]
- [[info/INF-034-MOCは階層より目的別ネットワークで想起を支える|INF-034 MOCは階層より目的別ネットワークで想起を支える]]
- [[knowledge/KNW-034-MOCは大目次ではなく小さな目的別ハブに分ける|KNW-034 MOCは大目次ではなく小さな目的別ハブに分ける]]
- [[work/WRK-016-MOC構造調査と改善方針-2026-05-18|WRK-016 MOC構造調査と改善方針 2026-05-18]]
- [[sources/SRC-031-実績で更新する判断と振り返り参照元|SRC-031 実績で更新する判断と振り返り参照元]]
- [[info/INF-035-実績判断カードはAAR-ADR-PDSAで検証する|INF-035 実績判断カードはAAR ADR PDSAで検証する]]
- [[sources/SRC-032-WIS制約の参照元|SRC-032 WIS制約の参照元]]
- [[info/INF-036-WIS実用制約値は評価で校正する|INF-036 WIS実用制約値は評価で校正する]]
- [[knowledge/KNW-035-WISは実績判断ログとして構築する|KNW-035 WISは実績判断ログとして構築する]]
- [[work/WRK-018-WIS設計の妥当性調査-2026-05-19|WRK-018 WIS設計の妥当性調査 2026-05-19]]

## 思い出すWIS

- [[knowledge/WIS-001-WIS運用は候補ログから想起入口までを一単位にする|WIS-001 WIS運用は候補ログから想起入口までを一単位にする]]

## 使い方

- 索引と想起MOCを分けて見る。
- `use-moc.md` は全カード一覧ではなく、目的別MOCへの親ハブとして扱う。
- WISを思い出す場合は、目的別MOCの `思い出すWIS` から入り、`recall_triggers` が合うカードだけ開く。
- MOC同士はリンクしてよいが、関係が分からない相互リンクを増やさない。
- 目的が混ざる、または直接リンクが増えすぎる場合は子MOCへ分ける。
- Graphに出すMOCと、Graphから除外するMOCを分ける。

## Graph表示

- 通常Graphのフィルタは `-tag:#graph/exclude` にする。
- 索引、親ハブ、ルール、テンプレートは `graph/exclude` を付ける。
- Graphに出す子MOCは、直接リンクを絞る。
- Graphに出したい場合は `graph/exclude` を外す理由を本文に書く。

## 使わない運用

- `use-moc.md` に全カードを戻さない。
- 索引を作業開始時の必読ファイルにしない。
- Graph表示のために、実カード同士の意味リンクを削らない。
