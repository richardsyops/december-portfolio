# December Edition — Optimization Plan

## Product direction
A recruiter-facing, editorial portfolio for Richard (Frontend & Software Engineer). Preserve the existing December Edition identity, three themes and authored project context while improving speed, clarity, accessibility, discoverability and reliability.

## Six delivery phases

1. **Foundation and performance** — remove CSS import blocking, preload only essential origins, reduce canvas work, cache public GitHub responses, add request timeouts and avoid unnecessary rendering.
2. **Visual refinement** — preserve the three themes, improve focus visibility, responsive controls and reduced-motion behavior without adding decorative clutter.
3. **Project showcase** — retain curated project context, GitHub metadata and architecture notes; do not invent screenshots, client outcomes, production status or metrics.
4. **Useful features** — improve the existing Wrapped and contact interactions. A downloadable CV requires verified CV content; testimonials require genuine approved quotes; a real contact endpoint requires a confirmed destination and service configuration.
5. **SEO and security** — canonical URL, social metadata, Person JSON-LD, robots.txt, sitemap.xml, safe external links and honest form boundaries.
6. **Testing and deployment** — automated syntax and static-site checks, then manual mobile/desktop, keyboard, browser and Lighthouse review before merge.

## Architecture
- `index.html`: semantic page structure, SEO metadata, structured data and Bootstrap 5.3 CDN.
- `css/style.css`: design tokens, responsive layout, three theme palettes, focus styles and reduced-motion support.
- `js/themes.js`: theme persistence, mode switching, effects preference and capped canvas particle engine.
- `js/projects.js`: GitHub API loading, session cache, timeout handling, curated fallback, filtering and project modal.
- `js/main.js`: countdown, typing, counters, Wrapped sharing and contact-form validation/copy.
- `scripts/check_site.py`: static HTML, local reference, accessibility-basics and SEO checks.

## Non-negotiable accuracy rules
- Never fabricate testimonials, project screenshots, user counts, commit totals or client outcomes.
- Do not describe the static contact composer as an email sender.
- Keep demo and experimental project boundaries visible.
- Keep changes on a feature branch until the owner has reviewed the pull request.
