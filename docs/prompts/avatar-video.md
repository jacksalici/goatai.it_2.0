# Prompt: hover video for a team avatar

Reusable agent prompt that turns a raw phone clip into the looping hover video of a [team card](../team-card.md). Fill in the placeholders, then hand the whole block to an agent.

```text
Turn a raw video into the hover clip of a team card avatar on the GoatAI website.

Input
- Source clip: <SOURCE_PATH>
- Member slug (lowercase first name, as in public/avatars/<slug>.webp): <SLUG>
- Segment to keep, in seconds: <START> to <END> (e.g. 0 to 5 keeps the first 5 s)

Target (the card crops the clip to a square around the face, up to ~380 CSS px
wide, at up to 2x DPR)
- 3:4 aspect ratio, 480x640 px, no audio.
- Boomerang: the kept segment plays forward then backward. Drop the
  duplicated frame at each turn (the last frame of the forward run and the last
  frame of the reverse run), so the loop has no stutter where it wraps.
- One file, public/avatars/<SLUG>-boomerang.webm: VP9, yuv420p, CRF ~48,
  -b:v 0, -row-mt 1, -deadline good -cpu-used 1. Only the WebM is shipped:
  public/avatars/*.mp4 and *.png are git-ignored (sources only).
- Keep the source frame rate, capped at 30 fps.
- Budget: about 35 KB per second of output, so under 350 KB for a 5 s segment
  (10 s boomerang). If it is over, raise the CRF in steps of 2 rather than
  lowering the resolution; if a frame looks blocky, lower it.

Steps
1. ffprobe the source: duration, resolution, rotation metadata, fps. Check the
   segment is inside the clip and at least ~1 s long; if not, stop and report.
2. Framing: extract a frame from inside the segment (ffmpeg -ss ... -frames:v 1) and look
   at it next to public/avatars/<SLUG>.webp, the still portrait shown at rest.
   Pick a 3:4 crop whose head size and position are as close as possible to the
   still, so the switch from photo to video does not jump. Default to a
   horizontally centred crop at full width; move it vertically to match the
   still. Write down the crop you chose (w:h:x:y) and why.
3. Encode with one filter graph, for example:
   [0:v]trim=start=START:end=END,setpts=PTS-STARTPTS,crop=W:H:X:Y,scale=480:640:flags=lanczos,
   fps=F,split[a][b];[b]reverse,trim=start_frame=1,setpts=PTS-STARTPTS[r];
   [a][r]concat=n=2:v=1:a=0,trim=end_frame=N,setpts=PTS-STARTPTS
   where N is 2 × (kept frame count) − 2. Add -an.
4. Verify: ffprobe the output (resolution, duration ≈ 2 × segment length,
   no audio stream, file size), and extract the first, middle and last frames
   to check the crop and that first ≈ last (seamless loop).
5. Do not edit code, do not delete the source clip. Report: output paths, sizes,
   duration, fps, the crop, and the exact ffmpeg commands you ran.
```

## Notes

- Name the output `<slug>-boomerang.webm`: the file says whose it is and what it is, like the still `<slug>.webp`.
- Keep raw clips out of `public/`: everything there is deployed. Sources left in `public/avatars/` as `.mp4` or `.png` are git-ignored, but the dev server still serves them.
- Browsers that cannot play VP9 WebM (some older Safari releases) keep the still portrait on the back of the card.

## Still portrait

Ship the photo as `public/avatars/<slug>.webp`: 3:4, 768 px wide, WebP quality 80, made from the source PNG with `sharp` (already a Next.js dependency), for example:

```js
await sharp("public/avatars/<slug>.png")
  .resize({ width: 768, withoutEnlargement: true })
  .webp({ quality: 80, effort: 6, smartSubsample: true })
  .toFile("public/avatars/<slug>.webp");
```
