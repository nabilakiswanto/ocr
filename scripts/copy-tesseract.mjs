// Copies the OCR engine and Indonesian language data from node_modules to
// public/tesseract, so the app serves them itself instead of using a CDN.
// Runs automatically before `npm run dev` and `npm run build`.
import { cpSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const tesseract = dirname(require.resolve('tesseract.js/package.json'));
const core = dirname(require.resolve('tesseract.js-core/package.json', { paths: [tesseract] }));
const indonesian = dirname(require.resolve('@tesseract.js-data/ind/package.json'));

const target = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'tesseract');
mkdirSync(target, { recursive: true });

const files = [
  [tesseract, 'dist/worker.min.js'],
  // The browser picks the fastest of these three that it supports.
  [core, 'tesseract-core-lstm.wasm.js'],
  [core, 'tesseract-core-simd-lstm.wasm.js'],
  [core, 'tesseract-core-relaxedsimd-lstm.wasm.js'],
  [indonesian, '4.0.0_best_int/ind.traineddata.gz'],
];

for (const [from, file] of files) {
  cpSync(join(from, file), join(target, file.split('/').pop()));
}
