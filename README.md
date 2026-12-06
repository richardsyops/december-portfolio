# Richard — December Edition

A responsive, recruiter-facing portfolio and 2026 year-in-review experience for Richard (Frontend & Software Engineer).

## Preview
After enabling GitHub Pages for this repository, the site will be available at:

`https://richardsyops.github.io/december-portfolio/`

The repository is also deployable on any static host. Open `index.html` directly for a local preview; GitHub project metadata refresh requires an internet connection.

## Stack
- Semantic HTML5
- Modern CSS3 with custom properties and three live themes
- Bootstrap 5.3 via CDN
- Modular Vanilla JavaScript (ES6+)
- GitHub REST API for public repository metadata

No framework, bundler, build step, backend, API key or secret is required.

## Features
- Winter Tech, Detty December and Minimalist Editorial themes
- Persistent theme, light/dark mode and festive-effects preferences
- Canvas snowfall / particles with reduced-motion and tab-visibility handling
- New Year 2027 countdown
- Typing tagline and scroll-triggered counters
- 2026 Dev Wrapped share/copy summary
- GitHub project metadata with curated fallback descriptions
- Category filters and Bootstrap project-detail modal
- Validated contact composer that copies a message for the visitor to send through GitHub

## Project structure
```
index.html
PLAN.md
README.md
assets/mark.svg
css/style.css
js/main.js
js/projects.js
js/themes.js
```

## GitHub data and fallback
The curated project list references repositories confirmed on the `richardsyops` account. On page load, the browser requests public repositories from `https://api.github.com/users/richardsyops/repos`. If GitHub is rate-limited or offline, curated project cards remain available. Live stars, language and repository totals are only displayed when returned by GitHub; the page does not invent those values.

## Contact form boundary
This is a static frontend with no server-side form endpoint. The form validates the visitor's details and copies a formatted message to the clipboard; the visitor can then contact Richard through the linked GitHub profile. No private email address or third-party form processor is embedded.

## Deployment
1. Push the repository to GitHub.
2. Open **Settings → Pages**.
3. Choose **Deploy from a branch**, select `main` and `/(root)`.
4. Save and wait for GitHub Pages to publish.

The root `index.html` and relative asset paths are configured for this deployment model.

## Accessibility and performance
- Semantic landmarks, skip link, labels and live feedback regions
- Keyboard-operable buttons and filters
- Reduced-motion support
- Canvas particle count and device pixel ratio are capped
- Animation pauses when the tab is hidden or effects are disabled

See [PLAN.md](PLAN.md) for the architecture and design-token plan.
