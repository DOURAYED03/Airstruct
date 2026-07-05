import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, MessageSquare } from "lucide-react";
import { GeoBg } from "@/components/GeoBg";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez AirStruct Consulting pour discuter de votre projet de transformation digitale. Réponse garantie sous 24h ouvrées.",
  alternates: { canonical: "/contact" },
};

const CONTACT_ITEMS = [
  { icon: MapPin, label: "Adresse", value: "12 Avenue de la République\n75011 Paris, France" },
  { icon: Phone, label: "Téléphone", value: "+33 1 23 45 67 89" },
  { icon: Mail, label: "Email", value: "contact@airstruct.fr" },
];

export default function ContactPage() {
  return (
    <main>
      <section className="bg-[#f8f9fc] py-14 border-b border-[#1a2744]/8 relative overflow-hidden">
        <GeoBg />
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <span className="text-[#e63946] text-[10px] font-black uppercase tracking-widest">Contact</span>
          <h1 className="text-4xl md:text-5xl font-black text-[#1a2744] mt-2 mb-4 leading-tight">
            Parlons de votre projet
          </h1>
          <p className="text-[#1a2744]/55 text-lg">Notre équipe vous répond sous 24h ouvrées, sans engagement.</p>
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <h2 className="text-2xl font-black text-[#1a2744] mb-7">Envoyez-nous un message</h2>
            <ContactForm />
          </div>
          <div>
            <h2 className="text-2xl font-black text-[#1a2744] mb-7">Nos coordonnées</h2>
            <ul className="space-y-5 mb-8">
              {CONTACT_ITEMS.map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#e63946]/8 rounded-lg flex items-center justify-center shrink-0">
                    <item.icon size={18} className="text-[#e63946]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-wider text-[#1a2744]/40 mb-0.5">
                      {item.label}
                    </p>
                    <p className="text-[#1a2744]/70 text-sm whitespace-pre-line">{item.value}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div
              className="bg-[#f0f2f7] rounded-2xl h-52 flex items-center justify-center border border-[#1a2744]/8 mb-6"
              role="img"
              aria-label="Carte de localisation Paris"
            >
              <div className="text-center text-[#1a2744]/35">
                <MapPin size={28} className="mx-auto mb-2" />
                <p className="text-sm font-medium">12 Avenue de la République</p>
                <p className="text-xs mt-0.5">Paris 11e · France</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-[#f8f9fc] rounded-xl p-4 border border-[#1a2744]/6">
                <Clock size={16} className="text-[#e63946] mb-2" />
                <p className="font-bold text-[#1a2744] text-sm">Horaires</p>
                <p className="text-[#1a2744]/50 text-xs mt-1">Lun – Ven : 9h – 18h30</p>
              </div>
              <div className="bg-[#f8f9fc] rounded-xl p-4 border border-[#1a2744]/6">
                <MessageSquare size={16} className="text-[#e63946] mb-2" />
                <p className="font-bold text-[#1a2744] text-sm">Délai de réponse</p>
                <p className="text-[#1a2744]/50 text-xs mt-1">Garanti sous 24h ouvrées</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
