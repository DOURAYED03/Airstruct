import { Tag } from "lucide-react";

export function CategoryBadge({ category, color }: { category: string; color?: string }) {
  return (
    <span
      className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full"
      style={{ backgroundColor: `${color || "#e63946"}18`, color: color || "#e63946" }}
    >
      <Tag size={9} aria-hidden="true" />
      {category}
    </span>
  );
}

// {{cms.category}} — dynamic color and label from CMS taxonomy
export function IndustryBadge({ industry }: { industry: string }) {
  const palette: Record<string, string> = {
    Finance: "#0ea5e9",
    Retail: "#10b981",
    Santé: "#e63946",
    Tech: "#8b5cf6",
    Immobilier: "#f59e0b",
    Éducation: "#06b6d4",
  };
  const color = palette[industry] || "#1a2744";
  return (
    <span
      className="inline-flex text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full"
      style={{ backgroundColor: `${color}18`, color }}
    >
      {industry}
    </span>
  );
}
