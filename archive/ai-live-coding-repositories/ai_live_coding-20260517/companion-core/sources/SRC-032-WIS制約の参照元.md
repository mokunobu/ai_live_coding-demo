---
id: SRC-032
title: WIS制約の参照元
type: source
status: captured
created: 2026-05-19
updated: 2026-05-19
source_observed_at: 2026-05-19 23:20 JST
tags:
  - source
  - domain/knowledge-management
  - domain/cognitive-load
  - domain/workflow
---

# SRC-032 WIS制約の参照元

## 目的

WISの読み込み量、コンテキスト量、有用性の評価軸を、雰囲気ではなく根拠と測定対象に分ける。

## 元ネタ

- Cowan, The magical number 4 in short-term memory
  - URL: https://pubmed.ncbi.nlm.nih.gov/11515286/
- Kanban University, The Official Guide to The Kanban Method
  - URL: https://kanban.university/kanban-guide/
- AHRQ TeamSTEPPS Debrief
  - URL: https://www.ahrq.gov/teamstepps-program/curriculum/team/tools/debrief.html
- AWS Prescriptive Guidance, ADR process
  - URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/architectural-decision-records/adr-process.html

## 確認済み事実

- Cowanの短期記憶レビューでは、容量上限は3から5 chunks程度と説明されている。
- Kanban Guideでは、WIP制限は文脈切り替えを減らし、流れを保つための制約として扱われている。
- Kanban Guideでは、ポリシーは少なく、単純で、明確であるべきとされている。
- 同じGuideでは、ポリシーは見え、常に適用され、変更可能であるべきとされている。
- AHRQ TeamSTEPPSでは、debriefは短時間でも実施でき、主要事象、理由分析、教訓、将来計画への反映を含む。
- AWS ADR processでは、ADRは文脈、決定、帰結を最低限含む決定記録として扱われている。

## 私の解釈

- 外部根拠から言えるのは、WISを小さく、明示的で、変更可能な制約として扱うべきということまでである。
- WIS件数、KNW件数、ログ量、使用回数の具体値は、外部根拠で確定できない。
- 具体値は、このVault内の判断品質、再現性、手戻り、参照負荷を見て校正する必要がある。

## 要確認 / 使わない運用

- 外部研究の容量値を、そのままWIS件数へ変換しない。
- 初期制約値を、実証済みの定数として扱わない。
- 実測なしに、WISを増やさない。
