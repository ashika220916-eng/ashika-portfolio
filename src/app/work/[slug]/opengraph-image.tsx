import { OG_SIZE, renderOg } from "@/lib/og";
import { getCaseStudies, getCaseStudy } from "@/lib/work";

export const alt = "Case study";
export const size = OG_SIZE;
export const contentType = "image/png";

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  return (await getCaseStudies()).map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = await getCaseStudy(slug);
  return renderOg({ title: study?.title ?? "Case study", kicker: study?.frontmatter.kicker ?? "Case study" });
}
