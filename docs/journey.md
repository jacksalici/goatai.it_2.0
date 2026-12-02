# Journey

The home page below the hero: a statement of what GoatAI believes ("Belief"), then the way we walk a project, drawn as a trail that fills as you scroll ("How we work"). It ends on the human promise and hands over to the "Ask" section.

Source: [src/components/belief.tsx](../src/components/belief.tsx), [src/components/journey.tsx](../src/components/journey.tsx), [src/components/journey-art.tsx](../src/components/journey-art.tsx), copy in `journey` in [src/lib/content.ts](../src/lib/content.ts)

## Anatomy

### Belief

1. **Eyebrow** "What we believe".
2. **Statement** (h2): one or two sentences. Its closing phrase carries the **Highlight mark**, the only Highlight on the page.
3. **Support line**: one paragraph that says what the statement means in practice, set to the right on wide screens.

### How we work

1. **Section heading** (`SectionHeading`).
2. **Trail**: a Stone track on the left with a thicker gradient fill on top of it, from Tech Blue through Lilac to Coral.
3. **Stations**: one per step in `journey`, each with a **node** on the track, an eyebrow (`Listen`, no number), an h3 title, a body and an **illustration** in a Sand card.
4. **Fork** _(optional)_: a step with `paths` instead of `art` splits into side-by-side Sand cards, one per path, each with its own illustration, eyebrow, h4 title and body. Used for "Build", which splits into Adapt and Invent.
5. **End**: the last node, Coral, with a soft pulse, and the closing line "We still believe _in humans._".

## Behavior

- **Highlight wipe.** Once the whole statement is on screen, the Highlight mark sweeps in behind the phrase from left to right, line by line.
- **Trail fill.** The fill is tied to scroll position, not time: it is uncovered from the top down to a fixed reading line on the viewport (`READ_LINE`) and covered again when you scroll up. The gradient is not stretched as it grows: each color stays at its place on the trail.
- **Gradient stops.** Each node has a color (`nodeColor`: Blue for the first third of the stations, Lilac after, Coral for the end), and the gradient's stops are pinned to the measured centre of each node, re-measured when the layout changes. Between two nodes of the same color the fill is flat; between different colors it blends.
- **Nodes.** A node's core, in the trail's color at that node, springs in when the node crosses the same reading line, so it lights up exactly when the fill reaches it, and empties again when you scroll back above it.
- **Illustrations.** Each loops gently while at least part of it is on screen, and stops off screen. Each one shows the step in a few dots:
  - **Listen**: rings spread from one point in a steady stream.
  - **Prove**: the rising signal fades, then lights up again point by point, left to right.
  - **Adapt**: parts ride a line through a camera frame and come out Blue (checked).
  - **Invent**: the network fades, then rebuilds: the inputs appear, the connections draw one after the other, and each neuron pops in as the first connection reaches it.
  - **Scale**: the grid empties, then fills out again from one Blue prototype.
- **No jumps.** Every loop starts on its still picture: either the cycle begins and ends on it (Prove, Invent, Scale), or elements that stream (Listen's rings, Adapt's parts) start part way through their cycle, with a negative delay, so the stream is already flowing on the first frame. Those streaming elements fade with `strokeOpacity` or `fillOpacity`, never `opacity`: Motion runs `opacity` on the browser's animation engine and everything else in JavaScript, and under a negative delay the two drift apart (the outer ring used to flash at full strength).
- **Text** enters with `Reveal` (see [Motion](motion.md)).
- **Reduced motion.** Illustrations do not loop: each rests on a still composition that tells the same story (rings around the point, the signal lit, parts before and after the camera, the network wired, the grid full). The trail still follows scroll, since the visitor drives it.

## Settings

- `READ_LINE` in `journey.tsx`: the viewport height the fill and nodes meet at.
- `nodeColor` in `journey.tsx`: which palette color each node, and so each stretch of the trail, takes.
- Illustration timing (loop length, when each element lights) is set in each illustration's variants in `journey-art.tsx`; the shared Stone dot grid is the `grid` constant.
- Copy and order of the steps, and which illustration each uses: `journey` in `content.ts`.

## Colors

- Track: Stone. Fill: the brand gradient, Blue to Lilac to Coral, arriving at Coral on the human promise. Nodes: the trail's color at their point. Background: Paper; illustration cards: Sand, no border.
- Illustrations use Ink and Stone, with Blue, Coral and Lilac as touches:
  - **Listen**: Blue rings around an Ink point.
  - **Prove**: Coral signal points, nothing else.
  - **Adapt**: a Blue camera frame; every part comes out Blue.
  - **Invent**: Lilac connections between Ink neurons, nothing else.
  - **Scale**: Ink dots from a Blue origin, a few Lilac and Coral.
- Eyebrows use the shared `eyebrow` style (see [Typography](typography.md#eyebrow)).
- The Highlight mark appears once, in Belief. Don't add a second.

## Do / Don't

- Do keep steps to an eyebrow, a one-line title and two or three sentences. No step numbers.
- Do add a new illustration to `journey-art.tsx` with both an `off` (still) and an `on` (loop) variant, built on the shared dot grid, with fine strokes (1 px) and small dots, in the same weight as the others.
- Do write the copy to the [tone of voice](tone-of-voice.md): calm, honest, "we" and "you".
- Do keep each illustration to Ink and Stone plus one or two accents, and keep the accents meaningful (a signal, a checked part). No decorative rings or extra lights. Never Highlight.
- Don't use a fork for more than two paths: the cards must sit side by side.
