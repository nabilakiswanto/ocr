# KTP OCR

Read the NIK, name, birth details and gender from an Indonesian identity card (KTP), using a photo or your camera. Built with Next.js and [Tesseract.js](https://github.com/naptha/tesseract.js).

**[Live demo](https://ocr-next.vercel.app)**

## Privacy

- The card is read in your browser. The photo and the text are never uploaded or saved.
- The OCR engine is served by the app itself, not by a third-party CDN.
- A Content Security Policy stops the page from sending data to other servers.

## Run it

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
git clone https://github.com/nabilakiswanto/ocr.git
cd ocr
npm install
npm run dev
```

Open <http://localhost:3000>. There is nothing to configure: no API keys and no database.

To try it without a real ID, upload [docs/sample-card.png](docs/sample-card.png), which contains made-up data.

The camera only works on `localhost` or an `https://` address. That is a browser rule, so opening `http://192.168.x.x:3000` on your phone won't start it.

## Use it in your own project

| File | What it does |
| --- | --- |
| [`src/lib/parseKtp.mjs`](src/lib/parseKtp.mjs) | Turns OCR text into `{ nik, name, birth, gender }`. No dependencies. |
| [`src/lib/recognizeKtp.js`](src/lib/recognizeKtp.js) | Reads an image and returns those fields. |
| [`src/components/KtpForm.js`](src/components/KtpForm.js) | The form. Connect your backend in `handleSubmit`. |
| [`scripts/copy-tesseract.mjs`](scripts/copy-tesseract.mjs) | Copies the OCR files to `public/tesseract`. `recognizeKtp.js` needs them. |

The **Register** button is a demo and doesn't send anything. If you connect a backend:

- Send the data over HTTPS in a POST body, never in the URL, and don't log it.
- If the backend is on another domain, add it to `connect-src` in [`next.config.mjs`](next.config.mjs).
- KTP data is personal data under Indonesia's Personal Data Protection Law (UU PDP, No. 27 of 2022). Ask for consent and keep only what you need.

## Limits

- OCR makes mistakes. Always let people check and correct the result.
- It reads text only. It doesn't check that a card is genuine or that a NIK is registered.
- Sharp, well-lit photos where the card fills the frame work best.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` then `npm start` | Build and run for production |
| `npm test` | Test the KTP parser |
| `npm run lint` | Check the code |

## Contributing

Issues and pull requests are welcome. **Never post a photo or data from a real KTP**, including in issues and tests. Use made-up data.

## License

[MIT](LICENSE)
