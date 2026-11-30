---
title: Add Gargoyle character
status: planned
priority: medium
area: characters
origin: idea
summary: Add an original character, a stone gargoyle on a Gotham rooftop ledge, with hand-built shaded art as good as firefly and deathstroke. It grows the cast without adding more DC IP.
tags: [characters, ascii-art]
created: 2026-11-30
updated: 2026-11-30
---

# Add Gargoyle character

## Why
I want another character, and its art has to match the best ones. An original gargoyle fits the Gotham rooftop mood and is symmetric by nature. Its spread wings give the wide, dense outline of `firefly.js`.

## Where it stands
- There are 29 characters plus `default` in `characters.js`, each as `['<name>', weight]`.
- Each character needs `characters/<name>.js` (default export `({ thoughts }) => art`, coloured with `chalk`) and `quotes/<name>.js` (an array of non-empty strings). `test/characters.test.js` enforces both.
- The quality bar is `characters/firefly.js`: shading with the `@#*+=-:.` ramp, about 30 lines and about 50 columns, mirrored around one centre column, sparing accents, and no filler.
- `yarn preview <name>` checks symmetry and trailing whitespace.

## Plan
- [ ] Sketch a front-facing, crouched gargoyle on a 50×30 grid:
  - Curled horns and a heavy brow.
  - Deep-set eyes, a short snout and two fangs.
  - Hunched shoulders, with bat-like wings fanning to the full width (ribs as `#*+` diagonals, scalloped `.:` edges).
  - Clawed hands gripping a cornice ledge two or three rows deep, with `.` and `'` drips below.
- [ ] Hand-draw only the left half. Build the right half with a throwaway script that reverses each row and swaps `/\`, `()`, `<>`, `[]` and `{}`.
- [ ] Shade for volume: `@#` in the recesses (eye sockets, under the brow, wings and ledge), `*+=` on curved surfaces, `-:.` on lit edges.
- [ ] Write `characters/gargoyle.js` with the `${thoughts}` lead-in:
  - Colours: stone in gray and `#808080`, moss in `#556b2f` on the wings and ledge, eyes in amber `#ffbf00` (the only bright accent).
  - Keep each line's leading spaces in one place and leave no trailing whitespace.
- [ ] Write `quotes/gargoyle.js` with 6–8 original quotes in a dry, ancient, patient voice, for example "Four hundred years on this ledge. The view never improves."
- [ ] Add `['gargoyle', 2]` to `characters.js`, before `default`.
- [ ] Run `yarn preview gargoyle` and fix it until it mirrors around one column, then run `yarn lint && yarn test`.

## Done when
- `echo hi | node cli.js -f gargoyle` shows a recognisable, shaded gargoyle (horns, amber eyes, spread wings, ledge) as dense and as large as firefly.
- `yarn preview gargoyle` shows a symmetric outline and no trailing whitespace.
- `yarn lint && yarn test` passes.
