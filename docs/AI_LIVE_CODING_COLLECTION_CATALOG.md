# ai_live_coding リポジトリ移行カタログ

最終更新: 2026-08-11

このカタログは、別々に存在していた `ai_live_coding` 系リポジトリを `ai_live_coding-demo` へ統合し、元リポジトリを片付けられる状態にするための記録である。

## 移行結果

| 元リポジトリ | 作業ファイル数 | 保存先 | Git履歴 |
| --- | ---: | --- | --- |
| `ai_live_coding-test` | 57 | `archive/ai-live-coding-repositories/ai_live_coding-test/` | `archive/git-history/ai_live_coding-test.bundle` |
| `ai_live_coding-20260405` | 37 | `archive/ai-live-coding-repositories/ai_live_coding-20260405/` | `archive/git-history/ai_live_coding-20260405.bundle` |
| `ai_live_coding-20260517` | 290 | `archive/ai-live-coding-repositories/ai_live_coding-20260517/` | `archive/git-history/ai_live_coding-20260517.bundle` |
| `ai_live_coding-20260517/companion-core` | 上段に内包 | 上段の `companion-core/` | `archive/git-history/ai_live_coding-20260517-companion-core.bundle` |

`ai_live_coding-20260517` の作業ファイルには、移行時点で未コミットだった変更4件と未追跡ファイル13件も含まれる。

## 元リポジトリ

| リポジトリ | remote URL |
| --- | --- |
| `ai_live_coding-test` | `git@github.com:mokunobu/ai_live_coding-test.git` |
| `ai_live_coding-20260405` | `https://github.com/mokunobu/ai_live_coding-20260405.git` |
| `ai_live_coding-20260517` | `https://github.com/mokunobu/ai_live_coding-20260517.git` |

## 保存範囲

作業ツリーは元のディレクトリ構造を維持して保存した。ソース、設定、文書、画像、静的出力 `out`、Obsidian設定、未コミットファイルを含む。

除外したもの:

- `.git`: Git bundleとして別保存
- `node_modules`: `package-lock.json` から再生成する依存パッケージ
- `.next`: Next.jsのビルド生成物
- `.DS_Store`: macOSの管理ファイル

## 検証結果

2026-08-11に次を確認した。

- 3リポジトリすべてで、除外対象を除いた `rsync` 差分は0件
- `ai_live_coding-test`: 元57ファイル、保存先57ファイル
- `ai_live_coding-20260405`: 元37ファイル、保存先37ファイル
- `ai_live_coding-20260517`: 元291ファイルのうちサブモジュール管理用 `.git` 1件をbundleへ置換し、保存先290ファイル
- 4つのGit bundleはすべて `git bundle verify` に合格し、完全な履歴を保持

## 復元方法

作業ファイルだけを参照する場合は `archive/ai-live-coding-repositories/` 配下を使う。

Gitリポジトリとして復元する場合:

```bash
git clone archive/git-history/ai_live_coding-test.bundle ai_live_coding-test
```

未コミット状態を含む最新作業ファイルが必要な場合は、bundleからcloneした後、対応する保存先の内容を上書きする。

## 元リポジトリの片付け結果

2026-08-11に統合内容を `ai_live_coding-demo` の `main` へpushした後、次の片付けを実施した。

- ローカルの元リポジトリ3件を `/Users/mokunobu/.Trash/` へ移動
- GitHub上の元リポジトリ3件を読み取り専用のアーカイブ状態へ変更

GitHubリポジトリは削除していない。必要な場合はアーカイブを解除できる。ローカルの元リポジトリはゴミ箱を空にするまで復元できる。
