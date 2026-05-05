# 利用 Skill / MCP / Plugin

web-kage で活用する Claude Code 拡張のメモ。下記コマンドはすべて、本リポジトリのルート `/Users/gam0184/workspaces/me/web-kage` で実行する想定。

## 概観

| 種類 | 名称 | 状態 | 設定ファイル |
|------|------|------|------------|
| Project skill | `clone-website-vanilla` | 同梱済 | [.claude/skills/clone-website-vanilla/SKILL.md](../.claude/skills/clone-website-vanilla/SKILL.md) |
| MCP server | Swiper MCP | `.mcp.json` で project scope に登録済 | [.mcp.json](../.mcp.json) |
| Plugin (skill bundle) | Cloudflare skills | 要 install (下記コマンド) | – |
| Plugin (skill bundle) | GSAP skills | 要 install (下記コマンド) | – |

## 1. clone-website-vanilla (project skill)

- 場所: [.claude/skills/clone-website-vanilla/SKILL.md](../.claude/skills/clone-website-vanilla/SKILL.md)
- Claude Code が project を開いたタイミングで自動で読み込まれる
- URL を渡してクローンを依頼すると、本プロジェクトのルール (HTML/CSS/JS のみ、`sites/<slug>/`、PR + /security-review) に沿って実行される
- 元ネタ: <https://github.com/JCodesMore/ai-website-cloner-template> (MIT) — Next.js 前提の部分は採用せず、ワークフローのみ vanilla 向けに翻案

## 2. Swiper MCP (project scope)

- 公式: <https://swiperjs.com/swiper-mcp>
- 役割: Swiper のオプション・API 仕様を Claude が直接参照できる
- 設定: 本リポジトリの [.mcp.json](../.mcp.json) に http transport で登録済 (project scope)
- 初回利用時 Claude Code が trust 確認を出すので承認すること
- CLI で確認したい場合:
  ```bash
  claude mcp list
  ```

## 3. Cloudflare 公式 skills (plugin)

- リポジトリ: <https://github.com/cloudflare/skills> (Apache-2.0)
- 役割: Workers / Pages / D1 / R2 / KV / Workers AI などの最新ガイドを Claude に与える + slash command + 公式 MCP server
- インストール (Claude Code 内で実行):
  ```
  /plugin marketplace add cloudflare/skills
  /plugin install cloudflare@cloudflare
  ```
- 関連 slash command:
  - `/cloudflare:build-agent`
  - `/cloudflare:build-mcp`
- 補足: server logic を実装する site でのみ実利用する。静的クローンには不要。

## 4. GSAP skills (plugin)

- リポジトリ: <https://github.com/greensock/gsap-skills> (MIT)
- 役割: GSAP / Timeline / ScrollTrigger / 各 plugin の正しい書き方を Claude に与える
- インストール (Claude Code 内で実行):
  ```
  /plugin marketplace add greensock/gsap-skills
  ```
  もしくは agent-agnostic CLI:
  ```bash
  npx skills add https://github.com/greensock/gsap-skills
  ```

## 5. /security-review

- PR 作成後に必ず実行する slash command
- Claude Code 標準提供 (`/security-review`)
- 提供元 plugin の確認は `claude plugin list` または `/plugin` UI で

## 利用ルール

- アニメーション関連は GSAP skills の指針に沿って実装
- スライダーは Swiper MCP のドキュメントを参照しつつ最小構成で
- Cloudflare Pages Functions を書く際は Cloudflare skills を有効にして `/cloudflare:*` 経由で雛形を取得
