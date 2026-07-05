"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

const inputClass =
  "w-full border border-[#1a2744]/12 rounded-lg px-4 py-3 text-sm text-[#1a2744] bg-white placeholder-[#1a2744]/30 focus:outline-none focus:border-[#e63946]/50 focus:ring-2 focus:ring-[#e63946]/8 transition-all";
const labelClass = "block text-[10px] font-black uppercase tracking-wider text-[#1a2744]/50 mb-2";

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: wire this up to a real endpoint (API route, Formspree, Resend, etc.)
    if (form.name && form.email && form.message) setSent(true);
  };

  if (sent) {
    return (
      <div className="border border-[#e63946]/15 bg-[#e63946]/4 rounded-2xl p-10 text-center">
        <div className="w-16 h-16 bg-[#e63946] rounded-full flex items-center justify-center mx-auto mb-5">
          <Check size={28} className="text-white" strokeWidth={3} />
        </div>
        <h3 className="text-xl font-bold text-[#1a2744] mb-2">Message envoyé !</h3>
        <p className="text-[#1a2744]/55 text-sm">Nous vous répondrons dans les 24 heures ouvrées.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="c-name" className={labelClass}>
            Nom complet *
          </label>
          <input
            id="c-name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Jean Dupont"
            className={inputClass}
            autoComplete="name"
          />
        </div>
        <div>
          <label htmlFor="c-email" className={labelClass}>
            Email *
          </label>
          <input
            id="c-email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="jean@entreprise.fr"
            className={inputClass}
            autoComplete="email"
          />
        </div>
      </div>
      <div>
        <label htmlFor="c-company" className={labelClass}>
          Entreprise
        </label>
        <input
          id="c-company"
          name="company"
          type="text"
          value={form.company}
          onChange={handleChange}
          placeholder="Nom de votre société"
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="c-message" className={labelClass}>
          Message *
        </label>
        <textarea
          id="c-message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={handleChange}
          placeholder="Décrivez votre projet..."
          className={`${inputClass} resize-none`}
        />
      </div>
      <button
        type="submit"
        className="w-full bg-[#e63946] text-white py-3.5 rounded-lg font-black text-sm hover:bg-[#c62837] transition-colors inline-flex items-center justify-center gap-2"
      >
        Envoyer <ArrowRight size={15} />
      </button>
    </form>
  );
}
