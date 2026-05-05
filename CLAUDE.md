# web-kage プロジェクトルール

このリポジトリは **Website をクローンして学習するためのモノレポ**。Claude Code は以下のルールを必ず守って作業すること。

## 技術スタック (厳守)

- **HTML / CSS / 素の JavaScript** のみで実装する
- フレームワーク (React / Vue / Svelte 等) ・トランスパイラ (TypeScript / Babel) ・バンドラ (Vite / webpack 等) は使用禁止
- ライブラリは **CDN 経由** で読み込む。`npm install` でローカルに展開しない
  - 推奨 CDN: [Swiper](https://swiperjs.com/), [GSAP](https://gsap.com/)
- server logic が必要な site のみ、当該 site 配下に `functions/` ディレクトリを作り [Cloudflare Pages Functions](https://developers.cloudflare.com/pages/functions/) で実装する

## ディレクトリ規約

- 各クローンサイトは `sites/<site-name>/` に配置
  - `<site-name>` は kebab-case (例: `apple-vision-pro`, `stripe-landing`)
- 新規クローンは必ず `templates/starter/` をコピーして開始
- 共通アセットを `sites/` 直下に置かない (各サイトで自己完結させる)

## 作業フロー (厳守)

1. **branch を切る** : `git checkout -b feat/clone-<site-name>` または `chore/<topic>` / `fix/<topic>`
2. main に直接 commit しない
3. 作業完了後 `gh pr create` で PR を作成
4. **PR 作成後に必ず `/security-review` slash command を実行する**
5. 指摘事項を反映してから merge

## やらないこと

- `.pen` ファイルの作成・編集 (Pencil 系ツールは本プロジェクト対象外)
- 本リポジトリ外への自動 deploy (Cloudflare Pages は手動 or 各 site の README で案内)
- 既存サイトのアセットを無断で再配布する形でのコミット (画像等は自前で用意 or プレースホルダで代替)

## 参考

- 利用 Skill / MCP / Plugin: [docs/skills.md](docs/skills.md)
- Cloudflare Pages の使い方: [docs/cloudflare-pages.md](docs/cloudflare-pages.md)
