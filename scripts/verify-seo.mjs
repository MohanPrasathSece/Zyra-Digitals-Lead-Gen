import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");

const BASE_URL = "https://www.zyradigitals.com";

function extractMatches(str, regex) {
  return [...str.matchAll(regex)].map((m) => m[1]);
}

async function main() {
  const errors = [];
  const warnings = [];

  // 1. Validate robots.txt
  const robotsPath = path.join(distDir, "robots.txt");
  const robotsTxt = await fs.readFile(robotsPath, "utf-8");
  if (!robotsTxt.includes(`Sitemap: ${BASE_URL}/sitemap.xml`)) {
    errors.push("robots.txt is missing the canonical Sitemap declaration.");
  }
  if (/Disallow:\s*\/(assets|\*\.css|\*\.js)?\s*$/m.test(robotsTxt)) {
    errors.push("robots.txt blocks crawling of site pages or assets.");
  }

  // 2. Validate sitemap.xml
  const sitemapPath = path.join(distDir, "sitemap.xml");
  const sitemapXml = await fs.readFile(sitemapPath, "utf-8");
  const sitemapLocs = extractMatches(sitemapXml, /<loc>(.*?)<\/loc>/g);

  if (sitemapLocs.length === 0) {
    errors.push("sitemap.xml contains 0 <loc> entries.");
  }

  const seenLocs = new Set();
  for (const loc of sitemapLocs) {
    if (!loc.startsWith(`${BASE_URL}/`)) {
      errors.push(`Sitemap URL does not use preferred domain ${BASE_URL}/: ${loc}`);
    }
    if (seenLocs.has(loc)) {
      errors.push(`Duplicate <loc> in sitemap.xml: ${loc}`);
    }
    seenLocs.add(loc);

    if (loc.endsWith("/refund-and-cancellation-policy") || loc.endsWith("/portfolio")) {
      errors.push(`Redirecting/duplicate URL must not be in sitemap.xml: ${loc}`);
    }
  }

  // Build set of existing dist assets and public files for link/asset verification
  const assetFiles = new Set(await fs.readdir(path.join(distDir, "assets")));
  const knownRoutes = new Set(sitemapLocs.map((l) => l.slice(BASE_URL.length) || "/"));

  const seenTitles = new Map();
  const seenDescs = new Map();
  let auditedCount = 0;

  // 3. Audit every sitemap route's prerendered HTML
  for (const loc of sitemapLocs) {
    const route = loc.slice(BASE_URL.length) || "/";
    const htmlPath =
      route === "/"
        ? path.join(distDir, "index.html")
        : path.join(distDir, `${route.replace(/^\/+/, "")}.html`);

    let html;
    try {
      html = await fs.readFile(htmlPath, "utf-8");
    } catch {
      errors.push(`Missing prerendered HTML file for sitemap route ${route} (expected ${htmlPath})`);
      continue;
    }

    auditedCount++;

    // Titles
    const titles = extractMatches(html, /<title[^>]*>([\s\S]*?)<\/title>/gi);
    if (titles.length !== 1 || !titles[0].trim()) {
      errors.push(`${route}: Expected 1 non-empty <title>, found ${titles.length}`);
    } else {
      const t = titles[0].trim();
      if (seenTitles.has(t)) {
        errors.push(`${route}: Duplicate <title> "${t}" (also on ${seenTitles.get(t)})`);
      } else {
        seenTitles.set(t, route);
      }
    }

    // Meta descriptions
    const descs = extractMatches(
      html,
      /<meta\b[^>]*name=["']description["'][^>]*content=["']([^"']*)["'][^>]*>/gi
    );
    if (descs.length !== 1 || !descs[0].trim()) {
      errors.push(`${route}: Expected 1 meta description, found ${descs.length}`);
    } else {
      const d = descs[0].trim();
      if (seenDescs.has(d)) {
        warnings.push(`${route}: Identical meta description also on ${seenDescs.get(d)}`);
      } else {
        seenDescs.set(d, route);
      }
    }

    // Canonical URL
    const canonicals = extractMatches(
      html,
      /<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["'][^>]*>/gi
    );
    const expectedCanonical = `${BASE_URL}${route}`;
    if (canonicals.length !== 1) {
      errors.push(`${route}: Expected exactly 1 canonical tag, found ${canonicals.length}`);
    } else if (canonicals[0] !== expectedCanonical) {
      errors.push(`${route}: Canonical mismatch. Got ${canonicals[0]}, expected ${expectedCanonical}`);
    }

    // Robots directive
    const robots = extractMatches(
      html,
      /<meta\b[^>]*name=["']robots["'][^>]*content=["']([^"']*)["'][^>]*>/gi
    );
    if (!robots.length || /noindex/i.test(robots[0])) {
      errors.push(`${route}: Accidental noindex or missing robots meta (${robots.join(", ")})`);
    }

    // Rendered DOM inside #root
    const rootParts = html.split('<div id="root">');
    const domHtml = rootParts[1] ? rootParts[1].split('</body>')[0] : "";
    if (!domHtml || domHtml.trim().length < 200) {
      errors.push(`${route}: Empty or minimal prerendered DOM inside #root`);
    }
    if (domHtml.includes("Oops! Page not found")) {
      errors.push(`${route}: Rendered NotFound 404 component inside indexable route!`);
    }

    // H1 count
    const h1s = extractMatches(html, /<h1\b[^>]*>([\s\S]*?)<\/h1>/gi);
    if (h1s.length !== 1) {
      errors.push(`${route}: Expected 1 <h1> in rendered HTML, found ${h1s.length}`);
    }

    // JSON-LD validation
    const jsonLds = extractMatches(
      html,
      /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi
    );
    if (jsonLds.length !== 1) {
      errors.push(`${route}: Expected 1 JSON-LD block, found ${jsonLds.length}`);
    } else {
      try {
        const parsed = JSON.parse(jsonLds[0]);
        if (!parsed["@graph"] || !Array.isArray(parsed["@graph"])) {
          errors.push(`${route}: JSON-LD missing @graph array`);
        }
      } catch (e) {
        errors.push(`${route}: Invalid JSON-LD (${e.message})`);
      }
    }

    // Check referenced /assets/ exist in dist/assets/
    const assetRefs = extractMatches(html, /(?:src|href)=["']\/assets\/([^"']+)["']/g);
    for (const ref of assetRefs) {
      const decoded = decodeURIComponent(ref);
      if (!assetFiles.has(decoded) && !assetFiles.has(ref)) {
        errors.push(`${route}: Missing asset in dist/assets/: ${decoded}`);
      }
    }

    // Check internal links point to valid routes or known static files
    const internalHrefs = extractMatches(domHtml, /href=["'](\/[^"'#?]*)(?:[#?][^"']*)?["']/g);
    for (const href of internalHrefs) {
      if (href === "/") continue;
      if (href.startsWith("/assets/") || href.endsWith(".png") || href.endsWith(".ico") || href.endsWith(".xml") || href.endsWith(".svg")) {
        continue;
      }
      if (!knownRoutes.has(href)) {
        errors.push(`${route}: Broken/unmapped internal link target "${href}"`);
      }
    }
  }

  // 4. Verify 404.html
  const notFoundHtml = await fs.readFile(path.join(distDir, "404.html"), "utf-8");
  const notFoundRobots = extractMatches(
    notFoundHtml,
    /<meta\b[^>]*name=["']robots["'][^>]*content=["']([^"']*)["'][^>]*>/gi
  );
  if (!notFoundRobots.length || !/noindex/i.test(notFoundRobots[0])) {
    errors.push("404.html is missing noindex directive.");
  }
  const notFoundCanonicals = extractMatches(
    notFoundHtml,
    /<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["'][^>]*>/gi
  );
  if (notFoundCanonicals.length > 0) {
    errors.push(`404.html should not declare a canonical tag (found ${notFoundCanonicals.join(", ")})`);
  }

  console.log(`\nSEO Verification Summary:`);
  console.log(`- Audited routes: ${auditedCount}/${sitemapLocs.length}`);
  console.log(`- Unique titles: ${seenTitles.size}`);
  console.log(`- Warnings: ${warnings.length}`);
  warnings.forEach((w) => console.warn("  WARN:", w));
  console.log(`- Errors: ${errors.length}`);
  errors.forEach((e) => console.error("  ERR:", e));

  if (errors.length > 0) {
    process.exit(1);
  }
  console.log("ALL SEO CHECKS PASSED!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
