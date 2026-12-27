// Draws the pictures other sites show for this one, in the site's own type:
//   public/meta.jpg        the link preview, 1200 x 630
//   public/touch-icon.png  the home-screen and bookmark icon, 180 x 180
// Run with `npm run share-image` when the name, the line under it or the role changes,
// and keep SHARE_IMAGE_ALT in src/consts.ts in step with what the preview says.
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const base64 = async (path) => (await readFile(new URL(path, import.meta.url))).toString('base64');
const font = (file) => base64(`../public/fonts/${file}`);
const out = (file) => fileURLToPath(new URL(`../public/${file}`, import.meta.url));

const preview = `<!doctype html><html lang="en"><meta charset="utf-8"><style>
@font-face { font-family: "Instrument Sans"; font-weight: 400 700; src: url(data:font/woff2;base64,${await font('instrument-sans-latin-wght-normal.woff2')}); }
@font-face { font-family: "Literata"; font-weight: 200 900; src: url(data:font/woff2;base64,${await font('literata-latin-wght-normal.woff2')}); }
@font-face { font-family: "IBM Plex Mono"; font-weight: 500; src: url(data:font/woff2;base64,${await font('ibm-plex-mono-latin-500-normal.woff2')}); }
* { box-sizing: border-box; margin: 0; }
body { background: #100f0f; color: #fffcf0; display: grid; grid-template-rows: auto 1fr auto; height: 630px; padding: 58px 72px 54px; width: 1200px; }
h1 { border-bottom: 2px solid #575653; font: 700 146px/1 "Instrument Sans"; letter-spacing: -0.045em; margin-left: -6px; padding-bottom: 6px; white-space: nowrap; }
h1 i { background: #da702c; display: inline-block; height: 1.12em; margin-left: 0.07em; vertical-align: -0.2em; width: 0.072em; }
.lead { font: 400 41px/1.36 "Literata"; padding-top: 44px; white-space: nowrap; }
.foot { color: #b7b5ac; display: flex; font: 500 23px/1.4 "IBM Plex Mono"; justify-content: space-between; letter-spacing: 0.02em; }
.foot span:last-child { color: #fffcf0; }
</style><body>
<h1>Anton Simanov<i></i></h1>
<p class="lead">I lead technical minds in the public sector.<br>Websites, applications, and the systems behind them.</p>
<p class="foot"><span>Senior Web Specialist, Valley Air District</span><span>antonsimanov.com</span></p>
</body></html>`;

const icon = `<!doctype html><html><meta charset="utf-8"><style>
* { margin: 0; } body { background: #100f0f; display: grid; height: 180px; place-items: center; width: 180px; } img { height: 172px; width: 172px; }
</style><body><img src="data:image/svg+xml;base64,${await base64('../public/assets/product/images/m-icon.svg')}" alt=""></body></html>`;

let browser;
for (const channel of ['msedge', 'chrome']) {
	try {
		browser = await chromium.launch({ channel });
		break;
	} catch {}
}
if (!browser) throw new Error('No Edge or Chrome found to draw with.');

try {
	const draw = async (html, width, height, file, options) => {
		const page = await browser.newPage({ viewport: { width, height } });
		await page.setContent(html, { waitUntil: 'load' });
		await page.evaluate(() => document.fonts.ready);
		await page.screenshot({ path: out(file), ...options });
		await page.close();
		console.log(`Wrote ${out(file)}`);
	};
	await draw(preview, 1200, 630, 'meta.jpg', { type: 'jpeg', quality: 90 });
	await draw(icon, 180, 180, 'touch-icon.png', { type: 'png' });
} finally {
	await browser.close();
}
