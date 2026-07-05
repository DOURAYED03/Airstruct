import type { Metadata } from "next";
import { ArrowRight, TrendingUp, BookOpen } from "lucide-react";
import { Btn } from "@/components/Btn";
import { GeoBg } from "@/components/GeoBg";
import { STATS } from "@/content/stats";

export const metadata: Metadata = {
  title: "Accueil",
  description:
    "AirStruct Consulting accompagne les dirigeants dans leur transformation digitale — de la stratégie à l'exécution, avec des résultats mesurables.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <main>
      <section
        className="relative bg-[#1a2744] text-white overflow-hidden min-h-[88vh] flex items-center"
        aria-labelledby="hero-heading"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-white/[0.03]" />
          <div className="absolute bottom-0 left-1/4 w-80 h-80 rounded-full bg-[#e63946]/10" />
          <div className="absolute top-1/3 -left-16 w-48 h-48 rounded-full border border-white/8" />
          <div className="absolute bottom-1/3 right-1/4 w-32 h-32 rounded-full border-2 border-[#e63946]/15" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 grid lg:grid-cols-2 gap-16 items-center w-full">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/8 border border-white/10 rounded-full px-4 py-1.5 text-xs text-white/70 mb-8">
              <span className="w-1.5 h-1.5 bg-[#e63946] rounded-full" aria-hidden="true" />
              Cabinet de conseil digital — Paris
            </div>
            <h1 id="hero-heading" className="text-4xl md:text-5xl lg:text-[3.5rem] font-black leading-[1.08] mb-6 tracking-tight">
              Transformez votre
              <br />
              <span className="text-[#e63946]">entreprise</span> avec
              <br />
              une stratégie digitale
              <br />
              <span className="text-white/60 font-light">d&apos;excellence</span>
            </h1>
            <p className="text-white/60 text-lg leading-relaxed mb-9 max-w-lg">
              AirStruct Consulting accompagne les dirigeants dans leur transformation digitale — de la stratégie à
              l&apos;exécution, avec des résultats mesurables.
            </p>
            <div className="flex flex-wrap gap-4">
              <Btn variant="primary" href="/contact">
                Audit gratuit <ArrowRight size={15} />
              </Btn>
              <Btn
                href="/services"
                variant="ghost"
                className="border-2 border-white/20 text-white/80 hover:border-white/40 hover:text-white hover:bg-transparent"
              >
                Nos services
              </Btn>
            </div>
          </div>
          <div className="hidden lg:block relative">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl ring-1 ring-white/10 bg-[#0f1b33]">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=720&h=540&fit=crop&auto=format"
                alt="Équipe AirStruct en réunion stratégique"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a2744]/50 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-2xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#e63946]/10 rounded-lg flex items-center justify-center">
                  <TrendingUp size={18} className="text-[#e63946]" />
                </div>
                <div>
                  <p className="text-[#1a2744] font-black text-lg leading-none">+120%</p>
                  <p className="text-[#1a2744]/40 text-xs mt-0.5">Croissance organique moyenne</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-[#1a2744]" aria-label="Chiffres clés">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map((s, i) => (
              <div key={i} className="text-center py-4">
                <p className="text-5xl font-black text-white tabular-nums">
                  {s.value}
                  <span className="text-[#e63946]">{s.suffix}</span>
                </p>
                <p className="text-white/45 text-sm mt-2.5 font-medium">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-24 bg-white relative overflow-hidden">
        <GeoBg />
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <span className="text-[#e63946] text-[10px] font-black uppercase tracking-widest">Explorer</span>
          <h2 className="text-3xl md:text-4xl font-black text-[#1a2744] mt-2 mb-4">
            Découvrez nos expertises et réalisations
          </h2>
          <p className="text-[#1a2744]/55 text-lg mb-9">
            Stratégie digitale, SEO, réseaux sociaux et analytics — des solutions sur mesure pour chaque ambition.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Btn variant="secondary" href="/services">
              Nos services <ArrowRight size={15} />
            </Btn>
            <Btn variant="outline" href="/realisations">
              Réalisations
            </Btn>
            <Btn variant="ghost" href="/blog">
              Blog <BookOpen size={14} />
            </Btn>
          </div>
        </div>
      </section>
    </main>
  );
}
