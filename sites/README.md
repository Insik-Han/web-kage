# sites/

One folder per cloned site lives here.

## Naming

- Folder names are **kebab-case**.
- Pick something that recalls the original site, e.g. `apple-vision-pro`, `stripe-landing`, `linear-app`.

## Adding a new clone

```bash
git checkout -b feat/clone-<site-name>
cp -r templates/starter sites/<site-name>
cd sites/<site-name>
python3 -m http.server 8080  # then open http://localhost:8080
```

See the root [README.md](../README.md) for the full workflow (PR, security review, merge).
