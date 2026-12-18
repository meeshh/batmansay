# batmansay

> cowsay, but Gotham: a random Batman character in your terminal, with a quote.

`batmansay` is an adaptation of the Unix program cowsay. Instead of a cow it prints coloured ASCII art of a character from the Batman universe, with a speech balloon holding one of their famous quotes or your own text. It ships two commands, `batmansay` and `batmanthink`, plus a small JavaScript library.

![batmanthink with Batman](https://github.com/meeshh/batmansay/blob/main/images/hero-think.png?raw=true)
![A failed build piped into batmansay](https://github.com/meeshh/batmansay/blob/main/images/hero-pipe.png?raw=true)

## What it does

batmansay picks a character at random, weighted by rarity, and draws it next to a balloon with a quote or your own text.

- The banner shows stars next to the name: the more stars, the rarer the character.
- `batmansay` shows the character speaking; `batmanthink` (or `--think`) shows them thinking.
- 30 characters ship in `characters/`; list them with `batmansay -l`.
- Text can be passed as arguments or piped in on stdin.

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

## Library

```js
import { say, think, list } from 'batmansay';

await say({ _: ['Hello Gotham'], f: 'joker', W: 40 });
await think({ _: ['Hmm'], r: true });
const names = await list();
```

`say` and `think` take the same options object as the CLI (`{ _: ['text'], f, r, n, W }`) and print to stdout. `list()` returns a Promise of the character names.

## Gallery

|                                                                                                 |                                                                                               |                                                                                                       |
| ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| ![batman](https://github.com/meeshh/batmansay/blob/main/images/gallery-batman.png?raw=true)     | ![joker](https://github.com/meeshh/batmansay/blob/main/images/gallery-joker.png?raw=true)     | ![harleyquinn](https://github.com/meeshh/batmansay/blob/main/images/gallery-harleyquinn.png?raw=true) |
| ![catwoman](https://github.com/meeshh/batmansay/blob/main/images/gallery-catwoman.png?raw=true) | ![riddler](https://github.com/meeshh/batmansay/blob/main/images/gallery-riddler.png?raw=true) | ![firefly](https://github.com/meeshh/batmansay/blob/main/images/gallery-firefly.png?raw=true)         |

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, adding a character, screenshots and releasing.

## License

Released under the MIT license; see `LICENSE`. Created by Michel Barakat ([meeshh](https://github.com/meeshh/)).
