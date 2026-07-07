import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyDetail } from "@/components/CaseStudyDetail";
import { getCaseStudyBySlug, getCaseStudySlugs } from "@/lib/sanity-data";

export async function generateStaticParams() {
  return getCaseStudySlugs();
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const study = await getCaseStudyBySlug(params.slug);
  if (!study) return {};

  return {
    title: `${study.client} — ${study.result}`,
    description: study.challenge.slice(0, 155),
    alternates: { canonical: `/realisations/${study.slug}` },
    openGraph: {
      title: `${study.client} — ${study.result}`,
      description: study.challenge.slice(0, 155),
      images: [study.img],
    },
  };
}

export default async function CaseStudyPage({ params }: { params: { slug: string } }) {
  const study = await getCaseStudyBySlug(params.slug);
  if (!study) notFound();

  return <CaseStudyDetail study={study} />;
}
