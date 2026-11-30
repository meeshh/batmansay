---
title: Add five more characters
status: released
priority: medium
area: characters
origin: idea
summary: Add Nightwing, Clayface, Black Mask, Hush and Victor Zsasz, each with art, quotes and a weight, to widen the cast. Check each one's art against a column ruler so this batch doesn't need a follow-up fix for skew like the last one.
tags: [characters, quotes, ascii-art]
created: 2026-11-13
updated: 2026-11-13
---

# Add five more characters

## Why
More characters make the CLI more fun to rerun. The cast leans heavily toward villains, and recognisable allies like Nightwing are missing. In the last batch, hand-counted spacing left some characters skewed and needed a follow-up fix. This batch should get the art right the first time.

## Where it stands
- There are 23 characters in `characters.js`, plus four uncommitted ones: redhood, madhatter, deathstroke and killercroc.
- Each character needs `characters/<name>.js` (a default-exported `({ thoughts }) => art` coloured with `chalk`), `quotes/<name>.js` (an array of non-empty strings) and a `['<name>', weight]` entry in `characters.js`. `test/characters.test.js` fails if any of the three is missing.
- `roadmap/fix-skewed-ascii-art-in-new-characters.md` says the skew came from spacing that was split across `chalk` calls. It is marked done, but its checklist is unticked.
- `package.json` has no `preview` script.

## Plan
- [ ] Add `scripts/preview.js` and a `"preview"` script to `package.json`. Running `yarn preview <name>` should print the character's art with colours stripped (`stripVTControlCharacters`) under a column ruler.
- [ ] For each of `nightwing`, `clayface`, `blackmask`, `hush` and `zsasz`:
  - Write `characters/<name>.js`. Put `${thoughts}` on the lines that lead to the balloon, and use no trailing whitespace.
  - Write `quotes/<name>.js` with about 8–15 in-character quotes.
  - Check the art with `yarn preview <name>`. The outline should be symmetric around its centre column.
- [ ] Add these to `characters.js`: `['nightwing', 6]`, `['clayface', 3]`, `['blackmask', 3]`, `['hush', 2]`, `['zsasz', 2]`.
- [ ] Add a test to `test/characters.test.js` that no rendered line has trailing whitespace.
- [ ] Add the new characters to the character list in `README.md`, if it has one.
- [ ] Run `yarn lint && yarn test`.

## Needs from you
- Reference images or existing ASCII art to adapt for each character, if you don't want them drawn from scratch.

## Open questions
- Keep these five, or swap some for Firefly, Man-Bat, Talia, Lucius Fox, Damian Wayne, Hugo Strange or Ventriloquist? Picking Lucius or Damian would balance allies against villains.
- Should `yarn preview` stay as a permanent dev script?
- Commit the four pending characters before starting this batch?

## Done when
- `echo hi | node cli.js -f <name>` renders each new character straight, with its quote, and with the right colours.
- `yarn preview <name>` shows a symmetric outline and no trailing whitespace.
- `yarn lint && yarn test` passes, including the trailing-whitespace test.
