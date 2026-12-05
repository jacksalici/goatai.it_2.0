# GoatAI website — maintenance branch

This branch serves only the "under construction" page while the 2.0 site is built on `main`. It is deploy-only: never merge it into `main`. See [docs/maintenance-page.md](docs/maintenance-page.md).

## Stack

- [Next.js](https://nextjs.org) (App Router) + React + TypeScript
- Fonts from [Fontsource](https://fontsource.org) packages (Poppins, Newsreader)
- [`bun fmt`](https://bun.com/docs/format) for formatting

## Getting started

```bash
bun install
bun run dev    # http://localhost:3000
bun run build  # production build
bun run format # format (bun fmt)
bun run check  # format check and type check (bun fmt + tsc)
```

## Structure

```
docs/                         # docs (start at docs/index.md)
next.config.ts                # redirects every other path to /
public/assets/                # logo and goat drawing
src/app/layout.tsx            # metadata and font imports
src/app/page.tsx              # the maintenance page, reopening date
src/app/globals.css           # all styles
src/app/icon.svg              # favicon (apple-icon.png: home-screen icon)
src/components/countdown.tsx  # countdown to the reopening date
```
