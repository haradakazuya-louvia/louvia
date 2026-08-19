# Louvia コーポレートサイト

Louvia（システム開発・SES・Webサイト制作）のコーポレートサイトです。Next.js (App Router) + TypeScript + Tailwind CSS v4 で構築しています。

## セットアップ

```bash
npm install
```

お問い合わせフォームのメール送信には [Resend](https://resend.com) を使用しています。`.env.example` を参考に `.env.local` を作成し、必要な値を設定してください。

```bash
cp .env.example .env.local
```

| 変数名 | 説明 |
| --- | --- |
| `RESEND_API_KEY` | Resendダッシュボードで発行するAPIキー |
| `RESEND_FROM_EMAIL` | 送信元アドレス。ドメイン未認証の間は空欄でOK（`onboarding@resend.dev` から送信されます） |

## コマンド

```bash
npm run dev      # 開発サーバー起動 (http://localhost:3000)
npm run build    # 本番ビルド
npm run start    # 本番サーバー起動
npm run lint     # ESLint チェック
```

## ページ構成

- `/` — トップページ
- `/about` — 会社紹介（理念・会社概要・代表メッセージ）
- `/services` — サービス詳細
- `/contact` — お問い合わせフォーム（Resend経由でメール送信）
- `/privacy` — プライバシーポリシー

詳細なアーキテクチャは [CLAUDE.md](./CLAUDE.md) を参照してください。

## デプロイ

[Vercel](https://vercel.com) へのデプロイを想定しています。デプロイ先の環境変数にも `RESEND_API_KEY` / `RESEND_FROM_EMAIL` の設定が必要です。
