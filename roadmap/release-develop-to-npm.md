---
title: Release develop to npm
status: dropped
priority: medium
area: release
origin: idea
summary: Ship the work piled up on develop (new characters, tests, Yarn 4.18 upgrade, lib cleanup) as a new npm version through the existing GitHub-release workflow.
tags: [release, npm]
created: 2026-11-13
updated: 2026-11-13
---

# Release develop to npm

## Why
`develop` has a large batch of uncommitted work that users don't have yet. It should go out as a proper, versioned npm release.

## Where it stands
- Uncommitted on `develop`:
  - nine new characters (`blackmask`, `clayface`, `deathstroke`, `hush`, `killercroc`, `madhatter`, `nightwing`, `redhood`, `zsasz`), each with its quotes file
  - edits to `characters.js`, `cli.js`, `index.js`, `lib/balloon.js` and `lib/characters.js`
  - `lib/replacer.js` deleted
  - new `test/`, `scripts/`, `.github/workflows/ci.yml` and `CLAUDE.md`
  - Yarn upgraded from 4.11.0 to 4.18.1
- Publishing is automated: publishing a GitHub release triggers `.github/workflows/npm-publish.yml`. It lints, tests, then publishes with npm trusted publishing (OIDC and provenance), so no token is needed.
- No build step: the package ships plain ESM source.

## Plan
- [ ] Review the diff of `index.js` and `lib/` and decide whether the public API changed. This sets the version bump.
- [ ] Run `yarn install`, then `yarn lint && yarn test`, and fix any failures.
- [ ] Run `yarn preview <name>` for each new character and check for trailing whitespace and symmetry.
- [ ] Commit the work on `develop`, in logical commits.
- [ ] Bump `version` in `package.json`.
- [ ] Merge `develop` into `main` and push.
- [ ] Publish a GitHub release tagged `vX.Y.Z` from `main`, with notes listing the new characters and any breaking changes.
- [ ] Watch the `npm-publish` workflow run until it finishes.

## Needs from you
- The version bump decision.
- The commit, merge and GitHub release, done yourself, since they are public.
- Confirmation that trusted publishing is still set up for this repo on npmjs.com.

## Open questions
- Does removing `lib/replacer.js` or the change to `index.js` break library users? If so, this is a major bump; otherwise a minor one.
- Should README and FUNDING changes go out in the same release?

## Done when
- The `npm-publish` workflow passes.
- `npm view batmansay version` shows the new version with provenance.
- `npx batmansay@latest -f nightwing hi` prints the new character.
