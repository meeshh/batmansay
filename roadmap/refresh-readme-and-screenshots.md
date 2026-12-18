---
title: Refresh README and screenshots
status: planned
priority: medium
area: docs
origin: idea
summary: Make the README a short page for users, with a fresh hero image and a gallery of six characters taken by a repeatable script. Move contributor docs to CONTRIBUTING.md and always show rarity stars.
tags: [docs, readme, screenshots, cli]
created: 2026-12-18
updated: 2026-12-18
---

# Refresh README and screenshots

## Why
The screenshots are stale: a blurry 2×2 Warp grid with old art and prompt clutter, plus one Joker shot. They don't show `batmanthink`, piping or the newer characters. The README draft mixes user and contributor docs. With `-f`/`-r`, the banner shows a yellow tag that looks like an error instead of the rarity stars.

## Where it stands
- `README.md` has an uncommitted rewrite in the owner's checkout on `develop`. That is the starting text.
- `images/screenshot_mosaique.png` and `images/screenshot_joker.png` are the hand-taken screenshots.
- `index.js:42-44` prints `* NOT AVAILABLE WITH -f OR -r OPTIONS` instead of stars when a character is forced or drawn uniformly.
- There is no `CONTRIBUTING.md` and no screenshot script.

## Plan
- [ ] `index.js`: always show `11 - weight` stars, and drop the "NOT AVAILABLE" tag. Update any assertion on it in `test/`.
- [ ] Add `scripts/screenshots.js` and a `yarn screenshots` script. It runs `node cli.js` and renders each output to a PNG in `images/` with charmbracelet `freeze`, using one fixed theme, font and padding and no prompt chrome. `freeze` is a dev-only tool and not a package dependency.
  - Hero: `batmanthink` and `echo "Build failed" | batmansay`.
  - Gallery: `-f` with batman, joker, harleyquinn, catwoman, riddler and firefly, each with a fixed quote so reruns are identical.
- [ ] Delete the old screenshots.
- [ ] Add `CONTRIBUTING.md` with the tech stack, development scripts, adding a character, project structure, CI and releasing, and how to run `yarn screenshots`.
- [ ] `README.md`: pitch, hero image, install with the 3.x upgrade note, usage table, library API (`say`, `think`, `list`), a 2×3 gallery and a link to `CONTRIBUTING.md`. Use `raw=true` GitHub URLs so the images also render on npm.
- [ ] `yarn lint && yarn test`, then open a PR to `develop` with a `feat:` title.

## Needs from you
- Commit or push the uncommitted README draft (and `roadmap/` if wanted) so the pipeline's worktree can see it.
- Make sure `freeze` can be installed where the pipeline runs: `brew install charmbracelet/tap/freeze`.

## Done when
- `yarn screenshots` regenerates all eight PNGs with no manual steps, and they look sharp on GitHub and npm.
- `node cli.js -f joker` shows stars in the banner, and `yarn lint && yarn test` passes.
- The README fits roughly one scroll before the gallery and has no contributor sections. `CONTRIBUTING.md` holds them.
- The next release is a minor version bump because star display changed.
