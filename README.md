# Personal Website Builder

Source repository for [jianchao.xyz](https://jianchao.xyz) — the personal website and blog of Jianchao Li.

## Tech Stack

- **Static Site Generator**: [Hugo](https://gohugo.io/) v0.155.1 (pinned in CI). Blowfish declares support for Hugo up to 0.154.5, so builds print a harmless module-compatibility warning.
- **Theme**: [Blowfish](https://github.com/nunocoracao/blowfish)
- **Styling**: Tailwind CSS (via Blowfish)
- **Deployment**: GitHub Pages via GitHub Actions
- **Analytics**: Google Analytics
- **Comments**: [Giscus](https://giscus.app/) (GitHub Discussions)

## Local Development

```bash
# Start development server
hugo server --printI18nWarnings

# Visit http://localhost:1313
```

## Build & Deploy

Pushes to the `master` branch automatically trigger a [GitHub Actions workflow](.github/workflows/hugo.yml) that builds the site with `hugo --minify` and deploys it to GitHub Pages.

## Repository Structure

```
jianchao-li.github.io/
├── .github/workflows/   # GitHub Actions deployment workflow
├── assets/
│   ├── css/custom.css   # Custom style overrides
│   └── img/             # Author image
├── config/_default/     # Hugo configuration (site, params, menus, languages)
├── content/
│   ├── about/           # About page with professional timeline
│   ├── disclaimer/      # Investing disclaimer and views-are-my-own (linked from the footer and after each investing post)
│   ├── posts/           # Blog posts
│   ├── privacy/         # Privacy notice (linked from the footer); update it when adding trackers or embeds
│   ├── projects/        # Project showcases
│   └── topics/          # Topic hubs (investing, ai, software-engineering)
├── layouts/
│   ├── _default/_markup/  # Math passthrough render hooks (KaTeX)
│   ├── partials/
│   │   ├── _funcs/get-page-images.html  # Social images (og:image) served at 1200x630
│   │   ├── comments.html                # Giscus comments (lazy-loaded)
│   │   ├── head.html                    # Blowfish head + SEO fixes (description, noindex, rel=me)
│   │   ├── schema.html                  # JSON-LD @graph: WebSite, Person, ProfilePage, BlogPosting, breadcrumbs
│   │   ├── vendor.html                  # Blowfish vendor scripts; jQuery only with the gallery shortcode
│   │   └── home/custom.html             # Topic-led homepage (homepage.layout = "custom")
│   ├── shortcodes/playground.html       # Deep link into Portfolio Playground under a chart or table
│   ├── 404.html         # Custom 404 page
│   ├── home.rss.xml     # Home RSS feed: posts only
│   └── robots.txt       # robots.txt template
├── static/
│   ├── demos/           # Standalone interactive demos (math, browser ML)
│   └── ...              # Favicons, CNAME
└── themes/blowfish/     # Blowfish theme (git submodule)
```

## SEO Notes

- `description` in front matter drives the meta description, og:description and JSON-LD; `summary` is only the list-card text. Keep descriptions under about 160 characters.
- The author's Person facts (job, employer, schools, `sameAs` profiles) live in `[en.params.author]` in `config/_default/languages.toml`. Keep them consistent with `content/about/index.md`.
- Posts are grouped by a single `topics` value (investing, ai, software-engineering); there are no tags. The topic hubs live at `/investing/`, `/ai/` and `/software-engineering/` (`content/topics/`, `layouts/topics/term.html`) and are indexable. Every hub has the same layout: a one-line intro, then all its posts, newest first. A hub's optional `tools` list (Investing: Portfolio Playground) shows those project pages above the posts. The Projects page (`layouts/projects/list.html`) and the all-posts archive (`layouts/posts/list.html`, one section per year, on a single page) use the same layout. So does About (`layouts/_default/about.html`), whose career and education timeline comes from `timeline` in `content/about/index.md`. The homepage stacks the hubs one after another, each with its newest 3 posts as featured-image cards, and each post ends with "Read next" cards for the newest other posts in its topic.
- Portfolio Playground, the backtesting app, is linked from three places, all built from `playgroundURL` in `config/_default/params.toml`: the `playground` shortcode (a caption-sized link under a chart or table that uses market data, opening the app preloaded with that scenario; its parameters are documented in `layouts/shortcodes/playground.html`), the investing hub's `playgroundStarts` (ready-made backtests under the Tools card) and its `playgroundNote` (one line after each investing post's "Read next" cards). The project page and older posts still hard-code the app's URL.
- Investing posts don't carry their own disclaimer section. The investing hub's `disclaimerNote` adds one line linking to `/disclaimer/` after each of its posts (in `layouts/partials/related.html`), and the footer links to it too. Portfolio Playground's own disclaimers are in the app's terms of use, which the disclaimer page and the project page link to.
- Old tag pages redirect through `aliases`: each `/tags/<name>/` goes to the topic hub or project it was about (e.g. `/tags/finance/` to `/investing/`, `/tags/pytorch/` to `/ai/`, `/tags/yfinance/` to the Portfolio Playground project), and `/tags/` and `/categories/` go to `/posts/`. Keep these when renaming hubs or projects.
- `head.html`, `schema.html` and `vendor.html` override Blowfish v2.97.0. Re-diff them against the theme when updating the submodule.
- The static demo pages under `static/demos/` hard-code their canonical URL host.

## License

Content is copyright Jianchao Li, except third-party figures, which credit their sources in the caption. The [Blowfish theme](https://github.com/nunocoracao/blowfish) is MIT licensed.
