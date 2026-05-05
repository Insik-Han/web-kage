# web-kage

A template monorepo for cloning any website using **only HTML, CSS, and vanilla JavaScript** — driven by Claude Code.

> Designed for engineers and non-engineers alike. You give a URL; the agent does the heavy lifting and ships a static site.

## Repository layout

```
web-kage/
├── sites/                # One folder per cloned site
├── templates/starter/    # Boilerplate copied when starting a new clone
└── docs/                 # Notes on skills, MCP servers, Cloudflare deployment
```

## Cloning a website (the easy way)

Inside Claude Code, just say:

> "Clone https://example.com"

The bundled `clone-website-vanilla` skill takes it from there: it copies `templates/starter/` into `sites/<slug>/`, recreates the design with HTML/CSS/JS, opens a PR, and runs the security review.

## Cloning a website (manual steps, if you want them)

```bash
# 1. Create a branch
git checkout -b feat/clone-<site-name>

# 2. Copy the starter into a new site folder
cp -r templates/starter sites/<site-name>

# 3. Preview locally
cd sites/<site-name> && python3 -m http.server 8080
# → open http://localhost:8080

# 4. Open a pull request
git push -u origin feat/clone-<site-name>
gh pr create --fill

# 5. In Claude Code, run the security review
#    /security-review

# 6. Address any findings, then merge
```

## Tech stack (kept intentionally simple)

- **HTML / CSS / vanilla JavaScript** only.
- Animations: [GSAP](https://gsap.com/) via CDN.
- Carousels: [Swiper](https://swiperjs.com/) via CDN.
- Server logic (only when truly needed): [Cloudflare Pages Functions](https://developers.cloudflare.com/pages/functions/) under the site's own `functions/` folder.

No build step. No `node_modules/`. No bundlers. Open `index.html` and it works.

## Skills, MCP, and plugins

See [docs/skills.md](docs/skills.md) for the list and install commands.
