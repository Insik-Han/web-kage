# sites/

各クローンサイトをこのディレクトリ配下に配置する。

## 命名規則

- ディレクトリ名は **kebab-case**
- 元サイトを連想できる名前にする (例: `apple-vision-pro`, `stripe-landing`, `linear-app`)

## 追加手順

```bash
git checkout -b feat/clone-<site-name>
cp -r templates/starter sites/<site-name>
cd sites/<site-name>
python3 -m http.server 8080  # http://localhost:8080 で確認
```

詳しくはルートの [README.md](../README.md) を参照。
