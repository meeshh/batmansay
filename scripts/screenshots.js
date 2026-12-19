// Regenerates the README screenshots in images/: runs the CLI with forced
// colours and renders its ANSI output to an SVG terminal window, foreground
// and background colours included. No external tool is needed.
// Add a shot by adding an entry to `shots`; the README refers to the file name.
// Usage: yarn screenshots
import { spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const root = path.join(import.meta.dirname, '..');
const cli = path.join(root, 'cli.js');
const imagesDir = path.join(root, 'images');

// One look for every image (Dracula colours). Each run of text gets an
// explicit textLength, so columns line up whatever monospace font the viewer
// has.
const FONT_SIZE = 14;
const CELL_WIDTH = 8.4;
const LINE_HEIGHT = 18;
const PADDING = 24;
const FONT_FAMILY =
  "ui-monospace, 'SF Mono', Menlo, Consolas, 'DejaVu Sans Mono', monospace";
const BACKGROUND = '#282a36';
const FOREGROUND = '#f8f8f2';
// ANSI colours 0-7, then their bright variants 8-15.
const PALETTE = [
  '#21222c',
  '#ff5555',
  '#50fa7b',
  '#f1fa8c',
  '#bd93f9',
  '#ff79c6',
  '#8be9fd',
  '#f8f8f2',
  '#6272a4',
  '#ff6e6e',
  '#69ff94',
  '#ffffa5',
  '#d6acff',
  '#ff92df',
  '#a4ffff',
  '#ffffff',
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
    file: 'hero-think.svg',
    title: 'batmanthink with Batman',
    args: ['--think', '-f', 'batman', '-W', '60', quotes.batman],
  },
  {
    file: 'hero-pipe.svg',
    title: 'A failed build piped into batmansay',
    args: ['-f', 'joker', '-W', '60'],
    input: 'Build failed\n',
  },
  ...['batman', 'joker', 'harleyquinn', 'catwoman', 'riddler', 'firefly'].map(
    (name) => ({
      file: `gallery-${name}.svg`,
      title: `batmansay -f ${name}`,
      args: ['-f', name, '-W', '60', quotes[name]],
    }),
  ),
];

const rgb = (r, g, b) =>
  `#${[r, g, b].map((n) => Number(n).toString(16).padStart(2, '0')).join('')}`;

// xterm 256-colour palette: 16 basic, a 6x6x6 cube, then 24 greys.
const color256 = (n) => {
  if (n < 16) return PALETTE[n];
  if (n < 232) {
    const steps = [0, 95, 135, 175, 215, 255];
    const i = n - 16;
    return rgb(
      steps[Math.floor(i / 36)],
      steps[Math.floor(i / 6) % 6],
      steps[i % 6],
    );
  }
  const grey = 8 + (n - 232) * 10;
  return rgb(grey, grey, grey);
};

// SGR escape sequences (ESC [ codes m); ESC is built at runtime because Biome
// disallows control characters in regex literals.
const ESC = String.fromCharCode(27);
const SGR_SPLIT = new RegExp(`(${ESC}\\[[0-9;]*m)`);
const SGR = new RegExp(`^${ESC}\\[([0-9;]*)m$`);

// Splits ANSI text into lines of runs: { text, fg, bg, bold }.
const parseAnsi = (text) => {
  const style = { fg: null, bg: null, bold: false };
  const lines = [];
  for (const line of text.replace(/\n$/, '').split('\n')) {
    const runs = [];
    for (const part of line.split(SGR_SPLIT)) {
      const sgr = part.match(SGR);
      if (!sgr) {
        if (part) runs.push({ text: part, ...style });
        continue;
      }
      const codes = (sgr[1] || '0').split(';').map(Number);
      for (let i = 0; i < codes.length; i++) {
        const c = codes[i];
        if (c === 0) Object.assign(style, { fg: null, bg: null, bold: false });
        else if (c === 1) style.bold = true;
        else if (c === 22) style.bold = false;
        else if (c >= 30 && c <= 37) style.fg = PALETTE[c - 30];
        else if (c >= 90 && c <= 97) style.fg = PALETTE[c - 90 + 8];
        else if (c === 39) style.fg = null;
        else if (c >= 40 && c <= 47) style.bg = PALETTE[c - 40];
        else if (c >= 100 && c <= 107) style.bg = PALETTE[c - 100 + 8];
        else if (c === 49) style.bg = null;
        else if (c === 38 || c === 48) {
          const key = c === 38 ? 'fg' : 'bg';
          if (codes[i + 1] === 2) {
            style[key] = rgb(codes[i + 2], codes[i + 3], codes[i + 4]);
            i += 4;
          } else if (codes[i + 1] === 5) {
            style[key] = color256(codes[i + 2]);
            i += 2;
          }
        }
      }
    }
    lines.push(runs);
  }
  return lines;
};

const escapeXml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const toSvg = (ansi, title) => {
  const lines = parseAnsi(ansi);
  const columns = Math.max(
    ...lines.map((runs) => runs.reduce((n, r) => n + [...r.text].length, 0)),
  );
  const width = Math.ceil(columns * CELL_WIDTH + PADDING * 2);
  const height = lines.length * LINE_HEIGHT + PADDING * 2;
  const rects = [];
  const texts = [];
  lines.forEach((runs, row) => {
    const top = PADDING + row * LINE_HEIGHT;
    const baseline = top + LINE_HEIGHT * 0.75;
    let col = 0;
    for (const { text, fg, bg, bold } of runs) {
      const length = [...text].length;
      const x = (PADDING + col * CELL_WIDTH).toFixed(1);
      const w = (length * CELL_WIDTH).toFixed(1);
      if (bg) {
        rects.push(
          `<rect x="${x}" y="${top}" width="${w}" height="${LINE_HEIGHT}" fill="${bg}" shape-rendering="crispEdges"/>`,
        );
      }
      // Each chunk without spaces is placed at its own column, so spaces never
      // depend on the viewer's font or whitespace handling.
      const weight = bold ? ' font-weight="bold"' : '';
      for (const chunk of text.matchAll(/\S+/g)) {
        const start = [...text.slice(0, chunk.index)].length;
        const cx = (PADDING + (col + start) * CELL_WIDTH).toFixed(1);
        const cw = ([...chunk[0]].length * CELL_WIDTH).toFixed(1);
        texts.push(
          `<text x="${cx}" y="${baseline}" textLength="${cw}" lengthAdjust="spacingAndGlyphs" fill="${fg ?? FOREGROUND}"${weight}>${escapeXml(chunk[0])}</text>`,
        );
      }
      col += length;
    }
  });
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`,
    `<title>${escapeXml(title)}</title>`,
    `<rect width="100%" height="100%" rx="8" fill="${BACKGROUND}"/>`,
    ...rects,
    `<g font-family="${FONT_FAMILY}" font-size="${FONT_SIZE}">`,
    ...texts,
    '</g>',
    '</svg>',
    '',
  ].join('\n');
};

mkdirSync(imagesDir, { recursive: true });

for (const { file, title, args, input = '' } of shots) {
  const cliRun = spawnSync(process.execPath, [cli, ...args], {
    input,
    encoding: 'utf8',
    env: { ...process.env, FORCE_COLOR: '3' },
  });
  if (cliRun.status !== 0) {
    console.error(`cli.js failed for ${file}: ${cliRun.stderr}`);
    process.exit(1);
  }
  writeFileSync(path.join(imagesDir, file), toSvg(cliRun.stdout, title));
  console.log(`wrote images/${file}`);
}
