# ai_live_coding リソース集約ハブ

このファイルは、このリポジトリを「ai_live_coding 系資料の集約先」として扱うための起点です。  
技術選定メモ、生成フロー、必要素材、今後追加するべき解説資料を同一場所で管理します。

## 1. このリポジトリの役割

`ai_live_coding-demo` は以下を同時に管理する。

- デモ本体（Next.js 実装）
- デモ説明資料（スライド・図・スクリプト）
- 参照情報（採用技術・外部連携・運用方針）
- 外部ツールや素材の出典管理

## 2. 現在の資材（このリポジトリ内）

### 2.1 プロジェクトの本体

- `README.md`: 目的、ゴール、技術方針、デプロイ前提
- `app/`: 実デモの実装
- `package.json`: 使用技術の実体（Next.js など）

### 2.2 設計・構成説明

- `docs/ARCHITECTURE.md`: アーキテクチャ図の生成手順と生成済みPNG
- `docs/tech-slide-copy.md`: 発表用スライド文面
- `docs/final-assets/`: 最終提出用画像資産
- `docs/final-assets/master/`: 比較用/履歴画像の保存先
- `docs/assets/`: 補助素材（BRAND ソースなど）

### 2.3 生成スクリプト

`docs/` 配下の `generate_*.py`, `..._diagram.py` はすべて公開説明資料を再生成するための資産です。  
主な用途:

- スライド画像生成: `generate_ai_driven_dev_slides.py`, `generate_tech_slides.py`, `generate_repo_setup_slides.py` など
- 構成図描画: `render_architecture_flow.py`, `architecture_diagram.py`, `architecture_diagram_promo.py` など

## 3. 今回のデモで使った/必要なもの（外部）

### 3.1 使用基盤

- フロントエンド: Next.js（App Router）
- UI設計: Stitch
- データ接続: Google Apps Script（GAS）
- 配信: Cloudflare Pages または Vercel

### 3.2 資産・ロゴ・アイコン管理

公式アセットは `docs/assets/BRAND_SOURCES.md` に出典付きで記録。  
未確認のロゴを公式扱いしない運用ルールに従う。

## 4. リポジトリ横断で追加する項目（テンプレ）

他の `ai_live_coding*` リポジトリを追加する場合は、このテンプレで記載する。

```markdown
- リポジトリ名:
- URL:
- 役割:
- 利用シーン:
- 主要資料:
- 必要環境/アカウント:
- 連携先:
- 最終更新日:
- 補足:
```

記入時のルール:

- 本リストの上部に追記
- 追加・更新日を必ず明記
- 外部仕様変更があれば `docs/ARCHITECTURE.md` 側も同時更新

## 5. 今後整備する項目

- 外部サービス認証情報の保管場所（`.env.example` 参照先）を明文化
- 追加スライドの `docs` 保存場所と命名規則を整備
- 「デモ前チェックリスト」を追加し、当日の運用手順を文書化

## 6. 更新ルール（今後）

1. 資料を追加したら、最初にこのハブに1行を追記
2. 画像や図を更新したら、元画像と比較版の生成元スクリプトを必ず併記
3. 公式情報は必ず出典URLを残す
4. `git status` が dirty のまま push しない

## 7. リポジトリ横断の集約現況

2026-08-11時点でローカルに存在した `ai_live_coding*` 系の3リポジトリを、このリポジトリ内へ集約した。

- 集約カタログ: [`AI_LIVE_CODING_COLLECTION_CATALOG.md`](./AI_LIVE_CODING_COLLECTION_CATALOG.md)
- 作業ファイル: `archive/ai-live-coding-repositories/`
- Git履歴: `archive/git-history/`

集約ステータス

- `ai_live_coding-test`: 完了
- `ai_live_coding-20260405`: 完了
- `ai_live_coding-20260517`: 完了（未コミットファイルと `companion-core` を含む）
- `ai_live_coding-20260517/companion-core`: Git履歴を独立bundleとして保存済み

除外対象

- `.git`: `archive/git-history/*.bundle` へ置換
- `node_modules`: `package-lock.json` から再生成可能
- `.next`: Next.jsのビルド生成物
- `.DS_Store`: macOSの管理ファイル

`out` は当時の静的出力を保持するため移行対象に含めた。元リポジトリの削除判断と復元方法は集約カタログを参照する。
