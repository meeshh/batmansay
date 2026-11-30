---
title: Ship the pending develop work as a new npm release
status: dropped
priority: high
area: release
origin: idea
summary: Commit the local develop work, merge it to main and publish a GitHub release so npm-publish.yml builds and publishes the new version. The new characters, tests and CI aren't on npm because none of them has been committed or released yet.
tags: [release, ci, npm, github-actions]
created: 2026-11-13
updated: 2026-11-13
---

# Ship the pending develop work as a new npm release

## Why
I expected a dev → main merge to build and deploy a version, but nothing appeared on npm. I want the new work published and a release flow I can run with the `gh` CLI.

## Where it stands
- On `develop`, all recent work is uncommitted: 9 new characters with quotes (blackmask, clayface, deathstroke, hush, killercroc, madhatter, nightwing, redhood, zsasz), `test/`, `scripts/`, `CLAUDE.md`, the new `.github/workflows/ci.yml`, edits to `npm-publish.yml` and the move from Yarn 4.11.0 to 4.18.1. GitHub has none of it.
- `.github/workflows/npm-publish.yml` runs only on `release: published`. Merging or pushing never publishes.
- `ci.yml` runs lint and test on Node 22 and 24 for every push and PR.
- Publishing uses npm trusted publishing (OIDC). There is no token.
- `package.json` version is `4.0.0`. Unverified whether that's already on npm.

## Plan
- [ ] Run `yarn install`, then `yarn lint && yarn test` locally.
- [ ] Review `git status`: confirm the deletions of `.yarn/releases/yarn-4.11.0.cjs` and `.yarn/install-state.gz` match `.yarnrc.yml` and `.gitignore`.
- [ ] Run `npm view batmansay version`. If it's 4.0.0 or higher, bump `version` in `package.json` (e.g. `4.1.0`).
- [ ] Commit everything on `develop` and run `git push origin develop`.
- [ ] Run `gh pr create --base main --head develop --title "Release vX.Y.Z" --fill`.
- [ ] Wait with `gh pr checks --watch`, then run `gh pr merge --merge`.
- [ ] Run `gh release create vX.Y.Z --target main --generate-notes`. This triggers the publish.
- [ ] Follow it with `gh run watch`. If the publish fails, read the logs with `gh run view --log-failed`.

## Needs from you
- Run these yourself, or give me a session that allows Bash and `gh`.
- Check that npmjs.com → batmansay → Settings → Trusted publishers lists this repo and `npm-publish.yml`.

## Open questions
- What version number: 4.1.0 (new characters) or 5.0.0 if anything breaks?
- Should merging into main create the release automatically, or stay a manual `gh release create`?

## Done when
- The PR into main is merged with green CI.
- The `Node.js Package` run for the release succeeds.
- `npm view batmansay version` shows the new version, and `npx batmansay -f nightwing` prints the new character.
