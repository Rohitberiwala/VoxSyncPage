import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const HOST = 'glcalls.com';
const KEY_FILENAME = 'c8923e4b893d6de193ad5fdc641b2849.txt';

const URL_LIST = [
  'https://glcalls.com/',
  'https://glcalls.com/languages',
  'https://glcalls.com/use-cases',
  'https://glcalls.com/privacy',
  'https://glcalls.com/terms',
];

const keyPath = path.join(ROOT, KEY_FILENAME);
const key = fs.readFileSync(keyPath, 'utf8');
if (!/^[0-9a-f]{32}$/.test(key)) {
  throw new Error(`Invalid IndexNow key inside ${KEY_FILENAME}`);
}

const payload = {
  host: HOST,
  key,
  keyLocation: `https://${HOST}/${KEY_FILENAME}`,
  urlList: URL_LIST,
};

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
  signal: AbortSignal.timeout(15000),
});

const text = await res.text();
console.log(`IndexNow HTTP ${res.status}`, { urls: URL_LIST.length, body: text || '(empty)' });
if (!res.ok) {
  process.exit(1);
}
