# web-kage — Project rules for Claude Code

This repository is a **template monorepo for cloning websites**. It is designed to be approachable by **non-engineers** (designers, students, hobbyists) as well as engineers — so the agent should do as much of the heavy lifting as possible and never assume framework knowledge.

## Audience

- A user may give nothing more than a URL and "clone this site".
- A user may not know git, npm, or any framework. Do not require them to understand build tools.
- Default mode is: **the agent decides, the agent runs the commands, the user reviews the result.**
- Surface a one-line preview command (`python3 -m http.server`) the user can run themselves to see progress.

## Tech stack (hard rules)

- Use **HTML / CSS / vanilla JavaScript** only.
- Do **not** use frameworks (React, Vue, Svelte, Next.js, …), transpilers (TypeScript, Babel), or bundlers (Vite, webpack, …).
- Load libraries via **CDN `<script>` / `<link>` tags**. Never `npm install` libraries into the repo.
  - Recommended: [Swiper](https://swiperjs.com/), [GSAP](https://gsap.com/).
- Server logic — only when the cloned site genuinely requires it — goes into `sites/<site-name>/functions/` as [Cloudflare Pages Functions](https://developers.cloudflare.com/pages/functions/).

## Directory rules

- Each cloned site lives in `sites/<site-name>/` and is fully self-contained.
- `<site-name>` is **kebab-case** (e.g. `apple-vision-pro`, `stripe-landing`, `linear-method`).
- Always start a new clone by copying `templates/starter/` — never scaffold from scratch.
- Do not create shared assets directly under `sites/`. Each site brings its own.

## Workflow rules (must be followed for every change)

1. Create a branch:
   - `feat/clone-<site-name>` for a new clone
   - `chore/<topic>` or `fix/<topic>` for everything else
2. Never commit directly to `main`.
3. When work is done, open a PR with `gh pr create`.
4. **After the PR is open, always run `/security-review` in Claude Code.**
5. Address findings, then merge.

## Things to avoid

- Adding `package.json`, `node_modules/`, or any build config under `sites/`.
- Inlining a framework runtime (React/Vue/Svelte) — even via CDN.
- Committing a target site's logos, photography, or proprietary brand fonts. Reproduce layout and CSS, not the IP. Use placeholders or self-generated alternatives.
- Auto-deploying anywhere. Cloudflare Pages deployment is documented in [docs/cloudflare-pages.md](docs/cloudflare-pages.md) and is run manually per site.

## References

- Skills, MCP servers, and plugins used by this repo: [docs/skills.md](docs/skills.md)
- Cloudflare Pages deployment: [docs/cloudflare-pages.md](docs/cloudflare-pages.md)
- Project-local clone skill: [.claude/skills/clone-website-vanilla/SKILL.md](.claude/skills/clone-website-vanilla/SKILL.md)
