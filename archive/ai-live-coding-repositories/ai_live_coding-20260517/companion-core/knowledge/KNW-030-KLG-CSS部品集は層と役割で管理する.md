---
id: KNW-030
title: KLG CSS部品集は層と役割で管理する
type: knowledge
status: active
created: 2026-05-18
updated: 2026-05-18
source_cards:
  - INF-030-CSS部品集は層と部品で管理する
tags:
  - knowledge
  - scope/local
  - local/klg
  - domain/css
  - domain/design-system
---

# KNW-030 KLG CSS部品集は層と役割で管理する

## 目的

KLGサイトの見た目を、場当たり的なCSS調整から、再利用できる部品集へ移す。

## 核となる主張

KLGのCSSは、tokens、base、layout、components、templates、utilitiesの層で管理する。

## 適用範囲

- 使える場面: KLG会社HPのNext実装、`globals.css` 整理、デザインレビュー。
- 使わない場面: 1回だけのラフな方向性確認。
- scope/local。

## 元ネタ

- [[../info/INF-030-CSS部品集は層と部品で管理する|INF-030 CSS部品集は層と部品で管理する]]

## 確認済み事実

- W3C Design Systemは、CSSを設定、ベース、レイアウト、コンポーネント、テンプレート、ユーティリティへ分けている。
- USWDSは、トークンとコンポーネントでUIの一貫性を扱っている。

## 私の解釈

- KLGのダサさは、CSS値が悪いだけではなく、部品の役割が揃っていないことで生まれる。
- ヘッダー、ヒーロー、判断パネル、サービスカード、事実表、工程表、CTA、フォームを部品として固定する。

## 再現手順

1. CSS custom propertiesを、色、文字、余白、幅、線、角丸へ分ける。
2. ベーススタイルは、body、リンク、見出し、フォーム要素に限定する。
3. レイアウトは、section、grid、stack、cluster、splitのような構造にする。
4. コンポーネントは、ヘッダー、カード、表、フォーム、CTAに分ける。
5. ページ固有のテンプレートは、トップと下層導入部だけに限定する。
6. ユーティリティは、補助的な1用途だけに使う。

## 判断基準

採用条件は次の通り。
- 同じ見た目や構造が2回以上出る。
- 画面の印象が、部品ごとにばらついている。

不採用条件は次の通り。
- まだコンテンツやページ役割が未確定である。

失敗条件は次の通り。
- `.card2`, `.section-new` のような場当たり的命名が増える。
- 色や余白を部品内で直接増やし続ける。
- トップページだけの見た目に合わせて、下層ページが崩れる。

## AIへの指示 / 作業への使い方

- KLGのCSSを変更するときは、先にどの層の変更かを決める。
- 色や余白はトークンへ追加する。
- 反復する見た目はコンポーネント化する。
- ページ固有CSSは最後に書く。

## レビュー質問

- このCSSはトークン、ベース、レイアウト、コンポーネント、テンプレートのどれか。
- 同じ部品が別名で増えていないか。
- 役割のない装飾が残っていないか。

## 検証 / 完了条件

- KLG用CSS部品表がある。
- `DESIGN.md` にCSS層と主要コンポーネントの契約がある。
- 実装CSSの主要クラスが部品表に対応している。

## 関連カード

- SRC: [[../sources/SRC-024-W3C-Design-System-CSS構成参照元|SRC-024]]
- SRC: [[../sources/SRC-025-USWDS-Design-Tokens-Components参照元|SRC-025]]
- SRC: [[../sources/SRC-027-W3C-Design-Tokens仕様参照元|SRC-027]]
- INF: [[../info/INF-030-CSS部品集は層と部品で管理する|INF-030]]
- applies_to: KLG会社HP実装、`DESIGN.md`、`app/globals.css`
