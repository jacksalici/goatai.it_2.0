# Docs

Design and component docs for the GoatAI website, written for both people (designers, developers) and AI assistants.

Each doc explains **what** an element is, **why** it looks and behaves the way it does, and **which named variants** exist, so that a request like "work on the dot field" or "use the _X_ variant of the dot field" always points to the same thing.

## Index

| Doc                               | What it covers                                                                                                                                                                                                              |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Dot field](dot-field.md)         | The animated dot grid of the hero and the "Ask" section, and its variants: Gradient dot field, Faded dot field, Depth dot field                                                                                             |
| [Colors](colors.md)               | The brand palette, its proportions, surfaces (Ink on Paper, borderless Sand cards, Sand footer), the Highlight (selection), text color (Ink, never accents), the neutral focus ring, approved contrast pairs and the aurora |
| [Logo](logo.md)                   | The official lockup, pictogram and motto artwork in public/brand, where each is used, clear space and minimum sizes                                                                                                         |
| [Typography](typography.md)       | DM Sans and Newsreader Italic, the type hierarchy, minimum body size and the wordmark                                                                                                                                       |
| [Tone of voice](tone-of-voice.md) | How GoatAI writes: principles, the writing checklist (British spelling, no hype) and examples                                                                                                                               |
| [Journey](journey.md)             | The home page below the hero: the Belief statement with its Highlight mark, and the scroll-filled "How we work" trail with its stations, fork and illustrations                                                             |
| [Motion](motion.md)               | Scroll reveals built on Motion: `MotionProvider`, `Reveal`, sequencing with `index`, reduced motion                                                                                                                         |
| [Team card](team-card.md)         | A person on the Team page: a card that flips in 3D on hover, with portrait, name and role on the front and a boomerang clip, nickname, fun bio and socials on the back                                                      |

Reusable agent prompts live in [prompts/](prompts/):

- [Avatar video](prompts/avatar-video.md): turns a raw clip into a team card's hover boomerang.

## Conventions

- One file per element or system, named in kebab-case after the element: `dot-field.md`, `colors.md`, `typography.md`.
- Use the same name as the code where one exists (`DotField` → `dot-field.md`), and link the source file.
- Give every variant a short, stable name and a heading of its own, so it can be referenced by name.
- When the code changes, update the doc in the same commit.
- Describe concepts and behavior, not tuning values: name the setting that controls something (`depthBlur`) instead of writing its current value, which lives only in the code.
- Add each new doc to the index above.

## Template

```markdown
# Element name

One or two sentences: what it is and where it appears on the site.

Source: [path/to/file.tsx](../src/path/to/file.tsx)

## Anatomy

The parts it is made of.

## Behavior

How it moves and reacts (hover, click, scroll, reduced motion).

## Settings

The knobs that change it and what each one does.

## Variants

### Variant name

What is different, where it is used, how to get it in code.

## Do / Don't

Rules that keep it on brand.
```
