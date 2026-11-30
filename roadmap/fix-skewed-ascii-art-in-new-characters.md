---
title: Fix skewed ASCII art in new characters
status: released
priority: medium
area: characters
origin: idea
summary: Re-centre the ASCII art of the recently added characters so they render straight in the terminal. Today, hand-counted leading spaces split across chalk segments make some of them lean.
tags: [characters, ascii-art, alignment]
created: 2026-11-13
updated: 2026-11-13
---

# Fix skewed ASCII art in new characters

## Why
Some of the recently added characters look skewed in the terminal, with parts of the art sitting off-centre from the rest. That looks sloppy next to the existing characters.

## Where it stands
- Four new characters are uncommitted: `characters/deathstroke.js`, `characters/killercroc.js`, `characters/madhatter.js` and `characters/redhood.js`.
- `deathstroke.js`: the mask's orange/gray seam is at column 22. The torso's centre `@@` drifts to columns 23, 24, 24, 26, 27, 29 (lines 33–38), though each row's halves mirror each other. There are also off-by-ones on line 19 (gray half one short) and line 40 (one shorter than line 39).
- `madhatter.js`: the hat and brim are centred at column 29. The face (lines 28–40) is centred at about 27.5 (2-space gap to the hair on the left, 4 on the right). The jacket (lines 41–46) has left edges stepping 14→4 but right edges ending at 38, 40, 41, 43, 43, 50.
- `killercroc.js`: the eye rows line up, and nothing obvious was found.
- `redhood.js`: not verifiable by hand. Line 6 has trailing spaces after the opening backtick.
- The cause is spacing counted by hand and split between plain text and `chalk` calls, so the source doesn't show the rendered columns.

## Plan
- [ ] Render each new character with colours stripped (`stripVTControlCharacters` from `node:util`) next to a column ruler, e.g. via a small `yarn preview <name>` script or a one-off `node -e`.
- [ ] `deathstroke.js`: shift the torso rows (lines 33–40) so `@@` sits on the mask seam; fix the off-by-ones on lines 19 and 40.
- [ ] `madhatter.js`: re-centre the face (lines 28–40) and jacket (lines 41–46) on column 29 so the left and right edges mirror around the hat.
- [ ] `redhood.js`, `killercroc.js`: check the rendered output and fix any drift; remove the trailing spaces on redhood line 6.
- [ ] Change only the leading spaces and inner gaps; leave the art and colours alone.
- [ ] Optionally, add a check to `test/characters.test.js` that no rendered line has trailing whitespace.
- [ ] Run `yarn lint && yarn test`.

## Open questions
- Which three characters did you mean? Four are new; deathstroke and madhatter are confirmed skewed.
- Should `yarn preview <name>` become a permanent dev script?

## Done when
- `echo hi | node cli.js -f <name>` looks straight for each new character, with a symmetric outline around the centre column in the stripped, ruler-annotated render.
- `yarn lint && yarn test` pass.
