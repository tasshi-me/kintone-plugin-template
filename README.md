# kintone-plugin-template

kintoneプラグインの開発テンプレート

## 概要

このテンプレートは、React + TypeScriptを使用してkintoneプラグインを開発するための基盤を提供します。モダンな開発環境とツールを備えており、すぐにプラグイン開発を開始できます。

## 特徴

- **React 19 + TypeScript**: 型安全な開発環境
- **Rsbuild**: 高速なビルドツール
- **エントリーポイント分離**: デスクトップ、モバイル、設定画面を個別に管理
- **コード品質管理**: ESLint + Prettierによる自動フォーマット
- **自動パッケージング**: cli-kintone (`plugin pack`) によるプラグインパッケージの生成
- **自動アップロード**: cli-kintone (`plugin upload`) による開発環境への自動アップロード
- **AIによる開発支援**: kintone MCP Server と kintone Documentation MCP Server の設定 (`.mcp.json`)

## 必要要件

- Node.js (`.node-version` で指定)
- pnpm (`mise.toml` で指定)

[mise](https://mise.jdx.dev/) を使う場合は、`mise install` でどちらもインストールできます。

## セットアップ

```bash
# 依存関係のインストール
pnpm install

# 秘密鍵の生成（初回のみ）
# 本番用 (private.ppk) と開発用 (private.dev.ppk) の2つを生成します
pnpm run keygen
```

本番用と開発用で鍵を分けているため、プラグインIDも別になります。
同じkintone環境に、本番用と開発用のプラグインを並べてインストールできます。

すでに `private.ppk` がある場合は、`pnpm run keygen:dev` で開発用の鍵だけを生成してください。

## 開発の流れ

### 1. プラグインの開発

```bash
# 開発サーバーの起動（ビルド + アップロード + 監視）
pnpm start
```

このコマンドは以下を実行します:

- ソースコードのビルド
- プラグインのパッケージング
- kintone環境への自動アップロード
- ファイル変更の監視と自動再ビルド

### 2. コードの編集

- `src/desktop/`: デスクトップ版のコード
- `src/mobile/`: モバイル版のコード
- `src/config/`: 設定画面のコード（React）
- `src/helpers/`: ヘルパー関数
- `src/types/`: 型定義

### 3. ビルド

```bash
# プロダクションビルド
pnpm run build

# JavaScriptのビルドのみ
pnpm run build:js

# プラグインパッケージの作成のみ
pnpm run build:package
```

ビルド成果物:

- `lib/`: ビルドされたJavaScript/CSSファイル
- `dist/plugin.zip`: kintoneにインストール可能なプラグインパッケージ (本番用)
- `dist/plugin.dev.zip`: 開発用のプラグインパッケージ (`pnpm start` や `pnpm run build:package:dev` で生成)

## コード品質

```bash
# リントチェック
pnpm run lint

# リントの自動修正
pnpm run fix
```

## プロジェクト構造

```text
.
├── src/
│   ├── config/          # 設定画面（React）
│   │   ├── App.tsx      # メインコンポーネント
│   │   ├── index.tsx    # エントリーポイント
│   │   └── style.css    # スタイル
│   ├── desktop/         # デスクトップ版
│   │   ├── index.ts
│   │   └── style.css
│   ├── mobile/          # モバイル版
│   │   ├── index.ts
│   │   └── style.css
│   ├── helpers/         # ヘルパー関数
│   └── types/           # 型定義
├── public/
│   ├── manifest.json    # プラグインマニフェスト (本番用)
│   └── manifest.dev.json # プラグインマニフェスト (開発用)
├── lib/                 # ビルド出力先
├── dist/                # プラグインパッケージ出力先
├── .env.example         # 環境変数のテンプレート
├── .mcp.json            # MCPサーバーの設定
├── rsbuild.config.ts    # Rsbuild設定
└── tsconfig.json        # TypeScript設定
```

## 環境変数の設定

`pnpm start`や`pnpm run upload`、kintone MCP Serverを使用する場合は、以下の環境変数を設定してください。
miseを使っている場合は、リポジトリ直下の `.env` に書くと自動で読み込まれます (`.env` はGitの管理対象外です)。

```bash
cp .env.example .env
```

```dotenv
KINTONE_BASE_URL=https://your-subdomain.cybozu.com
KINTONE_USERNAME=your-username
KINTONE_PASSWORD=your-password
```

詳細は[cli-kintone](https://cli.kintone.dev/guide/commands/plugin-upload/)のドキュメントを参照してください。

## AIによる開発支援 (MCP)

`.mcp.json` に次の2つのMCPサーバーを設定しています。

- [kintone Documentation MCP Server](https://cybozu.dev/ja/kintone/ai/kintone-documentation-mcp-overview/): cybozu.devのドキュメントを検索できるリモートMCPサーバー
- [kintone MCP Server](https://github.com/kintone/mcp-server): kintoneのアプリやレコードを操作できるローカルMCPサーバー (`@kintone/mcp-server`)

kintone MCP Serverは、上記の環境変数 (`KINTONE_BASE_URL`、`KINTONE_USERNAME`、`KINTONE_PASSWORD`) を使ってkintoneに接続します。

## カスタマイズ

### プラグイン情報の変更

`public/manifest.json`を編集して、プラグインの名前、説明、アイコンなどを変更してください。

`pnpm start`では、開発用の`public/manifest.dev.json`を使ってパッケージングします。
プラグイン名には、本番用のマニフェストでは「(リリース版)」、開発用のマニフェストでは「(開発版)」を付けています。
`manifest.json`を変更したときは、`manifest.dev.json`も合わせて更新してください。

### 機能の追加

1. 必要なファイル（`src/desktop/`, `src/mobile/`, `src/config/`）を編集
2. 必要に応じて`src/helpers/`にヘルパー関数を追加
3. `pnpm start`で変更を確認

## スクリプト一覧

| コマンド                     | 説明                                             |
| ---------------------------- | ------------------------------------------------ |
| `pnpm start`                 | 開発サーバー起動（ビルド + アップロード + 監視） |
| `pnpm run build`             | プロダクションビルド                             |
| `pnpm run build:js`          | JavaScriptのビルドのみ                           |
| `pnpm run build:package`     | プラグインパッケージの作成のみ                   |
| `pnpm run build:package:dev` | 開発用マニフェストでプラグインパッケージを作成   |
| `pnpm run lint`              | リントチェック                                   |
| `pnpm run fix`               | リントの自動修正                                 |
| `pnpm run upload`            | 開発用プラグインのアップロード                   |
| `pnpm run keygen`            | 本番用・開発用の秘密鍵の生成                     |
| `pnpm run keygen:dev`        | 開発用の秘密鍵の生成                             |

## ライセンス

MIT

## 作者

tasshi <tasshi.me@gmail.com>

## 参考リンク

- [cybozu developer network](https://cybozu.dev/ja/kintone/)
- [cli-kintone](https://cli.kintone.dev/)
- [Rsbuild](https://rsbuild.rs/)
- [React](https://react.dev/)
