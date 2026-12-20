import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

const PUBLIC_FILES = [
  'index.html',
  'languages.html',
  'use-cases.html',
  'privacy.html',
  'terms.html',
  'logs.html',
  '404.html',
  'robots.txt',
  'sitemap.xml',
  'llms.txt',
  'c8923e4b893d6de193ad5fdc641b2849.txt',
  'favicon.svg',
  'favicon-32x32.png',
  'apple-touch-icon.png',
];

const PUBLIC_DIRS = ['assets', '.well-known'];

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

for (const file of PUBLIC_FILES) {
  const src = path.join(ROOT, file);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing required public file: ${file}`);
  }
  fs.copyFileSync(src, path.join(DIST, file));
}

for (const dir of PUBLIC_DIRS) {
  const src = path.join(ROOT, dir);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing required public directory: ${dir}`);
  }
  fs.cpSync(src, path.join(DIST, dir), { recursive: true });
}

console.log(`Built clean public dist/: ${PUBLIC_FILES.length} root files + ${PUBLIC_DIRS.length} directories.`);
