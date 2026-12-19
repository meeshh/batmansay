# Contributing

Thanks for helping out. See the [README](README.md) for what batmansay does and how to use it.

## Tech stack

It is a small ESM-only Node.js package with no build step.

| Piece                                                        | Used for                                            |
| ------------------------------------------------------------ | --------------------------------------------------- |
| Node.js 22+                                                  | Runtime (`"type": "module"`); CI tests on 22 and 24 |
| [yargs](https://yargs.js.org/)                               | Command-line parsing                                |
| [chalk](https://github.com/chalk/chalk)                      | Colouring the ASCII art                             |
| [string-width](https://github.com/sindresorhus/string-width) | Measuring text width for the balloon                |
| [Biome](https://biomejs.dev/)                                | Linting and formatting                              |
| `node:test`                                                  | Tests, with no extra framework                      |
| Yarn 4 + Corepack                                            | Package management                                  |

## Development

Clone the repository and use Yarn 4 through Corepack (not npm) for dependencies.

```bash
corepack enable
yarn install
```

| Script                | What it does                                                                                  |
| --------------------- | --------------------------------------------------------------------------------------------- |
| `yarn start`          | Runs the CLI once with empty input (`echo \| node cli.js`)                                    |
| `yarn lint`           | Biome lint and format check (`biome check .`)                                                 |
| `yarn format`         | Formats the code with Biome                                                                   |
| `yarn test`           | Runs `node --test` over `test/*.test.js`                                                      |
| `yarn preview <name>` | Prints a character's art without colours under a column ruler; exits 1 on trailing whitespace |
| `yarn screenshots`    | Regenerates the README SVGs in `images/`                                                      |

Run `yarn lint` and `yarn test` before committing. Code style is 2 spaces, single quotes and an 80-column width.

## Adding a character

Contributions of new characters from the Batman universe are welcome; fork the repo and open a pull request. A character needs three things, and the tests fail if any is missing.

1. `characters/<name>.js`: an ES module whose default export takes `{ thoughts }` and returns the art, with `${thoughts}` on the lines leading to the balloon. Leave no trailing whitespace and check it with `yarn preview <name>`.
2. `quotes/<name>.js`: a default export array of non-empty quote strings.
3. `characters.js`: an entry `['<name>', weight]`, where weight is an integer from 0 (rarest) to 10 (most common). The banner shows `11 - weight` stars.

The `default` character is the one entry without a quotes file; it borrows Batman's.

## Project structure

The repository is a flat package whose published files are the entry points and the character data.

| Path                     | Contents                                                                            |
| ------------------------ | ----------------------------------------------------------------------------------- |
| `cli.js`                 | The yargs CLI behind `batmansay` and `batmanthink`                                  |
| `index.js`               | Library entry (`say`, `think`, `list`) and weighted random choice                   |
| `characters.js`          | Character names with their rarity weights                                           |
| `characters/`            | ASCII art, one module per character                                                 |
| `quotes/`                | Quote lists, one module per character                                               |
| `lib/`                   | `balloon.js` (speech and thought balloon) and `characters.js` (lists `characters/`) |
| `scripts/preview.js`     | Backs `yarn preview`                                                                |
| `scripts/screenshots.js` | Backs `yarn screenshots`                                                            |
| `test/`                  | `balloon`, `characters` and `cli` tests                                             |
| `images/`                | Screenshots used in this README                                                     |
| `.github/workflows/`     | CI and npm publish workflows                                                        |

## Deployment and CI

The package is published to npm only when a GitHub release is published, never on a merge or push.

- `ci.yml` runs on every push and pull request: `yarn install --immutable`, `yarn lint` and `yarn test` on Node 22 and 24.
- `npm-publish.yml` runs on a published release: it lints, tests, then runs `npm publish --provenance --access public` using npm trusted publishing (OIDC), so no npm token is stored.
### Releasing

1. Bump `version` in `package.json` on `develop` (check `npm view batmansay version` first) and push.
2. Open a pull request from `develop` to `main`: `gh pr create --base main --head develop --title "Release vX.Y.Z" --fill`.
3. Wait for the checks (`gh pr checks --watch`), then merge it: `gh pr merge --merge`.
4. Create the release: `gh release create vX.Y.Z --target main --generate-notes`.
5. Watch the publish run with `gh run watch`; on failure, `gh run view --log-failed`.

The repository and `npm-publish.yml` must be listed under Trusted publishers on npmjs.com.

## Screenshots

The SVGs in `images/` are generated from the real CLI output, so they always match what the CLI prints. No external tool is needed.

```bash
yarn screenshots
```

`yarn screenshots` (`scripts/screenshots.js`) forces colours, passes `-W 60` and a fixed message to every shot so the output is deterministic, and renders the ANSI output (foreground and background colours) to an SVG terminal window. It writes:

- `images/hero-think.svg` and `images/hero-pipe.svg`, used at the top of the README.
- `images/gallery-<name>.svg` for batman, joker, harleyquinn, catwoman, riddler and firefly.

To add a shot, add an entry to the `shots` array in `scripts/screenshots.js` (and its quote to the `quotes` map), run the script, and reference the new file from the README with a relative path such as `images/<file>.svg`. All shots share the constants at the top of the script (font size, cell size, padding and the Dracula palette), so change the look there.
