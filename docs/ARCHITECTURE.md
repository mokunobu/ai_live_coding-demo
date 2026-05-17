# Architecture Diagram

このプロジェクトの構成図は、Pillow を使った固定レイアウトPNGとして再生成します。

## Files

- `docs/render_architecture_flow.py`: 今日版と4月5日版を描画する共通レンダラー
- `docs/architecture_diagram.py`: 今日版を生成するスクリプト
- `docs/architecture_diagram_promo.py`: プロモ用の今日版を生成するスクリプト
- `docs/architecture_diagram_20260405.py`: 4月5日版の比較画像を生成するスクリプト

## Outputs

- `docs/survival-revolution-2026-architecture.png`: 今日版
- `docs/survival-revolution-2026-architecture-2026-05-17.png`: 今日版の日付付きコピー
- `docs/survival-revolution-2026-architecture-2026-04-05.png`: 4月5日版の比較画像

4月5日版は、元ファイルを復元したものではなく、比較できるように再作成した画像です。

## Current Architecture

- 配信先は Cloudflare Pages
- フロントエンドは Next.js
- UI のベースは Stitch から取得した画面
- Stitch への指示は制作者から直接ではなく、Codex から出す
- 制作者から Obsidian へも情報を入れる
- Codex が Obsidian に知識を蓄えたり、過去の情報を取り出したりする
- Antigravity は今日版の基本フローから外す

## 2026-04-05 Comparison

- Obsidian は入れない
- Antigravity は残す
- 製品名の下の補足文は入れない

## Generate

以下が必要です。

- Python
- Pillow

例:

```bash
python3 docs/architecture_diagram.py
python3 docs/architecture_diagram_promo.py
python3 docs/architecture_diagram_20260405.py
```
