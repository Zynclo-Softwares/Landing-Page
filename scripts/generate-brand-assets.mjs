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

// Link preview card: the logo as a planet with the five apps in orbit.
const data = async (file, type) => `data:${type};base64,${(await readFile(`${root}public/assets/apps/${file}`)).toString("base64")}`;
const image = (src, padding = 0) => `<img src="${src}" style="width:100%;height:100%;box-sizing:border-box;padding:${padding}px;object-fit:contain;display:block">`;
const dumbbell = `<svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M14.4 14.4 9.6 9.6"/><path d="M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z"/><path d="m21.5 21.5-1.4-1.4"/><path d="M3.9 3.9 2.5 2.5"/><path d="M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z"/></svg>`;

const CENTER = [905, 315];
const orbit = [
  // angle in degrees, orbit radius, tile size, background, content
  [-128, 232, 92, "#fff", image(await data("pledgeproof-256.webp", "image/webp"))],
  [-38, 232, 88, "#fff", image(await data("zoomify-256.webp", "image/webp"), 10)],
  [28, 232, 92, "#E8970C", image(await data("just-apply.svg", "image/svg+xml"))],
  [92, 232, 84, "#ecfdf5", dumbbell],
  [160, 232, 88, "#fff1f2", `<span style="font-size:52px;line-height:1">🍅</span>`],
]
  .map(([angle, radius, size, background, content]) => {
    const x = CENTER[0] + radius * Math.cos((angle * Math.PI) / 180) - size / 2;
    const y = CENTER[1] + radius * Math.sin((angle * Math.PI) / 180) - size / 2;
    return `<div style="position:absolute;left:${x}px;top:${y}px;width:${size}px;height:${size}px;border-radius:${size * 0.25}px;overflow:hidden;display:grid;place-items:center;background:${background};box-shadow:0 0 0 1px rgba(255,255,255,.25),0 14px 40px rgba(2,6,23,.65),0 0 44px rgba(139,92,246,.45)">${content}</div>`;
  })
  .join("");

// A fixed pseudo-random sequence keeps the stars in the same place on every run.
let seed = 11;
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const stars = Array.from({ length: 110 }, () => `<circle cx="${(random() * 1200).toFixed(1)}" cy="${(random() * 630).toFixed(1)}" r="${(0.5 + random() * 1.3).toFixed(2)}" opacity="${(0.2 + random() * 0.6).toFixed(2)}"/>`).join("");
const sparkle = (x, y, size, color) => `<path transform="translate(${x} ${y}) scale(${size})" fill="${color}" d="M0-10C1-2 2-1 10 0 2 1 1 2 0 10-1 2-2 1-10 0-2-1-1-2 0-10Z"/>`;

const share = `<body style="margin:0"><div style="position:relative;width:1200px;height:630px;overflow:hidden;background:radial-gradient(620px 520px at 75% 50%,rgba(109,40,217,.62),transparent 72%),radial-gradient(720px 520px at 0% 105%,rgba(49,46,129,.95),transparent 70%),radial-gradient(560px 360px at 100% 0%,rgba(190,24,93,.28),transparent 70%),#020617;font-family:-apple-system,system-ui,sans-serif;color:#f8fafc">
<svg width="1200" height="630" style="position:absolute;inset:0" fill="#fff">${stars}
<g fill="none" stroke="#a78bfa"><circle cx="${CENTER[0]}" cy="${CENTER[1]}" r="232" stroke-opacity=".55" stroke-width="1.5"/><circle cx="${CENTER[0]}" cy="${CENTER[1]}" r="172" stroke-opacity=".28" stroke-dasharray="2 10" stroke-width="2.5" stroke-linecap="round"/><circle cx="${CENTER[0]}" cy="${CENTER[1]}" r="300" stroke-opacity=".16"/></g>
${sparkle(655, 96, 1.5, "#c4b5fd")}${sparkle(1140, 120, 1.1, "#f0abfc")}${sparkle(1128, 520, 1.6, "#a5b4fc")}${sparkle(560, 560, 0.9, "#c4b5fd")}</svg>
<div style="position:absolute;left:${CENTER[0] - 128}px;top:${CENTER[1] - 128}px;width:256px;height:256px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 32% 24%,#a78bfa,#7c3aed 42%,#4338ca 74%,#1e1b4b);box-shadow:0 0 110px rgba(139,92,246,.75),inset -18px -22px 50px rgba(2,6,23,.5),inset 6px 8px 24px rgba(255,255,255,.28)"><svg width="164" height="164" viewBox="683 92 694 694" fill="#fff">${mark}</svg></div>
${orbit}
<div style="position:absolute;left:72px;top:0;height:630px;display:flex;flex-direction:column;justify-content:center">
<div style="display:flex;align-items:center;gap:18px"><svg width="68" height="68" viewBox="683 92 694 694" fill="#a78bfa">${mark}</svg><svg height="40" viewBox="670 804 710 204" fill="#f8fafc">${word}</svg></div>
<div style="margin-top:44px;font-size:88px;line-height:1.02;font-weight:750;letter-spacing:-3.6px">Software that<br><span style="display:inline-block;padding-bottom:12px;background:linear-gradient(90deg,#818cf8,#c084fc 60%,#f0abfc);-webkit-background-clip:text;color:transparent">surprises.</span></div>
<div style="margin-top:22px;font-size:29px;line-height:1.4;color:#cbd5e1">Creative, one-of-a-kind apps that<br>actually make a difference.</div></div>
</div></body>`;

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
await render(share, 1200, 630, `${root}public/assets/zynclo-card.jpg`, { type: "jpeg", quality: 90 });
await browser.close();
