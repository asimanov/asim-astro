// Draws the link-preview image, public/meta.jpg (1200 x 630), in the site's own type.
// Run with `npm run share-image` when the name or the role line changes.
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const font = async (file) => (await readFile(new URL(`../public/fonts/${file}`, import.meta.url))).toString('base64');
const out = fileURLToPath(new URL('../public/meta.jpg', import.meta.url));

const html = `<!doctype html><html lang="en"><meta charset="utf-8"><style>
@font-face { font-family: "Instrument Sans"; font-weight: 400 700; src: url(data:font/woff2;base64,${await font('instrument-sans-latin-wght-normal.woff2')}); }
@font-face { font-family: "IBM Plex Mono"; font-weight: 500; src: url(data:font/woff2;base64,${await font('ibm-plex-mono-latin-500-normal.woff2')}); }
* { box-sizing: border-box; margin: 0; }
body { background: #100f0f; color: #fffcf0; display: grid; font-family: "Instrument Sans"; grid-template-rows: 1fr auto; height: 630px; padding: 64px 72px; width: 1200px; }
h1 { align-self: end; border-bottom: 2px solid #343331; font-size: 150px; font-weight: 700; letter-spacing: -0.045em; line-height: 0.95; padding-bottom: 30px; position: relative; }
h1::after { background: #da702c; bottom: -2px; content: ""; height: 10px; left: 0; position: absolute; width: 132px; }
p { color: #b7b5ac; display: flex; font: 500 24px/1.4 "IBM Plex Mono"; justify-content: space-between; letter-spacing: 0.02em; padding-top: 26px; }
</style><body><h1>Anton Simanov</h1><p><span>Senior Web Specialist</span><span>antonsimanov.com</span></p></body></html>`;

let browser;
for (const channel of ['msedge', 'chrome']) {
	try {
		browser = await chromium.launch({ channel });
		break;
	} catch {}
}
if (!browser) throw new Error('No Edge or Chrome found to draw with.');

try {
	const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
	await page.setContent(html);
	await page.evaluate(() => document.fonts.ready);
	await page.screenshot({ path: out, type: 'jpeg', quality: 90 });
	console.log(`Wrote ${out}`);
} finally {
	await browser.close();
}
