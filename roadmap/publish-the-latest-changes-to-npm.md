---
title: Publish the latest changes to npm
status: released
priority: medium
area: release
origin: idea
summary: Ship the 4.0.0 CLI and library rework and the redrawn character art to npm. Nothing reaches users until a GitHub release is published.
tags: [release, npm]
created: 2026-11-13
updated: 2026-11-13
---

# Publish the latest changes to npm

## Why
The recent work on `develop` hasn't reached npm users yet: the 4.0.0 CLI and library rework, the nine new characters and the redrawn Black Mask, Hush, Nightwing and Zsasz art. Merging or pushing never publishes. Only a published GitHub release triggers `.github/workflows/npm-publish.yml`.

## Where it stands
- `package.json` is at `4.0.0`, set in `2080625 Rework CLI and library for 4.0.0`.
- One commit came after it: `db592c3 Redraw Black Mask, Hush, Nightwing and Zsasz art`.
- Publishing uses npm trusted publishing (OIDC and provenance), with no token.
- `roadmap/` hasn't been added to git and shouldn't go in the release.
- Not checked: whether 4.0.0 is already on npm.

## Plan
- [ ] Run `npm view batmansay version` to choose the version: release `4.0.0` as is if it isn't published yet, or bump to `4.0.1` if it is.
- [ ] Run `yarn lint && yarn test` on `develop`.
- [ ] If bumping: set `version` in `package.json` to `4.0.1`, then commit and push to `develop`.
- [ ] `gh pr create --base main --head develop --title "Release vX.Y.Z" --fill`
- [ ] `gh pr checks --watch`, then `gh pr merge --merge`
- [ ] `gh release create vX.Y.Z --target main --generate-notes`
- [ ] `gh run watch`; on failure, `gh run view --log-failed`

## Needs from you
- Check that the repo and `npm-publish.yml` are still listed under Trusted publishers on npmjs.com.
- Push and release permissions on GitHub.

## Open questions
- Is the version `4.0.0` or `4.0.1`? It depends on what's on npm.

## Done when
- The publish workflow run succeeds.
- `npm view batmansay version` shows the new version with provenance.
- `npx batmansay@latest -f nightwing hi` prints the redrawn art.
