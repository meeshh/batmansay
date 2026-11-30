---
title: Modernize dependencies, tooling and tests
status: released
priority: medium
area: tooling
origin: idea
summary: Upgrade all dependencies to latest, raise the Node floor, add node:test smoke tests and CI, clean up cli.js/index.js, and add a CLAUDE.md. The package currently has no tests and its publish pipeline is outdated.
tags: [dependencies, testing, ci, cleanup, claude]
created: 2026-11-13
updated: 2026-11-13
---

# Modernize dependencies, tooling and tests

## Why
Batmansay has no tests, claims to support Node 4 or newer, and publishes from a Node 16 / npm workflow even though the repo uses yarn 4. Before shipping more characters, I want current dependencies, a test safety net, CI on every PR, and repo rules so agents add characters correctly.

## Where it stands
- Uncommitted changes already bump chalk 6, get-stdin 10, yargs 18.2 and biome 2.6.3. They're mixed in with the new `redhood` character, README and FUNDING edits.
- `package.json` has `engines: ">= 4"` and no `test` script.
- `biome.json` still points to the 2.3.4 schema.
- `.github/workflows/npm-publish.yml` uses `actions/*@v3`, Node 16, `npm publish` and the `npm_token` secret. Nothing runs on PRs.
- `index.js` reads `-r`, `-n` and `-W`, but `cli.js` doesn't declare them. `index.js` also has stale `eslint-disable` comments, changes `options` in place (`index.js:50`), and `list` is callback-based.
- `cli.js:37` has the "System statys" typo. `--status` dumps a raw object.
- Adding a character means three edits: `characters/x.js`, `quotes/x.js` and a weight in `characters.js`.

## Plan
- [ ] Commit the pending redhood, README and FUNDING changes separately from this work.
- [ ] Run `yarn up '*'` to bring every dependency to latest, then `yarn biome migrate --write` to update `biome.json`.
- [ ] Set `engines.node` to `>=22`.
- [ ] Replace `get-stdin` and `strip-final-newline` with `text(process.stdin)` from `node:stream/consumers` plus a trim, then remove both packages.
- [ ] `cli.js`: declare `-r`, `-n` and `-W` with descriptions, fix the typo, and await `list`.
- [ ] `index.js`: remove the eslint comments, stop changing `options` in place, and make `list` return a promise (update `lib/characters.js` to match).
- [ ] Add tests in `test/` using `node:test` and a `"test": "node --test"` script:
  - every character renders
  - every entry in `characters.js` has a character file and a quotes file, and every file has an entry
  - balloon wrapping
  - the CLI with `-l`, `-f joker` and piped stdin exits 0
- [ ] Add `.github/workflows/ci.yml` to run `yarn lint` and `yarn test` on Node 22 and 24 for pushes and PRs.
- [ ] Rewrite `npm-publish.yml`:
  - `actions/*@v4+`, Node 24 and corepack/yarn
  - lint and test before publishing
  - npm trusted publishing (OIDC, `id-token: write`, provenance) instead of the token
- [ ] Add `CLAUDE.md` covering:
  - the yarn 4 and biome commands
  - the package is ESM-only
  - the three-file checklist for adding a character
  - weights run 0–10 and the stars shown are 11 minus the weight
  - run lint and tests before every commit
- [ ] Bump to 4.0.0 because the Node floor changes, and update the README.

## Needs from you
- Set up npm trusted publishing for `batmansay` on npmjs.com, linked to `meeshh/batmansay` and `npm-publish.yml`.

## Open questions
- **chalk:** keep it (recommended) or replace it with `util.styleText`?
- **`--status`:** keep, tidy or remove? Removing it fits the 4.0.0 bump.

## Done when
- `yarn lint` and `yarn test` pass locally and in CI on Node 22 and 24.
- No outdated dependencies remain.
- `batmansay -l`, `batmansay -f redhood hi` and `echo hi | batmanthink` all work.
- `--help` lists every flag.
- A release publishes with provenance and without the token.
