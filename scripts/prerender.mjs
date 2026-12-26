// Runs after both Vite builds. Turns dist/index.html into one HTML file per route,
// with the page content, its metadata and its CSS already inside.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));
const server = fileURLToPath(new URL("../dist-ssr/", import.meta.url));

const { render, PAGES, SITE_URL } = await import(pathToFileURL(`${server}entry-server.js`).href);
const template = await readFile(`${dist}index.html`, "utf8");

const escape = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
// Function replacements, so "$&" and friends in the content are never treated as patterns.
const swap = (html, pattern, value) => {
  if (!html.match(pattern)) throw new Error(`Prerender marker missing: ${pattern}`);
  return html.replace(pattern, () => value);
};

async function inlineCss(html) {
  const link = html.match(/<link rel="stylesheet"[^>]*href="\/([^"]+)"[^>]*>/);
  if (!link) throw new Error("Stylesheet link missing from dist/index.html");
  const css = await readFile(dist + link[1], "utf8");
  return html.replace(link[0], () => `<style>${css.trim()}</style>`);
}

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Zynclo",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/icons/icon-512.png`,
      email: "support@zynclo.com",
      sameAs: ["https://www.linkedin.com/company/zynclo", "https://github.com/Zynclo-Softwares"],
    },
    { "@type": "WebSite", name: "Zynclo", url: `${SITE_URL}/`, publisher: { "@id": `${SITE_URL}/#organization` } },
  ],
};

function meta(path, page) {
  const title = escape(page.title);
  const description = escape(page.description);
  const tags = [`<title>${title}</title>`, `<meta name="description" content="${description}" />`];
  if (page.noindex) return [...tags, `<meta name="robots" content="noindex" />`].join("\n    ");

  const url = SITE_URL + path;
  tags.push(
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Zynclo" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${SITE_URL}/assets/zynclo-card.jpg" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="The Zynclo logo as a glowing planet with five app icons in orbit. Software that surprises." />`,
    `<meta name="twitter:card" content="summary_large_image" />`
  );
  if (path === "/") tags.push(`<script type="application/ld+json">${JSON.stringify(structuredData)}</script>`);
  return tags.join("\n    ");
}

// The page is readable before any JavaScript runs, so the script should not compete with first paint.
const base = swap(await inlineCss(template), /<script type="module"/, '<script type="module" fetchpriority="low"');
const build = (path, page, body) =>
  swap(swap(base, /<!--page-meta-->[\s\S]*<!--\/page-meta-->/, meta(path, page)), /<!--app-html-->/, body);

async function write(file, html) {
  await mkdir(dirname(dist + file), { recursive: true });
  await writeFile(dist + file, html);
  console.log(`prerendered ${file} (${(html.length / 1024).toFixed(1)} kB)`);
}

for (const [path, page] of Object.entries(PAGES)) {
  const file = path === "/" ? "index.html" : `${path.slice(1)}.html`;
  const html = build(path, page, page.prerender ? await render(path) : "");
  await write(file, html);
  // A page with pages below it shares its name with a folder, so the folder needs the page too.
  if (path !== "/" && Object.keys(PAGES).some((other) => other.startsWith(`${path}/`))) await write(`${path.slice(1)}/index.html`, html);
}

// GitHub Pages serves 404.html for unknown URLs. The router then shows the right page.
await write("404.html", build("/404", { title: "Page not found | Zynclo", description: "This page does not exist.", noindex: true }, ""));

const urls = Object.entries(PAGES).filter(([, page]) => !page.noindex);
await writeFile(
  `${dist}sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([path]) => `  <url><loc>${SITE_URL}${path}</loc></url>`).join("\n")}\n</urlset>\n`
);
await rm(server, { recursive: true, force: true });
