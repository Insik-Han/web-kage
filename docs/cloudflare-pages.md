# Cloudflare Pages deployment (skill)

Use this only for sites that require server logic. A purely static clone does **not** need to be deployed — opening `index.html` (or `python3 -m http.server`) is enough.

## Layout convention

```
sites/<site-name>/
├── index.html           # static assets
├── styles/
├── scripts/
├── functions/           # ← Pages Functions (plain JS, no TypeScript)
│   └── api/hello.js
└── _routes.json         # optional, only if you need explicit routing
```

## Local development

```bash
# Use wrangler via npx — do not install it globally.
cd sites/<site-name>
npx wrangler@latest pages dev .
```

## Manual deployment

```bash
cd sites/<site-name>
npx wrangler@latest pages deploy . --project-name=<site-name>
```

> Authenticate with `npx wrangler login` when prompted. Tokens must never be committed; `.wrangler/` and `.dev.vars` are already excluded by `.gitignore`.

## Writing a Function

```js
// sites/<site-name>/functions/api/hello.js
export async function onRequest(context) {
  return new Response(JSON.stringify({ hello: "web-kage" }), {
    headers: { "content-type": "application/json" },
  });
}
```

Reference: <https://developers.cloudflare.com/pages/functions/>
