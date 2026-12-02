# Typography

The two GoatAI typefaces and how they divide the work, from the Brand Guidelines v0.3: a precise sans for everything, and a warm editorial serif for the human voice.

Source: [src/app/layout.tsx](../src/app/layout.tsx) (font loading), [src/app/globals.css](../src/app/globals.css) (`--font-sans`, `--font-serif`, `em` styling), [src/components/logo.tsx](../src/components/logo.tsx) and [public/brand/](../public/brand/) (wordmark)

## Anatomy

- **DM Sans** (`font-sans`, the default): headlines, UI and body. The site uses three weights: Medium (500) for H1 page titles, Bold (700) for all other headings and display text, Medium for UI (buttons, badges, labels, footer column titles), Regular (400) for body; no SemiBold.
- **Newsreader Italic** (`font-serif`): accents, quotes, the human voice. On the site it is applied through `<em>`, so an accent is written as `Artificial Intelligence, <em>powered by humans.</em>`.

### Accent size

Newsreader Italic has a smaller x-height than DM Sans, so at the same font size it reads small. Every `<em>` is set at **1.1em** of the text around it, wherever it appears (titles, CTA lines, the footer motto), to match the x-heights. Measured from the served font files:

| Font                        | x-height (em) | DM Sans ÷ Newsreader |
| --------------------------- | ------------- | -------------------- |
| Newsreader Italic           | 0.4505        | —                    |
| DM Sans, opsz 36 (headings) | 0.4960        | 1.10                 |
| DM Sans, opsz 14 (text)     | 0.5035        | 1.12                 |

Don't give an `<em>` its own font size: set the size on the parent so the ratio holds. The exception is the h2, where `<em>` is reset to DM Sans and the 1.1 does not apply.

## Hierarchy

| Level   | Style                                                                                                                            |
| ------- | -------------------------------------------------------------------------------------------------------------------------------- |
| H1      | DM Sans Medium. May end on a Newsreader Italic phrase                                                                            |
| H2      | DM Sans Bold, as are h3 card titles, big numbers and CTA lines. Any `<em>` inside an h2 is reset to the heading font (see below) |
| Body    | DM Sans Regular, never smaller than 16 px on screen                                                                              |
| Eyebrow | The `eyebrow` utility: DM Sans Medium, 13 px, `uppercase`, 0.1em tracking, the eyebrow grey (see Eyebrow below)                  |

Captions, metadata, navigation and button labels may go below 16 px; running text may not.

### Optical size

DM Sans is loaded with its optical size axis (`opsz`, 9–40; `axes: ["opsz"]` in `layout.tsx`), and the site forces it instead of letting the browser follow the font size:

- **Headings and display text** (H1s and everything Bold) carry the `heading-36pt` utility: `font-optical-sizing: none; font-variation-settings: "opsz" 36`, the display cut, with tighter spacing and finer details, at any size.
- **All other text** is pinned to opsz 14 on `body`. The served font file's own default is opsz 9, so without this pin body text would render in the looser caption cut.

Newsreader is loaded without its optical size axis, so the setting does not reach the `<em>` accent.

The site sets no letter-spacing anywhere except on eyebrows: every other level, the Newsreader accent included, uses the fonts' default spacing. Don't add `tracking-*` utilities or `letter-spacing`.

### Eyebrow

The small label above a section title ("How we work") or a step of the home page trail ("Prove"). It is one style, defined once as the `eyebrow` utility in [src/app/globals.css](../src/app/globals.css), and nothing else on the site looks like it:

- DM Sans Medium, 13 px, `uppercase`.
- A constant 0.1em tracking. It is the only tracked text on the site: uppercase letters set tight read as cramped, and the extra air sets the eyebrow apart from the title below it.
- The eyebrow grey (`--eyebrow`), lighter than Ink, so it steps back behind the title it introduces (see [Colors](colors.md#text-color)).

Use `eyebrow` as is, adding only margins. Keep eyebrows few: one per section heading, plus the short step labels where a sequence needs naming. Don't use them for buttons, badges, footer column titles or metadata, and don't put them on dark surfaces.

The brandbook's H2 sample is a Newsreader Italic phrase continuing the H1 ("Smarter work, _built around people._"). The site keeps that pairing inside the H1 and reserves the serif accent for H1 titles, so section headings stay in one font.

## Wordmark

The logo's "GoatAI" is DM Sans Bold with a tighter, custom tracking, outlined to curves in the official lockup: the site draws it from `public/brand/goatai-logo.svg` and never retypes it (see [Logo](logo.md)). "AI" is always capitalised and never separated from "Goat" by a space. Below 120 px of lockup width use the pictogram alone; the pictogram's own minimum is 32 px.

## Do / Don't

- Do use Newsreader Italic for one phrase, never a paragraph.
- Do keep body text at 16 px or more on screen.
- Do add `heading-36pt` to every new heading or display text (H1 Medium, the rest Bold).
- Don't use SemiBold. H1s are Medium and other headings Bold; inside running text, emphasis is the Newsreader accent, not weight.
- Don't stretch, outline, rotate, recolor or add effects to the logo, and don't put it on low-contrast backgrounds.
