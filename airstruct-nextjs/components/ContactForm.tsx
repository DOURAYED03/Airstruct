"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

const inputClass =
  "w-full border border-[#1a2744]/12 rounded-lg px-4 py-3 text-sm text-[#1a2744] bg-white placeholder-[#1a2744]/30 focus:outline-none focus:border-[#e63946]/50 focus:ring-2 focus:ring-[#e63946]/8 transition-all";
const labelClass = "block text-[10px] font-black uppercase tracking-wider text-[#1a2744]/50 mb-2";

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (status !== "idle") {
      setStatus("idle");
      setError("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setError("");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      !form.name.trim() ||
      form.name.trim().length > 120 ||
      !form.email.trim() ||
      form.email.trim().length > 254 ||
      !emailRegex.test(form.email.trim()) ||
      form.company.trim().length > 160 ||
      !form.message.trim() ||
      form.message.trim().length > 5000
    ) {
      setStatus("error");
      setError("Vérifiez les champs : nom (120 caractères max.), email valide, entreprise (160 max.) et message (5 000 max.).");
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          company: form.company.trim(),
          message: form.message.trim(),
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        setStatus("error");
        setError(data?.message || "Une erreur est survenue, veuillez réessayer");
        return;
      }

      setForm({ name: "", email: "", company: "", message: "" });
      setStatus("success");
    } catch {
      setStatus("error");
      setError("Une erreur est survenue, veuillez réessayer");
    }
  };

  if (status === "success") {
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
            maxLength={120}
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
            maxLength={254}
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
          maxLength={160}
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
          maxLength={5000}
          rows={5}
          value={form.message}
          onChange={handleChange}
          placeholder="Décrivez votre projet..."
          className={`${inputClass} resize-none`}
        />
      </div>
      {status === "error" && error ? (
        <p className="text-sm text-[#e63946]">{error}</p>
      ) : null}
      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full bg-[#e63946] text-white py-3.5 rounded-lg font-black text-sm hover:bg-[#c62837] transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {status === "loading" ? "Envoi en cours..." : <>Envoyer <ArrowRight size={15} /></>}
      </button>
    </form>
  );
}
