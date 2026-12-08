import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

import { prerenderPaths, render, routeMeta, SITE_NAME, SITE_URL } from "../dist-ssr/entry-server.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "dist");

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function headFor(meta) {
  const url = `${SITE_URL}${meta.canonical ?? meta.path}`;
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE_URL}/og.png" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${SITE_URL}/og.png" />`,
  ].join("\n    ");
}

function applyHead(template, meta) {
  return template
    .replace(/\s*<title>[\s\S]*?<\/title>/, "")
    .replace(/\s*<meta\s+name="description"[\s\S]*?\/>/, "")
    .replace("</head>", `    ${headFor(meta)}\n  </head>`);
}

async function writeRoute(template, meta, html) {
  const page = applyHead(template, meta).replace(
    '<div id="root"></div>',
    `<div id="root">${html}</div>`,
  );
  const target =
    meta.path === "/" ? join(out, "index.html") : join(out, meta.path.slice(1), "index.html");

  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, page, "utf8");
}

function sitemap(paths) {
  const urls = paths
    .map((meta) => `  <url><loc>${SITE_URL}${meta.path}</loc></url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

function ogImage() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#2b2b2b"/>
  <rect x="40" y="40" width="1120" height="550" fill="none" stroke="#5a5a5a" stroke-width="2"/>
  <text x="88" y="250" fill="#e8e2cf" font-family="monospace" font-size="86" font-weight="700" letter-spacing="2">${escapeHtml(SITE_NAME.toUpperCase())}</text>
  <text x="88" y="330" fill="#e3a35c" font-family="monospace" font-size="34">Computer Science student · Lahore, Pakistan</text>
  <text x="88" y="400" fill="#9a9a9a" font-family="monospace" font-size="26">Go · Flutter · NestJS · PostgreSQL</text>
</svg>
`;
}

const template = await readFile(join(out, "index.html"), "utf8");
const paths = prerenderPaths();

for (const meta of paths) {
  const html = await render(meta.path);
  await writeRoute(template, meta, html);
  console.log(`prerendered ${meta.path}`);
}

// 404 gets its own file so static hosts can serve it with a real 404 status.
const notFound = routeMeta("/404");
const notFoundPage = applyHead(template, notFound).replace(
  '<div id="root"></div>',
  `<div id="root">${await render("/404")}</div>`,
);
await writeFile(join(out, "404.html"), notFoundPage, "utf8");
await rm(join(out, "404"), { recursive: true, force: true });

await writeFile(join(out, "sitemap.xml"), sitemap(paths), "utf8");
await writeFile(
  join(out, "robots.txt"),
  `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`,
  "utf8",
);
await writeFile(join(out, "og.svg"), ogImage(), "utf8");
await sharp(Buffer.from(ogImage())).png().toFile(join(out, "og.png"));

console.log(`prerendered ${paths.length} routes, 404, sitemap, robots, og image`);
