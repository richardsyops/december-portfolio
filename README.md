# Richard — December Edition

A responsive, recruiter-facing portfolio and 2026 year-in-review experience for Richard (Frontend & Software Engineer).

## Preview
After enabling GitHub Pages for this repository, the site is available at:

`https://richardsyops.github.io/december-portfolio/`

The repository is deployable on any static host. Open `index.html` for a local preview; live GitHub profile and repository data require an internet connection.

## Stack
- Semantic HTML5
- Modern CSS3 custom properties and three visual themes
- Bootstrap 5.3 via CDN
- Modular Vanilla JavaScript (ES6+)
- GitHub REST API for public profile and repository metadata

No framework, bundler, build step, backend, API key or secret is required.

## Features
- Winter Tech, Detty December and Minimalist Editorial themes
- Persistent theme, light/dark mode and festive-effects preferences
- Reduced-motion support and a capped, lower-frame-rate canvas effect
- New Year 2027 countdown and scroll-triggered counters
- 2026 Dev Wrapped share/copy summary
- GitHub project metadata with curated fallback descriptions
- Session-cached GitHub data, request timeouts and graceful API fallback
- Category filters and architecture-detail modal
- Validated contact composer with clipboard fallback and honest static-site messaging
- Canonical URL, social metadata, Person JSON-LD, robots.txt and sitemap.xml
- Keyboard focus visibility, skip link, semantic landmarks and accessible loading feedback

## Project structure
```
index.html
PLAN.md
README.md
robots.txt
sitemap.xml
assets/mark.svg
css/style.css
js/main.js
js/projects.js
js/themes.js
scripts/check_site.py
```

## GitHub data and fallback
The page requests the public repository list and profile for `richardsyops`. Successful responses are cached in the current browser tab for 15 minutes to reduce repeated API calls. Requests time out instead of leaving the project area in a permanent loading state. If GitHub is rate-limited or unavailable, the curated project cards remain usable. The public repository total comes from the profile's `public_repos` field; stars and languages are only shown when GitHub returns them.

## Contact form boundary
This is a static frontend with no server-side form endpoint. The form validates the visitor's details and copies a formatted message to the clipboard; the visitor can then contact Richard through the linked GitHub profile. Clipboard failures are reported rather than falsely claiming success. A real email endpoint requires a verified destination and service configuration.

## Verification
Run the static checks locally:

```bash
node --check js/main.js
node --check js/projects.js
node --check js/themes.js
python3 scripts/check_site.py
```

GitHub Actions runs the same checks for pushes to the development branch and pull requests targeting `main`.

## Deployment
1. Open **Settings → Pages**.
2. Choose **Deploy from a branch**, select `main` and `/(root)`.
3. Save and wait for GitHub Pages to publish.

The root `index.html` and relative asset paths are configured for this deployment model. The preview URL above should only be considered live after Pages reports a successful deployment.

## QA boundary
Automated checks cover JavaScript syntax, local references, duplicate IDs, in-page anchors, image alt attributes, key SEO metadata and JSON-LD validity. They do not replace real browser testing. Verify the site on an Android phone, desktop browser, keyboard-only navigation and a reduced-motion configuration before merging.
