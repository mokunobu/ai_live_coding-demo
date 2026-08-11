---
id: KNW-031
title: KLG DESIGN.mdは部品別契約まで書く
type: knowledge
status: active
created: 2026-05-18
updated: 2026-05-18
source_cards:
  - INF-029-DESIGN-mdはAIの推測を減らす仕様として使う
  - INF-030-CSS部品集は層と部品で管理する
tags:
  - knowledge
  - scope/local
  - local/klg
  - domain/design-md
  - domain/ai-design
---

# KNW-031 KLG DESIGN.mdは部品別契約まで書く

## 目的

AIや実装者が平均的なB2B風画面へ逃げないように、KLGの `DESIGN.md` を部品単位の契約として使う。

## 核となる主張

KLGの `DESIGN.md` は、雰囲気、色、禁止表現だけでなく、ページ、CSS層、コンポーネント、状態、失敗条件まで書く。

## 適用範囲

- 使える場面: KLG会社HPの実装、Stitch利用、AIへのデザイン依頼、デザインレビュー。
- 使わない場面: 方向性だけを複数案で比べる初期探索。
- scope/local。

## 元ネタ

- [[../info/INF-029-DESIGN-mdはAIの推測を減らす仕様として使う|INF-029 DESIGN.mdはAIの推測を減らす仕様として使う]]
- [[../info/INF-030-CSS部品集は層と部品で管理する|INF-030 CSS部品集は層と部品で管理する]]

## 確認済み事実

- Google Labsは、`DESIGN.md` がAIの推測を減らす形式として使えることを説明している。
- CSSやコンポーネントは、デザインシステム内で役割別に整理できる。

## 私の解釈

- 「信頼感」「B2B」「静か」だけでは、AIは無難な箱を作る。
- KLGでは、ヒーロー、判断パネル、サービスカード、成果物カード、事実表、公告リスト、問い合わせフォームの役割まで書く必要がある。

## 再現手順

1. `DESIGN.md` にページ構成を書く。
2. CSS層を、tokens、base、layout、components、templates、utilitiesへ分ける。
3. 主要コンポーネントの目的、含める情報、禁止表現を書く。
4. 通常、hover、focus、error、success、disabledなどの状態を書く。
5. レビュー項目に、部品ごとの失敗条件を入れる。

## 判断基準

採用条件は次の通り。
- AI生成、Stitch、Codex実装へ渡す。
- 見た目が「整理されているがダサい」状態になっている。

不採用条件は次の通り。
- ユーザー確認前の粗い方向性比較。

失敗条件は次の通り。
- Design.mdが、色、フォント、抽象トーンだけで終わる。
- ページ構成と部品契約がない。
- 未確認情報や素材不足を、見た目の装飾で隠す。

## AIへの指示 / 作業への使い方

- `DESIGN.md` を読むときは、トーンではなく部品契約を優先する。
- どのページにどの部品を置くかを先に説明する。
- 未確認素材がない場合は、写真や実績を作らず、確認状態を部品として表示する。

## レビュー質問

- `DESIGN.md` は、CSS層と主要コンポーネントを指定しているか。
- AIが装飾で埋める余地を残していないか。
- 部品ごとの成功条件と失敗条件があるか。

## 検証 / 完了条件

- `DESIGN.md` にCSS層、主要コンポーネント、状態、レビュー項目がある。
- 実装CSSの主要部品が、`DESIGN.md` の契約へ戻れる。

## 関連カード

- SRC: [[../sources/SRC-023-Google-DESIGN-md参照元|SRC-023]]
- SRC: [[../sources/SRC-024-W3C-Design-System-CSS構成参照元|SRC-024]]
- SRC: [[../sources/SRC-025-USWDS-Design-Tokens-Components参照元|SRC-025]]
- INF: [[../info/INF-029-DESIGN-mdはAIの推測を減らす仕様として使う|INF-029]]
- INF: [[../info/INF-030-CSS部品集は層と部品で管理する|INF-030]]
- supports: [[KNW-030-KLG-CSS部品集は層と役割で管理する|KNW-030]]
- applies_to: `DESIGN.md`, KLG会社HP実装
