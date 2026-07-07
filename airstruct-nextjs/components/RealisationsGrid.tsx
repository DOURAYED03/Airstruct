"use client";

import { useState } from "react";
import { ArrowRight, Filter, Briefcase } from "lucide-react";
import type { CaseStudy } from "@/content/types";
import { ProjectCard } from "@/components/ProjectCard";

export function RealisationsGrid({ caseStudies }: { caseStudies: CaseStudy[] }) {
  const [filter, setFilter] = useState("Tous");
  const industries = ["Tous", ...new Set(caseStudies.map((study) => study.industry).filter(Boolean))];

  const filtered = filter === "Tous" ? caseStudies : caseStudies.filter((p) => p.industry === filter);

  return (
    <>
      {/* Filter bar */}
      <section className="bg-white border-b border-[#1a2744]/8 py-5 sticky top-16 z-30" aria-label="Filtres par secteur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center gap-2">
          <Filter size={14} className="text-[#1a2744]/35 mr-1" aria-hidden="true" />
          {industries.map((ind) => (
            <button
              key={ind}
              onClick={() => setFilter(ind)}
              aria-pressed={filter === ind}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                filter === ind ? "bg-[#1a2744] text-white" : "bg-[#f0f2f7] text-[#1a2744]/60 hover:bg-[#1a2744]/10"
              }`}
            >
              {ind}
              {ind !== "Tous" && (
                <span className={`ml-1.5 text-[10px] ${filter === ind ? "text-white/60" : "text-[#1a2744]/35"}`}>
                  ({caseStudies.filter((s) => s.industry === ind).length})
                </span>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* Project grid */}
      <section className="py-14 bg-white" aria-live="polite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-20 h-20 bg-[#f0f2f7] rounded-full flex items-center justify-center mb-5">
                <Briefcase size={30} className="text-[#1a2744]/20" />
              </div>
              <h3 className="text-xl font-bold text-[#1a2744] mb-2">Aucune réalisation dans ce secteur</h3>
              <button
                onClick={() => setFilter("Tous")}
                className="inline-flex items-center gap-2 text-[#e63946] text-sm font-semibold hover:underline"
              >
                Voir toutes les réalisations <ArrowRight size={13} />
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((study) => (
                <ProjectCard key={study.id} study={study} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
