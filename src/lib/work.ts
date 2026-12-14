/**
 * Work / case-study content layer (server only — reads the filesystem).
 * Case studies live in content/work/<slug>.mdx with YAML frontmatter.
 */
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

const WORK_DIR = path.join(process.cwd(), "content", "work");
const WORDS_PER_MINUTE = 200;

export type MetaItem = { label: string; value: string; note?: string };

export type WorkFrontmatter = {
  title: string;
  hook: string;
  /** Short label shown above the title, e.g. "Design System Case Study". */
  kicker: string;
  sector: string;
  scope: string;
  duration: string;
  role: string;
  order: number;
  cover: string;
  coverAlt: string;
  /** Hover-preview / card image; defaults to cover. */
  thumb?: string;
  meta: MetaItem[];
  description: string;
};

export type TocItem = { id: string; index: string; title: string };

export type WorkItem = {
  slug: string;
  title: string;
  sector: string;
  scope: string;
  duration: string;
  summary: string;
  thumb?: string;
  thumbAlt?: string;
  status: "live" | "soon";
};

export type CaseStudy = WorkItem & {
  frontmatter: WorkFrontmatter;
  source: string;
  toc: TocItem[];
  readingMinutes: number;
};

/** Placeholder cards — no fake content. {{TODO: replace with real case studies}} */
const COMING_SOON: WorkItem[] = [
  {
    slug: "company-website-revamp",
    title: "Company Website Revamp",
    sector: "{{TODO}}",
    scope: "{{TODO}}",
    duration: "{{TODO}}",
    summary: "Case study coming soon.",
    status: "soon",
  },
  {
    slug: "yoga-website-balance-and-beyond",
    title: "Yoga Website — Balance & Beyond",
    sector: "{{TODO}}",
    scope: "{{TODO}}",
    duration: "{{TODO}}",
    summary: "Case study coming soon.",
    status: "soon",
  },
];

export { display } from "@/lib/constants";

const slugify = (s: string): string =>
  s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

/** Builds the table of contents from `<Section index="01" title="…">` tags in the MDX source. */
function extractToc(source: string): TocItem[] {
  const toc: TocItem[] = [];
  const re = /<Section\s+index="([^"]+)"\s+title="([^"]+)"/g;
  for (const match of source.matchAll(re)) {
    const [, index = "", title = ""] = match;
    toc.push({ index, title, id: slugify(title) });
  }
  return toc;
}

export const sectionId = slugify;

function readingMinutes(source: string): number {
  const text = source
    .replace(/<[^>]+>/g, " ")
    .replace(/[{}[\]"]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  return Math.max(1, Math.round(text.length / WORDS_PER_MINUTE));
}

async function loadCaseStudy(file: string): Promise<CaseStudy> {
  const raw = await readFile(path.join(WORK_DIR, file), "utf8");
  const { data, content } = matter(raw);
  const fm = data as WorkFrontmatter;
  const slug = file.replace(/\.mdx$/, "");
  return {
    slug,
    title: fm.title,
    sector: fm.sector,
    scope: fm.scope,
    duration: fm.duration,
    summary: fm.hook,
    thumb: fm.thumb ?? fm.cover,
    thumbAlt: fm.coverAlt,
    status: "live",
    frontmatter: fm,
    source: content,
    toc: extractToc(content),
    readingMinutes: readingMinutes(content),
  };
}

export async function getCaseStudies(): Promise<CaseStudy[]> {
  const files = (await readdir(WORK_DIR)).filter((f) => f.endsWith(".mdx"));
  const studies = await Promise.all(files.map(loadCaseStudy));
  return studies.sort((a, b) => a.frontmatter.order - b.frontmatter.order);
}

export async function getCaseStudy(slug: string): Promise<CaseStudy | null> {
  const studies = await getCaseStudies();
  return studies.find((s) => s.slug === slug) ?? null;
}

/** All work for lists: live case studies first, then coming-soon placeholders. */
export async function getAllWork(): Promise<WorkItem[]> {
  const studies = await getCaseStudies();
  return [
    ...studies.map(({ slug, title, sector, scope, duration, summary, thumb, thumbAlt, status }) => ({
      slug,
      title,
      sector,
      scope,
      duration,
      summary,
      thumb,
      thumbAlt,
      status,
    })),
    ...COMING_SOON,
  ];
}

export async function getNextCaseStudy(slug: string): Promise<CaseStudy | null> {
  const studies = await getCaseStudies();
  const i = studies.findIndex((s) => s.slug === slug);
  if (i === -1 || studies.length < 2) return null;
  return studies[(i + 1) % studies.length] ?? null;
}
