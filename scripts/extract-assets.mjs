#!/usr/bin/env node
/**
 * Extracts every base64-embedded <img> from the case-study HTML files in /_source,
 * converts it to WebP with sharp, and writes:
 *   public/work/<slug>/NN-<alt-slug>.webp
 *   public/work/<slug>/manifest.json   (file, alt, width, height — used by the MDX pages)
 *
 * Usage: npm run extract
 * Next/Image serves AVIF on top of these at request time (see next.config.ts).
 */
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE_DIR = path.join(ROOT, "_source");
const OUT_DIR = path.join(ROOT, "public", "work");

/** Source file → case-study slug. Add a line here for each new HTML case study. */
const SOURCES = [
  { file: "BeeHub HR Design System Case Study.html", slug: "beehub-design-system" },
  { file: "RK-Industries-CMS-Case-Study-2.html", slug: "rk-industries-cms" },
];

const WEBP_QUALITY = 90;
const MAX_WIDTH = 2880;

const IMG_TAG = /<img\b[^>]*>/gi;
const SRC_ATTR = /\bsrc\s*=\s*"(data:image\/([a-z0-9.+-]+);base64,([^"]+))"/i;
const ALT_ATTR = /\balt\s*=\s*"([^"]*)"/i;

const decodeEntities = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

const slugify = (s) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .split(/\s+/)
    .slice(0, 6)
    .join("-")
    .replace(/-+/g, "-") || "image";

async function extract({ file, slug }) {
  const html = await readFile(path.join(SOURCE_DIR, file), "utf8");
  const outDir = path.join(OUT_DIR, slug);
  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });

  const manifest = [];
  let index = 0;

  for (const [tag] of html.matchAll(IMG_TAG)) {
    const src = tag.match(SRC_ATTR);
    if (!src) continue;
    index += 1;

    const alt = decodeEntities(tag.match(ALT_ATTR)?.[1] ?? "");
    const buffer = Buffer.from(src[3], "base64");
    const name = `${String(index).padStart(2, "0")}-${slugify(alt)}.webp`;

    const { data, info } = await sharp(buffer)
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: WEBP_QUALITY, effort: 6 })
      .toBuffer({ resolveWithObject: true });

    await writeFile(path.join(outDir, name), data);
    manifest.push({ file: `/work/${slug}/${name}`, alt, width: info.width, height: info.height });
    console.log(`  ${slug}/${name}  ${info.width}×${info.height}  ${(data.length / 1024).toFixed(0)} KB`);
  }

  await writeFile(path.join(outDir, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
  return manifest.length;
}

let total = 0;
for (const source of SOURCES) {
  console.log(`\n→ ${source.file}`);
  total += await extract(source);
}
console.log(`\nDone: ${total} images written to public/work/`);
