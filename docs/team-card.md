# Team card

One person on the Team page: a portrait on the left, with name, role and social links on the right. On hover the card turns playful: a graffiti overlay is spray-painted onto the portrait and the name turns into the nickname and a funnier bio appears under the role.

Source: [src/components/team-card.tsx](../src/components/team-card.tsx) · data: [src/lib/team.ts](../src/lib/team.ts)

## Anatomy

1. **Avatar.** A 3:4 portrait with rounded corners. Without `image` it shows the goat pictogram on lilac.
2. **Spray layer** _(only with `overlay`)_. A canvas over the avatar that paints the `overlay` SVG through a mask of spray droplets.
3. **Name / nickname.** These share one grid cell, so swapping them never moves the layout. The `nickname` is in brand blue, with a coral underline swoosh. It uses the same font as the name, because the serif accent is reserved for h1 titles.
4. **Role.** Always visible.
5. **Fun bio** _(optional)_. `funBio`, under the role. Its space is kept even at rest, so it appears without pushing anything.
6. **Socials.** Icon links pinned to the bottom of the text column (`linkedin`, `github`, `website`, `email`).

## Behavior

- **Activation.** The card turns active on mouse hover, on keyboard focus (the card itself can take focus) and on a tap on touch screens. Tapping again, or tapping elsewhere, turns it back. Cards with no `overlay`, `nickname` or `funBio` never turn active.
- **Spray.** A virtual nozzle sweeps the avatar in serpentine passes from top to bottom. Each frame it drops big droplets (the coat) and fine, wider specks (the overspray), scattered around the nozzle in a normal distribution. When the pass ends, the mask is filled solid. On leave, the same spray runs in reverse ("erase") and brings the real portrait back. A quick hover in and out reverses the spray from wherever it got to.
- **Text swap.** The name's letters blow away one after another, rising and blurring out. The nickname's letters then land one by one, like paint splats: each starts big, blurred and tilted at its own angle, then snaps into place with a small overshoot. The coral swoosh draws itself under the nickname. Finally the bio blurs in, word by word. On leave the order reverses: nickname, swoosh and bio go first, then the name comes back. Every letter and word carries its index in `--i`, so one class staggers them all.
- **Reduced motion.** No spray: the overlay cross-fades in instead. The text swap keeps only the fades, with no movement.

## Settings

The `spray` object in the source holds the tuning. Sizes are fractions of the avatar width.

| Setting                                   | What it controls                                                              |
| ----------------------------------------- | ----------------------------------------------------------------------------- |
| `paintDuration`, `eraseDuration`          | Length of the spray in and of the spray out                                   |
| `passes`                                  | Horizontal sweeps the nozzle makes                                            |
| `spread`                                  | Width of the paint cone around the nozzle                                     |
| `coat`, `coatSize`                        | Number per frame and size range of the big droplets that build the solid coat |
| `speckle`, `speckleSize`, `speckleSpread` | Number, size and extra spread of the fine specks that make the grainy edge    |

## Do / Don't

- Draw each overlay by hand on top of that person's portrait: a 3:4 SVG (`viewBox="0 0 300 400"`, matching the photo's framing), transparent everywhere except the graffiti. Example: [public/avatars/jack-spray.svg](../public/avatars/jack-spray.svg).
- Keep overlays to the brand accents (blue, coral, lilac) and darker or lighter shades of them; add another color only where an object needs it (the cheese on the pizza slice is yellow), and put them through the SVG's `spray` filter, which roughens the edges and adds the speckled overspray. Leave the face clear.
- Give the SVG explicit `width` and `height` (twice the viewBox is enough): the canvas rasterizes it at that size.
- Keep `funBio` to two or three short lines. Longer text pushes past the avatar's height and makes the card grow on hover.
- Keep the nickname short (one word if possible): its letters land one at a time, and a long nickname makes the swap drag.
