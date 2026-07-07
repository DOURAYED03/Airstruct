import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { GeoBg } from "@/components/GeoBg";
import { Btn } from "@/components/Btn";
import { RealisationsGrid } from "@/components/RealisationsGrid";
import { getCaseStudies } from "@/lib/sanity-data";

export const metadata: Metadata = {
  title: "Réalisations",
  description:
    "Découvrez les études de cas clients d'AirStruct Consulting : SEO, réseaux sociaux, analytics et stratégie digitale avec des résultats mesurables.",
  alternates: { canonical: "/realisations" },
};

export default async function RealisationsPage() {
  const caseStudies = await getCaseStudies();

  return (
    <main>
      <section className="bg-[#f8f9fc] py-16 relative overflow-hidden" aria-labelledby="real-heading">
        <GeoBg />
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <span className="text-[#e63946] text-[10px] font-black uppercase tracking-widest">Réalisations</span>
          <h1 id="real-heading" className="text-4xl md:text-5xl font-black text-[#1a2744] mt-2 mb-4 leading-tight">
            Nos succès clients
          </h1>
          <p className="text-[#1a2744]/55 text-lg">
            Des résultats concrets, mesurables et durables pour des entreprises de tous secteurs.
          </p>
        </div>
      </section>

      <RealisationsGrid caseStudies={caseStudies} />

      <section className="py-16 bg-[#f8f9fc] border-t border-[#1a2744]/8 relative overflow-hidden">
        <GeoBg density="light" />
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-black text-[#1a2744] mb-3">Votre projet pourrait être le prochain</h2>
          <p className="text-[#1a2744]/55 text-sm mb-7">
            Discutons de vos objectifs lors d&apos;un premier appel de 30 minutes, sans engagement.
          </p>
          <Btn variant="primary" href="/contact">
            Discuter de mon projet <ArrowRight size={15} />
          </Btn>
        </div>
      </section>
    </main>
  );
}
