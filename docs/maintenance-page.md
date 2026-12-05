# Maintenance page

The "under construction" page that goatai.it serves while the 2.0 site is being built. It is the only page on the `maintenance` branch: every other path redirects to it.

Source: [src/app/page.tsx](../src/app/page.tsx), styles in [src/app/globals.css](../src/app/globals.css)

## Branch

`maintenance` is a deploy-only branch and is never merged into `main`, because merging it would delete the 2.0 site. Work on the 2.0 site continues on `main`. To reopen, deploy `main` again.

## Anatomy

- Header: the GoatAI logo (`public/assets/logo.svg`).
- Hero: the goat drawing (`public/assets/goat-maintenance.svg`), preloaded.
- Content: headline, lede, countdown to the reopening date, the "Business as usual" notice, and two contact cards (email, address with a Google Maps link).
- Footer: the footnote for the lede's asterisk and the copyright year.
- Favicons: the GoatAI pictogram on Ink, as `src/app/icon.svg` (browser tab) and `src/app/apple-icon.png` (home-screen icon), linked by Next's metadata file convention.

## Behavior

- Countdown ([src/components/countdown.tsx](../src/components/countdown.tsx)): shows placeholders until the browser takes over, then ticks every second. When the date passes it is replaced by a "refresh" message.
- Copyright year ([src/components/current-year.tsx](../src/components/current-year.tsx)): renders the build year, then the visitor's current year.
- Fit: on desktop the root font size scales with the viewport height between a floor and 16px, so the page fits without scrolling. Phones scroll normally.
- Routing: a temporary redirect in [next.config.ts](../next.config.ts) sends every path except `/assets/*`, `/_next/*`, `/icon.svg` and `/apple-icon.png` to `/`. A new public file or metadata route must be added to its exceptions, or it will redirect too.
- Reduced motion turns off the drawing's entrance animation and all transitions.

## Settings

- `REOPENING` in `page.tsx`: the reopening date-time. Update the visible "Back on" label next to it at the same time.
- `MAPS_URL` in `page.tsx`: the address link.
- `html { font-size }` in the desktop media query of `globals.css`: how far the page shrinks on short screens.

## Typography

A hybrid of old and new branding, deliberately different from the 2.0 type system: Poppins (400, 700) for sans and Newsreader (400, 400 italic) for serif. Both come from the `@fontsource` packages imported in [src/app/layout.tsx](../src/app/layout.tsx), so Next bundles and serves them; add a weight by importing its stylesheet there.
