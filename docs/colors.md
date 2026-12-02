# Colors

The GoatAI palette and how much of each color a layout may use, from the Brand Guidelines v0.3. The site sets the mood with neutrals and uses brand colors only as accents: "mostly calm, sometimes bright".

Source: [src/app/colors.css](../src/app/colors.css) (palette and shadcn/ui tokens), [src/app/globals.css](../src/app/globals.css) (Tailwind color utilities, aurora, focus ring, selection), [src/components/site-footer.tsx](../src/components/site-footer.tsx) (Sand footer)

## Anatomy

`colors.css` is the only place colors are defined. It has two layers:

1. **Palette.** One variable per brand swatch, named as in the brandbook.
2. **Tokens.** Semantic shadcn/ui variables (`--background`, `--brand`, `--ring`, …) that point at palette variables, with a light set on `:root` and a dark set on `.dark`.

Components use tokens (`bg-background`, `text-foreground`, `bg-brand`) wherever a role exists, and palette utilities (`bg-lilac`, `bg-blue`) only for decorative surfaces. These colors are the only ones the site may use, artwork included: no `white`, `black` or Tailwind palette colors (use Paper and Ink), and SVG or raster art in `public/` uses palette hex values only.

### Palette

| Swatch         | Variable   | Hex       | Role                                                                                           |
| -------------- | ---------- | --------- | ---------------------------------------------------------------------------------------------- |
| Night          | `--night`  | `#131511` | Optional darker Ink for full-bleed backgrounds                                                 |
| Ink            | `--ink`    | `#2b2b26` | All text on light surfaces (`foreground`), dark surfaces, primary buttons, focus ring          |
| Slate          | `--slate`  | `#565650` | Input placeholders (`subtle-foreground`), and the base of the eyebrow grey; not for other text |
| Stone          | `--stone`  | `#dedccf` | Dividers and input outlines (`border`, `input`); never text, never a card border               |
| Sand           | `--sand`   | `#f3f3ec` | Cards (`card`), the footer (`bg-sand`), secondary buttons, muted surfaces                      |
| Paper          | `--paper`  | `#fdfdfb` | Default page background (`background`)                                                         |
| Tech Blue      | `--blue`   | `#5282d7` | The main brand color (`--brand`): fills, icons, illustrations; never text                      |
| Livin' Coral   | `--coral`  | `#f1676c` | Supporting accent; also `--destructive` (with Ink text); never text                            |
| Creative Lilac | `--lilac`  | `#b2a3fd` | Supporting accent: image placeholders, CTA panels; never text                                  |
| High Yellow    | `--yellow` | `#f5f9a7` | Highlight (`--highlight`), see below                                                           |

### Surfaces

The default is Ink text on Paper. Cards (case-study cards, Journey illustration cards, contact and value cards, stat and research cells, the mobile menu, the ask box) are Sand with no border: the Sand-on-Paper step is the edge. Use `bg-card`, never `bg-background`, for a card surface. Grids of cells (stats, case-study metrics, research) are Sand cells separated by a small Paper gap, not by hairlines. The one exception is the home page Journey: its trail runs round each illustration card as the card's border (see [Journey](journey.md)).

Interactive cards (case studies, contact) use the `halo` utility on hover: the card stays Sand and glows with Tech Blue (a tight rim plus a wide bloom, no offset). No dark drop shadows on cards.

The footer is a full-width Sand band (`bg-sand`) closing every page; its only line is the Stone divider above the copyright.

## Proportions

Neutrals carry about 80% of every layout: Paper, Sand and Stone about half, Ink about a quarter. Blue, Coral and Lilac share what is left, and Highlight is about 4%. Blue leads; Coral and Lilac support it.

## Highlight

High Yellow used as a pointer. Use it for a mark behind one phrase, small tags, unread counts, cursors, text selection and the brightest point of a gradient. It is not used for focus.

- **Selection** (`::selection`): Ink text on Highlight.

## Focus ring

The `focus-ring` utility, applied to every `:focus-visible` element and to the shadcn/ui primitives, is neutral: a 2 px Ink outline (`--ring`) around a 2 px Paper band. On Paper and Sand the Ink outline carries it (14.0:1, 12.8:1); on Ink surfaces the Paper band does. Both pass the 3:1 WCAG asks of focus indicators, so one ring works on every surface. The ask box on the dark band uses a Paper outline.

## Contrast pairs

WCAG 2.x contrast ratios of the text pairs, computed from `colors.css`. AA asks 4.5:1 for body text and 3:1 for large text (≥ 24px, or ≥ 18.66px bold).

| Pair                               | Ratio  | AA body | AA large |
| ---------------------------------- | ------ | ------- | -------- |
| Ink on Paper, Paper on Ink         | 14.0:1 | yes     | yes      |
| Ink on Sand (card text)            | 12.8:1 | yes     | yes      |
| Highlight on Ink, Ink on Highlight | 12.9:1 | yes     | yes      |
| Slate on Paper (placeholders)      | 7.3:1  | yes     | yes      |
| Eyebrow grey on Paper              | 5.3:1  | yes     | yes      |
| Eyebrow grey on Sand               | 4.9:1  | yes     | yes      |
| Ink on Lilac                       | 6.5:1  | yes     | yes      |
| Ink on Coral                       | 4.7:1  | yes     | yes      |
| Paper on Blue                      | 3.8:1  | no      | yes      |

## Text color

Blue, Coral and Lilac are fills, never a text color (Blue on Paper is only 3.7:1, and accent text breaks the calm the neutrals set). Text is Ink on light surfaces and Paper on dark ones, at full opacity: no `/70`-style transparency, which would blend into colors outside the palette. The one exception is the eyebrow (the `eyebrow` utility, see [Typography](typography.md#eyebrow)), which uses the `--eyebrow` token so it steps back behind its title. `--eyebrow` is Slate mixed with 15% Stone (`#6a6a63`): the lightest grey that still passes AA for body text on Sand. No other text uses it, and no other text is Slate.

- **Text on an accent fill** is Ink; Paper on Blue only for large type. Text on Coral is always Ink (Paper is 3.0:1).
- **Hover and active states** never change the color: links, card titles and contact values get an underline on hover, and the current page in the navigation is underlined.
- **Big numbers** (stats, case-study metrics) are Ink.
- **Icons** may use `text-brand` (the contact cards' icons, the research arrow on hover): an icon is not text.

## Aurora

The brand gradient: Blue, Coral and Lilac melting into each other. On the site it appears as the `aurora-glow` and `aurora-orbs` utilities (on Ink, behind headlines) and as the dot field's gradient (see [Dot field](dot-field.md)).

## Do / Don't

- Do add a color to the palette in `colors.css` first, then reference it; never write a hex value in a component.
- Do keep one accent per surface where you can, and never mix more than two brand colors. The exceptions are the brand gradient (the aurora and the home page trail, Blue to Lilac to Coral) and the Journey illustrations, where Blue leads and Lilac and Coral appear only as small touches (see [Journey](journey.md#colors)).
- Don't use Blue, Coral, Lilac or Highlight as a text color, and don't use Highlight as a large fill on Paper.
- Don't set text over busy gradients.
- Don't use Stone for text, Slate for anything but placeholders, `--eyebrow` for anything but eyebrows, and don't put a border on a card.
