---
title: Redraw Black Mask, Hush, Nightwing and Zsasz art
status: released
priority: medium
area: characters
origin: idea
summary: Replace the boxy, pattern-filled ASCII art of four characters with shaded, image-derived portraits that match the quality of joker and deathstroke, so every character looks recognisable.
tags: [characters, ascii-art]
created: 2026-11-13
updated: 2026-11-13
---

# Redraw Black Mask, Hush, Nightwing and Zsasz art

## Why
Four characters from the last batch look worse than the rest of the cast. The good ones (`joker.js`, `deathstroke.js`) are dense shaded portraits made from an image, with `@#*+=.` for tone. These four are geometric line art and repeated filler, so they're hard to recognise.

## Where it stands
- `characters/hush.js`: the face is stacked `====`/`----` rows with two red dashes for eyes. It doesn't read as bandages, and the trenchcoat is plain boxes.
- `characters/zsasz.js`: a small oval head on a large rectangle of red `|||/` tally marks. That's mostly filler, with a generic face.
- `characters/blackmask.js`: a bumpy skull outline in flat line art with a suit underneath, and no shading.
- `characters/nightwing.js`: the best of the four. The blue chest bird works, but the head is a `#` block with `<== ==>` for the mask.
- `yarn preview <name>` and the trailing-whitespace test already exist. Quotes and weights don't change.

## Plan
- [ ] For each character, take a reference image (head and shoulders) and convert it to about 50 columns with `jp2a` or `ascii-image-converter`, using the `@#*+=.` ramp.
- [ ] Hand-tune each portrait so its signature reads clearly:
  - **blackmask**: black skull face, hollow eye sockets, white suit collar. blackBright, with white for the collar and teeth.
  - **hush**: bandage-wrapped head, dark goggles, trenchcoat collar turned up. White/gray bandages, brown coat (`#6b4f2a`).
  - **nightwing**: domino mask, swept black hair, blue bird across the shoulders and chest (blueBright).
  - **zsasz**: bald head, manic stare, tally scars on the scalp, neck and shoulders. Knife optional.
- [ ] Rewrite `characters/<name>.js` for each, keeping the `${thoughts}` lead-in lines and following the CLAUDE.md rules: leading spaces in one place, no trailing whitespace, art under about 30 lines.
- [ ] Check each one with `yarn preview <name>`: the outline should mirror around one centre column.
- [ ] Run `yarn lint && yarn test`.

## Needs from you
- A reference image, or ASCII art you like, for each of the four characters.

## Open questions
- Should `clayface` from the same batch get the same treatment?
- Head and shoulders (recommended) or head only like deathstroke?

## Done when
- `echo hi | node cli.js -f <name>` shows a shaded portrait that is recognisable and matches joker and deathstroke in density and size.
- `yarn preview <name>` shows a symmetric outline and no trailing whitespace.
- `yarn lint && yarn test` passes.
