---
id: WRK-012
title: KLG CSS部品集とDESIGN.md部品ルール 2026-05-18
type: work
status: implemented
created: 2026-05-18
updated: 2026-05-18
source_cards:
  - SRC-023-Google-DESIGN-md参照元
  - SRC-024-W3C-Design-System-CSS構成参照元
  - SRC-025-USWDS-Design-Tokens-Components参照元
  - SRC-026-MDN-Responsive-Design参照元
  - SRC-027-W3C-Design-Tokens仕様参照元
tags:
  - work
  - local/klg
  - domain/css
  - domain/design-md
---

# WRK-012 KLG CSS部品集とDESIGN.md部品ルール 2026-05-18

## 目的

KLGサイトの「整理されているがダサい」状態を、参照元、CSS部品集、`DESIGN.md` 部品ルールへ分けて改善する。

## 入力

- ユーザー発言: `デザインがダサいのは理由があるの？ベストプラクティスとかCSS集やDesign.mdはまだ集め足りないの？`
- ユーザー発言: `はい`
- 現行実装: `app/globals.css`, `DESIGN.md`

## 元ネタ

- [[../sources/SRC-023-Google-DESIGN-md参照元|SRC-023 Google DESIGN.md参照元]]
- [[../sources/SRC-024-W3C-Design-System-CSS構成参照元|SRC-024 W3C Design System CSS構成参照元]]
- [[../sources/SRC-025-USWDS-Design-Tokens-Components参照元|SRC-025 USWDS Design Tokens Components参照元]]
- [[../sources/SRC-026-MDN-Responsive-Design参照元|SRC-026 MDN Responsive Design参照元]]
- [[../sources/SRC-027-W3C-Design-Tokens仕様参照元|SRC-027 W3C Design Tokens仕様参照元]]

## 確認済み事実

- `DESIGN.md` は、AIの推測を減らす仕様として使える。
- CSSは、設定、ベース、レイアウト、コンポーネント、テンプレート、ユーティリティに分けて扱える。
- design tokensは、色、文字、余白などの判断を共有するために使える。
- レスポンシブは、画面幅だけでなく、レイアウト、コンテンツ、メディア、性能を含む。

## 私の解釈

- KLGサイトのダサさは、情報整理不足だけではない。
- 参照デザイン、CSS部品、`DESIGN.md` の部品契約が足りない。
- CSSを増やすだけでは、また別のダサさになる。
- 先に、部品の役割と失敗条件を固定する必要がある。

## KLG用CSS部品集

| 層 | 目的 | KLGで使うもの |
| --- | --- | --- |
| tokens | 値を直接増やさない | 色、文字、余白、幅、線、角丸 |
| base | HTML要素の基本 | body、リンク、見出し、フォーム要素 |
| layout | 情報の並び | section、grid、split、stack、cluster |
| components | 反復部品 | header、hero、decision-panel、service-card、fact-table、timeline、cta-band、contact-form |
| templates | ページ固有 | top hero、page intro、contact layout |
| utilities | 補助 | visually-hidden、full-width、narrow、muted |

## 部品別ルール

### Hero

- 会社名、支援領域、次の行動を初回表示に置く。
- 装飾ビジュアルを主役にしない。
- 右側には判断材料パネルを置く。

### Decision panel

- 支援範囲、成果物例、進め方、要確認情報を入れる。
- 図やメタファーではなく、相談判断の材料にする。

### Service card

- サービス名だけで終わらせない。
- 対象課題、支援内容、成果物の型、詳細導線を揃える。
- 同じカード内で別テーマを混ぜない。

### Fact table

- 会社情報は、ラベル、値、確認状態に分ける。
- 所在地や実績など未確認情報は `要確認` として出す。

### Timeline

- 工程名だけではなく、各工程で何を確認するかを書く。
- 成果保証に見える語を避ける。

### Contact form

- 送信先、個人情報、返信目安が未確認なら無効状態にする。
- エラー、完了、無効状態をテキストで示す。

## DESIGN.mdへ反映する項目

- CSS層。
- KLG用コンポーネント一覧。
- 部品ごとの目的、含める情報、禁止表現。
- レスポンシブの部品別読順。
- 「素材不足を装飾で隠さない」ルール。

## 変更前後

| 対象 | 変更前 | 変更後 |
| --- | --- | --- |
| 外部元ネタ | 参照不足 | SRC-023からSRC-027を追加 |
| 抽出情報 | Design.md/CSSの判断が未分離 | INF-029からINF-031を追加 |
| 再利用ナレッジ | ページ分割中心 | KNW-030とKNW-031を追加 |
| DESIGN.md | 部品契約が弱い | CSS層と部品別ルールを追加 |

## 要確認

- 実サイトの視覚確認は通常ブラウザで行う。
- Playwrightなどの自動ブラウザ確認は、ユーザー許可がある場合だけ使う。
- 企業サイト参照デザインは、次回、実サイトURLとスクリーンショットを直接確認してからカード化する。

## 使わない運用

- CSSフレームワークを丸ごと導入して解決した扱いにしない。
- 外部デザインシステムの見た目をコピーしない。
- 未確認の写真、実績、顧客ロゴを作らない。
