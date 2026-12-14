# Ashika Banu U — Portfolio

Next.js (App Router) · TypeScript · Tailwind v4 · GSAP · Lenis · MDX.

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production build
npm run lint
npm run extract   # re-extract case-study images from /_source
```

## Where things live

| What | Where |
| --- | --- |
| Name, links, bio, experience, education, toolkit, stats | `src/lib/site.ts` |
| Case studies | `content/work/*.mdx` |
| Case-study images (WebP + `manifest.json`) | `public/work/<slug>/` |
| Placeholder "coming soon" cards | `COMING_SOON` in `src/lib/work.ts` |
| Every animation value (eases, durations, staggers) | `src/motion.config.ts` |
| Colour, type and spacing tokens | `src/styles/tokens.css` |
| Résumé download | `public/Ashika_Banu_U_Resume.pdf` |
| Original source files | `_source/` (not served) |

Values marked `{{TODO: …}}` still need real content. They show as "—" on the site. Find them with:

```bash
grep -rn "{{TODO" src content
```

## Adding a case study

1. **Images.** Do one of these:
   - If the case study is an HTML export with embedded images, put it in `_source/`. Then add a line to `SOURCES` in `scripts/extract-assets.mjs` (`{ file: "My Case Study.html", slug: "my-case-study" }`) and run `npm run extract`.
   - Otherwise, put WebP images in `public/work/my-case-study/` and write a `manifest.json` next to them: `[{ "file": "01-cover.webp", "alt": "…", "width": 2880, "height": 1800 }]`.
2. **Content.** Copy `content/work/rk-industries-cms.mdx` to `content/work/my-case-study.mdx`. The file name is the URL slug.
   - Fill in the frontmatter: `title`, `kicker`, `hook`, `description`, `sector`, `scope`, `duration`, `role`, `order`, `cover`, `coverAlt`, `meta`.
   - Write the body with `<Section index="01" title="…">` blocks. The table of contents is built from these.
3. **Building blocks** available in MDX (see `src/components/mdx/`): `CaseImage`, `Gallery`, `BeforeAfter`, `MetaGrid`, `StatStrip`, `Callout`, `CardGrid`, `StepList`, `NumberedList`, `Chips`, `SwatchGrid`, `ColorScale`, `TypeSpecimen`, `GridDiagram`, `AtomicSequence`, `VariantPlayground`, `TokenDemo`, `Aside`.
4. If this case study replaces a placeholder card, remove that card from `COMING_SOON` in `src/lib/work.ts`.
5. Run `npm run build`. The page, its Open Graph image and its sitemap entry are generated automatically.

## Motion and accessibility

- Every animation checks `prefers-reduced-motion`. With reduced motion, content appears without movement, smooth scrolling is off and pinned sections become static.
- The preloader plays once per browser session. Click or press any key to skip it.
- Hidden extras: press **G** to show the layout grid. Enter the Konami code to open the sticker sheet.

## Deploying to Vercel

1. Push the project to GitHub. Do not commit `node_modules`, `.next` or `_source`, unless you want the source files kept in the repository.
2. Import the repository in Vercel. The framework preset is Next.js and no environment variables are needed.
3. Set the production domain in `site.url` (`src/lib/site.ts`). Canonical URLs, the sitemap and Open Graph links all use it.
