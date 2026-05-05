# Cloudflare Pages デプロイ手順 (skill)

server logic が必要な site のみで使用する。基本のクローンサイト (静的) では deploy 不要。

## ディレクトリ規約

```
sites/<site-name>/
├── index.html           # 静的アセット
├── styles/
├── scripts/
├── functions/           # ← Pages Functions (TypeScript ではなく JS で書く)
│   └── api/hello.js
└── _routes.json         # 必要に応じて
```

## ローカル開発

```bash
# wrangler を npx 経由で利用 (グローバル install しない)
cd sites/<site-name>
npx wrangler@latest pages dev .
```

## デプロイ (手動)

```bash
cd sites/<site-name>
npx wrangler@latest pages deploy . --project-name=<site-name>
```

> 認証は `npx wrangler login` で都度実施。トークンはコミットしないこと (`.gitignore` で `.wrangler/` `.dev.vars` を除外済み)。

## Functions の書き方

```js
// sites/<site-name>/functions/api/hello.js
export async function onRequest(context) {
  return new Response(JSON.stringify({ hello: "web-kage" }), {
    headers: { "content-type": "application/json" },
  });
}
```

詳細は <https://developers.cloudflare.com/pages/functions/> 参照。
