"use client";

import { useState } from "react";
import { Mail, Check } from "lucide-react";

export function NewsletterWidget() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <div className="bg-[#1a2744] rounded-2xl p-6">
      <div className="w-10 h-10 bg-[#e63946] rounded-lg flex items-center justify-center mb-4">
        <Mail size={16} className="text-white" aria-hidden="true" />
      </div>
      <h3 className="font-black text-white mb-2 text-sm">Notre newsletter</h3>
      <p className="text-white/50 text-xs mb-5 leading-relaxed">
        Insights digitaux et articles chaque semaine, directement dans votre boîte mail.
      </p>
      {done ? (
        <div className="bg-white/8 border border-white/10 rounded-xl p-4 text-center">
          <Check size={16} className="text-[#e63946] mx-auto mb-1.5" />
          <p className="text-white text-sm font-semibold">Inscription confirmée !</p>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            // TODO: wire this up to a real newsletter provider (Mailchimp, Brevo, etc.)
            if (email) setDone(true);
          }}
          className="space-y-2.5"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Adresse email
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            placeholder="votre@email.fr"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-white/8 border border-white/15 rounded-lg px-3 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#e63946]/50"
          />
          <button
            type="submit"
            className="w-full bg-[#e63946] text-white py-2.5 rounded-lg text-sm font-bold hover:bg-[#c62837] transition-colors"
          >
            S&apos;abonner
          </button>
        </form>
      )}
    </div>
  );
}
