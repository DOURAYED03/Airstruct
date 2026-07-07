import type { Metadata } from "next";
import { ArrowRight, Target, Search, Share2, BarChart2, Globe, Briefcase, type LucideIcon } from "lucide-react";
import { Btn } from "@/components/Btn";
import { GeoBg } from "@/components/GeoBg";
import { getServices } from "@/lib/sanity-data";

export const metadata: Metadata = {
  title: "Nos Services",
  description:
    "Stratégie digitale, référencement SEO, réseaux sociaux, analytics et marketing de contenu : découvrez les services de conseil digital d'AirStruct Consulting.",
  alternates: { canonical: "/services" },
};

const ICONS: Record<string, LucideIcon> = {
  Target,
  Search,
  Share2,
  BarChart2,
  Globe,
  Briefcase,
};

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <main>
      <section className="bg-[#f8f9fc] py-16 relative overflow-hidden">
        <GeoBg />
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <span className="text-[#e63946] text-[10px] font-black uppercase tracking-widest">Nos services</span>
          <h1 className="text-4xl md:text-5xl font-black text-[#1a2744] mt-2 mb-5 leading-tight">
            Des expertises complémentaires
            <br />
            pour une performance globale
          </h1>
          <p className="text-[#1a2744]/55 text-lg">
            Chaque mission est unique. Nous combinons nos expertises pour concevoir des solutions sur mesure.
          </p>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-14">
            {services.map((s, i) => {
              const Icon = ICONS[s.icon ?? ""] ?? Briefcase;
              return (
                <div
                  key={i}
                  className="group bg-white border border-[#1a2744]/8 rounded-2xl p-8 hover:border-[#e63946]/25 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-14 h-14 bg-[#e63946]/8 rounded-xl flex items-center justify-center text-[#e63946] mb-5 group-hover:bg-[#e63946] group-hover:text-white transition-all duration-300">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-[#1a2744] mb-3">{s.title}</h3>
                  <p className="text-[#1a2744]/55 text-sm leading-relaxed">{s.desc}</p>
                </div>
              );
            })}
          </div>
          <div className="text-center">
            <Btn variant="primary" href="/contact">
              Démarrer un projet <ArrowRight size={15} />
            </Btn>
          </div>
        </div>
      </section>
    </main>
  );
}
