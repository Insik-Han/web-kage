---
name: clone-website-vanilla
description: Clone any public website into a vanilla HTML/CSS/JS folder under `sites/`. Use when the user provides a URL and asks to clone, recreate, or reproduce the site. Works strictly within the web-kage tech stack — no React/Next.js, no bundlers.
---

# clone-website-vanilla

Reproduces a target website inside `sites/<site-name>/` using **only HTML / CSS / vanilla JavaScript**. CDN-loaded Swiper / GSAP are allowed. No build tools, no frameworks, no transpilers.

## When to invoke

Trigger when the user says any of:
- "<URL> をクローンして"
- "Clone this site: <URL>"
- "Recreate <URL>"

If multiple URLs are passed, clone each one in its own `sites/<slug>/` directory.

## Hard rules (web-kage)

- Output goes into `sites/<site-name>/` (kebab-case slug derived from the domain or page).
- Start from `templates/starter/` (`cp -r templates/starter sites/<site-name>`). Do **not** scaffold a Next.js / React / Vite project.
- All scripts must be plain JS (no JSX, no TS). Libraries are loaded via CDN `<script>` tags (Swiper, GSAP).
- Server logic, if absolutely required, goes in `sites/<site-name>/functions/` as Cloudflare Pages Functions (vanilla JS `onRequest`).
- A new clone is a new git branch (`feat/clone-<site-name>`). Open a PR, then run `/security-review` before merge.
- **Do NOT** download the target's logo, original copy, or proprietary brand assets and commit them. Use placeholders or self-generated alternatives. Reproduce the layout/structure/CSS — not the IP.

## Pipeline

### 1. Reconnaissance
- Open the target URL in a browser (Chrome MCP / preview tools) and capture:
  - Viewport dimensions, dominant colors, typography stack, spacing rhythm
  - Section structure (hero / nav / cards / footer / etc.)
  - Interactions: scroll-triggered animations, sliders, hover/focus states
  - Responsive breakpoints (resize and re-screenshot at 375 / 768 / 1280)
- Save findings as a short notes file under `sites/<site-name>/NOTES.md` (gitignored if it contains scraped content; otherwise commit a redacted summary).

### 2. Foundation
- `cp -r templates/starter sites/<site-name>`
- Update `index.html` `<title>` and meta
- Translate design tokens (colors, type scale, spacing) into CSS custom properties in `styles/main.css`
- Decide which CDN libraries to enable (uncomment Swiper / GSAP `<link>` / `<script>` tags in `index.html`)

### 3. Build sections top-down
- Implement one section at a time: markup → CSS → behavior
- Prefer `gap`, `clamp()`, `aspect-ratio`, container queries — modern CSS over JS
- Use Swiper only when the original has a true carousel; otherwise use scroll-snap
- Use GSAP for non-trivial sequenced animations or ScrollTrigger; small one-shot animations should be CSS

### 4. Local verification
```bash
cd sites/<site-name>
python3 -m http.server 8080
# open http://localhost:8080
```
- Verify all breakpoints (375 / 768 / 1280)
- Open DevTools console — must be free of errors
- Check Lighthouse Performance & Accessibility (target ≥ 90)

### 5. PR + security-review
```bash
git push -u origin feat/clone-<site-name>
gh pr create --fill
```
Then in Claude Code:
```
/security-review
```
Address findings, push fixes, request re-review if needed, then merge.

## Slug naming

`<site-name>` is derived as: lowercased main domain segment + optional path hint, hyphenated.
- `https://www.apple.com/vision-pro/` → `apple-vision-pro`
- `https://stripe.com/` → `stripe-landing`
- `https://linear.app/method` → `linear-method`

## Anti-patterns (do not do)

- Adding `package.json`, `node_modules/`, `vite.config.*`, `next.config.*` anywhere under `sites/`
- Inlining a framework runtime (React/Vue/Svelte) — even via CDN
- Committing the target site's logo, photography, fonts (unless OFL/SIL-licensed and the file is included with proper attribution)
- Skipping `/security-review` after PR creation
