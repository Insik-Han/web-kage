# Skills, MCP servers, and plugins

This document lists the Claude Code extensions used by web-kage and how to install them. Run all install commands inside this repository (`/Users/gam0184/workspaces/me/web-kage`).

## Overview

| Type | Name | State | Config file |
|------|------|-------|-------------|
| Project skill | `clone-website-vanilla` | bundled in this repo | [.claude/skills/clone-website-vanilla/SKILL.md](../.claude/skills/clone-website-vanilla/SKILL.md) |
| MCP server | Swiper MCP | registered (project scope) | [.mcp.json](../.mcp.json) |
| Plugin | Cloudflare skills | install on demand (see below) | – |
| Plugin | GSAP skills | install on demand (see below) | – |

## 1. clone-website-vanilla (project skill)

- Location: [.claude/skills/clone-website-vanilla/SKILL.md](../.claude/skills/clone-website-vanilla/SKILL.md)
- Auto-loaded by Claude Code when this project is opened.
- Trigger: pass a URL and ask Claude to clone it. The skill follows web-kage's rules (HTML/CSS/JS only, `sites/<slug>/`, PR + `/security-review`).
- Origin: adapted from [JCodesMore/ai-website-cloner-template](https://github.com/JCodesMore/ai-website-cloner-template) (MIT). The Next.js scaffold is intentionally **not** used — only the workflow logic was kept and rewritten for vanilla HTML/CSS/JS.

## 2. Swiper MCP (project scope)

- Reference: <https://swiperjs.com/swiper-mcp>
- Purpose: gives Claude direct access to Swiper's options and API surface.
- Already configured in this repo's [.mcp.json](../.mcp.json) over HTTP transport (project scope).
- The first time Claude Code starts in this repo it will ask you to trust the server — approve it.
- Verify from a shell:
  ```bash
  claude mcp list
  ```

## 3. Cloudflare official skills (plugin)

- Repo: <https://github.com/cloudflare/skills> (Apache-2.0)
- Purpose: brings Workers / Pages / D1 / R2 / KV / Workers AI knowledge into Claude, plus slash commands and Cloudflare's official MCP servers.
- Install (run inside Claude Code):
  ```
  /plugin marketplace add cloudflare/skills
  /plugin install cloudflare@cloudflare
  ```
- Slash commands provided:
  - `/cloudflare:build-agent`
  - `/cloudflare:build-mcp`
- When to actually use it: only on sites that need server logic. Static clones don't need it.

## 4. GSAP skills (plugin)

- Repo: <https://github.com/greensock/gsap-skills> (MIT)
- Purpose: teaches Claude correct GSAP / Timeline / ScrollTrigger / plugin usage.
- Install (run inside Claude Code):
  ```
  /plugin marketplace add greensock/gsap-skills
  ```
  Or with the agent-agnostic CLI:
  ```bash
  npx skills add https://github.com/greensock/gsap-skills
  ```

## 5. /security-review

- Built-in slash command provided by Claude Code (or the Cloudflare/security plugin, depending on your environment).
- Required by web-kage's workflow on every PR.
- If unsure where it comes from in your install, run `/plugin` and check the plugin list.

## House rules

- For animations, follow the GSAP skills' guidance.
- For carousels, defer to the Swiper MCP and keep the configuration minimal.
- When writing Cloudflare Pages Functions, enable the Cloudflare skills plugin and use `/cloudflare:*` to scaffold.
