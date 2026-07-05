"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/content/nav-links";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav
      className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-[#1a2744]/10 shadow-sm"
      role="navigation"
      aria-label="Navigation principale"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e63946]"
            aria-label="AirStruct Consulting — Accueil"
          >
            <div className="w-8 h-8 bg-[#1a2744] rounded flex items-center justify-center shrink-0">
              <span className="text-white font-black text-sm">A</span>
            </div>
            <span className="font-bold text-[#1a2744] text-[1.05rem] tracking-tight leading-none">
              AirStruct <span className="font-light text-[#1a2744]/50">Consulting</span>
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`text-sm font-medium transition-colors focus-visible:outline-none focus-visible:underline ${
                  pathname === l.href ? "text-[#e63946]" : "text-[#1a2744]/60 hover:text-[#1a2744]"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="ml-1 bg-[#e63946] text-white px-4 py-2 rounded text-sm font-semibold hover:bg-[#c62837] transition-colors"
            >
              Prendre RDV
            </Link>
          </div>
          <button
            className="md:hidden p-2 text-[#1a2744] rounded"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden bg-white border-t border-[#1a2744]/8 px-4 py-4 flex flex-col gap-1">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`text-left text-sm font-medium py-2.5 px-2 rounded transition-colors ${
                pathname === l.href ? "text-[#e63946] bg-[#e63946]/5" : "text-[#1a2744]/70 hover:text-[#1a2744]"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-2 bg-[#e63946] text-white px-4 py-2.5 rounded text-sm font-semibold text-center"
          >
            Prendre RDV
          </Link>
        </div>
      )}
    </nav>
  );
}
