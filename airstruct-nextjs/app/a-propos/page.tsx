import type { Metadata } from "next";
import { ArrowRight, Award, Globe, Users, type LucideIcon } from "lucide-react";
import { Btn } from "@/components/Btn";
import { GeoBg } from "@/components/GeoBg";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Fondé en 2012, AirStruct Consulting est un cabinet de conseil digital français reconnu pour sa rigueur analytique et sa créativité au service de la transformation digitale.",
  alternates: { canonical: "/a-propos" },
};

const VALUES: { icon: LucideIcon; title: string; desc: string }[] = [
  {
    icon: Award,
    title: "Mission",
    desc: "Aider chaque organisation à exploiter pleinement le potentiel du digital pour créer une valeur durable et mesurable.",
  },
  {
    icon: Globe,
    title: "Vision",
    desc: "Devenir le cabinet de référence en transformation digitale en Europe, reconnu pour l'impact de ses stratégies.",
  },
  {
    icon: Users,
    title: "Valeurs",
    desc: "Intégrité, transparence, curiosité intellectuelle et orientation résultats constituent l'ADN de nos consultants.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <section className="bg-[#f8f9fc] py-20 relative overflow-hidden">
        <GeoBg />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[#e63946] text-[10px] font-black uppercase tracking-widest">À propos</span>
            <h1 className="text-4xl md:text-5xl font-black text-[#1a2744] mt-2 mb-6 leading-tight">
              12 ans d&apos;excellence
              <br />
              au service du digital
            </h1>
            <p className="text-[#1a2744]/60 leading-relaxed mb-4 text-sm">
              Fondé en 2012, AirStruct Consulting est devenu l&apos;un des cabinets de conseil digital les plus
              reconnus en France. Notre approche combine rigueur analytique et créativité.
            </p>
            <p className="text-[#1a2744]/60 leading-relaxed text-sm">
              Avec 25 consultants experts, nous accompagnons chaque année plus de 40 nouvelles entreprises dans leur
              transformation digitale.
            </p>
            <div className="mt-8">
              <Btn variant="primary" href="/contact">
                Nous rencontrer <ArrowRight size={15} />
              </Btn>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden aspect-[4/3] shadow-xl bg-[#e0e5f0]">
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=720&h=540&fit=crop&auto=format"
              alt="Bureaux AirStruct Consulting"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {VALUES.map((v, i) => (
              <div key={i} className="text-center p-8 rounded-2xl border border-[#1a2744]/8">
                <div className="w-14 h-14 bg-[#e63946] rounded-full flex items-center justify-center text-white mx-auto mb-5">
                  <v.icon size={22} />
                </div>
                <h3 className="text-xl font-bold text-[#1a2744] mb-3">{v.title}</h3>
                <p className="text-[#1a2744]/55 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
