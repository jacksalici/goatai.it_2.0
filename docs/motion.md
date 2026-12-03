# Motion

How content moves into place across the site. Built on the [Motion](https://motion.dev) library; hover effects stay in plain CSS.

Source: [src/components/motion.tsx](../src/components/motion.tsx)

## Anatomy

- **`MotionProvider`**: wraps the whole app in the root layout. Loads only Motion's DOM animation features (`LazyMotion strict`) and applies the visitor's reduced-motion preference everywhere (`MotionConfig`).
- **`Reveal`**: a wrapper `div` that fades and lifts its content into place the first time it scrolls into view.

## Behavior

- A `Reveal` plays once, when enough of it enters the viewport, and never replays on scroll back.
- Items of a sequence take an `index`. Each starts a fixed step after the previous one, so a row of cards cascades from left to right. Each item triggers on its own, so on narrow screens, where a grid stacks into one column, cards still reveal as they arrive instead of all at once off-screen.
- Reduced motion: the lift is dropped and only the fade remains.
- Hover lifts and zooms on cards are CSS on the inner element. `Reveal` animates its own wrapper, so the two transforms never fight.

## Settings

- `EASE_OUT`: the ease curve of every reveal.
- `STEP`: the delay between consecutive items of a sequence.
- The lift distance, duration and in-view threshold are set on `Reveal`'s `initial`, `transition` and `viewport`.

## Where it is used

- Hero: headline, intro and buttons, in sequence.
- `SectionHeading`: title block, then the side content.
- `PageHeader`: title, then intro.
- Press wordmarks and Journal cards, each in sequence.
- The home page Journey: text and illustration cards, plus the scroll-driven trail and the illustrations it scrubs (see [Journey](journey.md)).

## Do / Don't

- Do import `m` from `motion/react-m` for any new animated element. `motion.div` throws under `LazyMotion strict`.
- Do put layout classes that belong to a grid item (such as `col-span`) on the `Reveal`, since it becomes the grid item, and give the inner card `h-full` when cards must match heights.
- Don't wrap an element that already has a CSS transform transition in `m.*` directly: wrap it in a `Reveal` instead.
- Don't put a `Reveal` inside a heading or a paragraph: it renders a `div`.
- Don't reveal content far below the fold that people need to scan quickly (long lists, footers). Keep motion to section entrances.
