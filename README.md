# web-kage

あらゆる Website のクローンを HTML / CSS / 素の JavaScript のみで再現していくモノレポ。

## ディレクトリ構成

```
web-kage/
├── sites/                # 各クローンサイトを配置
├── templates/starter/    # 新規クローン作成時のひな形
└── docs/                 # スキル / Cloudflare Pages 等の運用メモ
```

## 新規クローンの追加手順

```bash
# 1. branch を切る
git checkout -b feat/clone-<site-name>

# 2. ひな形をコピー
cp -r templates/starter sites/<site-name>

# 3. ローカルでプレビュー
cd sites/<site-name> && python3 -m http.server 8080

# 4. PR 作成
git push -u origin feat/clone-<site-name>
gh pr create

# 5. Claude Code 上で security-review を実行
#    /security-review

# 6. 指摘を反映してから merge
```

## 技術スタック

- **HTML / CSS / 素の JavaScript** のみ
- アニメーション: [GSAP](https://gsap.com/) (CDN)
- スライダー: [Swiper](https://swiperjs.com/) (CDN)
- server logic が必要な場合のみ [Cloudflare Pages Functions](https://developers.cloudflare.com/pages/functions/) を当該サイト配下の `functions/` に置く

## 利用 Skill / MCP

[docs/skills.md](docs/skills.md) を参照。
