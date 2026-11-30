---
title: Add Firefly character
status: released
priority: medium
area: characters
origin: idea
summary: Add Firefly (Garfield Lynns) as a new character with a shaded, image-derived portrait that matches joker and deathstroke in quality, plus a quotes file and a weight.
tags: [characters, ascii-art]
created: 2026-11-14
updated: 2026-11-14
---

# Add Firefly character

## Why
Firefly is a well-known Batman villain who isn't in the cast yet. The new art has to match the best existing portraits, the dense shaded ones in `joker.js` and `deathstroke.js`. It shouldn't look like the boxy line art that the last redraw had to replace.

## Where it stands
- There are 28 characters plus `default`, listed in `characters.js` as `['<name>', weight]`.
- Every character needs `characters/<name>.js` (a default export `({ thoughts }) => art`, coloured with `chalk`) and `quotes/<name>.js` (an array of non-empty strings). `test/characters.test.js` fails if either file is missing.
- The quality bar comes from `characters/deathstroke.js` and `roadmap/redraw-black-mask-hush-nightwing-and-zsasz-art.md`. Art is converted from an image with the `@#*+=.` ramp, kept under about 30 lines, and mirrored around one centre column.
- `yarn preview <name>` checks symmetry and trailing whitespace.

## Plan
- [ ] Find a head-and-shoulders reference of Firefly as he looks in Arkham Origins (unless told otherwise): flight helmet, large goggle visor, jetpack wings behind the shoulders.
- [ ] Convert it to about 50 columns with `jp2a` or `ascii-image-converter`, using the `@#*+=.` ramp, then hand-tune it so the visor and wings read clearly.
- [ ] Write `characters/firefly.js`:
  - Keep the `${thoughts}` lead-in lines.
  - Colour the visor green (`#7cfc00`), the suit and helmet orange and olive (`#ff8c00`, `#6b8e23`), and the wings or jet nozzles gray.
  - Add a few sparing `yellow`/`red` flame accents at the bottom edge. No filler patterns.
  - Keep each line's leading spaces in one place and leave no trailing whitespace.
- [ ] Write `quotes/firefly.js` with 6–8 quotes from Arkham Origins and the comics, built around fire and pyromania (e.g. "I'm going to watch Gotham burn.").
- [ ] Add `['firefly', 3]` to `characters.js`.
- [ ] Run `yarn preview firefly` and fix the symmetry until the outline mirrors around one column.
- [ ] Run `yarn lint && yarn test`.

## Needs from you
- Optionally, a reference image you prefer. Otherwise the implementer sources one.

## Open questions
- Arkham Origins look (recommended) or classic comics look (bug-eyed goggles, flamethrower)?
- Is weight 3 (8 stars) right, or should he be rarer?

## Done when
- `echo hi | node cli.js -f firefly` shows a recognisable, shaded Firefly portrait as dense and as large as joker and deathstroke.
- `yarn preview firefly` shows a symmetric outline and no trailing whitespace.
- `yarn lint && yarn test` passes.
