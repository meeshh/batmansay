# batmansay

> cowsay, but Gotham: a random Batman character in your terminal, with a quote.

![BATMAN](https://github.com/meeshh/batmansay/blob/main/images/screenshot_mosaique.png?raw=true)

`batmansay` is an adaptation of the Unix program cowsay. Instead of a cow it prints coloured ASCII art of a character from the Batman universe, with a speech balloon holding one of their famous quotes or your own text. It ships two commands, `batmansay` and `batmanthink`, plus a small JavaScript library.

## What it does

batmansay picks a character at random, weighted by rarity, and draws it next to a balloon with a quote or the message you give it.

- The banner shows stars next to the character's name: the more stars, the rarer the character.
- `batmansay` shows the character speaking; `batmanthink` (or `--think`) shows them thinking.
- 30 characters ship in `characters/`, including Batman, Joker, Robin, Catwoman, Bane and Alfred. List them with `batmansay -l`.
- Text can be passed as arguments or piped in on stdin, and the balloon wraps at a column you choose.

![JOKER](https://github.com/meeshh/batmansay/blob/main/images/screenshot_joker.png?raw=true)

## Getting started

Install it globally from npm; it needs Node.js 22 or newer.

```bash
npm install -g batmansay
```

Upgrading from 3.x: version 4 needs Node.js 22, and the library's `list()` no longer takes a callback; it returns a Promise of the character names.

### Usage

| Command                              | Result                                                          |
| ------------------------------------ | --------------------------------------------------------------- |
| `batmansay`                          | A random character (weighted by rarity) and one of their quotes |
| `batmansay my custom text`           | The character says your text                                    |
| `echo "My random text" \| batmansay` | The character says the piped text                               |
| `batmansay -f joker`                 | A specific character                                            |
| `batmansay -r`                       | A random character, ignoring rarity                             |
| `batmansay -l`                       | List the available characters                                   |
| `batmansay -W 40`                    | Wrap the message at column 40                                   |
| `batmansay -n`                       | Do not wrap the message                                         |
| `batmansay --think`                  | Think instead of say (same as `batmanthink`)                    |
| `batmansay -h`                       | Help (`-v` prints the version)                                  |

Add the command to your `.bashrc` or `.zshrc` for a character greeting in every new shell, or pipe your CI/CD error logs into it.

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

Run `yarn lint` and `yarn test` before committing. Code style is 2 spaces, single quotes and an 80-column width.

### Adding a character

Contributions of new characters from the Batman universe are welcome; fork the repo and open a pull request. A character needs three things, and the tests fail if any is missing.

1. `characters/<name>.js`: an ES module whose default export takes `{ thoughts }` and returns the art, with `${thoughts}` on the lines leading to the balloon. Leave no trailing whitespace and check it with `yarn preview <name>`.
2. `quotes/<name>.js`: a default export array of non-empty quote strings.
3. `characters.js`: an entry `['<name>', weight]`, where weight is an integer from 0 (rarest) to 10 (most common). The banner shows `11 - weight` stars.

The `default` character is the one entry without a quotes file; it borrows Batman's.

## Project structure

The repository is a flat package whose published files are the entry points and the character data.

| Path                 | Contents                                                                            |
| -------------------- | ----------------------------------------------------------------------------------- |
| `cli.js`             | The yargs CLI behind `batmansay` and `batmanthink`                                  |
| `index.js`           | Library entry (`say`, `think`, `list`) and weighted random choice                   |
| `characters.js`      | Character names with their rarity weights                                           |
| `characters/`        | ASCII art, one module per character                                                 |
| `quotes/`            | Quote lists, one module per character                                               |
| `lib/`               | `balloon.js` (speech and thought balloon) and `characters.js` (lists `characters/`) |
| `scripts/preview.js` | Backs `yarn preview`                                                                |
| `test/`              | `balloon`, `characters` and `cli` tests                                             |
| `images/`            | Screenshots used in this README                                                     |
| `.github/workflows/` | CI and npm publish workflows                                                        |

## Deployment and CI

The package is published to npm only when a GitHub release is published, never on a merge or push.

- `ci.yml` runs on every push and pull request: `yarn install --immutable`, `yarn lint` and `yarn test` on Node 22 and 24.
- `npm-publish.yml` runs on a published release: it lints, tests, then runs `npm publish --provenance --access public` using npm trusted publishing (OIDC), so no npm token is stored.
- Releasing: bump `version` in `package.json`, merge to `main`, then create a release (for example `gh release create vX.Y.Z --target main --generate-notes`).

## License

Released under the MIT license; see `LICENSE`. Created by Michel Barakat ([meeshh](https://github.com/meeshh/)).
