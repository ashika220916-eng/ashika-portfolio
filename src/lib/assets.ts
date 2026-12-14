/**
 * Server-only lookup into public/work/<slug>/manifest.json (written by scripts/extract-assets.mjs),
 * so MDX only needs `src` — width, height and alt come from the manifest.
 */
import { readFileSync } from "node:fs";
import path from "node:path";

export type Asset = { file: string; alt: string; width: number; height: number };

const cache = new Map<string, Asset[]>();

function manifestFor(slug: string): Asset[] {
  const hit = cache.get(slug);
  if (hit) return hit;
  try {
    const raw = readFileSync(path.join(process.cwd(), "public", "work", slug, "manifest.json"), "utf8");
    const list = JSON.parse(raw) as Asset[];
    cache.set(slug, list);
    return list;
  } catch {
    cache.set(slug, []);
    return [];
  }
}

/** `/work/<slug>/<file>.webp` → its manifest entry (or null for images not in a manifest). */
export function getAsset(src: string): Asset | null {
  const slug = src.split("/")[2];
  if (!slug) return null;
  return manifestFor(slug).find((a) => a.file === src) ?? null;
}
