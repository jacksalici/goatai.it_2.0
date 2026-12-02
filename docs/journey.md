# Journey

The home page below the hero: a statement of what GoatAI believes ("Belief"), then the way we walk a project, drawn as a trail that fills as you scroll ("How we work"). It ends on the human promise and hands over to the "Ask" section.

Source: [src/components/belief.tsx](../src/components/belief.tsx), [src/components/journey.tsx](../src/components/journey.tsx), [src/components/journey-art.tsx](../src/components/journey-art.tsx), copy in `journey` in [src/lib/content.ts](../src/lib/content.ts)

## Anatomy

### Belief

1. **Label** "What we believe".
2. **Statement** (h2): one or two sentences. Its closing phrase carries the **Highlight mark**, the only Highlight on the page.
3. **Support line**: one paragraph that says what the statement means in practice, set to the right on wide screens.

### How we work

1. **Section heading** (`SectionHeading`).
2. **Trail**: a thin Stone track on the left with a Tech Blue fill on top of it.
3. **Stations**: one per step in `journey`, each with a **node** on the track, a label (`01 · Listen`), an h3 title, a body and an **illustration** in a Sand card.
4. **Fork** _(optional)_: a step with `paths` instead of `art` splits into side-by-side Sand cards, one per path, each with its own illustration, label, h4 title and body. Used for "Build", which splits into Adapt and Invent.
5. **End**: the last node, with a soft Blue pulse, and the closing line "We still believe _in humans._".

## Behavior

- **Highlight wipe.** Once the whole statement is on screen, the Highlight mark sweeps in behind the phrase from left to right, line by line.
- **Trail fill.** The Blue fill is tied to scroll position, not time: it grows down to a fixed reading line on the viewport (`READ_LINE`) and shrinks back when you scroll up.
- **Nodes.** A node's Blue core springs in when the node crosses the same reading line, so it lights up exactly when the fill reaches it, and empties again when you scroll back above it.
- **Illustrations.** Each loops gently while at least part of it is on screen, and stops off screen. Each one shows the step in a few dots:
  - **Listen**: rings spread from one point.
  - **Prove**: a scan crosses the data and leaves a rising signal lit.
  - **Adapt**: parts ride a line through a camera frame and come out Blue (checked).
  - **Invent**: a new network wires itself up, layer by layer.
  - **Scale**: from one Blue prototype, dots fill every slot of the grid.
- **Text** enters with `Reveal` (see [Motion](motion.md)).
- **Reduced motion.** Illustrations do not loop: each rests on a still composition that tells the same story (rings around the point, the signal lit, parts before and after the camera, the network wired, the grid full). The trail still follows scroll, since the visitor drives it.

## Settings

- `READ_LINE` in `journey.tsx`: the viewport height the fill and nodes meet at.
- Illustration timing (loop length, when each element lights) is set in each illustration's variants in `journey-art.tsx`; the shared Stone dot grid is the `grid` constant.
- Copy and order of the steps, and which illustration each uses: `journey` in `content.ts`.

## Colors

- Track: Stone. Fill and nodes: Tech Blue. Background: Paper; illustration cards: Sand, no border.
- Illustrations use Ink and Stone dots plus one accent each: Blue, except Invent, which uses Lilac to set the research path apart.
- The Highlight mark appears once, in Belief. Don't add a second.

## Do / Don't

- Do keep steps to a label, a one-line title and two or three sentences.
- Do add a new illustration to `journey-art.tsx` with both an `off` (still) and an `on` (loop) variant, built on the shared dot grid.
- Do write the copy to the [tone of voice](tone-of-voice.md): calm, honest, "we" and "you".
- Don't put more than one accent color in an illustration, and never Highlight.
- Don't use a fork for more than two paths: the cards must sit side by side.
