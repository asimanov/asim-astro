// Prints the built resume page to public/anton-simanov-resume.pdf.
// Run after a build: `npm run resume` does both. Uses the Edge or Chrome already on this machine.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const out = fileURLToPath(new URL('../public/anton-simanov-resume.pdf', import.meta.url));
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.png': 'image/png' };

const server = createServer(async (request, response) => {
	try {
		let file = join(root, normalize(decodeURIComponent(new URL(request.url, 'http://x').pathname)));
		if (!file.startsWith(root)) throw new Error('outside dist');
		if ((await stat(file)).isDirectory()) file = join(file, 'index.html');
		response.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
		response.end(await readFile(file));
	} catch {
		response.writeHead(404).end();
	}
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();

let browser;
for (const channel of ['msedge', 'chrome']) {
	try {
		browser = await chromium.launch({ channel });
		break;
	} catch {}
}
if (!browser) throw new Error('No Edge or Chrome found to print with.');

try {
	const page = await browser.newPage({ colorScheme: 'light' });
	const response = await page.goto(`http://127.0.0.1:${port}/resume/`, { waitUntil: 'networkidle' });
	if (!response?.ok()) throw new Error(`The resume page answered ${response?.status()}. Build the site first.`);
	await page.evaluate(() => document.fonts.ready);
	await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
	console.log(`Wrote ${out}`);
} finally {
	await browser.close();
	server.close();
}
