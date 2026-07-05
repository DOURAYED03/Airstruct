import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/content/types";
import { IndustryBadge } from "@/components/Badges";

export function ProjectCard({ study }: { study: CaseStudy }) {
  return (
    <Link
      href={`/realisations/${study.slug}`}
      className="group block bg-white border border-[#1a2744]/8 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300"
      aria-label={`Voir l'étude de cas : ${study.client}`}
    >
      <article>
        <div className="aspect-video overflow-hidden bg-[#e0e5f0] relative">
          {/* {{project.hero_image.url}} */}
          <img
            src={study.img}
            alt={study.client}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a2744]/60 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4">
            {/* {{project.result_highlight}} */}
            <p className="text-white font-black text-2xl leading-none drop-shadow">{study.result}</p>
          </div>
          <div className="absolute top-3 left-3">
            <IndustryBadge industry={study.industry} />
          </div>
        </div>
        <div className="p-5 flex items-center justify-between">
          <div>
            {/* {{project.client_name}} */}
            <h3 className="text-sm font-bold text-[#1a2744] group-hover:text-[#e63946] transition-colors">
              {study.client}
            </h3>
            {/* {{project.category}} */}
            <p className="text-[#1a2744]/40 text-xs mt-0.5">{study.tag}</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-[#1a2744]/6 flex items-center justify-center group-hover:bg-[#e63946] group-hover:text-white text-[#1a2744]/40 transition-all">
            <ArrowRight size={13} />
          </div>
        </div>
      </article>
    </Link>
  );
}
