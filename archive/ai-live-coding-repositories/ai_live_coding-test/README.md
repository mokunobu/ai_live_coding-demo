# AI Live Coding Test (SURVIVAL REVOLUTION 2026)

このプロジェクトは未来ITイベント「SURVIVAL REVOLUTION 2026」のランディングページ（LP）リポジトリです。
Next.jsを用いた静的サイト（Static Site Export）として構築されており、LLM・AIフレンドリーな構造や、サイバーパンク風のダークテーマなどを取り入れたデザインが特徴です。AI時代の仕事・学び方・業界変化をテーマにしたイベントの情報を発信するためのサイトです。

## プロジェクト構成

```text
.
├── app/                  # Next.js App Router のルートディレクトリ
│   ├── components/       # アプリケーション共通のReactコンポーネント (Markdownコピーボタンなど)
│   ├── globals.css       # グローバルCSS (Tailwindディレクティブやカスタム設定を含む)
│   ├── layout.js         # アプリケーションのルートレイアウト
│   └── page.js           # ランディングページのメインページコンポーネント
├── src/                  # ソースコードやコンテンツデータのディレクトリ
│   ├── content/          # サイト内で表示するコンテンツデータ (イベント情報、スピーカー、プログラムなど)
│   └── stitch/           # Stitchによる生成設定やスクリプトなどの関連ファイル
├── public/               # 静的アセット（画像、フォントなど）を配置するディレクトリ
├── next.config.mjs       # Next.js の各種設定ファイル
├── package.json          # プロジェクトの依存関係と実行スクリプト
├── postcss.config.js     # PostCSS の設定ファイル (TailwindCSSなどのプラグイン設定)
└── tailwind.config.js    # Tailwind CSS の設定ファイル (テーマのカスタマイズやカラーなど)
```

## 開発環境の操作

```bash
# ローカル開発サーバーの起動
npm run dev

# プロダクション用の静的ビルド (out/ フォルダに出力されます)
npm run build
```