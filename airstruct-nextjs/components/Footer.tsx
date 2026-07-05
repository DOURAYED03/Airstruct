import Link from "next/link";
import { Linkedin, MapPin, Phone, Mail } from "lucide-react";
import { NAV_LINKS } from "@/content/nav-links";

export function Footer() {
  return (
    <footer className="bg-[#1a2744] text-white" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-white rounded flex items-center justify-center shrink-0">
                <span className="text-[#1a2744] font-black text-sm">A</span>
              </div>
              <span className="font-bold text-base">AirStruct Consulting</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-5">
              Votre partenaire stratégique pour la transformation digitale et la croissance durable.
            </p>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn AirStruct"
              className="inline-flex w-8 h-8 items-center justify-center bg-white/10 rounded hover:bg-[#e63946] transition-colors"
            >
              <Linkedin size={14} />
            </a>
          </div>
          <div>
            <h3 className="text-[10px] font-black uppercase tracking-widest text-white/50 mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-white/60">
              {[
                "Stratégie Digitale",
                "Référencement SEO",
                "Réseaux Sociaux",
                "Analytics & Data",
                "Marketing de Contenu",
                "Conseil Transformation",
              ].map((s) => (
                <li key={s}>
                  <Link href="/services" className="hover:text-white transition-colors text-left">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[10px] font-black uppercase tracking-widest text-white/50 mb-4">Navigation</h3>
            <ul className="space-y-2 text-sm text-white/60">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[10px] font-black uppercase tracking-widest text-white/50 mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-white/60">
              <li className="flex items-start gap-2.5">
                <MapPin size={14} className="shrink-0 mt-0.5 text-[#e63946]" />
                <span>
                  12 Avenue de la République
                  <br />
                  75011 Paris, France
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={14} className="text-[#e63946]" />
                <span>+33 1 23 45 67 89</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={14} className="text-[#e63946]" />
                <span>contact@airstruct.fr</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/8 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-white/30">
          <p>© {new Date().getFullYear()} AirStruct Consulting. Tous droits réservés.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white/60 transition-colors">
              Mentions légales
            </a>
            <a href="#" className="hover:text-white/60 transition-colors">
              Politique de confidentialité
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
