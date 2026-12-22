// Regenerates the site icons and the social share image from the vector logo.
// Usage: node scripts/generate-brand-assets.mjs  (needs a local Chrome and puppeteer-core)
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const root = fileURLToPath(new URL("..", import.meta.url));
const chrome = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const logo = await readFile(`${root}public/assets/zynclo-logo-clean.svg`, "utf8");
const paths = [...logo.matchAll(/<path[^>]*>/g)].map((m) => m[0].replace(/\sfill="[^"]*"/, ""));
const mark = paths.slice(0, 2).join("");
const word = paths.slice(2).join("");

const icon = (radius, scale) => {
  const inner = 512 * scale;
  const pad = (512 - inner) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#4f46e5"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs><rect width="512" height="512" rx="${radius}" fill="url(#g)"/><svg x="${pad}" y="${pad}" width="${inner}" height="${inner}" viewBox="683 92 694 694" fill="#fff">${mark}</svg></svg>`;
};

const share = `<body style="margin:0"><div style="width:1200px;height:630px;box-sizing:border-box;padding:84px 90px;display:flex;flex-direction:column;justify-content:space-between;background:radial-gradient(900px 600px at 85% 0%,#4c1d95 0%,transparent 70%),radial-gradient(800px 600px at 0% 100%,#312e81 0%,transparent 70%),#020617;font-family:-apple-system,system-ui,sans-serif;color:#f8fafc">
<div style="display:flex;align-items:center;gap:22px"><svg width="84" height="84" viewBox="683 92 694 694" fill="#a78bfa">${mark}</svg><svg height="46" viewBox="670 804 710 204" fill="#f8fafc">${word}</svg></div>
<div style="font-size:124px;line-height:1;font-weight:750;letter-spacing:-5px">Software that<br><span style="background:linear-gradient(90deg,#818cf8,#c084fc);-webkit-background-clip:text;color:transparent">surprises.</span></div>
<div style="font-size:32px;color:#cbd5e1">Creative, one-of-a-kind apps that actually make a difference.</div></div></body>`;

const browser = await puppeteer.launch({ executablePath: chrome, headless: true });
const page = await browser.newPage();

async function render(html, width, height, path, options = {}) {
  await page.setViewport({ width, height });
  await page.setContent(html);
  await page.screenshot({ path, ...options });
}

await mkdir(`${root}public/icons`, { recursive: true });
await writeFile(`${root}public/icons/icon.svg`, icon(112, 0.66));
const sized = (svg, size) => `<body style="margin:0">${svg.replace("<svg ", `<svg width="${size}" height="${size}" style="display:block" `)}</body>`;
for (const [name, size, radius, scale] of [
  ["icon-32", 32, 112, 0.7],
  ["icon-192", 192, 112, 0.66],
  ["icon-512", 512, 112, 0.66],
  ["apple-touch-icon", 180, 0, 0.62],
  ["maskable-512", 512, 0, 0.52],
]) {
  await render(sized(icon(radius, scale), size), size, size, `${root}public/icons/${name}.png`, { omitBackground: true });
}
await render(share, 1200, 630, `${root}public/assets/zynclo-share.jpg`, { type: "jpeg", quality: 86 });
await browser.close();
