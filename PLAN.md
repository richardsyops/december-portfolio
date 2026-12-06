# December Edition — Implementation Plan

## Product direction
A recruiter-facing, editorial year-in-review portfolio for Richard (Frontend & Software Engineer). The experience combines a high-contrast engineering aesthetic with a visitor-controlled seasonal layer. Content remains useful after December; festive effects are optional decoration, never required for navigation.

## Architecture
- `index.html`: semantic page structure, Bootstrap 5.3 CDN, accessible controls and modal shell.
- `css/style.css`: design tokens, responsive layout, three theme palettes, light-mode overrides, reduced-motion support.
- `js/themes.js`: theme persistence, mode switching, effects preference and canvas particle engine.
- `js/projects.js`: GitHub public API loading, curated fallback projects, filtering and project modal rendering.
- `js/main.js`: countdown, typing, counters, year summary sharing, navigation and contact-form validation.
- `assets/mark.svg`: lightweight brand mark.

## Design tokens
- Base: ink backgrounds, warm paper text, muted slate, fine borders.
- Winter Tech: icy cyan and blue.
- Detty December: gold, emerald and electric violet.
- Minimalist Editorial: parchment, muted gold and restrained contrast.
- Typography: system sans for interface, Georgia editorial display headings.
- Layout: Bootstrap grid plus custom max-width containers and fluid spacing.

## Interaction rules
- Theme, light/dark mode and festive effects persist in localStorage.
- All controls are keyboard accessible and labelled.
- Canvas animation pauses when effects are disabled, the tab is hidden, or reduced motion is requested.
- Project API failure falls back to verified repository names and descriptions; unknown stars/languages are not fabricated.
- Project modal content is authored from available project context and clearly framed as a project overview.
- Contact form validates locally and prepares a message for the visitor to copy; no backend or private email address is assumed.

## Verification
- Static HTML structure and relative asset paths reviewed.
- JavaScript modules use browser-native APIs only.
- Responsive styles cover mobile, tablet and desktop.
- No build step, framework, secrets or third-party form endpoint.
