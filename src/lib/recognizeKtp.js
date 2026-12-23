import { createWorker } from 'tesseract.js';
import { parseKtp } from './parseKtp.mjs';

// Served from this app (see scripts/copy-tesseract.mjs), not from a CDN,
// so no third-party code runs on a page that handles ID cards.
const OCR_FILES = '/tesseract';

// Reads a KTP image in the browser. The image never leaves the device.
// Don't log the image, the text or the result: they are personal data.
export async function recognizeKtp(image) {
  const worker = await createWorker('ind', 1, {
    workerPath: `${OCR_FILES}/worker.min.js`,
    corePath: OCR_FILES,
    langPath: OCR_FILES,
    workerBlobURL: false,
  });

  try {
    const { data } = await worker.recognize(image);
    return parseKtp(data.text);
  } finally {
    await worker.terminate();
  }
}
