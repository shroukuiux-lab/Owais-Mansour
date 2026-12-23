import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const appJsPath = path.join(rootDir, "public", "assets", "app.js");
const appMinPath = path.join(rootDir, "public", "assets", "app.min.js");
const htmlTargets = [
  path.join(rootDir, "public", "site.html"),
  path.join(rootDir, "index.html")
];

const appSrc = fs.readFileSync(appJsPath, "utf8");

// Extract CONFIG.images.blogThumbs in order (index 0 => article id "1", etc.)
const thumbsMatch = appSrc.match(/blogThumbs\s*:\s*\[([\s\S]*?)\]/);
if (!thumbsMatch) {
  throw new Error("Could not find CONFIG.images.blogThumbs in public/assets/app.js");
}

const thumbPaths = Array.from(thumbsMatch[1].matchAll(/["']([^"']+)["']/g), (m) => m[1].trim());
if (!thumbPaths.length) {
  throw new Error("CONFIG.images.blogThumbs is empty in public/assets/app.js");
}

const blogCovers = {};
thumbPaths.forEach((p, idx) => {
  const clean = p.replace(/^\/+/, "");
  const nameMatch = clean.match(/^assets\/images\/(blog_[^/?#]+)\.(?:jpe?g|webp)$/i);
  if (!nameMatch) {
    throw new Error(`Unexpected blogThumbs entry at index ${idx}: ${p}`);
  }
  const baseName = nameMatch[1];
  const optFile = path.join(rootDir, "public", "assets", "images", "opt", `${baseName}-640.webp`);
  if (!fs.existsSync(optFile)) {
    console.warn(`Warning: optimized cover missing for article ${idx + 1}: ${optFile}`);
  }
  blogCovers[String(idx + 1)] = baseName;
});

// Check optional BLOG_DATES order warning (newest-first expected)
const datesMatch = appSrc.match(/const\s+BLOG_DATES\s*=\s*\[([\s\S]*?)\]/);
if (datesMatch) {
  const dates = Array.from(datesMatch[1].matchAll(/["'](\d{4}-\d{2}-\d{2})["']/g), (m) => m[1]);
  for (let i = 1; i < dates.length; i++) {
    if (dates[i] > dates[i - 1]) {
      console.warn(`Warning: BLOG_DATES is not strictly descending at index ${i} (${dates[i]} > ${dates[i - 1]})`);
      break;
    }
  }
}

const serializedCovers = JSON.stringify(blogCovers);
const blogCoversRe = /var BLOG_COVERS=\{[^}]*\};/;

for (const filePath of htmlTargets) {
  if (!fs.existsSync(filePath)) continue;
  const html = fs.readFileSync(filePath, "utf8");
  if (!blogCoversRe.test(html)) {
    throw new Error(`Could not find "var BLOG_COVERS={...};" marker in ${path.relative(rootDir, filePath)}`);
  }
  const updated = html.replace(blogCoversRe, `var BLOG_COVERS=${serializedCovers};`);
  if (updated !== html) {
    fs.writeFileSync(filePath, updated, "utf8");
    console.log(`Updated BLOG_COVERS in ${path.relative(rootDir, filePath)} (${Object.keys(blogCovers).length} posts)`);
  } else {
    console.log(`BLOG_COVERS already up to date in ${path.relative(rootDir, filePath)}`);
  }
}

const esbuildBin = path.join(
  rootDir,
  "node_modules",
  ".bin",
  process.platform === "win32" ? "esbuild.cmd" : "esbuild"
);
execFileSync(
  esbuildBin,
  [appJsPath, "--minify", "--target=es2020", `--outfile=${appMinPath}`],
  { stdio: "inherit" }
);

console.log(`First #/blog preload cover: assets/images/opt/${blogCovers["1"]}-640.webp`);
