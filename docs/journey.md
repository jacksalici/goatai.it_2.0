# Journey

The home page below the hero: a statement of what GoatAI believes ("Belief"), then the way we walk a project, drawn as a trail that fills as you scroll and runs round each card as its border ("How we work"). It ends on the human promise and hands over to the "Ask" section.

Source: [src/components/belief.tsx](../src/components/belief.tsx), [src/components/journey.tsx](../src/components/journey.tsx), [src/components/journey-art.tsx](../src/components/journey-art.tsx), copy in `journey` in [src/lib/content.ts](../src/lib/content.ts)

## Anatomy

### Belief

1. **Eyebrow** "What we believe".
2. **Statement** (h2): one or two sentences. Its closing phrase carries the **Highlight mark**, the only Highlight on the page.
3. **Support line**: one paragraph that says what the statement means in practice, set to the right on wide screens.

### How we work

1. **Section heading** (`SectionHeading`).
2. **Trail**: a pipe, a Stone track with a thicker Tech Blue fill on top of it. It runs down the gaps between the stations and **becomes the border of each illustration card**: it reaches the card at a top corner, splits there to run round both sides of it, and leaves at a bottom corner. From `md`, where each card sits beside its text on alternating sides, each card reaches the centre line of the section with its inner side. The trail enters a card at the top corner nearest to where it comes from and leaves at the bottom corner nearest to where it goes next, so it drops straight from one card into the next: Listen leaves at its bottom-left, right above Prove's top-right; Prove leaves at its bottom-right, on the centre line, for the fork; the last card leaves toward the end node. Below `md`, where everything stacks, the cards are full width and the trail runs straight down their sides: it comes down one side, enters the card there and leaves by the opposite bottom corner, so it switches sides from card to card with no turns of its own (the last card it leaves on the left, for the end).
3. **Stations**: one per step in `journey`, each with an eyebrow (`Listen`, no number), an h3 title, a body and an **illustration** in a rounded Sand card. From `md` the card sits a little lower than its text, inset from the page edge and reaching the centre line on its inner side; below `md` the cards are full width and the text is inset on the side the trail runs down (`stackedSides`). A **node** sits on the corner where the trail enters the card. The entry and exit corners are square, a joint in the pipe; the card's other corners stay rounded and the trail follows them.
4. **Fork** _(optional)_: a step with `paths` instead of `art` splits into rounded Sand cards, one per path, each with its own illustration, eyebrow, h4 title and body. Used for "Build", which splits into Adapt and Invent. Side by side, a single line comes down the centre to a node in the space above the step's text, and there the trail **doubles**, unevenly: one lane turns across to the first card's outer top corner; the other steps just a little the other way and drops straight down beside the text onto the second card's inner edge. Both lanes leave by the cards' inner bottom corners and meet again at the centre on the way into the next card. When the cards stack, the trail runs through one, then the other, switching sides.
5. **End**: the last node, with a soft pulse, and the closing line "We still believe _in humans._".

## Behavior

- **Highlight wipe.** Once the whole statement is on screen, the Highlight mark sweeps in behind the phrase from left to right, line by line.
- **Trail layout.** The trail is laid through the measured cards and re-laid when the layout changes. Between cards it turns, when it has to, halfway down the space below each station; the fork's branch leaves there too. Geometry lives in [src/lib/trail.ts](../src/lib/trail.ts) and `measure` in `journey.tsx`.
- **Trail fill.** The fill is tied to scroll position, not time, and drawn along the pipe, so it follows each corner and runs round each card. On vertical runs its front stays at a fixed reading line on the viewport (`READ_LINE`). Each horizontal run, between cards or along a card's top and bottom, is crossed during a short stretch of scroll (`SPAN`). Round a card, both strokes start as the reading line meets its top and meet at the exit corner as it leaves its bottom; at the fork both lanes fill together. The fill empties again when you scroll up.
- **Nodes.** A node's core, in the trail's color at that node, springs in when the node crosses the same reading line, so it lights up exactly when the fill reaches it, and empties again when you scroll back above it.
- **Illustrations.** They don't loop: each is scrubbed by scroll, from the moment the trail enters its card to the moment it leaves, so the picture builds as the border draws and rewinds when you scroll back. Each one shows the step in a few dots:
  - **Listen**: rings spread one after the other from one point.
  - **Prove**: the rising signal lights up point by point, left to right.
  - **Adapt**: parts ride a line through a camera frame and come out Coral (checked).
  - **Invent**: the inputs appear, the connections draw one after the other, and each neuron pops in as the first connection reaches it.
  - **Scale**: the grid fills out ring by ring from one Coral prototype.
- **Text** enters with `Reveal` (see [Motion](motion.md)).
- **Reduced motion.** Illustrations show their finished picture (rings around the point, the signal lit, parts before and after the camera, the network wired, the grid full). The trail still follows scroll, since the visitor drives it.

## Settings

- `READ_LINE` in `trail.ts`: the viewport height the fill, nodes, card borders and illustrations meet at.
- `CORNER`, `SPAN`, `CARD_RADIUS`, `RAIL` in `journey.tsx`: the radius of the trail's own turns, the scroll over which a horizontal run fills, the cards' radius, which the trail follows round them, and where the trail ends when everything stacks.
- `stackedSides` in `journey.tsx`: which side the trail runs down beside each station's text when everything stacks, and so where that text is inset.
- Illustration timing (at what share of the card's scroll each element appears) is set in each illustration in `journey-art.tsx`; the shared Stone dot grid is the `grid` constant.
- Copy and order of the steps, and which illustration each uses: `journey` in `content.ts`.

## Colors

- Track: Stone, 3 px. Fill: 6 px, Tech Blue, the lead brand color, from start to end. Nodes: Tech Blue cores. Background: Paper; illustration cards: Sand, bordered by the trail itself (the only card border on the site).
- Illustrations use Ink and Stone with Coral as the only accent, so they stand apart from the Blue trail round them:
  - **Listen**: Coral rings around an Ink point.
  - **Prove**: Coral signal points, nothing else.
  - **Adapt**: a Coral camera frame; every part comes out Coral.
  - **Invent**: Coral connections between Ink neurons, nothing else.
  - **Scale**: Ink dots from a Coral origin, a few more Coral.
- Eyebrows use the shared `eyebrow` style (see [Typography](typography.md#eyebrow)).
- The Highlight mark appears once, in Belief. Don't add a second.

## Do / Don't

- Do keep steps to an eyebrow, a one-line title and two or three sentences. No step numbers.
- Do add a new illustration to `journey-art.tsx` as a function of `progress` (0 to 1), finished at 1, built on the shared dot grid, with fine strokes (1 px) and small dots, in the same weight as the others.
- Do write the copy to the [tone of voice](tone-of-voice.md): calm, honest, "we" and "you".
- Do keep each illustration to Ink and Stone plus Coral, and keep the Coral meaningful (a signal, a checked part). No decorative rings or extra lights. Never Highlight.
- Don't use a fork for more than two paths: one lane goes to each side of the centre.
- Don't let content sit in the space between stations, or flush against a card's side the trail runs down: the trail crosses it. Text beside the trail is inset on that side (`pl-8` or `pr-8` when stacked; from `md`, `pl-16` for the end and the Build text, which keeps to the left half, clear of the branch).
