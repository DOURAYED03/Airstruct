import { ChevronLeft, ChevronRight } from "lucide-react";

export function Pagination({
  current,
  total,
  onChange,
}: {
  current: number;
  total: number;
  onChange: (p: number) => void;
}) {
  const pages = Array.from({ length: total }, (_, i) => i + 1);
  return (
    <nav aria-label="Pagination des articles" className="flex items-center justify-center gap-1.5 mt-12">
      <button
        onClick={() => onChange(Math.max(1, current - 1))}
        disabled={current === 1}
        className="w-9 h-9 flex items-center justify-center rounded-lg border border-[#1a2744]/12 text-[#1a2744]/50 hover:border-[#1a2744]/30 hover:text-[#1a2744] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
        aria-label="Page précédente"
      >
        <ChevronLeft size={15} />
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          aria-current={p === current ? "page" : undefined}
          className={`w-9 h-9 flex items-center justify-center rounded-lg text-sm font-semibold transition-all ${
            p === current
              ? "bg-[#1a2744] text-white"
              : "border border-[#1a2744]/12 text-[#1a2744]/55 hover:border-[#1a2744]/30 hover:text-[#1a2744]"
          }`}
        >
          {p}
        </button>
      ))}
      <button
        onClick={() => onChange(Math.min(total, current + 1))}
        disabled={current === total}
        className="w-9 h-9 flex items-center justify-center rounded-lg border border-[#1a2744]/12 text-[#1a2744]/50 hover:border-[#1a2744]/30 hover:text-[#1a2744] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
        aria-label="Page suivante"
      >
        <ChevronRight size={15} />
      </button>
    </nav>
  );
}
