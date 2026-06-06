# Opiniverse — デプロイ手順

## 1. Supabaseのセットアップ

1. https://supabase.com でアカウント作成
2. 「New project」を作成
3. Settings → API から以下をコピー:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - anon/public key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. SQL Editor を開き、`SUPABASE_SETUP.sql` の内容を全て貼り付けて実行

## 2. Vercelのセットアップ

1. https://vercel.com でアカウント作成（GitHubでログイン推奨）
2. GitHubに新しいリポジトリを作成して、このフォルダをプッシュ:
   ```bash
   git init
   git add .
   git commit -m "initial commit"
   git remote add origin https://github.com/あなたのユーザー名/opiniverse.git
   git push -u origin main
   ```
3. Vercelで「New Project」→ GitHubのリポジトリを選択
4. Environment Variables に以下を追加:
   - `NEXT_PUBLIC_SUPABASE_URL` = SupabaseのProject URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = Supabaseのanon key
5. 「Deploy」を押す → 数分で公開される

## 3. ドメインの設定（任意）

1. Vercel の Settings → Domains で独自ドメインを追加
2. お名前.com や Cloudflare でドメインを購入してDNSを設定

## ページ一覧

| URL | 内容 |
|-----|------|
| `/` | ランディングページ |
| `/signup` | サインアップ / ログイン |
| `/quiz` | 7問クイズ → タイプ判定 |
| `/map` | 宇宙地図 |
| `/planet/[id]` | 惑星詳細 |
| `/profile` | マイプロフィール・教典編集 |
| `/guidelines` | ガイドライン |

## 費用の目安（最初は全部無料）

- Vercel: 無料プランで十分（月100GBまで）
- Supabase: 無料プランで十分（500MBまで・50,000 MAU）
- ドメイン: 年間1,000〜2,000円
