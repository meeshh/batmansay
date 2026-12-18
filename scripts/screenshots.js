// Regenerates the README screenshots in images/: runs the CLI with forced
// colours and renders its output to a PNG with freeze (charmbracelet), an
// external tool that is not a dependency: brew install charmbracelet/tap/freeze
// Add a shot by adding an entry to `shots`; the README refers to the file name.
// Usage: yarn screenshots
import { spawnSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

const root = path.join(import.meta.dirname, '..');
const cli = path.join(root, 'cli.js');
const imagesDir = path.join(root, 'images');

// One look for every image: no window chrome, JetBrains Mono (embedded in
// freeze), sized for 2x so the PNGs stay sharp (font 28, padding 40).
const FREEZE_FLAGS = [
  '--language',
  'ansi',
  '--theme',
  'dracula',
  '--font.family',
  'JetBrains Mono',
  '--font.size',
  '28',
  '--padding',
  '40',
  '--margin',
  '0',
  '--background',
  '#282a36',
];

// Quotes are copied from quotes/<name>.js.
const quotes = {
  batman: "Everything's impossible until somebody does it.",
  joker: 'April sweet is coming in, let the feast of fools begin!',
  harleyquinn: "Sweetie, Get Mommy's Bazooka.",
  catwoman: 'Little birds should stay away from big bad kittycats.',
  riddler: 'Joygasm!',
  firefly: "I'm going to watch Gotham burn.",
};

const shots = [
  {
    file: 'hero-think.png',
    args: ['--think', '-f', 'batman', '-W', '40', quotes.batman],
  },
  {
    file: 'hero-pipe.png',
    args: ['-f', 'joker', '-W', '40'],
    input: 'Build failed\n',
  },
  ...['batman', 'joker', 'harleyquinn', 'catwoman', 'riddler', 'firefly'].map(
    (name) => ({
      file: `gallery-${name}.png`,
      args: ['-f', name, '-W', '40', quotes[name]],
    }),
  ),
];

if (spawnSync('freeze', ['--version']).error) {
  console.error('freeze not found: brew install charmbracelet/tap/freeze');
  process.exit(1);
}

mkdirSync(imagesDir, { recursive: true });

for (const { file, args, input = '' } of shots) {
  const cliRun = spawnSync(process.execPath, [cli, ...args], {
    input,
    encoding: 'utf8',
    env: { ...process.env, FORCE_COLOR: '3' },
  });
  if (cliRun.status !== 0) {
    console.error(`cli.js failed for ${file}: ${cliRun.stderr}`);
    process.exit(1);
  }

  const outPath = path.join(imagesDir, file);
  const render = spawnSync('freeze', [...FREEZE_FLAGS, '--output', outPath], {
    input: cliRun.stdout,
    encoding: 'utf8',
  });
  if (render.status !== 0) {
    console.error(`freeze failed for ${file}: ${render.stderr}`);
    process.exit(1);
  }
  console.log(`wrote images/${file}`);
}
