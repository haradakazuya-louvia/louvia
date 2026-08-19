# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## コマンド

```bash
npm run dev      # 開発サーバー起動 (http://localhost:3000)
npm run build    # 本番ビルド
npm run start    # 本番サーバー起動
npm run lint     # ESLint チェック
```

## アーキテクチャ

Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 で構成された Louvia 社の企業HP。

### ルーティング

`src/app/` 配下の `page.tsx` が各ページに対応する：

- `/` → `src/app/page.tsx` — トップページ（ヒーロー・サービス概要・強み・CTA）
- `/about` → `src/app/about/page.tsx` — 会社紹介・代表プロフィール
- `/services` → `src/app/services/page.tsx` — サービス詳細
- `/contact` → `src/app/contact/page.tsx` — お問い合わせフォーム（クライアントコンポーネント）

### 共通レイアウト

`src/app/layout.tsx` が全ページを `<Header>` と `<Footer>` で囲む。フォントは `Noto_Sans_JP`。

- `src/components/Header.tsx` — スティッキーヘッダー。`usePathname` でアクティブリンク判定。スマホ向けハンバーガーメニュー付き（`"use client"`）
- `src/components/Footer.tsx` — サーバーコンポーネント。著作年は `new Date().getFullYear()` で動的生成

### お問い合わせフォーム

`/contact` はクライアントコンポーネント（`"use client"`）。送信後は完了メッセージを表示するのみで、メール送信処理は未実装（TODO コメントあり）。実装時は Resend または SendGrid を使う想定。

### スタイリング

Tailwind CSS v4 を使用。カラーパレットは `slate-800`（ダーク）・`blue-600`（アクセント）・`gray-50`（背景）を基調とする。
