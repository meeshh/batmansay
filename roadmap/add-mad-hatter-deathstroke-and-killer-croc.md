---
title: Add Mad Hatter, Deathstroke and Killer Croc
status: released
priority: medium
area: characters
origin: idea
summary: Add three new Batman-universe characters, each with Harley-sized coloured ASCII art and their own quotes. This grows the library with villains that read clearly as ASCII and aren't in the collection yet.
tags: [characters, ascii, quotes, content]
created: 2026-11-13
updated: 2026-11-13
---

# Add Mad Hatter, Deathstroke and Killer Croc

## Why
I want more Batman characters in the rotation. Their art should be as big and accurate as the existing art (Harley is the reference), and each should have real quotes. Mad Hatter, Deathstroke and Killer Croc aren't in the library yet, and each has a distinctive outline: the oversized hat, the half-orange/half-black mask, and the heavy scaled head.

## Where it stands
- There are 20 characters today. Their art is in `characters/*.js`, their quotes in `quotes/*.js`, and their rarity weights in `characters.js`. The `redhood` files and its weight are still uncommitted.
- An art file exports `({ thoughts }) => \`...\``. `characters/harleyquinn.js` is the target: about 40 rows by 80 columns, built from `%`, `.` and `@` density characters and coloured with `chalk` segments.
- A quotes file exports an array of strings. Existing files hold 3–13 quotes.
- No changes to `cli.js` or `index.js` are needed. `-f <name>` and `-l` pick new characters up through `characters.js`.
- The roadmap item `modernize-dependencies-tooling-and-tests.md` adds a test that checks every entry in `characters.js` has an art file and a quotes file.

## Plan
- [ ] Wait until the modernize item's redhood commit and its file/entry parity test have landed.
- [ ] For each character, convert the reference image to an ASCII grid of about 40×80 (`ascii-image-converter` or `jp2a`), then clean up the outline and facial features by hand.
- [ ] Write `characters/madhatter.js`, `characters/deathstroke.js` and `characters/killercroc.js` in the Harley style, colouring regions with `chalk`:
  - Hatter: hat, hair and the "10/6" tag
  - Deathstroke: orange and black halves of the mask
  - Croc: green scales and yellow eyes
- [ ] Write `quotes/madhatter.js`, `quotes/deathstroke.js` and `quotes/killercroc.js` with 5–10 short quotes each, taken from comics, animated series and games and formatted like the existing files.
- [ ] Add `['madhatter', 3]`, `['deathstroke', 3]` and `['killercroc', 2]` to `characters.js` before `default`.
- [ ] Run `yarn lint` and `yarn format`.
- [ ] Add the three characters to the README if it lists characters.

## Needs from you
- A high-contrast reference image or silhouette for each of the three characters.

## Open questions
- Should Nightwing replace Killer Croc, or Black Mask / Hush replace Deathstroke?
- Are the rarity weights 3 / 3 / 2 right?

## Done when
- `batmansay -l` lists `madhatter`, `deathstroke` and `killercroc`.
- `batmansay -f <name> hello` and `batmanthink -f <name>` render each character without errors. The art is about Harley's size, recognisable at a glance and correctly coloured in a standard 80-column terminal.
- Running `batmansay -f <name>` with no text shows one of that character's quotes.
- `yarn lint` passes, and so does `yarn test` once the parity test exists.
