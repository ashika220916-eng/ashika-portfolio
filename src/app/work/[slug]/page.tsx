import type { Metadata } from "next";
import { compileMDX } from "next-mdx-remote/rsc";
import { notFound } from "next/navigation";
import { CaseHero } from "@/components/mdx/CaseHero";
import { CaseToc } from "@/components/mdx/CaseToc";
import { mdxComponents } from "@/components/mdx";
import { NextProject } from "@/components/mdx/NextProject";
import { getCaseStudies, getCaseStudy, getNextCaseStudy } from "@/lib/work";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  return (await getCaseStudies()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = await getCaseStudy(slug);
  if (!study) return {};
  return {
    title: study.title,
    description: study.frontmatter.description,
    alternates: { canonical: `/work/${slug}` },
    openGraph: { title: study.title, description: study.frontmatter.description, url: `/work/${slug}`, type: "article" },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = await getCaseStudy(slug);
  if (!study) notFound();

  const [{ content }, next] = await Promise.all([
    compileMDX({
      source: study.source,
      components: mdxComponents,
      // Content is authored in-repo: allow array/object props, still strip dangerous JS.
      options: { parseFrontmatter: false, blockJS: false, blockDangerousJS: true },
    }),
    getNextCaseStudy(slug),
  ]);

  return (
    <article>
      <CaseHero study={study} />

      <div className="page-x grid-12 relative mt-[var(--space-9)] gap-y-[var(--space-7)]">
        <aside className="col-span-3 hidden lg:block">
          <CaseToc items={study.toc} readingMinutes={study.readingMinutes} />
        </aside>
        <div className="col-span-12 min-w-0 lg:col-span-9">{content}</div>
      </div>

      {next ? (
        <NextProject
          slug={next.slug}
          title={next.title}
          sector={next.sector}
          image={next.frontmatter.cover}
          imageAlt={next.frontmatter.coverAlt}
        />
      ) : null}
    </article>
  );
}
