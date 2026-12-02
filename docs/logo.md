# Logo

The GoatAI primary lockup, the pictogram and the motto: the official artwork from the Brand Guidelines, kept as vector files and used on the site without redrawing or retyping it.

Source: [public/brand/](../public/brand/) (artwork), [src/components/logo.tsx](../src/components/logo.tsx) (`Logo`, `Pictogram`), [src/app/icon.svg](../src/app/icon.svg) and [src/app/apple-icon.png](../src/app/apple-icon.png) (favicons)

## Anatomy

| File                                                         | What it is                                                                               | Size (viewBox)    |
| ------------------------------------------------------------ | ---------------------------------------------------------------------------------------- | ----------------- |
| [goatai-logo.svg](../public/brand/goatai-logo.svg)           | Primary lockup: pictogram + "GoatAI" wordmark, DM Sans Bold with the custom kerning      | 438.392 × 96.06   |
| [goatai-pictogram.svg](../public/brand/goatai-pictogram.svg) | The goat pictogram alone                                                                 | 182.116 × 163.824 |
| [goatai-motto.svg](../public/brand/goatai-motto.svg)         | "Artificial Intelligence, _powered by humans._" (DM Sans + Newsreader Italic), two lines | 342.052 × 73.55   |

All three are outlined to curves, cropped tight to the artwork (no clear space baked in) and filled with Ink (`#2b2b26`). On the site they are drawn as CSS masks over `bg-current`, so they take the text color of their parent, which must be Ink or Paper.

The files were extracted from the vector paths of the brandbook PDF (`GoatAI-Brandbook2.pdf`, exported from Affinity, Nov 2026): the lockup from the Logo page, the pictogram from the closing page, the motto from the cover. They are the artwork's own outlines, not a retrace, so update them by exporting again from the brandbook, never by editing paths by hand.

## Usage

- **Header and footer:** `<Logo />`, the lockup, 28 px tall (128 px wide) on phones and 32 px (146 px) from `sm`.
- **Placeholders:** the pictogram as a mask, e.g. the Team page portraits.
- **Favicon:** Paper pictogram on an Ink rounded square (`icon.svg`); `apple-icon.png` is a 180 px render of the same file.
- **Motto:** the hero `h1` and the footer set it as live text (it is the page's heading and must stay selectable and indexable). Use `goatai-motto.svg` where it has to be an image: social cards, print, slides.

## Rules (from the brandbook)

- **Clear space:** x = ½ pictogram height on all sides.
- **Proportions:** with y = ⅛ pictogram height, the logotype is 6y tall and sits 2y from the pictogram. The lockup file already respects this: scale it, never re-space it.
- **Minimum size:** lockup 120 px wide on screen (24 mm in print); pictogram 32 px (8 mm). Below the lockup minimum, use the pictogram alone.
- **Color:** Ink on Paper or Sand, Paper on Ink or Night, Ink on Lilac. Never an accent color, never on a low-contrast background or a busy gradient.

## Do / Don't

- Do use the files in `public/brand/` for every appearance of the logo, pictogram or motto artwork.
- Don't retype the wordmark in DM Sans: the lockup has a custom kerning the font does not reproduce.
- Don't stretch, rotate, recolor, outline or add effects to the logo.
