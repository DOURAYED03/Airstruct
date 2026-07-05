import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CASE_STUDIES } from "@/content/case-studies";
import { CaseStudyDetail } from "@/components/CaseStudyDetail";

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const study = CASE_STUDIES.find((s) => s.slug === params.slug);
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

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const study = CASE_STUDIES.find((s) => s.slug === params.slug);
  if (!study) notFound();

  return <CaseStudyDetail study={study} />;
}
