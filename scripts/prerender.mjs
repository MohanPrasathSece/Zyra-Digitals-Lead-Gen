import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-ssr");

async function findSsrEntry() {
  const dirsToCheck = [ssrDir, path.join(ssrDir, "assets")];
  for (const dir of dirsToCheck) {
    try {
      const files = await fs.readdir(dir);
      const match = files.find((f) => /^entry-server.*\.(m?js)$/.test(f));
      if (match) return path.join(dir, match);
    } catch {
      // continue
    }
  }
  throw new Error(`Could not find built SSR entry in ${ssrDir}`);
}

function injectIntoTemplate(template, appHtml, headTags) {
  let html = template;

  const markerPattern = /<!-- SEO_DEFAULT_START -->[\s\S]*?<!-- SEO_DEFAULT_END -->/;
  const replacementBlock = `<!-- SEO_DEFAULT_START -->\n    ${headTags}\n    <!-- SEO_DEFAULT_END -->`;

  if (markerPattern.test(html)) {
    html = html.replace(markerPattern, replacementBlock);
  } else {
    html = html.replace("</head>", `    ${replacementBlock}\n  </head>`);
  }

  html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  return html;
}

async function main() {
  const templatePath = path.join(distDir, "index.html");
  const template = await fs.readFile(templatePath, "utf-8");

  const ssrEntryPath = await findSsrEntry();
  const { render, PRERENDER_ROUTES } = await import(pathToFileURL(ssrEntryPath).href);

  let renderedCount = 0;

  for (const route of PRERENDER_ROUTES) {
    const { appHtml, headTags } = render(route);
    const outHtml = injectIntoTemplate(template, appHtml, headTags);

    const targetPath =
      route === "/"
        ? path.join(distDir, "index.html")
        : path.join(distDir, `${route.replace(/^\/+/, "")}.html`);

    await fs.mkdir(path.dirname(targetPath), { recursive: true });
    await fs.writeFile(targetPath, outHtml, "utf-8");
    renderedCount++;
  }

  // Generate dedicated 404.html (served by Vercel with HTTP 404 for unknown URLs)
  const { appHtml: notFoundHtml, headTags: notFoundHead } = render("/404-not-found-page");
  const notFoundOut = injectIntoTemplate(template, notFoundHtml, notFoundHead);
  await fs.writeFile(path.join(distDir, "404.html"), notFoundOut, "utf-8");

  // Remove temporary SSR bundle
  await fs.rm(ssrDir, { recursive: true, force: true });

  console.log(`Prerendered ${renderedCount} indexable routes + 404.html into dist/`);
}

main().catch((err) => {
  console.error("Prerender failed:", err);
  process.exit(1);
});
