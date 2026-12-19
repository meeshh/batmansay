---
title: Fix broken README images
status: planned
priority: high
area: docs
origin: idea
summary: The README images are broken on GitHub. Point them at files that really exist, using relative paths, so they render on every branch and on npm.
tags: [docs, readme, images]
created: 2026-12-19
updated: 2026-12-19
---

# Fix broken README images

## Why
The README images on GitHub are broken. That is the first thing visitors see, and it makes the project look abandoned.

## Where it stands
- `README.md:5` and `README.md:18` use absolute URLs on `main`: `https://github.com/meeshh/batmansay/blob/main/images/screenshot_{mosaique,joker}.png?raw=true`.
- The local `develop` checkout has only `images/screenshot_mosaique.png` and `images/screenshot_joker.png`. The owner thinks new images exist, possibly on `main`. This was not checked, because git and the web were unavailable in the session.
- Likely cause: the README and `origin/main:images/` don't match (files renamed, removed or never committed), or the README links to `main` while the images only exist on `develop`.
- `README.md` has an uncommitted rewrite in the owner's checkout.
- `roadmap/refresh-readme-and-screenshots.md:31` plans to keep absolute `raw=true` URLs on `main`, which would break the new images in the same way.

## Plan
- [ ] Run `git fetch origin && git ls-tree --name-only origin/main images/` and compare the result with the image references in `origin/main:README.md`. Record the actual cause in the PR.
- [ ] Bring the new images onto `develop` if they're only on `main` (merge `origin/main` into `develop`).
- [ ] `README.md`: replace every image URL with a relative path to a file that exists, e.g. `![BATMAN](images/<file>.png)`.
- [ ] `package.json`: make sure `repository` points to `https://github.com/meeshh/batmansay`, so npm can resolve relative image paths.
- [ ] `roadmap/refresh-readme-and-screenshots.md`: change the `raw=true` step to relative paths.
- [ ] `yarn lint && yarn test`, then open a PR to `develop` with a `fix(docs): …` title.

## Needs from you
- Commit or stash the uncommitted `README.md` rewrite so the fix can build on it.
- Say which images are the "new" ones and where they live, if they're not on `main`.

## Open questions
- Should this fix ship alone now, or as part of the README and screenshots refresh?

## Done when
- The images render on GitHub on both the `main` and `develop` branch views and in the PR preview.
- After the next release, they render on npmjs.com/package/batmansay.
- `grep -n 'github.com/.*/images/' README.md` finds nothing.
