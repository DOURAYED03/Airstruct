import Link from "next/link";
import { ChevronRight, Target, Layers, TrendingUp, Check, Quote, ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/content/types";
import { IndustryBadge } from "@/components/Badges";
import { GeoBg } from "@/components/GeoBg";

export function CaseStudyDetail({ study }: { study: CaseStudy }) {
  return (
    <main>
      {/* Breadcrumb */}
      <div className="bg-[#f8f9fc] border-b border-[#1a2744]/8 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-xs text-[#1a2744]/45">
          <Link href="/realisations" className="hover:text-[#e63946] transition-colors">
            Réalisations
          </Link>
          <ChevronRight size={11} />
          <span>{study.industry}</span>
          <ChevronRight size={11} />
          {/* {{project.client_name}} */}
          <span className="text-[#1a2744]/70 font-medium">{study.client}</span>
        </div>
      </div>

      {/* Hero */}
      <section className="relative bg-[#1a2744] overflow-hidden min-h-[400px] flex items-end" aria-labelledby="case-study-title">
        <div className="absolute inset-0">
          {/* {{project.hero_image.url}} */}
          <img src={study.img} alt={study.client} className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a2744] via-[#1a2744]/60 to-[#1a2744]/20" />
        </div>
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/[0.03]" />
          <div className="absolute top-1/3 left-1/4 w-32 h-32 rounded-full border border-white/8" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 pt-20 w-full">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <IndustryBadge industry={study.industry} />
            {/* {{project.category}} */}
            <span className="bg-white/10 text-white/70 text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest">
              {study.tag}
            </span>
          </div>
          {/* {{project.client_name}} */}
          <h1 id="case-study-title" className="text-3xl md:text-5xl font-black text-white mb-3 leading-tight">
            {study.client}
          </h1>
          {/* {{project.result_highlight}} */}
          <p className="text-[#e63946] font-black text-2xl">{study.result}</p>
        </div>
      </section>

      {/* Key metrics */}
      {/* {{project.key_metrics}} — array of {value, label, sub} from CMS */}
      <section className="bg-white border-b border-[#1a2744]/8" aria-label="Résultats clés">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-[#1a2744]/8">
            {study.metrics.map((m, i) => (
              <div key={i} className="py-8 px-6 first:pl-0 last:pr-0 text-center">
                <p className="text-4xl md:text-5xl font-black text-[#1a2744] tabular-nums leading-none">{m.value}</p>
                <p className="text-[#1a2744] font-semibold text-sm mt-2">{m.label}</p>
                {m.sub && <p className="text-[#1a2744]/40 text-xs mt-0.5">{m.sub}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Challenge / Solution / Results */}
      <section className="py-20 bg-[#f8f9fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 mb-10">
            <div className="bg-white rounded-2xl p-8 border border-[#1a2744]/8">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-[#e63946]/10 rounded-xl flex items-center justify-center">
                  <Target size={18} className="text-[#e63946]" />
                </div>
                <h2 className="text-lg font-black text-[#1a2744]">Challenge</h2>
              </div>
              <p className="text-[#1a2744]/65 text-sm leading-relaxed">{study.challenge}</p>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-[#1a2744]/8">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-[#1a2744]/8 rounded-xl flex items-center justify-center">
                  <Layers size={18} className="text-[#1a2744]" />
                </div>
                <h2 className="text-lg font-black text-[#1a2744]">Solution</h2>
              </div>
              <p className="text-[#1a2744]/65 text-sm leading-relaxed">{study.solution}</p>
            </div>
          </div>

          <div className="bg-[#1a2744] rounded-2xl p-8 relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
              <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-white/[0.03]" />
              <div className="absolute bottom-0 left-1/3 w-32 h-32 rounded-full bg-[#e63946]/8" />
            </div>
            <div className="relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#e63946] rounded-xl flex items-center justify-center">
                  <TrendingUp size={18} className="text-white" />
                </div>
                <h2 className="text-lg font-black text-white">Résultats obtenus</h2>
              </div>
              <ul className="grid sm:grid-cols-2 gap-3">
                {study.results.map((r, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-[#e63946] rounded-full flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={11} className="text-white" strokeWidth={3} />
                    </div>
                    <span className="text-white/75 text-sm leading-snug">{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 bg-white relative overflow-hidden">
        <GeoBg density="light" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="text-[10px] font-black uppercase tracking-widest text-[#e63946]">Témoignage client</span>
          </div>
          <figure className="bg-[#f8f9fc] border border-[#1a2744]/8 rounded-2xl p-10 text-center relative">
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 bg-[#e63946] rounded-full flex items-center justify-center shadow-lg">
              <Quote size={16} className="text-white" aria-hidden="true" />
            </div>
            <blockquote className="text-[#1a2744] text-lg font-semibold italic leading-relaxed mb-8 mt-4">
              &ldquo;{study.testimonial.quote}&rdquo;
            </blockquote>
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-[#e63946]/20 bg-[#e0e5f0]">
                <img src={study.testimonial.avatar} alt={study.testimonial.author} className="w-full h-full object-cover" />
              </div>
              <figcaption className="text-left">
                <p className="text-[#1a2744] font-bold text-sm">{study.testimonial.author}</p>
                <p className="text-[#1a2744]/45 text-xs">{study.testimonial.role}</p>
              </figcaption>
            </div>
          </figure>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#1a2744] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute -right-24 -top-24 w-72 h-72 rounded-full bg-[#e63946]/10" />
          <div className="absolute -left-16 bottom-0 w-48 h-48 rounded-full bg-white/[0.03]" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4 leading-tight">Discuter de votre projet</h2>
          <p className="text-white/55 text-lg mb-9">
            Obtenez un premier diagnostic gratuit et découvrez comment nous pouvons générer des résultats similaires
            pour votre entreprise.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#e63946] text-white px-8 py-4 rounded font-black text-sm hover:bg-[#c62837] transition-colors"
            >
              Prendre rendez-vous <ArrowRight size={15} />
            </Link>
            <Link
              href="/realisations"
              className="inline-flex items-center gap-2 border-2 border-white/20 text-white/80 px-8 py-4 rounded font-semibold text-sm hover:border-white/40 hover:text-white transition-all"
            >
              Voir d&apos;autres réalisations
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
