# Team card

One person on the Team page: a vertical, borderless Sand card that flips over in 3D on a click, or after the mouse rests on it for a second. The front shows who they are (portrait, name, role); the back shows them off duty (a looping boomerang clip, the nickname, a fun bio, social links). Cards sit two per row from tablet width and three on desktop, and cascade in with `Reveal` (see [Motion](motion.md)).

Source: [src/components/team-card.tsx](../src/components/team-card.tsx) · data: [src/lib/team.ts](../src/lib/team.ts)

## Anatomy

1. **Card.** Two faces stacked in one grid cell, so the card is as tall as the taller face (usually the back). Each face is Sand (`bg-card`) with no border, like every card on the site (see [Colors](colors.md#surfaces)).
2. **Hold bar** _(front, only on cards with a back)_. A thin Stone bar along the bottom edge that fills left to right while the mouse rests on the card.
3. **Front.** A square, full-width portrait inset in the card, then the name (Ink, DM Sans Bold, `heading-36pt`), the role and the socials. Without `image` the portrait is the goat pictogram on lilac.
4. **Back** _(only with `video`, `nickname` or `funBio`)_. The same square avatar, now playing the `video` clip; the `nickname` (or the name, without one) in the same style as the name; the `funBio`; and the same socials.
5. **Avatar.** The 3:4 photo and clip are cropped to a square around the face (`object-position` 50% 30%). The photo is a WebP and the clip a VP9 WebM, both compressed (see Do / Don't); a browser that cannot play the WebM keeps the still on the back.
6. **Socials.** Ink icons in round Stone chips, pinned to the bottom of both faces (`linkedin`, `github`, `website`, `email`), so they are always at hand. A click on a link never flips the card. On hover a chip lifts slightly; the icon stays Ink.

## Behavior

- **Activation.** A click or tap flips the card, and another flips it back; from the keyboard, Enter or Space on the focused card does the same. With a mouse, resting on the card fills the hold bar over `HOLD_MS` (one second) and then flips it; leaving early empties the bar, and leaving a flipped card turns it back. Focus leaving the card (a tap elsewhere, Tab away) turns it back too. Cards with no `video`, `nickname` or `funBio` have no back and never flip.
- **Flip.** The card turns half a turn around its vertical axis, with perspective, in an ease-in-out so it starts and lands softly (`FLIP_MS`, one second, matching `duration-1000`). No zoom, no lift, no halo. Each face hides its own back side (`backface-hidden`); the back face starts turned away (`rotate-y-180`).
- **Hidden face is inert.** The face turned away carries `inert`: focus, clicks and screen readers only ever reach the face on show. A keyboard user tabs onto the card, then into the front's socials; Enter or Space on the card flips it, and Tab then reaches the back's socials.
- **Hover video.** On activation the clip starts playing and fades in over the still once its first frame is on screen, so a slow load never shows an empty box. It loops while the card stays active; the clip itself is a boomerang (forward then backward), so the loop has no cut. On leave it pauses but stays on screen while the card turns back, and only after `FLIP_MS` hides and rewinds: hiding it at once would flash the still photo on the back mid-turn. It only preloads metadata: the clip is fetched on first hover.
- **Reduced motion.** No turn and no video: the faces cross-fade, and the back shows the still portrait. The hold bar still fills, since it tells you when the card will change.

## Do / Don't

- Make each clip with the agent prompt in [prompts/avatar-video.md](prompts/avatar-video.md): it trims, crops to the portrait's 3:4 framing, builds the boomerang and encodes `<slug>-boomerang.webm` (480x640, no audio, about 35 KB per second). The same doc has the recipe for the still, `<slug>.webp` (768 px wide). Only these two are committed: `.png` and `.mp4` sources in `public/avatars/` are git-ignored. Example: [public/avatars/jack-boomerang.webm](../public/avatars/jack-boomerang.webm).
- Frame the clip like the still `image` (same head size and position), so both faces crop to the face the same way.
- Keep raw source clips out of `public/`: everything there is deployed.
- Keep `funBio` to two or three short lines. The back sets the card's height, so longer text makes every card in the row taller.
- Keep the nickname short (one word if possible): it takes the name's place on the back and should fit on one line.
