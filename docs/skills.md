# 利用 Skill / MCP / Plugin

web-kage で活用する Claude Code 拡張のメモ。Step 2 (`chore/install-skills` branch) で実際に導入する。

## 1. Cloudflare 公式 skills (Plugin)

- リポジトリ: <https://github.com/cloudflare/skills>
- 役割: Workers / Pages / D1 / R2 / KV / Workers AI 等の知識を Claude に与える + slash command + MCP 連携
- 導入手順:
  1. Claude Code 上で `/plugin` を起動
  2. marketplace から `cloudflare/skills` を選択
  3. project scope でインストール (本リポジトリ専用)
- 関連 MCP server: [Cloudflare API MCP](https://developers.cloudflare.com/agents/model-context-protocol/mcp-servers-for-cloudflare/)

## 2. Swiper MCP

- 公式: <https://swiperjs.com/swiper-mcp>
- 役割: Swiper のオプション・API 仕様を Claude が直接参照できるようにする
- 導入手順:
  1. 公式ページの "Add to Claude Code" 手順に従い `.mcp.json` (project scope) に追記
  2. もしくは `claude mcp add swiper <url>` 形式で登録 (公式手順を再確認すること)

## 3. GSAP skills

- リポジトリ: <https://github.com/greensock/gsap-skills>
- 役割: GSAP / ScrollTrigger / Flip 等のアニメーション実装ガイドを Claude に提供
- 導入手順:
  1. README に従い `/plugin` 経由で project scope で install
  2. CDN 経由で `gsap@3` を読み込む構成に合わせて使う

## 4. AI website cloner template

- リポジトリ: <https://github.com/JCodesMore/ai-website-cloner-template>
- 役割: Web サイトクローンのプロンプト / scaffold / プロジェクト構成の参考
- 取り扱い:
  - 全体を submodule にせず、参考実装を `templates/starter/` に取り込む
  - ライセンス (MIT 想定) を確認の上、必要部分のみ反映する

## 5. /security-review

- どの plugin から提供されているかは Step 2 で確認
- 各 PR 作成後に必ず実行する運用
