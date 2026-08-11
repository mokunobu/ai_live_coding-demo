---
id: INF-036
title: WIS実用制約値は評価で校正する
type: info
status: captured
created: 2026-05-19
updated: 2026-05-19
source_cards:
  - SRC-032-WIS制約の参照元
tags:
  - info
  - domain/knowledge-management
  - domain/cognitive-load
---

# INF-036 WIS実用制約値は評価で校正する

## 目的

WISの読み込み上限を、根拠のない固定値ではなく、初期仮説と検証対象に分けて扱う。

## 出典

- [[../sources/SRC-032-WIS制約の参照元|SRC-032 WIS制約の参照元]]

## 元ネタ

- 短期記憶には、小さな容量上限がある。
- WIP制限は、文脈切り替えを減らし、流れを保つために使われる。
- debriefやADRは、小さく構造化された記録として運用される。

## 確認済み事実

- 外部根拠は、WISを小さく制限する方針を支える。
- 外部根拠は、`WISは1件まで` のような具体値を直接支えない。
- 具体値は、このVaultでの判断品質、再現性、手戻り、参照負荷を見て決める必要がある。

## 私の解釈

- WISの数値制約は、実証済みルールではなく初期運用仮説として扱う。
- 初期値は、作業を始めるための仮置きであり、検証で変更する。
- 検証なしで数値を固定すると、WISは根拠のない儀式になる。

## 検証項目

- `wis_opened_count`: 作業開始時に読んだWIS数。
- `knw_opened_from_wis_count`: WISから開いたKNW数。
- `decision_basis_reused`: 判断根拠を再利用できたか。
- `decision_condition_matched`: 適用条件が今回の状況に合ったか。
- `decision_quality_issue`: WISが原因で判断品質が落ちたか。
- `rework_prevented`: 手戻りを防いだか。
- `rework_caused`: WISが原因で手戻りが増えたか。

## 使用候補

- WISの初期制約値を決めるとき。
- WISを昇格、維持、廃止するか判断するとき。
- WISが有用な判断を支えているか確認するとき。

## 要確認 / 使わない運用

- WIS件数、KNW件数、ログ量、使用回数を外部根拠済みの定数として説明しない。
- 初期値を使う場合は、必ず「初期仮説」と明記する。
- 検証できないWISは、増やさない。
